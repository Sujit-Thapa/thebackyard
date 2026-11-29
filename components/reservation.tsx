"use client";

import { useEffect, useState, type FormEvent } from "react";
import { hoursRows } from "../lib/hours";

type Status = "idle" | "sending" | "sent";

const times = ["5:00pm", "5:30pm", "6:00pm", "6:30pm", "7:00pm", "7:30pm", "8:00pm", "8:30pm", "9:00pm"];

export default function Reservation() {
  const [status, setStatus] = useState<Status>("idle");
  const [today, setToday] = useState("");

  // Computed on the client to avoid a server/client date mismatch.
  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    // TODO: send to a real booking endpoint.
    setTimeout(() => {
      setStatus("sent");
      form.reset();
    }, 900);
  };

  return (
    <section id="visit" className="block visit" aria-labelledby="visit-title">
      <div className="wrap">
        <div>
          <h2 id="visit-title" className="block-title">
            Find us
          </h2>
          <div className="visit-details">
            <p>123 Backyard Lane, Downtown District</p>
            <p>
              <a href="tel:+15551234567">(555) 123-4567</a>
            </p>
            <p>
              <a href="mailto:hello@thebackyard.example">hello@thebackyard.example</a>
            </p>
            <p>Free street parking after 6pm and bike racks out front.</p>
          </div>
          <table className="hours">
            <caption>Opening hours</caption>
            <tbody>
              {hoursRows().map(([days, hours]) => (
                <tr key={days}>
                  <th scope="row">{days}</th>
                  <td>{hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="booking" onSubmit={handleSubmit}>
          <h3>Book a table</h3>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" required autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="email">Email for your confirmation</label>
            <input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="date">Date</label>
              <input id="date" name="date" type="date" required min={today || undefined} />
            </div>
            <div className="field">
              <label htmlFor="time">Time</label>
              <select id="time" name="time" required defaultValue="7:00pm">
                {times.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="guests">Guests</label>
              <select id="guests" name="guests" defaultValue="2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="notes">Anything we should know? (optional)</label>
            <input id="notes" name="notes" placeholder="Allergies, a birthday, the pasta class" />
          </div>
          <button type="submit" className="button" disabled={status === "sending"}>
            {status === "sending" ? "Booking your table..." : "Book table"}
          </button>
          {status === "sent" && (
            <p className="booking-done" role="status">
              Table booked. We&apos;ve sent the details to your email.
            </p>
          )}
          <p style={{ marginTop: 14, fontSize: "1rem", color: "var(--ink-soft)" }}>
            For 9 or more people, call us or email and we&apos;ll set up the long table.
          </p>
        </form>
      </div>
    </section>
  );
}
