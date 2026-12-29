"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Scroll progress, hero parallax, scroll reveal, card tilt
export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups = [];
    const listen = (target, type, fn, options) => {
      target.addEventListener(type, fn, options);
      cleanups.push(() => target.removeEventListener(type, fn, options));
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      document.getElementById("progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
      document.getElementById("nav").classList.toggle("scrolled", scrollY > 10);
      const heroBg = document.getElementById("heroBg");
      if (heroBg && !calm && scrollY < 800) heroBg.style.translate = `0 ${scrollY * 0.18}px`;
    };
    listen(window, "scroll", onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.dataset.show = "";
        io.unobserve(target);
      });
    }, { threshold: 0.12 });
    cleanups.push(() => io.disconnect());

    document.querySelectorAll(".reveal").forEach((el) => {
      const siblings = [...el.parentElement.querySelectorAll(":scope > .reveal")];
      el.style.setProperty("--delay", `${(siblings.indexOf(el) % 4) * 0.12}s`);
      io.observe(el);
    });

    if (!calm && matchMedia("(hover: hover)").matches) {
      document.querySelectorAll(".tilt").forEach((card) => {
        listen(card, "mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-6px)`;
        });
        listen(card, "mouseleave", () => (card.style.transform = ""));
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]); // re-run when the page changes

  return <div className="progress" id="progress" />;
}
