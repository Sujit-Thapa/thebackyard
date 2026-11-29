import { FiChevronDown } from "react-icons/fi";

const faqs = [
  { q: "Do you take walk-ins?", a: "Always. We keep the bar and part of the garden for walk-ins, though Friday and Saturday evenings fill up fast, so booking is safest." },
  { q: "Is the garden open when it's cold or raining?", a: "Yes. The backyard has a retractable canopy and patio heaters, and we light the fire pits from October through March." },
  { q: "Can you handle dietary requirements?", a: "Most of the menu can be made gluten-free or vegetarian, and we have vegan options every night. Let us know about allergies when you book." },
  { q: "Are kids and dogs welcome?", a: "Kids are welcome until 9pm and we have a small kids' menu. Well-behaved dogs are welcome in the garden." },
  { q: "Do you host private events?", a: "We host birthdays, rehearsal dinners and team nights for up to 60 guests, with set menus from $45 per person. Email us to plan yours." },
  { q: "Is there parking?", a: "There's free street parking after 6pm and a public garage two blocks away. We also have plenty of bike racks out front." },
];

export default function Faq() {
  return (
    <section id="faq" className="section faq">
      <div className="container faq-grid">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Good to know</span>
          <h2 className="section-title">Questions, answered.</h2>
          <p className="section-sub">
            Anything else? Call us on <a href="tel:+15551234567">(555) 123-4567</a>.
          </p>
        </div>

        <div className="faq-list" data-reveal="stagger">
          {faqs.map(({ q, a }) => (
            <details key={q} className="faq-item">
              <summary>
                {q}
                <FiChevronDown aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
