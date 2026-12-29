"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";
import { services } from "@/lib/data";
import { telLink, waLink } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false); // mobile menu
  const [drop, setDrop] = useState(false); // services dropdown

  const close = () => {
    setOpen(false);
    setDrop(false);
  };

  const buttons = (
    <>
      <a className="btn btn-line btn-sm" href={telLink}><Icon name="phone" />Call Now</a>
      <a className="btn btn-fill btn-sm" href={waLink()} target="_blank" rel="noopener"><Icon name="wa" />Book on WhatsApp</a>
    </>
  );

  return (
    <header className="nav" id="nav">
      <div className="wrap nav-in">
        <Link href="/" className="logo" aria-label="Laskar home">
          <svg><use href="#i-logo" /></svg>
        </Link>
        <nav className={`links ${open ? "open" : ""}`}>
          <Link href="/" onClick={close}>Home</Link>
          <div className={`drop ${drop ? "open" : ""}`} onMouseLeave={() => setDrop(false)}>
            <div className="drop-head">
              <Link href="/services" onClick={close}>Services</Link>
              <button type="button" aria-label="Show services" aria-expanded={drop} onClick={() => setDrop(!drop)}>
                <span className="caret" />
              </button>
            </div>
            <div className="menu">
              {services.map((s) => (
                <Link key={s.img} href={`/services#service-${s.img}`} onClick={(e) => { e.currentTarget.blur(); close(); }}>
                  <Icon name={s.icon} />{s.title}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/packages" onClick={close}>Packages</Link>
          <Link href="/contact" onClick={close}>Contact</Link>
          <div className="menu-cta">{buttons}</div>
        </nav>
        <div className="nav-cta">{buttons}</div>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
