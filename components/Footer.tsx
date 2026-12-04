import { navLinks, site } from "@/lib/site";
import { works } from "@/lib/works";

const selected = ["last-supper", "mask-series", "symbol-of-hope", "chainsaw-vest", "creed-denim"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <p className="footer__lede">
            Painted loud, <em>canvas to street.</em>
          </p>
          <div className="footer__cols">
            <div>
              <h3>Explore</h3>
              <ul>
                {navLinks.map((l) => (
                  <li key={l.href}><a href={l.href}>{l.label}</a></li>
                ))}
                <li><a href="/#enquire">Enquire</a></li>
                <li><a href="#top">Back to top ↑</a></li>
              </ul>
            </div>
            <div>
              <h3>Selected works</h3>
              <ul>
                {selected.map((slug) => {
                  const w = works.find((x) => x.slug === slug)!;
                  return (
                    <li key={slug}><a href={`/works/${slug}`}>{w.title}</a></li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h3>Elsewhere</h3>
              <ul>
                <li><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
                <li><a href={site.x} target="_blank" rel="noreferrer">X / Twitter</a></li>
                <li><a href={`mailto:${site.email}`}>Email</a></li>
              </ul>
            </div>
          </div>
        </div>
        <p className="footer__word" aria-hidden="true">{site.name}</p>
        <div className="footer__base">
          <span>© {new Date().getFullYear()} {site.name}. All works and images © the artist.</span>
          <span>
            Built by{" "}
            <a href="https://ojdzn.vercel.app/?ref=stoneyarts" target="_blank" rel="noreferrer">oj.dzn</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
