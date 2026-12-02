"use client";
import { useEffect, useState } from "react";
import { useActionState } from "react";
import { submitContact, type FormState } from "@/app/actions/contact";
import { Turnstile } from "./Turnstile";
import {
  TOOL_REPORT_MAX_LENGTH,
  TOOL_REPORT_STORAGE_KEY,
  TOOL_REPORT_TTL_MS,
  TOOL_REPORT_VERSION,
  type ToolReportPayload,
} from "@/lib/tool-report";

const initial: FormState = { ok: false, message: "" };
const TYPES = ["Site vitrine ou refonte", "Boutique en ligne et paiements", "Sécurité ou conformité", "Automatisation ou IA", "Données et tableaux de bord", "Autre besoin"];

export function ContactForm({ defaultMessage = "", fromTool = false }: { defaultMessage?: string; fromTool?: boolean }) {
  const [state, action, pending] = useActionState(submitContact, initial);
  const [message, setMessage] = useState(defaultMessage);
  const [reportAttached, setReportAttached] = useState(false);
  const v = state.values ?? {};

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(TOOL_REPORT_STORAGE_KEY);
      if (!raw) return;
      const payload = JSON.parse(raw) as Partial<ToolReportPayload>;
      if (
        payload.version !== TOOL_REPORT_VERSION ||
        typeof payload.createdAt !== "number" ||
        Date.now() - payload.createdAt > TOOL_REPORT_TTL_MS ||
        typeof payload.subject !== "string" ||
        typeof payload.report !== "string"
      ) {
        sessionStorage.removeItem(TOOL_REPORT_STORAGE_KEY);
        return;
      }

      const report = payload.report.slice(0, TOOL_REPORT_MAX_LENGTH);
      const attached = [
        defaultMessage.trim(),
        `Rapport de l’outil — ${payload.subject}`,
        report,
      ].filter(Boolean).join("\n\n");
      setMessage(attached);
      setReportAttached(true);
    } catch {
      // Certains navigateurs peuvent désactiver sessionStorage ; le formulaire reste utilisable.
    }
  }, [defaultMessage]);

  useEffect(() => {
    if (state.values?.message !== undefined) setMessage(state.values.message);
  }, [state.values?.message]);

  useEffect(() => {
    if (state.ok) sessionStorage.removeItem(TOOL_REPORT_STORAGE_KEY);
  }, [state.ok]);

  if (state.ok) return <div className="alert alert-ok" role="status">{state.message}</div>;
  return (
    <form action={action} className="form-grid" noValidate>
      <label className="field">Nom<input className="input" name="name" autoComplete="name" required defaultValue={v.name} /></label>
      <label className="field">Adresse e-mail<input className="input" type="email" name="email" autoComplete="email" required defaultValue={v.email} /></label>
      <label className="field full">Type de projet (facultatif)
        <select className="input" name="projectType" defaultValue={v.projectType ?? ""}><option value="">Je ne sais pas encore</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      {fromTool && !reportAttached ? <p className="muted small full" role="status">Le rapport de l’outil sera joint automatiquement à votre demande. Vous pouvez le modifier avant l’envoi.</p> : null}
      {reportAttached ? <p className="muted small full" role="status">Le rapport de l’outil a été joint automatiquement à votre demande. Vous pouvez le modifier avant l’envoi.</p> : null}
      <label className="field full">Votre besoin<textarea className="input" name="message" value={message} onChange={(e) => setMessage(e.target.value)} required minLength={12} maxLength={4000} placeholder="Décrivez la situation, ce que vous observez et ce que cela vous coûte." /></label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <Turnstile className="full" resetKey={state} />
      <label className="full check">
        <input type="checkbox" name="consent" required defaultChecked={v.consent === "on"} />
        <span>J'accepte que mes informations soient utilisées pour répondre à ma demande, conformément à la <a href="/confidentialite">politique de confidentialité</a>.</span>
      </label>
      <div className="full">
        <button className="btn btn-primary" disabled={pending}>{pending ? "Envoi en cours…" : "Envoyer ma demande"}</button>
        {state.message ? <p role="alert" className="alert alert-err" style={{ marginTop: "1rem" }}>{state.message}</p> : null}
      </div>
    </form>
  );
}
