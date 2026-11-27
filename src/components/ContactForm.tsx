"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "ok" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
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
          Teléfono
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
        Mensaje
        <textarea
          required
          name="message"
          rows={5}
          className="field resize-y"
          placeholder="Cuéntanos qué quieres construir..."
        />
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-primary disabled:opacity-60"
        >
          {status === "loading" ? "Enviando..." : "Enviar mensaje"}
        </button>
        {status === "ok" ? (
          <p className="text-sm text-emerald-300">
            Mensaje enviado. Te contactamos pronto.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm text-red-300">{error}</p>
        ) : null}
      </div>
    </form>
  );
}
