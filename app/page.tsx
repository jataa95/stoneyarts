import Image from "next/image";
import Gallery from "@/components/Gallery";
import Nav from "@/components/Nav";
import { site } from "@/lib/site";
import { featured, full, works } from "@/lib/works";

export default function Home() {
  const paintings = works.filter((w) => w.category === "paintings").length;
  const wearables = works.filter((w) => w.category === "wearables").length;

  return (
    <>
      <Nav />

      <header className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Painter · Wearable artist</p>
          <h1 className="hero-title">
            Stoney
            <br />
            <span className="accent">Artz</span>
          </h1>
          <p className="hero-lede">{site.description}</p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#work">View the work</a>
            <a className="btn btn-ghost" href="#commissions">Commission a piece</a>
          </div>
        </div>
        <figure className="hero-art">
          <Image
            src={full("last-supper-gallery")}
            alt="The Last Supper, Reimagined, hung in an ornate silver frame"
            width={1120}
            height={1404}
            priority
            sizes="(max-width: 900px) 100vw, 45vw"
          />
          <figcaption>
            <span>{featured.title}</span>
            <span>{featured.medium}</span>
          </figcaption>
        </figure>
      </header>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              Paintings ✦ Masks ✦ Hand-painted denim ✦ Custom vests ✦ Caps ✦ Commissions ✦&nbsp;
              Paintings ✦ Masks ✦ Hand-painted denim ✦ Custom vests ✦ Caps ✦ Commissions ✦&nbsp;
            </span>
          ))}
        </div>
      </div>

      <section className="section" id="work">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">The Work</h2>
        </div>
        <Gallery />
      </section>

      <section className="section about" id="about">
        <div className="about-art">
          <Image
            src={full("stoney-artz-vest-shoulder")}
            alt="Stoney Artz graffiti lettering painted across a denim vest"
            width={1350}
            height={1800}
            sizes="(max-width: 900px) 100vw, 40vw"
          />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About</p>
          <h2 className="section-title">Canvas to street</h2>
          <p>
            Stoney Artz paints in two directions at once. On canvas: reimagined icons, carved-mask portraits,
            dreamlike symbolic portraits and crowded city scenes full of yellow buses and hand-lettered signs.
            On fabric: jeans, vests and caps turned into one-of-one wearable pieces, painted by hand, ready to be worn.
          </p>
          <p>
            Every piece carries the <strong>SA</strong> signature, and every wearable is made once.
          </p>
          <dl className="stats">
            <div><dt>{paintings}</dt><dd>Painting series</dd></div>
            <div><dt>{wearables}</dt><dd>Wearable pieces</dd></div>
            <div><dt>1/1</dt><dd>Every custom</dd></div>
          </dl>
        </div>
      </section>

      <section className="section commissions" id="commissions">
        <div className="section-head">
          <p className="eyebrow">Commissions</p>
          <h2 className="section-title">Make it yours</h2>
        </div>
        <ol className="steps">
          <li>
            <span className="step-n">01</span>
            <h3>Tell the idea</h3>
            <p>A portrait, a scene, a character, a feeling. Send references and the piece or garment you have in mind.</p>
          </li>
          <li>
            <span className="step-n">02</span>
            <h3>Sketch &amp; agree</h3>
            <p>A first drawing to lock in the composition, colours and size before any paint goes down.</p>
          </li>
          <li>
            <span className="step-n">03</span>
            <h3>Painted by hand</h3>
            <p>Canvas or fabric, finished and sealed, then delivered or shipped to you.</p>
          </li>
        </ol>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">Contact</p>
        <h2 className="contact-title">Let&apos;s make something loud.</h2>
        <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="socials">
          <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={site.x} target="_blank" rel="noreferrer">X / Twitter</a>
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
