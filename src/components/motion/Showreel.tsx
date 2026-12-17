// Home-page showreel: a 3D laptop (built in CSS) whose screen steps through real projects as the visitor scrolls.
// Markup only; the scroll choreography lives in public/mkv/experience.js and the styles in src/app/experience.css.
const drive = (id: string, w = 1200) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;

type Float = { src: string; alt: string; shape: "sq" | "tall" | "wide"; x: number; y: number; r: number };
type Reel = { key: string; name: string; cat: string; line: string; screen: string; tint: string; fx: string; floats: Float[] };

export const reel: Reel[] = [
  {
    key: "sunvia", name: "Sunvia", cat: "Brand identity", line: "Solar energy, made warm and human.", screen: drive("1aoOexiS73idF6D_6B_k2vlrDkDBEQ9xy"), tint: "#1f7a4a", fx: "fade",
    floats: [
      { src: drive("12sfxO6G3x8OxFtlpXfEuSj6WifLYbCif", 700), alt: "Sunvia brand introduction page", shape: "sq", x: -360, y: -150, r: -7 },
      { src: drive("1liNUtjuZ1aBVCBWyA8ejpWmg7OKmdfgM", 700), alt: "Sunvia logo application", shape: "sq", x: 380, y: 120, r: 6 },
    ],
  },
  {
    key: "uru", name: "URU Collective", cat: "Brand system", line: "Prestige in motion for a creative production studio.", screen: drive("17i_uKOVdBmwuwEbE-NgG8ojy-bLWZhLA"), tint: "#8a1c24", fx: "wipe-left",
    floats: [
      { src: drive("13cyV2QqFnde1xXcwrMzXRf6aCuEnKCIG", 700), alt: "URU Collective social media template", shape: "tall", x: -380, y: 40, r: -5 },
      { src: drive("1rfmK2MetaluuQqQLmimXMeTe86lmz2iq", 700), alt: "URU Collective tote bag mockup", shape: "wide", x: 330, y: -190, r: 4 },
    ],
  },
  {
    key: "lsg", name: "LSG", cat: "Brand identity", line: "A premium cleaning brand with a confident yellow.", screen: drive("1NCzPZdMnKWvykjC32YCZj2FXNfuhVCmi"), tint: "#b39012", fx: "slide-up",
    floats: [
      { src: drive("1pA5Q8ipxvhWxwGcncu6NQLC2lJJdbyaA", 700), alt: "LSG cleaning service flyer", shape: "tall", x: 390, y: 30, r: 7 },
      { src: drive("16UvCmP7n46-f4__IP_qQIGI0nRE9t5Qg", 700), alt: "LSG branded T-shirt mockup", shape: "tall", x: -370, y: -110, r: -4 },
    ],
  },
  {
    key: "wow", name: "Well of Wealth", cat: "Brand identity", line: "Faith, craft and a luxury gold palette.", screen: drive("1jWffJTg9dSmhf6upzEmbR787C2FaQhus"), tint: "#9a7421", fx: "iris",
    floats: [
      { src: drive("1fFqmH5CDDI6l8XJnTTg6bgo0eDPfxSsK", 700), alt: "Well of Wealth colour palette", shape: "wide", x: -340, y: 170, r: -3 },
      { src: drive("1xJzlFCU7xRu5BtJf1BgtUrK0gZnhVLLv", 700), alt: "Well of Wealth brand application", shape: "wide", x: 350, y: -170, r: 5 },
    ],
  },
  {
    key: "omco", name: "OMCO Hub", cat: "Visual identity & guidelines", line: "A dark violet system built for consistency.", screen: drive("1H7VJ0o0FyV6BqQ1sn8BwN3ED3nPMNWDE"), tint: "#4b1fb8", fx: "wipe-up",
    floats: [
      { src: drive("1x11ZsNzqTR32RRUSNFOd9-BLqN3kCZ2t", 700), alt: "OMCO Hub business card mockup", shape: "tall", x: -380, y: -60, r: -6 },
      { src: drive("11lj0jaAmXvq678Az6iAe1xrlnplCCgT3", 700), alt: "OMCO Hub colour system", shape: "tall", x: 380, y: 90, r: 5 },
    ],
  },
  { key: "emyjay", name: "Emyjay", cat: "E-commerce website", line: "An online shop for personal care, shipped worldwide.", screen: "/work/emyjay-personal-care/main.png", tint: "#0f6b5a", fx: "slide-right", floats: [] },
];

