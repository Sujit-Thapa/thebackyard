import Link from "next/link";
import type { CSSProperties } from "react";
import OpenStatus from "./open-status";

// Two spans of wire between three posts. Each bulb sits on the curve
// y = top + 4 * sag * t * (1 - t), the same curve the SVG path draws.
const WIRE_TOP = 6;
const SAG = 50;
const VIEW_H = 80;
const BULBS_PER_SPAN = 9;

const bulbs = [0, 1].flatMap((span) =>
  Array.from({ length: BULBS_PER_SPAN }, (_, i) => {
    const t = (i + 0.5) / BULBS_PER_SPAN;
    const y = WIRE_TOP + 4 * SAG * t * (1 - t);
    return { x: (span + t) * 50, y: y / VIEW_H };
  }),
);

const lines = ["The", "Backyard"];

export default function Hero() {
  let letterIndex = 0;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="lights" aria-hidden="true">
        <svg viewBox={`0 0 100 ${VIEW_H}`} preserveAspectRatio="none">
          <path
            d={`M0 ${WIRE_TOP} Q25 ${WIRE_TOP + 2 * SAG} 50 ${WIRE_TOP} Q75 ${WIRE_TOP + 2 * SAG} 100 ${WIRE_TOP}`}
          />
        </svg>
        {bulbs.map((bulb, i) => (
          <span
            key={i}
            className="bulb"
            style={{ "--x": `${bulb.x}%`, "--y": `calc(${bulb.y} * var(--wire-h))`, "--i": i } as CSSProperties}
          />
        ))}
      </div>

      <div className="wrap">
        <h1 id="hero-title" className="wordmark" aria-label="The Backyard">
          {lines.map((line) => (
            <span key={line} className="wordmark-line" aria-hidden="true">
              {line.split("").map((letter) => (
                <span
                  key={letterIndex}
                  className="wordmark-letter"
                  style={{ "--i": letterIndex++ } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero-foot">
          <p className="hero-lede">
            Wood-fired food, cold drinks and a garden out back. Open Tuesday to Sunday in the
            Downtown District.
          </p>
          <div className="hero-aside">
            <OpenStatus />
            <div className="hero-actions">
              <Link href="/book" className="button">
                Book a table
              </Link>
              <a href="#menu" className="button button-plain">
                See the menu
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
