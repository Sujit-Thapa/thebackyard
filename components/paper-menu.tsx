"use client";

import { useState } from "react";

type Dish = { name: string; price: string; desc?: string; tag?: string };
type Course = { title: string; dishes: Dish[] };

const food: Course[] = [
  {
    title: "Small plates",
    dishes: [
      { name: "Grilled sourdough, cultured butter", price: "7" },
      { name: "Charred peppers", price: "9", desc: "Sea salt, lemon, whipped feta", tag: "veg" },
      { name: "Garlic prawns", price: "16", desc: "Chili oil, parsley, grilled bread" },
    ],
  },
  {
    title: "From the fire",
    dishes: [
      { name: "Ribeye for one", price: "38", desc: "Dry-aged, oak-grilled, bone-marrow butter" },
      { name: "Half chicken", price: "26", desc: "Brined overnight, green sauce, crispy potatoes" },
      { name: "Backyard burger", price: "19", desc: "Two smashed patties, cheddar, pickles, fries" },
      { name: "Whole cauliflower", price: "21", desc: "Tahini, pomegranate, toasted almonds", tag: "vegan" },
    ],
  },
  {
    title: "Pizza and pasta",
    dishes: [
      { name: "Margherita", price: "18", desc: "San Marzano tomato, fior di latte, basil", tag: "veg" },
      { name: "Hot honey pizza", price: "22", desc: "Spicy salami, mozzarella, chili honey" },
      { name: "Tagliatelle with ragù", price: "24", desc: "Cut by hand every afternoon" },
    ],
  },
];

const drinks: Course[] = [
  {
    title: "Drinks",
    dishes: [
      { name: "Smoked old fashioned", price: "16", desc: "Bourbon, demerara, cherrywood smoke" },
      { name: "Garden spritz", price: "13", desc: "Aperitivo, cucumber, basil, soda" },
      { name: "Draft lager or pale ale", price: "8" },
      { name: "House red or white, glass", price: "11" },
      { name: "Homemade lemonade", price: "6", tag: "no alcohol" },
    ],
  },
  {
    title: "Dessert",
    dishes: [
      { name: "Burnt Basque cheesecake", price: "12", desc: "Berry compote" },
      { name: "Campfire s'more", price: "10", desc: "Toasted at your table" },
      { name: "Affogato", price: "8", desc: "Vanilla gelato, hot espresso" },
    ],
  },
];

function Courses({ courses }: { courses: Course[] }) {
  return courses.map((course) => (
    <div key={course.title} className="course">
      <h3>{course.title}</h3>
      <ul>
        {course.dishes.map((dish) => (
          <li key={dish.name}>
            <div className="dish-line">
              <span>
                {dish.name}
                {dish.tag && <span className="dish-tag"> ({dish.tag})</span>}
              </span>
              <span className="leader" aria-hidden="true" />
              <span className="price">
                <span className="sr-only">$</span>
                {dish.price}
              </span>
            </div>
            {dish.desc && <p className="dish-desc">{dish.desc}</p>}
          </li>
        ))}
      </ul>
    </div>
  ));
}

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
              <Courses courses={drinks} />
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
