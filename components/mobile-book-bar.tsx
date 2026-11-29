"use client";

import { useEffect, useState } from "react";
import { FiCalendar, FiPhone } from "react-icons/fi";

/** Sticky booking bar on small screens: shown after the hero, hidden while the booking form is on screen. */
export default function MobileBookBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atReserve, setAtReserve] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const reserve = document.getElementById("reserve");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === hero) setPastHero(!entry.isIntersecting);
        if (entry.target === reserve) setAtReserve(entry.isIntersecting);
      });
    });
    if (hero) observer.observe(hero);
    if (reserve) observer.observe(reserve);
    return () => observer.disconnect();
  }, []);

  const shown = pastHero && !atReserve;

  useEffect(() => {
    document.documentElement.classList.toggle("has-book-bar", shown);
  }, [shown]);

  return (
    <div className={`book-bar ${shown ? "is-shown" : ""}`} aria-hidden={!shown}>
      <a href="tel:+15551234567" className="book-bar-call" aria-label="Call the restaurant" tabIndex={shown ? 0 : -1}>
        <FiPhone />
      </a>
      <a href="#reserve" className="btn btn-primary" tabIndex={shown ? 0 : -1}>
        <FiCalendar aria-hidden="true" /> Book a table
      </a>
    </div>
  );
}
