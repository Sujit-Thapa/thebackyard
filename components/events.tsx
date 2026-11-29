import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FiArrowRight, FiClock } from "react-icons/fi";
import { GiChefToque, GiFriedEggs, GiGuitar, GiWineBottle } from "react-icons/gi";

const events: { day: string; title: string; text: string; time: string; Icon: IconType; color: string }[] = [
  { day: "Tue", title: "Pasta Masterclass", text: "Roll, cut and cook tagliatelle with our head chef. Dinner included.", time: "6:00 PM", Icon: GiChefToque, color: "#f2c46b" },
  { day: "Wed", title: "Wine by the Fire", text: "Five natural wines paired with small plates straight off the grill.", time: "7:00 PM", Icon: GiWineBottle, color: "#d9572b" },
  { day: "Fri", title: "Live in the Backyard", text: "Acoustic sets under the string lights. No cover, just good tunes.", time: "8:30 PM", Icon: GiGuitar, color: "#e8a24a" },
  { day: "Sun", title: "Ember Brunch", text: "Skillet pancakes, smoky eggs and bottomless coffee all morning.", time: "11:00 AM", Icon: GiFriedEggs, color: "#e9b872" },
];

export default function Events() {
  return (
    <section id="events" className="section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">This week</span>
          <h2 className="section-title">Something on every night.</h2>
          <p className="section-sub">Recurring weekly events. Spots are limited, so book ahead.</p>
        </div>

        <div className="events-grid" data-reveal="stagger">
          {events.map(({ day, title, text, time, Icon, color }) => (
            <article key={title} className="ticket" style={{ "--c": color } as CSSProperties}>
              <div className="ticket-stub" aria-hidden="true">
                <span className="ticket-day">{day}</span>
                <Icon />
              </div>
              <div className="ticket-body">
                <h3>
                  <span className="sr-only">{day}: </span>
                  {title}
                </h3>
                <p>{text}</p>
                <div className="ticket-meta">
                  <span>
                    <FiClock aria-hidden="true" /> {time}
                  </span>
                  <a href="#reserve" aria-label={`Book a table for ${title}`}>
                    Book <FiArrowRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
