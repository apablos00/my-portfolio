import Image from "next/image";

type Chapter = {
  src: string;
  alt: string;
  label: string;
  caption: string;
  /** Where a tall photo keeps its subject once cropped. */
  focus?: string;
};

const opening: Chapter = {
  src: "/story/childhood.jpeg",
  alt: "Spain, childhood",
  label: "Spain, childhood",
  caption: "I was always taking things apart just to see how they worked.",
};

const chapters: Chapter[] = [
  {
    src: "/story/madrid-uni.jpeg",
    alt: "Madrid, university",
    label: "Madrid, 2018–22",
    caption: "I studied Computer Engineering at UC3M.",
  },
  {
    src: "/story/ntnu-17may.jpeg",
    alt: "Trondheim, Norway",
    label: "Trondheim, 2021–22",
    caption: "I did my Erasmus at NTNU. It was the year that changed everything for me.",
    focus: "50% 42%",
  },
  {
    src: "/story/spain-coast.jpeg",
    alt: "Madrid, MSc & consulting",
    label: "Madrid, 2022–25",
    caption: "I finished my Master’s in Applied AI, then spent 18 months as a data consultant.",
  },
  {
    src: "/story/oslo-now.jpeg",
    alt: "Oslo, now",
    label: "Oslo, now",
    caption: "I’m doing my Master’s in Entrepreneurship at UiO now. Building, for real.",
    focus: "50% 62%",
  },
];

function Photo({ chapter, className, sizes }: { chapter: Chapter; className: string; sizes: string }) {
  return (
    <figure>
      <div className={`story-photo ${className}`}>
        <Image src={chapter.src} alt={chapter.alt} fill sizes={sizes} style={{ objectPosition: chapter.focus }} />
      </div>
      <figcaption>
        <span className="label">{chapter.label}</span>
        <p>{chapter.caption}</p>
      </figcaption>
    </figure>
  );
}

export default function Background() {
  return (
    <section id="background" data-tone="white" className="section story">
      <div className="shell">
        <div className="story-lead">
          <div>
            <h2>An ambitious child, passionate about technology and discovery.</h2>
            <p className="lead mt-6 max-w-[28rem]">
              I’ve narrowed my story down to five chapters and five photos, the short version of a longer one.
            </p>
          </div>
          <Photo chapter={opening} className="aspect-[3/2]" sizes="(max-width: 960px) 92vw, 740px" />
        </div>
        <div className="story-rest">
          {chapters.map((chapter) => (
            <Photo key={chapter.src} chapter={chapter} className="aspect-[3/4]" sizes="(max-width: 960px) 46vw, 300px" />
          ))}
        </div>
      </div>
    </section>
  );
}
