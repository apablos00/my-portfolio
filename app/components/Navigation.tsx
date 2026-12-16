"use client";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Get in touch" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const bar = useRef<HTMLElement>(null);
  const [tone, setTone] = useState("split");

  useEffect(() => {
    // A section is current while it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -55% 0px" }
    );
    for (const { id } of navItems) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // The bar wears the tone of the surface passing underneath it.
    const surfaces = [...document.querySelectorAll<HTMLElement>("main [data-tone]:not(article, article *, dialog, .contact-half)")];
    let frame = 0;
    const read = () => {
      frame = 0;
      const edge = bar.current?.offsetHeight ?? 0;
      const under = surfaces.find((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return top <= edge + 1 && bottom > edge + 1;
      });
      setTone(under?.dataset.tone ?? "split");
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(read);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const links = navItems.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      className="nav-link"
      aria-current={active === id ? "true" : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {label}
    </a>
  ));

  return (
    <header ref={bar} data-tone={tone} className="nav">
      <div className="shell nav-row">
        <a href="#top" className="wordmark">Alejandro Pablos</a>
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-panel"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>
      {menuOpen && (
        <nav id="nav-panel" className="nav-panel" aria-label="Main">{links}</nav>
      )}
    </header>
  );
}
