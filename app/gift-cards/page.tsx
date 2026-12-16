import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "../../components/page-head";

export const metadata: Metadata = {
  title: "Gift cards - The Backyard",
  description: "Gift cards for dinner, brunch, drinks or a pasta class at The Backyard. Buy at the bar, by phone or by email.",
};

const amounts = [
  { value: "$25", covers: "Two cocktails and a small plate" },
  { value: "$50", covers: "Sunday brunch for two" },
  { value: "$100", covers: "Dinner for two with a bottle of wine" },
  { value: "$110", covers: "A pasta class for two, dinner included" },
];

export default function GiftCardsPage() {
  return (
    <main>
      <PageHead title="Gift cards">
        <p>
          Good for anything on the menu, the bar or a weekly class. Our cards never expire and you
          can use them over as many visits as you like.
        </p>
      </PageHead>

      <section className="page-section wrap">
        <h2>Popular amounts</h2>
        <ul className="week">
          {amounts.map((amount) => (
            <li key={amount.value}>
              <span className="week-day">{amount.value}</span>
              <div>
                <p style={{ marginTop: 0, color: "var(--ink)" }}>{amount.covers}</p>
              </div>
              <span />
            </li>
          ))}
        </ul>
        <p className="block-intro">Any other amount from $10 works too.</p>
      </section>

      <section className="page-section wrap two-col">
        <div className="prose">
          <h2>How to buy one</h2>
          <p>
            <strong>At the bar:</strong> we print it on card and put it in an envelope for you.
          </p>
          <p>
            <strong>By phone:</strong> call <a href="tel:+15551234567">(555) 123-4567</a> during
            opening hours and we&apos;ll email it to you or the person it&apos;s for.
          </p>
          <p>
            <strong>By email:</strong> write to{" "}
            <a href="mailto:hello@thebackyard.example">hello@thebackyard.example</a> with the amount
            and who it&apos;s for, and we&apos;ll send a payment link.
          </p>
        </div>
        <div className="prose">
          <h2>Using one</h2>
          <p>
            Show the card or the email when you pay. If you&apos;re booking a class with one, add
            the card number in the notes when you <Link href="/book">book</Link>.
          </p>
          <p>Gift cards can&apos;t be exchanged for cash.</p>
        </div>
      </section>
    </main>
  );
}
