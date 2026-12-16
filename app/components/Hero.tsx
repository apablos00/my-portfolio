import Image from "next/image";

export default function Hero() {
  return (
    <section id="top">
      <div data-tone="split" className="hero">
        <div className="shell hero-grid">
          <h1>
            <span>Startup founder.</span> <span>AI product builder.</span>
          </h1>
          <p className="hero-first">
            Founding EksamenBoost, leading go‑to‑market at Juridex, a master’s in entrepreneurship and innovation management, and 18 months of consulting taught me technology means nothing without the business behind it.
          </p>
          <div className="hero-second">
            <p>I’m now studying at that intersection, and looking for roles that sit there too.</p>
            <a href="#contact" className="button">Get in touch</a>
          </div>
          <div className="hero-portrait">
            <Image
              src="/story/intro.jpeg"
              alt="Alejandro Pablos"
              fill
              preload
              sizes="416px"
            />
          </div>
        </div>
      </div>
      <div data-tone="white" className="statement">
        <div className="shell">
          <p>
            Versatile is how I’d describe myself. One day I’m helping the team fix a merge conflict in GitHub. The next day, I’m working on the Business Model Canvas for a new product.
          </p>
        </div>
      </div>
    </section>
  );
}
