import Image from "next/image";
import EnquireForm from "@/components/EnquireForm";
import Gallery from "@/components/Gallery";
import { site } from "@/lib/site";
import { featured, full, thumb, works } from "@/lib/works";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const marquee = ["Colour", "Masks", "Denim", "Icons", "Street", "Canvas", "Chains", "Hand-painted", "One of one", "Loud"];

const faqs = [
  {
    q: "Do you take commissions?",
    a: "Yes. Paintings and wearables can both be made to order, built around your story, your character or your city. Share it in the enquiry form and the studio will come back with ideas, a size and a timeline.",
  },
  {
    q: "Can you paint my own jeans, jacket or cap?",
    a: "Yes. Send a photo of the piece and the idea you have in mind. Every custom is painted by hand, so no two are ever the same.",
  },
  {
    q: "Can I buy a work shown here?",
    a: "Availability changes as pieces find new homes. Enquire about any work and the studio will confirm whether it is available, or whether a related piece is.",
  },
  {
    q: "Do you ship?",
    a: "Delivery and shipping are arranged per work. Tell the studio where you are based and ask for a quote to your city.",
  },
  {
    q: "Can I exhibit or feature the work?",
    a: "Galleries, brands, collectors and press are welcome to get in touch about exhibitions, collaborations and features.",
  },
];