const keyRows = [15, 14, 13, 12, 9];
const pad = (n: number) => String(n).padStart(2, "0");

export function Showreel({ logo }: { logo?: string }) {
  const mark = logo ?? "/brand/logo.png";
  return (
    <section className="mkx-stage" aria-label="Portfolio showreel" id="showreel">
      <div className="mkx-sticky">
        <div className="mkx-bg" aria-hidden="true"><span className="mkx-bg-glow" /><span className="mkx-bg-tint" /><span className="mkx-bg-floor" /></div>
        <div className="mkx-scene">
          <div className="mkx-rig">
            <div className="mkx-base">
              <div className="mkx-deck">
                <span className="mkx-grille mkx-grille-l" />
                <div className="mkx-keys">{keyRows.map((n, r) => <div key={r} className="mkx-krow">{Array.from({ length: n }, (_, i) => <i key={i} />)}</div>)}</div>
                <span className="mkx-grille mkx-grille-r" />
                <span className="mkx-pad" />
              </div>
              <div className="mkx-front" />
              <div className="mkx-shadow" />
            </div>
            <div className="mkx-lid">
              <div className="mkx-lid-front">
                <span className="mkx-cam" />
                <div className="mkx-screen">
                  <div className="mkx-scr mkx-scr-home" data-i="0">
                    <div className="mkx-mini-bar">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="mkx-mini-logo" src={mark} alt="" />
                      <span className="mkx-mini-nav" /><span className="mkx-mini-cta" />
                    </div>
                    <div className="mkx-mini-hero">
                      <p className="mkx-mini-h">Building Brands.</p>
                      <p className="mkx-mini-h mkx-mini-blue">Engineering Digital Experiences.</p>
                      <div className="mkx-mini-btns"><span className="mkx-mini-b1" /><span className="mkx-mini-b2" /></div>
                    </div>
                    <div className="mkx-mini-cards"><span /><span /><span /></div>
                  </div>
                  {reel.map((p, i) => (
                    <div key={p.key} className="mkx-scr mkx-scr-img" data-i={i + 1} data-fx={p.fx}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.screen} alt={`${p.name}: ${p.cat.toLowerCase()}`} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                    </div>
                  ))}
                  <div className="mkx-glare" />
                  <div className="mkx-off" />
                </div>
                <span className="mkx-chin" />
              </div>
              <div className="mkx-lid-back">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="mkx-lid-logo" src={mark} alt="" />
              </div>
            </div>
          </div>
          <div className="mkx-floats">
            {reel.flatMap((p) => p.floats.map((f, k) => (
              <figure key={`${p.key}-${k}`} className={`mkx-float mkx-${f.shape}`} data-p={p.key} data-x={f.x} data-y={f.y} data-r={f.r}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
              </figure>
            )))}
          </div>
        </div>
        <div className="mkx-copy">
          <div className="mkx-cap mkx-cap-intro" data-c="intro">
            <p className="mkx-eyebrow">Showreel</p>
            <p className="mkx-title">{["Our", "work,", "on", "screen."].map((w) => <span key={w} className="mkx-word">{w}</span>)}</p>
            <p className="mkx-line">Scroll to open the laptop and step through real projects from our studio.</p>
          </div>
          {reel.map((p, i) => (
            <div key={p.key} className="mkx-cap" data-c={p.key} data-tint={p.tint}>
              <p className="mkx-eyebrow">{`${pad(i + 1)} / ${pad(reel.length)} · ${p.cat}`}</p>
              <p className="mkx-title">{p.name.split(" ").map((w) => <span key={w} className="mkx-word">{w}</span>)}</p>
              <p className="mkx-line">{p.line}</p>
            </div>
          ))}
          <div className="mkx-cap mkx-cap-outro" data-c="outro">
            <p className="mkx-eyebrow">Brand · Web · Apps · Motion</p>
            <p className="mkx-title">{"Every brand has a story worth showing.".split(" ").map((w, i) => <span key={i} className="mkx-word">{w}</span>)}</p>
            <a className="btn-primary mkx-outro-btn" href="/work">Explore our work</a>
          </div>
        </div>
        <div className="mkx-dots" aria-hidden="true">{reel.map((p) => <span key={p.key} data-d={p.key} />)}</div>
      </div>
    </section>
  );
}
