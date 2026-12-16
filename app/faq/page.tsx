import type { Metadata } from "next";
import Link from "next/link";
import { FaqList, type Question } from "../../components/faq";
import PageHead from "../../components/page-head";

export const metadata: Metadata = {
  title: "Questions - The Backyard",
  description: "Answers about booking, food and allergies, and visiting The Backyard with kids or dogs.",
};

const groups: { title: string; questions: Question[] }[] = [
  {
    title: "Booking",
    questions: [
      { q: "Do you take walk-ins?", a: "Yes. We keep the bar and part of the garden for walk-ins. Friday and Saturday evenings fill up, so book if you can." },
      { q: "How far ahead can I book?", a: "Up to 60 days ahead. Tables for the coming weekend usually go by Wednesday." },
      { q: "What if I'm running late?", a: "We hold your table for 15 minutes. Call us if you'll be later and we'll do our best to keep it." },
      { q: "Is there a cancellation fee?", a: "No. Just let us know as early as you can so someone else can have the table." },
    ],
  },
  {
    title: "Food and drink",
    questions: [
      { q: "Can you cook for allergies and diets?", a: "Most dishes can be made gluten-free or vegetarian, and there are vegan options every night. Tell us about allergies when you book." },
      { q: "Is there a kids' menu?", a: "Yes: a small pizza, pasta with butter and cheese, or chicken with fries, each $9." },
      { q: "Can I bring my own wine?", a: "On Tuesdays, yes. Corkage is $15 a bottle." },
    ],
  },
  {
    title: "Visiting",
    questions: [
      { q: "What if it rains or gets cold?", a: "The garden has a canopy and heaters, and we light the fire pits from October to March. We only move inside in a real storm." },
      { q: "Can I bring my dog?", a: "Dogs are welcome in the garden. We bring water bowls, and there's a jar of treats at the bar." },
      { q: "Is it step-free?", a: "Yes. The gate, the path to every table and the accessible restroom are all step-free." },
    ],
  },
];

export default function FaqPage() {
  return (
    <main>
      <PageHead title="Questions">
        <p>
          Can&apos;t find your answer here? Call us on <a href="tel:+15551234567">(555) 123-4567</a>{" "}
          or see how to <Link href="/visit">find us</Link>.
        </p>
      </PageHead>

      {groups.map((group) => (
        <section key={group.title} className="page-section wrap">
          <h2>{group.title}</h2>
          <FaqList questions={group.questions} />
        </section>
      ))}
    </main>
  );
}
