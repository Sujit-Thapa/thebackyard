import Link from "next/link";
import { FiPlus } from "react-icons/fi";

export type Question = { q: string; a: string };

export const faqs: Question[] = [
  { q: "Do you take walk-ins?", a: "Yes. We keep the bar and part of the garden for walk-ins. Friday and Saturday evenings fill up, so book if you can." },
  { q: "What if it rains or gets cold?", a: "The garden has a canopy and heaters, and we light the fire pits from October to March. We only move inside in a real storm." },
  { q: "Can you cook for allergies and diets?", a: "Most dishes can be made gluten-free or vegetarian, and there are vegan options every night. Tell us about allergies when you book." },
  { q: "Can I bring kids or my dog?", a: "Kids are welcome until 9pm and there's a small kids' menu. Dogs are welcome in the garden." },
  { q: "Do you do private parties?", a: "We take groups of up to 60 for birthdays, rehearsal dinners and team nights. Set menus start at $45 a person. Email us with your date." },
];

export function FaqList({ questions }: { questions: Question[] }) {
  return (
    <div className="faq-list">
      {questions.map(({ q, a }) => (
        <details key={q} className="faq-item">
          <summary>
            {q}
            <FiPlus aria-hidden="true" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

export default function Faq() {
  return (
    <section className="block" aria-labelledby="faq-title">
      <div className="wrap">
        <h2 id="faq-title" className="block-title">
          Before you come
        </h2>
        <FaqList questions={faqs} />
        <p className="block-intro">
          More answers on the <Link href="/faq">questions page</Link>.
        </p>
      </div>
    </section>
  );
}
