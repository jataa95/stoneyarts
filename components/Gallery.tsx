"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { categories, full, thumb, works, type Category, type Work } from "@/lib/works";

export default function Gallery() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [active, setActive] = useState<{ work: Work; index: number } | null>(null);

  const shown = useMemo(
    () => (filter === "all" ? works : works.filter((w) => w.category === filter)),
    [filter],
  );

  const close = useCallback(() => setActive(null), []);
  const step = useCallback((d: number) => {
    setActive((a) => {
      if (!a) return a;
      const n = a.work.images.length;
      return { ...a, index: (a.index + d + n) % n };
    });
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter work">
        {categories.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={filter === c.id}
            className={`chip ${filter === c.id ? "chip-on" : ""}`}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <ul className="grid">
        {shown.map((w) => {
          const cover = w.images[0];
          return (
            <li key={w.slug} className="card">
              <button className="card-btn" onClick={() => setActive({ work: w, index: 0 })}>
                <div className="card-img">
                  <Image
                    src={thumb(cover.file)}
                    alt={cover.alt}
                    width={cover.w}
                    height={cover.h}
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    loading="lazy"
                  />
                  {w.images.length > 1 && <span className="card-count">{w.images.length} views</span>}
                </div>
                <div className="card-meta">
                  <h3>{w.title}</h3>
                  <p>{w.medium}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.work.title} onClick={close}>
          <button className="lb-close" aria-label="Close" onClick={close}>✕</button>
          <div className="lb-body" onClick={(e) => e.stopPropagation()}>
            <div className="lb-stage">
              {active.work.images.length > 1 && (
                <button className="lb-arrow lb-prev" aria-label="Previous image" onClick={() => step(-1)}>‹</button>
              )}
              <Image
                key={active.work.images[active.index].file}
                src={full(active.work.images[active.index].file)}
                alt={active.work.images[active.index].alt}
                width={active.work.images[active.index].w}
                height={active.work.images[active.index].h}
                sizes="90vw"
                className="lb-img"
              />
              {active.work.images.length > 1 && (
                <button className="lb-arrow lb-next" aria-label="Next image" onClick={() => step(1)}>›</button>
              )}
            </div>
            <aside className="lb-info">
              <p className="eyebrow">{active.work.medium}</p>
              <h3>{active.work.title}</h3>
              <p>{active.work.blurb}</p>
              {active.work.images.length > 1 && (
                <div className="lb-thumbs">
                  {active.work.images.map((img, i) => (
                    <button
                      key={img.file}
                      className={i === active.index ? "on" : ""}
                      onClick={() => setActive({ work: active.work, index: i })}
                      aria-label={`View image ${i + 1}`}
                    >
                      <Image src={thumb(img.file)} alt="" width={img.w} height={img.h} sizes="80px" />
                    </button>
                  ))}
                </div>
              )}
              <a className="btn btn-solid" href="#contact" onClick={close}>Enquire about this piece</a>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
