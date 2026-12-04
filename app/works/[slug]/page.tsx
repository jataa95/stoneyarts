import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import WorkArt from "@/components/WorkArt";
import { site } from "@/lib/site";
import { categoryLabel, full, thumb, works } from "@/lib/works";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = works.find((x) => x.slug === slug);
  if (!w) return {};
  const img = w.images[0];
  return {
    title: w.title,
    description: `${w.title} by ${site.name}. ${w.blurb}`,
    alternates: { canonical: `/works/${w.slug}` },
    openGraph: { title: `${w.title} | ${site.name}`, description: w.blurb, images: [{ url: full(img.file), width: img.w, height: img.h }] },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const i = works.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const w = works[i];
  const prev = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];
  const inCat = works.filter((x) => x.category === w.category);
  const more = (inCat.length > 1 ? inCat : works).filter((x) => x.slug !== w.slug).slice(0, 3);
  const pos = inCat.findIndex((x) => x.slug === w.slug) + 1;

  return (
    <article className="work" style={{ "--accent": w.accent, "--on": w.on } as React.CSSProperties}>
      <section className="work__stage">
        <WorkArt images={w.images} />
        <div className="work__copy">
          <a className="work__back" href="/#works">← All works</a>
          <p className="eyebrow">
            {categoryLabel[w.category]} · {String(pos).padStart(2, "0")} / {String(inCat.length).padStart(2, "0")}
          </p>
          <h1 className="work__title">{w.title}</h1>
          <dl className="specs">
            <div><dt>Category</dt><dd>{categoryLabel[w.category]}</dd></div>
            <div><dt>Medium</dt><dd>{w.medium}</dd></div>
            <div><dt>Signed</dt><dd className="sig">SA</dd></div>
          </dl>
          <div className="work__story">
            <p>{w.blurb}</p>
            <p>
              {w.category === "wearables"
                ? "Painted by hand and made once. Want something like it on your own piece? Send the idea and a photo of the garment."
                : "Ask about availability, or commission a piece built around your own story."}
            </p>
          </div>
          <div className="work__ctas">
            <a className="btn btn--ink" href={`/?work=${w.slug}#enquire`}>Enquire about this work</a>
          </div>
        </div>
      </section>

      <nav className="wrap work__pager" aria-label="More works">
        <a className="pager" href={`/works/${prev.slug}`}>
          <span>← Previous</span>
          <strong>{prev.title}</strong>
        </a>
        <a className="pager pager--next" href={`/works/${next.slug}`}>
          <span>Next →</span>
          <strong>{next.title}</strong>
        </a>
      </nav>

      <section className="wrap work__more">
        <p className="eyebrow">More {categoryLabel[w.category].toLowerCase()}</p>
        <ul>
          {more.map((m) => (
            <li key={m.slug} style={{ "--accent": m.accent } as React.CSSProperties}>
              <a href={`/works/${m.slug}`}>
                <Image src={thumb(m.images[0].file)} alt={m.images[0].alt} width={m.images[0].w} height={m.images[0].h} sizes="(max-width: 640px) 90vw, 30vw" />
                <span><strong>{m.title}</strong>{m.medium}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
