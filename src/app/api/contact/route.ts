import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ensureSchema, getSql } from "@/lib/db";

const DEFAULT_TO_EMAIL = "gsfo115485@gmail.com";
const DEFAULT_FROM_EMAIL = "Apiyam Web <onboarding@resend.dev>";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const company = String(body.company ?? "").trim();
    const service = String(body.service ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Nombre, email y mensaje son obligatorios." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Email inválido." },
        { status: 400 },
      );
    }

    await ensureSchema();
    const sql = getSql();
    const rows = await sql`
      INSERT INTO contact_leads (name, email, phone, company, message)
      VALUES (${name}, ${email}, ${phone || null}, ${company || null}, ${message})
      RETURNING id, created_at
    `;

    const apiKey = process.env.RESEND_API_KEY?.trim();
    let emailSent = false;
    let emailError: string | null = null;

    if (apiKey) {
      const resend = new Resend(apiKey);
      const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
      const fromEmail = process.env.RESEND_FROM?.trim() || DEFAULT_FROM_EMAIL;
      const cleanDigits = phone.replace(/\D/g, "");
      const waUrl = cleanDigits ? `https://wa.me/${cleanDigits}` : null;

      const subject = service
        ? `Nuevo prospecto Apiyam: ${name} — ${service}`
        : `Nuevo prospecto Apiyam: ${name}`;

      const html = `
        <div style="font-family: system-ui, -apple-system, sans-serif; color: #1e2629; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0;">
          <div style="background: #1c2529; color: #ffffff; padding: 20px 24px; border-bottom: 3px solid #2c6e63;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #f5d08a;">Apiyam · Formulario Web</p>
            <h1 style="margin: 6px 0 0; font-size: 20px;">Nuevo mensaje de contacto</h1>
          </div>
          <div style="padding: 24px; background: #ffffff;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #556168; width: 140px;"><strong>Nombre:</strong></td>
                <td style="padding: 8px 0;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #556168;"><strong>Email:</strong></td>
                <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #2c6e63;">${escapeHtml(email)}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #556168;"><strong>Teléfono:</strong></td>
                <td style="padding: 8px 0;">
                  ${
                    phone
                      ? `${escapeHtml(phone)}${
                          waUrl
                            ? ` · <a href="${waUrl}" style="color: #1ebe57; font-weight: 600;">Abrir WhatsApp</a>`
                            : ""
                        }`
                      : "No especificado"
                  }
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #556168;"><strong>Empresa:</strong></td>
                <td style="padding: 8px 0;">${company ? escapeHtml(company) : "No especificada"}</td>
              </tr>
              ${
                service
                  ? `<tr>
                      <td style="padding: 8px 0; color: #556168;"><strong>Servicio:</strong></td>
                      <td style="padding: 8px 0;"><strong>${escapeHtml(service)}</strong></td>
                    </tr>`
                  : ""
              }
            </table>
            <div style="margin-top: 18px; padding: 16px; background: #f7f6f2; border-left: 4px solid #2c6e63;">
              <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #556168;"><strong>Mensaje</strong></p>
              <p style="margin: 0; white-space: pre-wrap; line-height: 1.55; font-size: 14px;">${escapeHtml(message)}</p>
            </div>
          </div>
          <div style="padding: 12px 24px; background: #eef2ef; font-size: 12px; color: #556168;">
            Lead #${rows[0]?.id} guardado en Neon Postgres · Puedes responder directamente a este correo para contestar a ${escapeHtml(name)}.
          </div>
        </div>
      `;

      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject,
        html,
      });

      if (error) {
        emailError = error.message;
        console.error("Resend error:", error);
      } else {
        emailSent = true;
      }
    }

    return NextResponse.json({
      ok: true,
      lead: rows[0],
      emailSent,
      ...(emailError ? { emailWarning: emailError } : {}),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
