export const TOOL_REPORT_STORAGE_KEY = "assavendo:tool-report";
export const TOOL_REPORT_VERSION = 1;
export const TOOL_REPORT_TTL_MS = 30 * 60 * 1000;
export const TOOL_REPORT_MAX_LENGTH = 3400;

export type ToolReportPayload = {
  version: typeof TOOL_REPORT_VERSION;
  createdAt: number;
  subject: string;
  report: string;
};

export function normalizeToolReport(report: string): string {
  const clean = report.trim();
  if (clean.length <= TOOL_REPORT_MAX_LENGTH) return clean;
  return clean.slice(0, TOOL_REPORT_MAX_LENGTH - 80).trimEnd() +
    "\n\n[Rapport raccourci pour le formulaire. Le résultat complet peut être copié depuis l’outil.]";
}
