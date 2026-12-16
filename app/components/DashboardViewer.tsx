"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";

const hireViews = [
  { key: "all", label: "All hires", image: "/projects/hr-dashboard-1.webp" },
  { key: "junior", label: "Junior", image: "/projects/hr-dashboard-2.webp" },
  { key: "senior", label: "Senior", image: "/projects/hr-dashboard-3.webp" },
];

const tabs = [
  { key: "incorporaciones", label: "Incorporaciones", image: null },
  { key: "objetivo", label: "Objetivo / Incorporados", image: "/projects/hr-dashboard-4.webp" },
  { key: "exito", label: "% Éxito por UG", image: "/projects/hr-dashboard-5.webp" },
];

const HASH = "#project-hr-dashboard";

/** The button that opens the dashboard, and the dialog it opens. */
export default function DashboardViewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState(0);
  const [view, setView] = useState(0);

  const open = () => {
    if (!dialog.current?.open) dialog.current?.showModal();
  };

  // Links elsewhere on the page open the dashboard through the hash.
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === HASH) open();
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  // Clear the hash on close, so the same link works a second time.
  const onClose = () => {
    if (window.location.hash === HASH) {
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search
      );
    }
  };

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (tab + step + tabs.length) % tabs.length;
    setTab(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next].focus();
  };

  const current = tabs[tab];
  const image = current.image ?? hireViews[view].image;
  const name = current.image ? current.label : `${current.label}, ${hireViews[view].label}`;

  return (
    <>
      <button type="button" className="action" onClick={open}>Explore the dashboard</button>

      <dialog
        ref={dialog}
        data-tone="white"
        className="dash"
        aria-labelledby="dash-title"
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="mb-6 flex items-start justify-between gap-6">
          <h3 id="dash-title" className="project-title">The hiring dashboard I built for HR</h3>
          <button type="button" className="action" onClick={() => dialog.current?.close()}>Close</button>
        </div>

        <div className="dash-head">
          <div className="label">
            <p>NFQ Advisory, Data &amp; IT Consultant</p>
            <p>Power BI, DAX, Data Modeling, Stakeholder reporting</p>
          </div>
          <div className="grid gap-4">
            <p>
              While working as a Data &amp; IT Consultant at NFQ Advisory, HR came to me with a real problem: hiring data was scattered across spreadsheets, with no reliable way to see who was being hired, for which team, or whether they were on track against targets. I sat down with their internal team, mapped out what leadership actually needed to see, and built this Power BI dashboard from the ground up. It tracks hires by profile type (junior/senior), the business unit each person joined, month-by-month incorporation timelines, and targets vs. actuals by unit and year. It’s one of the projects I’m proudest of from my time in consulting.
            </p>
            <p>
              What you can click through below is an ad-hoc version I rebuilt from screenshots of the real dashboard, since the original lives inside NFQ’s systems. Some labels are still in Spanish (the team’s working language), but the story comes through regardless. Employee names are blurred throughout for confidentiality.
            </p>
          </div>
        </div>

        <div className="tabs mt-8" role="tablist" aria-label="Dashboard pages" onKeyDown={onTabKey}>
          {tabs.map((t, i) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`dash-tab-${t.key}`}
              className="tab"
              aria-selected={i === tab}
              aria-controls="dash-panel"
              tabIndex={i === tab ? 0 : -1}
              onClick={() => setTab(i)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div id="dash-panel" role="tabpanel" aria-labelledby={`dash-tab-${current.key}`}>
          <div className="shot mt-3 aspect-[1800/1027]">
            <Image
              key={image}
              src={image}
              alt={`Dashboard page: ${name}`}
              fill
              className="dash-view"
              sizes="(max-width: 1120px) 92vw, 1040px"
            />
          </div>
          {!current.image && (
            <div className="tabs mt-2" role="group" aria-label="Filter hires">
              {hireViews.map((v, i) => (
                <button
                  key={v.key}
                  type="button"
                  className="tab"
                  aria-pressed={i === view}
                  onClick={() => setView(i)}
                >
                  {v.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="label mt-4">
          Names blurred for confidentiality. Everything else is exactly as delivered to HR.
        </p>
      </dialog>
    </>
  );
}
