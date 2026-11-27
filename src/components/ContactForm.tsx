"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { servicesList } from "@/lib/services";

type Status = "idle" | "loading" | "ok" | "error";

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());
    const service = String(raw.service ?? "").trim();
    const rawMessage = String(raw.message ?? "").trim();
    const message = service ? `[Servicio: ${service}] ${rawMessage}` : rawMessage;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...raw,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "No se pudo enviar el mensaje.");
      }
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Error inesperado");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-[color:var(--ink-muted)]">
          Nombre
          <input
            required
            name="name"
            className="field"
            placeholder="Tu nombre"
            autoComplete="name"
          />
        </label>
        <label className="grid gap-1.5 text-sm text-[color:var(--ink-muted)]">
          Email
          <input
            required
            type="email"
            name="email"
            className="field"
            placeholder="tu@empresa.com"
            autoComplete="email"
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-[color:var(--ink-muted)]">
          Teléfono / WhatsApp
          <input
            name="phone"
            className="field"
            placeholder="+52 ..."
            autoComplete="tel"
          />
        </label>
        <label className="grid gap-1.5 text-sm text-[color:var(--ink-muted)]">
          Empresa
          <input name="company" className="field" placeholder="Tu negocio" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm text-[color:var(--ink-muted)]">
        Servicio de interés
        <select
          name="service"
          defaultValue={defaultService ?? ""}
          className="field"
        >
          <option value="">Selecciona un servicio (opcional)</option>
          {servicesList.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm text-[color:var(--ink-muted)]">
        Mensaje
        <textarea
          required
          name="message"
          rows={4}
          className="field resize-y"
          placeholder={
            defaultService
              ? `Cuéntanos sobre tu proyecto de ${defaultService.toLowerCase()}...`
              : "Cuéntanos qué quieres construir..."
          }
        />
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-primary disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {status === "loading" ? "Enviando..." : "Enviar mensaje"}
        </button>
        {status === "ok" ? (
          <p className="text-sm font-medium text-[color:var(--accent)]">
            Mensaje enviado. Te contactamos muy pronto.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm font-medium text-red-700">{error}</p>
        ) : null}
      </div>
    </form>
  );
}
