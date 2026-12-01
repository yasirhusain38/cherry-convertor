import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { auditInventory, type AuditRow, type IndexClass } from "../src/lib/index-policy";

const gscPath = process.argv[2];
const discovered = new Set<string>();
if (gscPath && existsSync(gscPath)) {
  const text = readFileSync(gscPath, "utf8");
  for (const line of text.split(/\r?\n/).slice(1)) {
    const url = line.split(",")[0]?.replaceAll('"', "").trim();
    if (url?.startsWith("http")) discovered.add(url);
  }
}

const rows = auditInventory().map((row) => ({
  ...row,
  gscDiscoveredNotIndexed: discovered.has(row.url) ? "yes" : "no",
}));

function cell(value: unknown): string {
  const text = String(value ?? "");
  if (/[",\r\n]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}

const headers: Array<keyof (AuditRow & { gscDiscoveredNotIndexed: string })> = [
  "url",
  "pageType",
  "httpStatus",
  "indexable",
  "robots",
  "xRobotsTag",
  "canonical",
  "title",
  "h1",
  "metaDescription",
  "inlinks",
  "sitemap",
  "orphan",
  "indexClass",
  "similarity",
  "action",
  "gscDiscoveredNotIndexed",
];

const csv = [headers.join(","), ...rows.map((row) => headers.map((key) => cell(row[key])).join(","))].join("\r\n");
mkdirSync("reports", { recursive: true });
writeFileSync("reports/seo-audit.csv", csv);
writeFileSync(
  "reports/seo-audit.json",
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      note: "HTTP status is 200 for generated routes. Redirects in next.config.ts are not pages and are not listed. lastmod is omitted from the sitemap on purpose.",
      summary: summarize(rows),
    },
    null,
    2,
  ),
);

const summary = summarize(rows);
console.log(JSON.stringify(summary, null, 2));

function summarize(list: Array<AuditRow & { gscDiscoveredNotIndexed: string }>) {
  const byClass: Record<IndexClass, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const row of list) byClass[row.indexClass] += 1;
  return {
    urls: list.length,
    sitemap: list.filter((row) => row.sitemap).length,
    indexable: list.filter((row) => row.indexable).length,
    orphans: list.filter((row) => row.orphan).length,
    duplicateTitles: list.filter((row) => row.similarity.includes("duplicate-title")).length,
    gscDiscoveredMatched: list.filter((row) => row.gscDiscoveredNotIndexed === "yes").length,
    gscDiscoveredStillInSitemap: list.filter((row) => row.gscDiscoveredNotIndexed === "yes" && row.sitemap).length,
    byClass,
  };
}
