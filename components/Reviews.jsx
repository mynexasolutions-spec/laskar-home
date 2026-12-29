"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionHead from "./SectionHead";
import { reviews } from "@/lib/data";

export default function Reviews() {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);
  const [positions, setPositions] = useState(reviews.length - 2);
  const [paused, setPaused] = useState(false);

  // Width of one card plus the gap
  const stepWidth = () => {
    const [a, b] = track.current.children;
    return b.offsetLeft - a.offsetLeft;
  };

  // How many scroll positions exist (depends on cards visible per row)
  const measure = useCallback(() => {
    const el = track.current;
    setPositions(Math.round((el.scrollWidth - el.clientWidth) / stepWidth()) + 1);
    setCurrent(Math.round(el.scrollLeft / stepWidth()));
  }, []);

  useEffect(() => {
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [measure]);

  const go = useCallback((i) => {
    const next = (i + positions) % positions;
    track.current.scrollTo({ left: next * stepWidth(), behavior: "smooth" });
  }, [positions]);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => go(current + 1), 5000);
    return () => clearTimeout(timer);
  }, [current, paused, go]);

  return (
    <section className="section tint" id="reviews">
      <div className="wrap">
        <SectionHead eyebrow="Customer Reviews" title="Happy Homes. Happier Customers." text="From homes in Narsingi, Manikonda and Kokapet." />
        <div className="slider reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <button className="arrow-btn prev" aria-label="Previous review" onClick={() => go(current - 1)}>‹</button>
          <div className="slides" ref={track} onScroll={measure}>
            {reviews.map((r, i) => (
              <figure key={i}>
                <div className="stars">★★★★★</div>
                <blockquote>“{r.text}”</blockquote>
                <figcaption><b>{r.name[0]}</b><span>{r.name}<small>{r.area} · Example feedback</small></span></figcaption>
              </figure>
            ))}
          </div>
          <button className="arrow-btn next" aria-label="Next review" onClick={() => go(current + 1)}>›</button>
          <div className="dots">
            {Array.from({ length: positions }, (_, i) => (
              <button key={i} className={i === current ? "on" : ""} aria-label={`Go to position ${i + 1}`} onClick={() => go(i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
