import Link from "next/link";
import { projects } from "@/content/projects";

// Art-directed "Selected projects" on the home page. Each row reveals differently (see public/mkv/experience.js).
const drive = (id: string, w = 700) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;

const rows: { slug: string; cat: string; fx: string; side: "left" | "right" | "full"; text: string; alt: string; float: { src: string; alt: string; shape: "sq" | "tall" | "wide" } }[] = [
  { slug: "uru-collective", cat: "Brand system", fx: "clip-left", side: "left", alt: "URU Collective brand system cover",
    text: "Logo and wordmarks, Familjen Grotesk typography, social media kits and merchandise for a creative production studio.",
    float: { src: drive("1rfmK2MetaluuQqQLmimXMeTe86lmz2iq"), alt: "URU Collective tote bag mockup", shape: "wide" } },
  { slug: "sunvia", cat: "Brand identity concept", fx: "zoom", side: "right", alt: "Sunvia solar brand identity design",
    text: "A solar energy identity, from logo research and construction to stationery and application mockups.",
    float: { src: drive("1liNUtjuZ1aBVCBWyA8ejpWmg7OKmdfgM"), alt: "Sunvia logo application", shape: "sq" } },
  { slug: "well-of-wealth", cat: "Brand identity", fx: "tilt", side: "full", alt: "Well of Wealth brand identity title",
    text: "A faith-based brand for books, apparel and resources, set in a luxury gold palette.",
    float: { src: drive("1fFqmH5CDDI6l8XJnTTg6bgo0eDPfxSsK"), alt: "Well of Wealth colour palette", shape: "wide" } },
  { slug: "lsg", cat: "Brand identity", fx: "wipe-up", side: "left", alt: "LSG brand mockups",
    text: "Logo, colour palette, social media designs, a flyer and apparel for a premium cleaning and maintenance company.",
    float: { src: drive("1pA5Q8ipxvhWxwGcncu6NQLC2lJJdbyaA"), alt: "LSG cleaning service flyer", shape: "tall" } },
];

export function Showcase() {
  return (
    <div className="mkx-showcase">
      {rows.map((r, i) => {
        const p = projects.find((x) => x.slug === r.slug);
        if (!p?.image) return null;
        return (
          <article key={r.slug} className={`mkx-sc-row mkx-sc-${r.side}`} data-fx={r.fx}>
            <div className="mkx-sc-media">
              <div className="mkx-sc-mask">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="mkx-sc-img" src={p.image} alt={r.alt} loading="lazy" decoding="async" />
              </div>
              <figure className={`mkx-sc-float mkx-${r.float.shape}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.float.src} alt={r.float.alt} loading="lazy" decoding="async" />
              </figure>
            </div>
            <div className="mkx-sc-body">
              <p className="mkx-sc-num">{String(i + 1).padStart(2, "0")}</p>
              <p className="mkx-sc-cat">{r.cat}</p>
              <h3 className="mkx-sc-name">{p.title}</h3>
              <p className="mkx-sc-text">{r.text}</p>
              <Link className="mkx-sc-link" href={`/work/${p.slug}`}>View project →</Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
