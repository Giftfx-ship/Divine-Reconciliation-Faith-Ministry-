"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

// Real page-turn book inside the program page:
// cover (flyer) -> contents -> Day 1..21 -> covenant declaration.
// Next/previous by buttons, tap on page edges, swipe, or arrow keys.
// Each page scrolls inside itself so text stays readable on a phone.
// Reduced motion: pages swap instantly with no flip.
export default function BookReader({ cover, title, subtitle, dateLabel, venue, days, covenant, programSlug }) {
  const pages = [
    { kind: "cover", label: "Cover" },
    { kind: "contents", label: "Contents" },
    ...days.map(d => ({ kind: "day", label: `Day ${d.day} of 21`, day: d })),
    { kind: "declaration", label: "Covenant Declaration" },
  ];
  const [current, setCurrent] = useState(0);
  const [leaf, setLeaf] = useState(null); // {from,to,dir,started}
  const [reduced, setReduced] = useState(false);
  const touch = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = e => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => { mq.removeEventListener?.("change", onChange); clearTimeout(timer.current); };
  }, []);

  const go = useCallback((to) => {
    if (leaf || to === current || to < 0 || to >= pages.length) return;
    if (reduced) { setCurrent(to); return; }
    const dir = to > current ? "next" : "prev";
    setLeaf({ from: current, to, dir, started: false });
    requestAnimationFrame(() => requestAnimationFrame(() =>
      setLeaf(l => (l ? { ...l, started: true } : l))));
    timer.current = setTimeout(() => { setCurrent(to); setLeaf(null); }, 720);
  }, [current, leaf, pages.length, reduced]);

  const next = useCallback(() => go(current + 1), [go, current]);
  const prev = useCallback(() => go(current - 1), [go, current]);

  useEffect(() => {
    const onKey = e => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  function onTouchStart(e) {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  }
  function onTouchEnd(e) {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) next(); else prev();
    }
  }

  function pageContent(page) {
    if (page.kind === "cover") return <div className="bookCoverPage">
      <img src={cover} alt="21 Days Fasting and Prayer flyer, book cover" width="1080" height="1421" />
      <button type="button" className="btn bookOpenBtn" onClick={next}>Open the book →</button>
    </div>;
    if (page.kind === "contents") return <div className="bookTextPage">
      <p className="kicker dark">Contents</p>
      <h3>{title}</h3>
      <p className="lead darkLead">{subtitle}</p>
      <p>{dateLabel}{venue ? ` · ${venue}` : ""}</p>
      <p>Tap a day to turn straight to it.</p>
      <div className="bookContentsList">
        {days.map(d => <button type="button" key={d.day} className="bookContentsRow" onClick={() => go(d.day + 1)}>
          <span className="lessonNum">{String(d.day).padStart(2, "0")}</span>
          <span className="lessonRowText"><b>Day {d.day}: {d.theme}</b><small>{d.date} 2027 · {d.scriptureRef}</small></span>
          <span className="lessonArrow">→</span>
        </button>)}
      </div>
    </div>;
    if (page.kind === "declaration") return <div className="bookTextPage">
      <p className="kicker dark">The End</p>
      <h3>Covenant Declaration</h3>
      <blockquote className="scriptureBlock">{covenant}</blockquote>
      <p><button type="button" className="btn outlineDark" onClick={() => go(1)}>Back to contents</button></p>
    </div>;
    const d = page.day;
    return <div className="bookTextPage">
      <p className="kicker dark">{d.date} 2027</p>
      <h3>Day {d.day}: {d.theme}</h3>
      {d.subTheme && <p className="lead darkLead">Sub-Theme: {d.subTheme}</p>}
      <blockquote className="scriptureBlock">
        {d.scriptureRef} - &ldquo;{d.scripture}&rdquo;
        {d.scripture2 && <><br /><br />{d.scripture2Ref} - &ldquo;{d.scripture2}&rdquo;</>}
      </blockquote>
      {d.items && <div className="bookItems"><h4>Items</h4><p>{d.items}</p></div>}
      <h4>Prayer Points</h4>
      <ol className="prayerList">
        {d.points.map((point, i) => <li key={i}><span>{point}</span></li>)}
      </ol>
      {d.covenant && <><h4>Covenant Declaration</h4><blockquote className="scriptureBlock">{d.covenant}</blockquote></>}
      <p><Link className="textLink" href={`/programs/${programSlug}/day-${d.day}`}>Open Day {d.day} on its own page →</Link></p>
    </div>;
  }

  // Underneath page: where we are landing (next) or still are (prev).
  const baseIndex = leaf ? (leaf.dir === "next" ? leaf.to : leaf.from) : current;
  // The turning leaf: current page flipping away (next) or target flipping in (prev).
  const leafIndex = leaf ? (leaf.dir === "next" ? leaf.from : leaf.to) : null;
  const leafClass = leaf
    ? `bookLeaf ${leaf.dir}${leaf.started ? " turning" : ""}`
    : "";

  return <div className="bookReader">
    <div className="bookStage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="bookSpine" aria-hidden="true" />
      <div className="bookPage" key={`base-${baseIndex}`}>{pageContent(pages[baseIndex])}</div>
      {leaf && <div className={leafClass} key={`leaf-${leaf.from}-${leaf.to}`} aria-hidden="true">
        <div className="bookLeafFront">{pageContent(pages[leafIndex])}</div>
        <div className="bookLeafBack" />
        <div className="bookLeafShade" />
      </div>}
      <button type="button" className="bookEdge prev" aria-label="Previous page" onClick={prev} disabled={current === 0 || !!leaf}>‹</button>
      <button type="button" className="bookEdge next" aria-label="Next page" onClick={next} disabled={current === pages.length - 1 || !!leaf}>›</button>
    </div>
    <div className="bookControls">
      <button type="button" className="btn outlineDark" onClick={prev} disabled={current === 0 || !!leaf}>← Previous</button>
      <span className="bookPageLabel" aria-live="polite">{pages[current].label}</span>
      <button type="button" className="btn" onClick={next} disabled={current === pages.length - 1 || !!leaf}>
        {current === 0 ? "Open book →" : "Next →"}
      </button>
    </div>
    <p className="bookHint">Tap the page edges, swipe, or use the buttons to turn the page. Scroll inside a page to read all of it.</p>
  </div>;
}
