import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import "./style.css";

const photos = Array.from({ length: 11 }, (_, i) => `/images/player-${String(i + 1).padStart(2, "0")}.webp`);

function App() {
  const [active, setActive] = useState(null);
  const [menu, setMenu] = useState(false);
  const move = (step) => setActive((current) => (current + step + photos.length) % photos.length);
  const nav = [["THE PLAYER", "#about"], ["MOMENTS", "#gallery"], ["THE JOURNEY", "#journey"], ["THE FUTURE", "#future"]];
  return <>
    <header className="nav">
      <a className="brand" href="#top">SHREYAS<span>.</span></a>
      <nav>{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a className="nav-cta" href="#gallery">VIEW THE ARCHIVE <ArrowUpRight size={14}/></a>
      <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Toggle menu">☰</button>
    </header>
    {menu && <div className="mobile-nav">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}</div>}
    <main id="top">
      <section className="hero">
        <img className="hero-photo" src={photos[8]} alt="Shreyas outdoors"/>
        <div className="hero-shade"/>
        <div className="hero-kicker">ATHLETE <i/> STUDENT <i/> FUTURE IN MEDICINE</div>
        <p className="hero-meta">BASKETBALL / PERSONAL PROFILE<br/>A JOURNEY IN PROGRESS</p>
        <h1><span>SHRE</span><span>YAS</span></h1>
        <div className="hero-foot"><span>BUILT BY DISCIPLINE. DRIVEN BY PURPOSE.</span><a href="#about">SCROLL TO EXPLORE <ArrowDownRight size={15}/></a></div>
      </section>
      <section className="about section" id="about">
        <p className="index">01 / THE PLAYER</p>
        <div className="about-grid"><div><p className="eyebrow">MORE THAN A GAME <i/></p><h2>Every possession is a chance to <em>show up.</em></h2><p className="copy">A player is built in the quiet moments — the extra repetition, the missed shot, the decision to come back tomorrow. This is the mindset behind the game.</p><a className="under-link" href="#journey">GET TO KNOW THE PLAYER <ArrowUpRight size={15}/></a></div><img src={photos[4]} alt="Shreyas portrait"/></div>
      </section>
      <section className="gallery section" id="gallery">
        <p className="eyebrow">THE PERSONAL ARCHIVE <i/></p>
        <div className="gallery-head"><h2>Frames from<br/><em>the journey.</em></h2><p className="copy">Eleven moments, one ongoing story. Select any frame to view it in full.</p></div>
        <div className="photo-grid">{photos.map((src, i) => <button className={`photo-tile tile-${i + 1}`} key={src} onClick={() => setActive(i)} aria-label={`Open photo ${i + 1}`}><img src={src} loading={i > 3 ? "lazy" : "eager"} alt={`Shreyas photo ${i + 1}`}/><span>FRAME / {String(i + 1).padStart(2, "0")}</span></button>)}</div>
        <div className="gallery-note"><span>11 PHOTOGRAPHS</span><span>PERSONAL ARCHIVE / 2026</span></div>
      </section>
      <section className="journey section" id="journey">
        <p className="index">03 / THE COURT</p><p className="eyebrow">THE FOUNDATION <i/></p><div className="journey-head"><h2>Work in<br/><em>progress.</em></h2><p className="copy">Basketball is a constant lesson in preparation, decisions, and showing up for the people beside you.</p></div>
        <div className="values"><div><small>01 / MINDSET</small><strong>Discipline</strong><span>THE DAILY STANDARD ↗</span></div><div><small>02 / APPROACH</small><strong>Team first</strong><span>MAKE THE RIGHT PLAY ↗</span></div><div><small>03 / STANDARD</small><strong>Keep learning</strong><span>ONE REP AT A TIME ↗</span></div></div>
        <p className="fine">PLAYER POSITION, TEAM, SEASON RECORDS AND VERIFIED STATS CAN BE ADDED WHEN CONFIRMED.</p>
      </section>
      <section className="future section" id="future">
        <p className="index">04 / BEYOND THE COURT</p><div className="future-grid"><div><p className="eyebrow">ANOTHER KIND OF PURPOSE <i/></p><h2>The next<br/><em>calling.</em></h2></div><div className="future-copy"><div className="medical-mark">✳</div><h3>A FUTURE IN MEDICINE.</h3><p className="copy">The ambition reaches beyond the baseline. A path shaped by science, empathy, and the desire to make a meaningful difference. Basketball builds discipline; medicine asks for the same commitment to people.</p><p className="fine">ASPIRATION, NOT A CLAIM OF MEDICAL QUALIFICATION.</p></div></div>
        <div className="future-image"><img src={photos[1]} alt="Shreyas outdoors"/><span>STAY CURIOUS. STAY COMMITTED.</span></div>
      </section>
      <footer className="footer"><div><span>SHREYAS / ATHLETE PROFILE</span><span>BUILT WITH INTENT · © 2026</span><a href="#top">BACK TO TOP ↑</a></div><strong>SHREYAS<span>.</span></strong></footer>
    </main>
    {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setActive(null)}><button className="light-close" onClick={() => setActive(null)} aria-label="Close"><X/></button><button className="light-prev" onClick={(e) => { e.stopPropagation(); move(-1); }} aria-label="Previous photo"><ChevronLeft/></button><img src={photos[active]} alt={`Shreyas photo ${active + 1}`} onClick={(e) => e.stopPropagation()}/><button className="light-next" onClick={(e) => { e.stopPropagation(); move(1); }} aria-label="Next photo"><ChevronRight/></button><span className="light-count">{String(active + 1).padStart(2, "0")} / 11</span></div>}
  </>;
}
createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
