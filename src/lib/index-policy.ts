import { COUNTRIES } from "@/data/countries";
import { FINANCE_TOOLS } from "@/data/finance-tools";
import { WORLD_FINANCE_TOOLS } from "@/data/finance-world";
import { REGIONS } from "@/data/regions";
import { EXTRA_COUNTRIES, EXTRA_PHOTO_TOOLS } from "@/data/world-extra";
import { absoluteUrl } from "@/lib/site";
import { CATEGORIES, TOOLS } from "@/lib/tools";
import { photoToolsForCountry, bankingToolsForCountry, supportingToolsForCountry } from "@/lib/country-tools";

export type IndexClass = "A" | "B" | "C" | "D" | "E";

export type AuditRow = {
  url: string;
  path: string;
  pageType: string;
  httpStatus: number;
  indexable: boolean;
  robots: string;
  xRobotsTag: string;
  canonical: string;
  title: string;
  h1: string;
  metaDescription: string;
  inlinks: number;
  sitemap: boolean;
  orphan: boolean;
  indexClass: IndexClass;
  similarity: string;
  action: string;
};

const EXTRA_COUNTRY = new Set(EXTRA_COUNTRIES.map((country) => country.slug));
const EXTRA_TOOL = new Set(EXTRA_PHOTO_TOOLS.map((tool) => tool.slug));
const WORLD_FINANCE = new Set(WORLD_FINANCE_TOOLS.map((tool) => tool.slug));

const STATIC: Array<{ path: string; title: string; h1: string; description: string; indexClass: IndexClass }> = [
  {
    path: "/",
    title: "Cherry Converter — Free image tools, processed in your browser",
    h1: "Free image tools. 100% Privacy.",
    description:
      "Compress images, merge PDFs, run OCR, generate QR codes, and prepare Indian document photos entirely in your browser.",
    indexClass: "A",
  },
  {
    path: "/tools",
    title: "All Tools",
    h1: "All tools",
    description: "Browse every Cherry Converter tool: compress, PDF, OCR, and document photo makers.",
    indexClass: "A",
  },
  {
    path: "/finance",
    title: "Finance Calculators by Country",
    h1: "Calculators by country",
    description: "EMI, tax, GST/VAT, mortgage, and take-home calculators. Tax slabs are estimates.",
    indexClass: "A",
  },
  {
    path: "/countries",
    title: "Document Photo Tools by Country",
    h1: "Tools by country",
    description: "Passport, visa, and ID photo tools by country.",
    indexClass: "A",
  },
  {
    path: "/regions",
    title: "Document Photo Tools by Region",
    h1: "Tools by region",
    description: "Country hubs grouped by region.",
    indexClass: "A",
  },
  {
    path: "/passport-photo-sizes",
    title: "Passport photo sizes",
    h1: "Passport photo sizes",
    description: "Passport photo size hub.",
    indexClass: "B",
  },
  {
    path: "/visa-photo-sizes",
    title: "Visa photo sizes",
    h1: "Visa photo sizes",
    description: "Visa photo size hub.",
    indexClass: "B",
  },
  {
    path: "/id-photo-sizes",
    title: "ID photo sizes",
    h1: "ID photo sizes",
    description: "ID photo size hub.",
    indexClass: "B",
  },
  {
    path: "/exam-photo-sizes",
    title: "Exam photo sizes",
    h1: "Exam photo sizes",
    description: "Exam photo size hub.",
    indexClass: "B",
  },
  {
    path: "/indian-government-document-sizes-2026",
    title: "Indian government document sizes",
    h1: "Indian government document sizes",
    description: "Indian form photo and PDF size hub.",
    indexClass: "B",
  },
  {
    path: "/about",
    title: "About",
    h1: "About",
    description: "About Cherry Converter.",
    indexClass: "B",
  },
  {
    path: "/contact",
    title: "Contact",
    h1: "Contact",
    description: "Contact Cherry Converter.",
    indexClass: "B",
  },
  {
    path: "/privacy",
    title: "Privacy",
    h1: "Privacy",
    description: "Privacy policy.",
    indexClass: "B",
  },
  {
    path: "/blog",
    title: "Journal",
    h1: "Notes from the studio",
    description: "Short notes that point at existing tools.",
    indexClass: "B",
  },
  {
    path: "/search",
    title: "Search",
    h1: "Find a tool",
    description: "Internal site search.",
    indexClass: "E",
  },
];

