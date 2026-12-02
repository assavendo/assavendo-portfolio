"use client";
import Link from "next/link";
import { useState } from "react";
import { normalizeToolReport, TOOL_REPORT_STORAGE_KEY, TOOL_REPORT_VERSION } from "@/lib/tool-report";

/** Actions après un résultat d'outil : copier le rapport complet, l'imprimer et demander une correction avec le rapport joint automatiquement. */
export function ToolActions({
  summary,
  subject,
  cta,
  report,
}: {
  summary: string;
  subject: string;
  cta: string;
  report?: string;
}) {
  const [msg, setMsg] = useState("");
  const reportText = normalizeToolReport(report ?? summary);

  function attachReport() {
    try {
      sessionStorage.setItem(
        TOOL_REPORT_STORAGE_KEY,
        JSON.stringify({
          version: TOOL_REPORT_VERSION,
          createdAt: Date.now(),
          subject,
          report: reportText,
        }),
      );
    } catch {
      // La navigation reste possible même si le stockage local est indisponible.
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(reportText);
      setMsg("Rapport complet copié.");
    } catch {
      setMsg("Copie impossible : sélectionnez le texte manuellement.");
    }
  }

  return (
    <div className="tool-actions no-print">
      <Link
        className="btn btn-primary"
        href={`/contact?sujet=${encodeURIComponent(subject)}&source=outil`}
        onClick={attachReport}
      >
        {cta}
      </Link>
      <button type="button" className="btn btn-ghost" onClick={copy}>Copier le rapport</button>
      <button type="button" className="btn btn-ghost" onClick={() => window.print()}>Imprimer ou enregistrer en PDF</button>
      <span className="muted small" role="status">{msg}</span>
    </div>
  );
}