export default function Home() {
  const name = `${site.first} ${site.last}`.split("");
  const hang = [...works, ...works];
  const creed = works.find((w) => w.slug === "creed-denim")!;
  const fImg = featured.images.find((i) => i.file === "pink-mask")!;

  return (
    <>
      <section className="hero" aria-label="Introduction">
        <div className="hero__top wrap">
          <p className="hero__meta"><span>Contemporary Artist</span><span>Painter &amp; Wearable Artist</span></p>
          <p className="hero__meta hero__meta--right"><span>Paintings</span><span>Hand-painted denim</span></p>
        </div>
        <h1 className="hero__name wrap" aria-label={site.name}>
          {name.map((ch, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{ "--i": i } as React.CSSProperties}
              className={ch === " " ? "sp" : i > site.first.length ? "r" : undefined}
            >
              {ch === " " ? " " : ch}
            </span>
          ))}
        </h1>
        <div className="hero__row wrap">
          <p className="hero__lede">
            Painted loud, <em>canvas to street.</em> Reimagined icons, carved-mask portraits and crowded city scenes on canvas,
            and one-of-one jeans, vests and caps painted by hand. Every piece signed SA.
          </p>
          <div className="hero__ctas">
            <a className="btn btn--ink" href="/#works">View the works</a>
            <a className="btn btn--ghost" href="/#enquire">Collect or commission</a>
          </div>
        </div>
        <div className="hang" aria-label="A selection of works">
          <div className="hang__rail" />
          <ul className="hang__track">
            {hang.map((w, i) => {
              const img = w.images[0];
              const dup = i >= works.length;
              return (
                <li key={i} className="hang__item" aria-hidden={dup} style={{ "--accent": w.accent } as React.CSSProperties}>
                  <a href={`/works/${w.slug}`} tabIndex={dup ? -1 : undefined}>
                    <span className="hang__frame">
                      <Image src={thumb(img.file)} alt={dup ? "" : img.alt} width={img.w} height={img.h} loading={i < 6 ? "eager" : "lazy"} sizes="200px" />
                    </span>
                    <span className="hang__label">
                      <strong>{w.title}</strong>
                      <span>{w.medium}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <span key={k}>
              {marquee.map((m) => (
                <span key={m} className="marquee__word">{m}<i /></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section id="works" className="section works">
        <div className="wrap">
          <header className="head">
            <p className="reveal eyebrow" style={d(0)}><span className="n">01</span> Selected works</p>
            <h2 className="reveal h2" style={d(80)}>Loud on canvas, <em>louder on denim</em></h2>
            <p className="reveal head__lede" style={d(160)}>
              {works.length} pieces across paintings, wearables and studies. Tap any work to see it larger, read its story, or ask about it.
            </p>
          </header>
          <Gallery />
        </div>
      </section>

      <section className="feature" style={{ "--accent": featured.accent, "--on": featured.on } as React.CSSProperties} aria-labelledby="feature-title">
        <div className="wrap feature__inner">
          <div className="reveal feature__art" style={d(0)}>
            <Image
              src={full(fImg.file)}
              alt={fImg.alt}
              width={1350}
              height={1350}
              sizes="(max-width: 900px) 90vw, 45vw"
              style={{ aspectRatio: "1", objectFit: "cover", objectPosition: "50% 38%" }}
            />
          </div>
          <div className="feature__copy">
            <p className="reveal eyebrow" style={d(0)}><span className="n">02</span> A series, in focus</p>
            <h2 id="feature-title" className="reveal h2" style={d(80)}>{featured.title}</h2>
            <blockquote className="reveal feature__quote" style={d(160)}>
              Carved faces, cowrie shells and plumes, each one standing guard over its own small world.
            </blockquote>
            <p className="reveal" style={d(220)}>{featured.blurb}</p>
            <dl className="reveal specs" style={d(280)}>
              <div><dt>Pieces</dt><dd>Three canvases</dd></div>
              <div><dt>Medium</dt><dd>Painting on canvas</dd></div>
              <div><dt>Signed</dt><dd className="sig">SA</dd></div>
            </dl>
            <div className="reveal feature__ctas" style={d(320)}>
              <a className="btn btn--ink" href="/?work=commission#enquire">Commission a piece</a>
              <a className="link" href={`/works/${featured.slug}`}>See the series →</a>
            </div>
          </div>
        </div>
      </section>

      <section id="artist" className="section artist">
        <div className="wrap artist__inner">
          <div className="reveal artist__photo" style={d(0)}>
            <Image
              src={full("stoney-artz-vest-shoulder")}
              alt="Stoney Artz graffiti lettering hand-painted across the yoke of a denim vest"
              width={1350}
              height={1800}
              sizes="(max-width: 900px) 90vw, 40vw"
            />
            <span className="artist__tag">Signature · The Stoney Artz vest</span>
          </div>
          <div className="artist__copy">
            <p className="reveal eyebrow" style={d(0)}><span className="n">03</span> The artist</p>
            <h2 className="reveal h2" style={d(80)}>Canvas to street, <em>painted loud</em></h2>
            <p className="reveal lead" style={d(160)}>
              Stoney Artz is a painter and wearable artist working between the canvas and the street.
            </p>
            <p className="reveal" style={d(220)}>
              On canvas, the work moves between reimagined icons, carved-mask portraits on violet, pink and gold grounds,
              dreamlike symbolic portraits and crowded city scenes full of yellow buses, traffic lights and hand-lettered signs.
            </p>
            <p className="reveal" style={d(260)}>
              On fabric, jeans, vests and caps become one-of-one pieces: comic heroes, anime villains, storybook wolves and graffiti
              lettering, painted by hand and made to be worn.
            </p>
            <dl className="reveal specs specs--light" style={d(300)}>
              <div><dt>Practice</dt><dd>Painting &amp; wearables</dd></div>
              <div><dt>Surfaces</dt><dd>Canvas, denim, caps</dd></div>
              <div><dt>Every custom</dt><dd>One of one</dd></div>
              <div><dt>Signs as</dt><dd className="sig">SA</dd></div>
            </dl>
            <div className="reveal artist__links" style={d(340)}>
              <a className="link" href={site.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
              <a className="link" href={site.x} target="_blank" rel="noreferrer">X / Twitter ↗</a>
            </div>
          </div>
        </div>
        <div className="reveal wrap pull" style={{ "--accent": creed.accent, ...d(0) } as React.CSSProperties}>
          <p>“Wake up, fight. <em>No retreat, no surrender.</em>”</p>
          <a className="pull__cite" href={`/works/${creed.slug}`}>
            <Image src={thumb(creed.images[0].file)} alt="" width={64} height={90} />
            <span>Painted on <strong>{creed.title}</strong></span>
          </a>
        </div>
      </section>

      <section id="studio" className="section studio">
        <div className="wrap">
          <header className="head">
            <p className="reveal eyebrow" style={d(0)}><span className="n">04</span> In the studio</p>
            <h2 className="reveal h2" style={d(80)}>From a pencil line <em>to a wall of colour</em></h2>
          </header>
          <ol className="steps">
            <li className="reveal step" style={d(0)}>
              <span className="step__n">01</span>
              <h3>Line first</h3>
              <p>Every piece starts as a pencil drawing on the canvas or the fabric: the face, the pose, the lettering.</p>
            </li>
            <li className="reveal step" style={d(100)}>
              <span className="step__n">02</span>
              <h3>Colour, bold and flat</h3>
              <p>Reds, pinks, violets and danfo yellow go down in bold layers, then the black lines that make it all pop.</p>
            </li>
            <li className="reveal step" style={d(200)}>
              <span className="step__n">03</span>
              <h3>Signed SA</h3>
              <p>Signed, sealed and sent, whether it is a canvas for a wall or a pair of jeans for the street.</p>
            </li>
          </ol>
        </div>
        <div className="strip" tabIndex={0} aria-label="Studio photographs, scroll sideways">
          <figure className="strip__item">
            <Image src={full("mask-sketches")} alt="Two pencil underdrawings of mask portraits on canvas" width={1350} height={1800} sizes="400px" />
            <figcaption>Pencil underdrawings for the Mask Series, before any colour.</figcaption>
          </figure>
          <figure className="strip__item">
            <Image src={full("mask-triptych")} alt="Three finished mask paintings laid out on red earth" width={1800} height={1350} sizes="520px" />
            <figcaption>The finished Mask Series, laid out on red earth.</figcaption>
          </figure>
          <figure className="strip__item">
            <Image src={full("joker-caps")} alt="Two hand-painted caps on a newspaper backdrop" width={1350} height={1800} sizes="520px" />
            <figcaption>Joker Caps, drying on yesterday&apos;s newspaper.</figcaption>
          </figure>
          <figure className="strip__item">
            <Image src={full("vest-front")} alt="Front of a hand-painted denim vest" width={1350} height={1800} sizes="520px" />
            <figcaption>The front of the Stoney Artz vest: chains, hand lettering and small characters.</figcaption>
          </figure>
        </div>
      </section>

      <section id="on-the-wall" className="section shows">
        <div className="wrap shows__inner">
          <div className="shows__copy">
            <p className="reveal eyebrow" style={d(0)}><span className="n">05</span> On the wall</p>
            <h2 className="reveal h2" style={d(80)}>Made to <em>live on walls</em></h2>
            <ul className="shows__list">
              <li className="reveal" style={d(120)}>
                <div className="shows__row"><h3>The Last Supper, Reimagined</h3><span>Gallery</span></div>
                <p>The signature table scene, framed in ornate silver and hung like a museum piece.</p>
              </li>
              <li className="reveal" style={d(200)}>
                <div className="shows__row"><h3>Mask Series</h3><span>At home</span></div>
                <p>A single mask canvas in a white frame holds a dark living-room wall on its own.</p>
              </li>
              <li className="reveal" style={d(260)}>
                <div className="shows__row"><h3>Heart in Hands</h3><span>Framed</span></div>
                <p>Gold-trimmed black frame, warm light, and a heart that is still growing.</p>
              </li>
            </ul>
          </div>
          <div className="shows__media">
            <div className="reveal shows__gallery" style={d(0)}>
              <Image src={full("last-supper-gallery")} alt="The Last Supper, Reimagined, framed in a gallery" width={1120} height={1404} sizes="(max-width: 900px) 90vw, 35vw" />
            </div>
            <div className="reveal shows__video" style={d(120)}>
              <Image src={full("pink-mask-interior")} alt="Pink mask painting framed in white on a dark living-room wall" width={1156} height={1360} sizes="240px" />
              <span>At home</span>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section faq">
        <div className="wrap faq__inner">
          <header className="head">
            <p className="reveal eyebrow" style={d(0)}><span className="n">06</span> Collecting</p>
            <h2 className="reveal h2" style={d(80)}>Before you <em>begin</em></h2>
          </header>
          <div className="faq__list">
            {faqs.map((f, i) => (
              <details key={f.q} className="reveal qa" style={d(i * 60)}>
                <summary>
                  <span className="qa__n">{String(i + 1).padStart(2, "0")}</span>
                  {f.q}
                  <i aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" className="section enquire">
        <div className="wrap enquire__inner">
          <div className="enquire__copy">
            <p className="reveal eyebrow" style={d(0)}><span className="n">07</span> Enquire</p>
            <h2 className="reveal h2" style={d(80)}>Let&apos;s make your story <em>loud</em></h2>
            <p className="reveal" style={d(160)}>
              Collect a painting, commission a piece, or get your own jeans, jacket or cap painted. Tell the studio what you have in mind.
            </p>
            <div className="reveal enquire__direct" style={d(220)}>
              <span>Or message directly</span>
              <a href={site.instagram} target="_blank" rel="noreferrer">{site.instagramHandle} on Instagram ↗</a>
            </div>
          </div>
          <div className="reveal enquire__form" style={d(120)}>
            <EnquireForm />
          </div>
        </div>
      </section>
    </>
  );
}
