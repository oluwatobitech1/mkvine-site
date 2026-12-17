import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { getMainImage } from "@/lib/project-images";
import { CtaBand, PageHero, Section, wrap } from "@/components/sections/ui";
import { TitleCover } from "@/components/sections/TitleCover";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const find = (slug: string) => projects.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = find((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

// The one picture for a project; without one, a designed title cover shows.
function MainImage({ src, title, noun }: { src?: string; title: string; noun: string }) {
  if (src) {
    return (
      <figure className="overflow-hidden rounded-xl border border-line bg-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${title} ${noun} preview`} className="mx-auto max-h-[80vh] w-full object-contain" />
      </figure>
    );
  }
  return <TitleCover title={title} eyebrow={noun === "website" ? "Website" : "Brand identity"} ratio="aspect-[16/9]" large className="rounded-xl border border-line" />;
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  if (!p) notFound();
  const isBranding = p.category === "Branding";
  const noun = isBranding ? "brand identity" : "website";
  const img = p.image ?? getMainImage(p.slug);

  const facts: [string, string | undefined][] = [
    ["Client", p.client],
    ["Sector", p.sector],
    ["Role", p.role],
    ["Category", p.category],
    ...(isBranding ? [] : ([["Delivered", p.servicesDelivered?.join(", ")]] as [string, string | undefined][])),
  ];
  const blocks: [string, string | undefined][] = [["Objective", p.objective], ["Challenge", p.challenge], ["Solution", p.solution]];

  return (
    <>
      <PageHero title={p.title} intro={p.summary} />
      <div className={`${wrap} pt-10`}>
        <MainImage src={img} title={p.title} noun={noun} />
      </div>
      <Section>
        {p.concept && <p className="mb-6 rounded-md border border-line bg-card px-4 py-3 text-sm text-muted">This is a concept project, not a commissioned client project.</p>}
        <div className="mb-10 flex flex-wrap gap-x-12 gap-y-4 border-y border-line py-6">
          {facts.filter(([, v]) => v).map(([k, v]) => (
            <dl key={k}><dt className="text-sm text-muted">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></dl>
          ))}
          {(p.url || p.files) && (
            <div className="flex flex-wrap gap-3 sm:ml-auto sm:self-center">
              {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-1">Visit live site <ArrowUpRight size={16} aria-hidden /></a>}
              {p.files && <a href={p.files} target="_blank" rel="noopener noreferrer" className={`${p.url ? "btn-ghost" : "btn-primary"} inline-flex items-center gap-1`}>View project files <ArrowUpRight size={16} aria-hidden /></a>}
            </div>
          )}
        </div>
        <div className="max-w-2xl space-y-8">
          {blocks.filter(([, v]) => v).map(([h, v]) => (
            <div key={h}><h2 className="font-display text-xl font-bold">{h}</h2><p className="mt-2 text-muted">{v}</p></div>
          ))}
          {isBranding && p.servicesDelivered && p.servicesDelivered.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-bold">What was covered</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">{p.servicesDelivered.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          )}
          {p.outcomes && p.outcomes.length > 0 && (
            <div><h2 className="font-display text-xl font-bold">Outcomes</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-muted">{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul></div>
          )}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
