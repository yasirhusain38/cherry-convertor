import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageIntro } from "@/components/PageIntro";
import { ToolCard } from "@/components/ToolCard";
import { CATEGORIES, TOOLS } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Image, PDF, and photo tools",
  description:
    "Browse every Cherry Converter tool: image compression, photo sizes, PDF, and conversion. Processed in your browser.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "All tools",
    description: "Image, photo, PDF, compression, and conversion tools. Nothing is uploaded.",
    url: "/tools",
  },
};

const GROUPS = [
  { href: "/tools#compress", label: "Compression" },
  { href: "/tools#resize", label: "Image size" },
  { href: "/tools#documents", label: "Photo tools" },
  { href: "/tools#pdf", label: "PDF" },
  { href: "/tools#convert", label: "Conversion" },
  { href: "/tools#edit", label: "Image edit" },
];

export default function ToolsIndexPage() {
  return (
    <>
      <PageIntro
        kicker={`Inventory  /  ${TOOLS.length}`}
        title="All tools"
        lede="Image tools, photo specs, PDF, compression, and conversion. Each card is a real page. Files stay on this device."
      >
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tools" }]} />
        <nav aria-label="Tool categories" className="mt-8 flex flex-wrap gap-3 text-sm">
          {GROUPS.map((group) => (
            <Link
              key={group.href}
              href={group.href}
              className="rounded-full border border-[var(--line)] px-4 py-2 no-underline hover:border-brand hover:text-brand"
            >
              {group.label}
            </Link>
          ))}
          <Link href="/finance" className="rounded-full border border-[var(--line)] px-4 py-2 no-underline hover:border-brand hover:text-brand">
            Finance
          </Link>
          <Link href="/countries" className="rounded-full border border-[var(--line)] px-4 py-2 no-underline hover:border-brand hover:text-brand">
            Countries
          </Link>
        </nav>
      </PageIntro>
      {CATEGORIES.map((item) => {
        const tools = TOOLS.filter((tool) => tool.category === item.id);
        if (!tools.length) return null;
        return (
          <section key={item.id} id={item.id} className="container-page scroll-mt-24 py-14">
            <p className="label">{item.label}</p>
            <h2 className="mt-2 text-3xl tracking-tight">{item.description}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool, index) => (
                <ToolCard key={tool.slug} tool={tool} index={index} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