function categoryHref(category: string): string {
  return `/tools#${category}`;
}

function classifyTool(slug: string, category: string): { indexClass: IndexClass; similarity: string; action: string } {
  if (EXTRA_TOOL.has(slug)) {
    return {
      indexClass: "C",
      similarity: "icao-passport-clone",
      action: "Keep the working crop. Omit from the sitemap until the millimetres or KB are verified for that country. Do not noindex.",
    };
  }
  if (category === "utilities") {
    return {
      indexClass: "B",
      similarity: "utility",
      action: "Indexable. Low search value. Leave linked from /tools.",
    };
  }
  if (category === "documents" || category === "pdf" || category === "compress") {
    return {
      indexClass: "A",
      similarity: "unique-tool",
      action: "Keep in the sitemap.",
    };
  }
  return { indexClass: "B", similarity: "unique-tool", action: "Keep in the sitemap." };
}

function classifyFinance(slug: string): { indexClass: IndexClass; similarity: string; action: string } {
  if (WORLD_FINANCE.has(slug)) {
    return {
      indexClass: "D",
      similarity: "country-formula-clone",
      action:
        "Same formula with a country name swapped, slabs labelled as estimates. Leave the page up and linked from /finance. Omit from the sitemap so crawl budget hits hand-built calculators first. Do not noindex.",
    };
  }
  return { indexClass: "A", similarity: "hand-built-calculator", action: "Keep in the sitemap." };
}

function classifyCountry(slug: string): { indexClass: IndexClass; similarity: string; action: string } {
  if (EXTRA_COUNTRY.has(slug)) {
    return {
      indexClass: "C",
      similarity: "icao-country-hub",
      action:
        "Hub only repeats a common 35×45 mm window. Linked from its region. Omit from the sitemap. Do not noindex.",
    };
  }
  const photos = photoToolsForCountry(slug);
  if (!photos.length) {
    return {
      indexClass: "C",
      similarity: "hub-without-photo-tool",
      action: "No photo tool attached. Linked from its region. Omit from the sitemap. Do not noindex.",
    };
  }
  return {
    indexClass: "B",
    similarity: "named-country-hub",
    action: "Has at least one non-clone photo tool or a hand-written hub. Keep in the sitemap.",
  };
}

