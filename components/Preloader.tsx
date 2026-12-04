"use client";

import { Fragment, useEffect, useRef } from "react";
import { site } from "@/lib/site";

// Colours of the bar and the sweep, picked from the work.
const COLOURS = ["#e8382c", "#f5b700", "#e04f7e", "#2d8be0", "#5fbf2e"];

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = ref.current;
    if (!el || !html.classList.contains("preloading")) {
      el?.remove();
      return;
    }

    const count = el.querySelector<HTMLElement>(".preloader__count");
    const timers: number[] = [];
    const start = performance.now();
    const MIN = 1900;
    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);

    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / MIN, 1);
      // ease out; hold at 92% until the page has loaded
      let p = 1 - Math.pow(1 - t, 3);
      if (!loaded) p = Math.min(p, 0.92);
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--c", COLOURS[Math.min(Math.floor(p * COLOURS.length), COLOURS.length - 1)]);
      if (count) count.textContent = String(Math.round(p * 100)).padStart(3, "0");
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);

    const finish = () => {
      el.classList.add("is-complete");
      timers.push(
        window.setTimeout(() => el.classList.add("is-cover"), 650),
        window.setTimeout(() => {
          html.classList.remove("preloading");
          el.classList.add("is-reveal");
          try {
            sessionStorage.setItem("sa-loaded", "1");
          } catch {}
        }, 1500),
        window.setTimeout(() => el.remove(), 2600),
      );
    };

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  const words = [
    { t: "Painted", c: false },
    { t: "loud,", c: true },
  ];
  const tail = ["canvas", "to", "street."];

  return (
    <div ref={ref} className="preloader is-loading" aria-hidden="true" style={{ "--p": 0, "--c": COLOURS[0] } as React.CSSProperties}>
      <div className="preloader__stage">
        <div className="preloader__top">
          <span>Now opening</span>
          <span>The Stoney Artz studio</span>
        </div>
        <div className="preloader__center">
          <svg className="preloader__mark" viewBox="0 0 200 200">
            <circle className="preloader__disc" cx="100" cy="100" r="96" />
            <circle className="preloader__ring" cx="100" cy="100" r="96" pathLength={1} />
            <text className="preloader__mono" x="100" y="128" textAnchor="middle" fontSize="92">SA</text>
            <path className="preloader__drip" d="M58 132 h10 v14 a5 5 0 0 1 -10 0 z M124 132 h8 v22 a4 4 0 0 1 -8 0 z" />
          </svg>
          <p className="preloader__message">
            {words.map((w, i) => (
              <Fragment key={w.t}>
                <span className="w" style={{ "--w": i } as React.CSSProperties}>
                  <span className={w.c ? "preloader__colour" : undefined}>{w.t}</span>
                </span>{" "}
              </Fragment>
            ))}
            <br />
            <em>
              {tail.map((t, i) => (
                <Fragment key={t}>
                  <span className="w" style={{ "--w": i + 2 } as React.CSSProperties}>
                    <span>{t}</span>
                  </span>{" "}
                </Fragment>
              ))}
            </em>
          </p>
        </div>
        <div className="preloader__foot">
          <span className="preloader__brand">
            {site.name} <small>{site.role}</small>
          </span>
          <span className="preloader__bar">
            {COLOURS.map((c, i) => (
              <i key={c} style={{ "--i": i, background: c } as React.CSSProperties} />
            ))}
          </span>
          <span className="preloader__count">000</span>
        </div>
      </div>
      <div className="preloader__sweep">
        {COLOURS.map((c, i) => (
          <i key={c} style={{ "--i": i, background: c } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}
