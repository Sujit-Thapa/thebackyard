"use client";

import { useState } from "react";
import { dessert, drinkHighlights, food } from "../lib/menu";
import Courses from "./courses";

export default function PaperMenu() {
  const [turned, setTurned] = useState(false);

  return (
    <section id="menu" className="block menu-block" aria-labelledby="menu-title">
      <div className="wrap">
        <div className="menu-side">
          <h2 id="menu-title" className="block-title">
            Tonight&apos;s menu
          </h2>
          <p className="block-intro">
            Almost everything here goes over the wood fire. The menu changes with what the farms
            bring us, so a few dishes may differ when you visit.
          </p>
          <button type="button" className="button button-plain" onClick={() => setTurned((t) => !t)}>
            {turned ? "Back to food" : "Drinks and dessert"}
          </button>
        </div>

        <div className={`sheet ${turned ? "is-turned" : ""}`}>
          <div className="sheet-inner">
            <div className="sheet-face" aria-hidden={turned} inert={turned}>
              <p className="sheet-title">Food</p>
              <p className="sheet-note">Prices in dollars</p>
              <Courses courses={food} />
              <button type="button" className="turn" onClick={() => setTurned(true)}>
                Turn over for drinks and dessert
              </button>
            </div>
            <div className="sheet-face sheet-back" aria-hidden={!turned} inert={!turned}>
              <p className="sheet-title">Drinks and dessert</p>
              <p className="sheet-note">Prices in dollars</p>
              <Courses courses={[drinkHighlights, dessert]} />
              <button type="button" className="turn" onClick={() => setTurned(false)}>
                Turn back to food
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