export function auditInventory(): AuditRow[] {
  const drafts: Array<Omit<AuditRow, "inlinks" | "orphan" | "sitemap" | "url" | "canonical" | "httpStatus" | "robots" | "xRobotsTag" | "indexable"> & {
    indexable: boolean;
  }> = [];

  for (const page of STATIC) {
    drafts.push({
      path: page.path,
      pageType: "static",
      indexable: page.indexClass !== "E",
      title: page.title,
      h1: page.h1,
      metaDescription: page.description,
      indexClass: page.indexClass,
      similarity: page.indexClass === "E" ? "internal-search" : "hub",
      action:
        page.indexClass === "E"
          ? "noindex, follow. Canonical stays /search so ?q= variants do not become their own URLs. Omit from the sitemap."
          : "Keep in the sitemap.",
    });
  }

  for (const tool of TOOLS) {
    const judged = classifyTool(tool.slug, tool.category);
    drafts.push({
      path: `/tools/${tool.slug}`,
      pageType: "tool",
      indexable: true,
      title: tool.metaTitle,
      h1: tool.h1,
      metaDescription: tool.metaDescription,
      ...judged,
    });
  }

  for (const tool of FINANCE_TOOLS) {
    const judged = classifyFinance(tool.slug);
    drafts.push({
      path: `/finance/${tool.slug}`,
      pageType: "finance",
      indexable: true,
      title: tool.metaTitle,
      h1: tool.h1,
      metaDescription: tool.metaDescription,
      ...judged,
    });
  }

  for (const country of COUNTRIES) {
    const judged = classifyCountry(country.slug);
    drafts.push({
      path: `/countries/${country.slug}`,
      pageType: "country",
      indexable: true,
      title: `${country.name} Document Photo Tools Free`,
      h1: `${country.name} document tools`,
      metaDescription: country.blurb,
      ...judged,
    });
  }

  for (const region of REGIONS) {
    drafts.push({
      path: `/regions/${region.slug}`,
      pageType: "region",
      indexable: true,
      title: `${region.name} Document Photo Tools Free`,
      h1: region.name,
      metaDescription: region.blurb,
      indexClass: "A",
      similarity: "region-hub",
      action: "Keep in the sitemap. Links every country in the region.",
    });
  }

  const seen = new Set<string>();
  const unique = drafts.filter((row) => {
    if (seen.has(row.path)) return false;
    seen.add(row.path);
    return true;
  });

  const inSitemap = new Set(unique.filter((row) => row.indexable && row.indexClass !== "C" && row.indexClass !== "D" && row.indexClass !== "E").map((row) => row.path));
  const inlinks = countInlinks();

  const titleCount = new Map<string, number>();
  for (const row of unique) titleCount.set(row.title, (titleCount.get(row.title) ?? 0) + 1);

  return unique.map((row) => {
    const links = inlinks.get(row.path) ?? 0;
    const dupTitle = (titleCount.get(row.title) ?? 0) > 1;
    return {
      ...row,
      url: absoluteUrl(row.path === "/" ? "/" : row.path),
      httpStatus: 200,
      robots: row.indexable ? "index, follow" : "noindex, follow",
      xRobotsTag: "",
      canonical: absoluteUrl(row.path === "/" ? "/" : row.path),
      inlinks: links,
      sitemap: inSitemap.has(row.path),
      orphan: links === 0,
      similarity: dupTitle ? `${row.similarity}; duplicate-title` : row.similarity,
    };
  });
}

export function sitemapPaths(): string[] {
  return auditInventory()
    .filter((row) => row.sitemap)
    .map((row) => row.path);
}

function countInlinks(): Map<string, number> {
  const counts = new Map<string, number>();
  const add = (path: string) => {
    if (!path.startsWith("/")) return;
    counts.set(path, (counts.get(path) ?? 0) + 1);
  };

  const always = [
    "/",
    "/tools",
    "/finance",
    "/countries",
    "/regions",
    "/about",
    "/privacy",
    "/contact",
    "/blog",
    "/search",
    "/passport-photo-sizes",
    "/visa-photo-sizes",
    "/id-photo-sizes",
    "/exam-photo-sizes",
    "/indian-government-document-sizes-2026",
    "/tools/heic-to-jpg",
    "/tools/compress-image",
    "/tools/jpg-to-pdf",
    "/tools/resize-image-to-50kb",
    "/tools/passport-photo-maker",
    "/tools/pdf-merger",
    "/tools/compress-pdf-to-2mb",
    "/tools/us-passport-photo",
    "/tools/uk-passport-photo",
    "/finance/currency-converter",
    "/finance/loan-emi-calculator",
  ];
  for (const path of always) add(path);

  for (const category of CATEGORIES) add(categoryHref(category.id));

  for (const tool of TOOLS) {
    add(`/tools/${tool.slug}`);
    for (const related of tool.related) add(`/tools/${related}`);
  }
  for (const tool of FINANCE_TOOLS) {
    add(`/finance/${tool.slug}`);
    for (const related of tool.related) {
      const target = FINANCE_TOOLS.some((item) => item.slug === related) ? `/finance/${related}` : `/tools/${related}`;
      add(target);
    }
  }
  for (const country of COUNTRIES) {
    add(`/countries/${country.slug}`);
    for (const tool of photoToolsForCountry(country.slug)) add(`/tools/${tool.slug}`);
    for (const tool of bankingToolsForCountry(country)) add(`/tools/${tool.slug}`);
    for (const tool of supportingToolsForCountry(country)) add(`/tools/${tool.slug}`);
  }
  for (const region of REGIONS) add(`/regions/${region.slug}`);

  return counts;
}
