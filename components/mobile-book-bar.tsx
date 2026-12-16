"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiPhone } from "react-icons/fi";

/** Sticky booking bar on small screens: shown after the hero, hidden while the booking form is on screen. */
export default function MobileBookBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atBooking, setAtBooking] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const booking = document.getElementById("visit");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === hero) setPastHero(!entry.isIntersecting);
        if (entry.target === booking) setAtBooking(entry.isIntersecting);
      });
    });
    if (hero) observer.observe(hero);
    if (booking) observer.observe(booking);
    return () => observer.disconnect();
  }, []);

  const shown = pastHero && !atBooking;

  useEffect(() => {
    document.documentElement.classList.toggle("has-book-bar", shown);
  }, [shown]);

  return (
    <div className={`book-bar ${shown ? "is-shown" : ""}`} aria-hidden={!shown}>
      <a href="tel:+15551234567" className="button book-bar-call" aria-label="Call us" tabIndex={shown ? 0 : -1}>
        <FiPhone />
      </a>
      <Link href="/book" className="button" tabIndex={shown ? 0 : -1}>
        Book a table
      </Link>
    </div>
  );
}
