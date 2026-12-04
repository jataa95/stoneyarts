"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { categories, categoryLabel, full, isTall, isWide, thumb, works, type Category } from "@/lib/works";

export default function Gallery() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [open, setOpen] = useState<number | null>(null); // index into `shown`
  const boxRef = useRef<HTMLDivElement>(null);

  const shown = useMemo(() => (filter === "all" ? works : works.filter((w) => w.category === filter)), [filter]);
  const count = (id: Category | "all") => (id === "all" ? works.length : works.filter((w) => w.category === id).length);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (open === null) return;
    document.documentElement.classList.add("locked");
    boxRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const w = open === null ? null : shown[open];
  const cover = w?.images[0];

  return (
    <>
      <div className="filters" role="toolbar" aria-label="Filter works">
        {categories.map((c) => (
          <button key={c.id} className={`chip${filter === c.id ? " is-active" : ""}`} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.label} <sup>{count(c.id)}</sup>
          </button>
        ))}
      </div>

      <ul className="grid" key={filter}>
        {shown.map((work, n) => {
          const img = work.images[0];
          return (
            <li
              key={work.slug}
              className={`card${isWide(img) ? " card--wide" : isTall(img) ? " card--tall" : ""}`}
              style={{ "--accent": work.accent, "--on": work.on, "--n": n } as React.CSSProperties}
            >
              <button className="card__frame" aria-label={`Open ${work.title} larger`} onClick={() => setOpen(n)}>
                <Image src={thumb(img.file)} alt={img.alt} width={img.w} height={img.h} loading="lazy" sizes="(max-width: 700px) 90vw, 33vw" />
                <span className="card__zoom" aria-hidden="true">View</span>
              </button>
              <div className="card__meta">
                <a className="card__title" href={`/works/${work.slug}`}>{work.title}</a>
                <span>{work.medium}</span>
              </div>
            </li>
          );
        })}
      </ul>

      {w && cover && (
        <div
          ref={boxRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={w.title}
          tabIndex={-1}
          style={{ "--accent": w.accent } as React.CSSProperties}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <button className="lightbox__close" onClick={close}>Close ✕</button>
          <button className="lightbox__nav lightbox__nav--prev" aria-label="Previous work" onClick={() => step(-1)}>←</button>
          <button className="lightbox__nav lightbox__nav--next" aria-label="Next work" onClick={() => step(1)}>→</button>
          <figure className="lightbox__fig">
            <div className="lightbox__img" key={w.slug}>
              <Image src={full(cover.file)} alt={cover.alt} width={cover.w} height={cover.h} sizes="60vw" />
            </div>
            <figcaption className="lightbox__cap">
              <span className="lightbox__count">
                {String(open! + 1).padStart(2, "0")} / {String(shown.length).padStart(2, "0")}
              </span>
              <h3>{w.title}</h3>
              <p>
                {categoryLabel[w.category]} · {w.medium}
                {w.images.length > 1 ? ` · ${w.images.length} views` : ""}
              </p>
              <p className="lightbox__story">{w.blurb}</p>
              <div className="lightbox__actions">
                <a className="btn btn--ink btn--sm" href={`/?work=${w.slug}#enquire`} onClick={close}>Enquire</a>
                <a className="btn btn--ghost btn--sm" href={`/works/${w.slug}`}>Full story</a>
              </div>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
