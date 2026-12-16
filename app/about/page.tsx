import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "../../components/page-head";

export const metadata: Metadata = {
  title: "About us - The Backyard",
  description: "How The Backyard started, the farms we buy from and the people who run it.",
};

const farms = [
  { name: "Miller Farm", what: "Peaches, tomatoes and peppers", distance: "40 minutes away" },
  { name: "Hollow Creek Dairy", what: "Butter, cream and fior di latte", distance: "1 hour away" },
  { name: "Ridge Line Beef", what: "Grass-fed beef, dry-aged for us", distance: "90 minutes away" },
  { name: "Two Rivers Mill", what: "The flour in our pizza and pasta", distance: "1 hour away" },
];

export default function AboutPage() {
  return (
    <main>
      <PageHead title="About us">
        <p>
          The Backyard started as a few summer cookouts behind a rented house. People kept coming
          back, so we found a building with a bigger garden.
        </p>
      </PageHead>

      <section className="page-section wrap two-col">
        <div className="prose">
          <h2>Why a wood fire</h2>
          <p>
            We cook on oak and cherry because it tastes better and because it slows us down. Steaks
            rest by the fire, bread gets charred at the edges, and the pizza oven never quite
            cools between Friday and Saturday.
          </p>
          <p>
            The menu is short on purpose. When there are good peaches, there&apos;s a peach dish.
            When they&apos;re gone, it comes off the board.
          </p>
        </div>
        <div className="prose">
          <h2>Who runs it</h2>
          <p>
            A small team of cooks, bartenders and servers, most of whom have been here since the
            first summer. Everyone gets a share of the tips and a proper day off.
          </p>
          <p>
            If you&apos;d like to work with us, we&apos;re usually looking for a line cook or two.{" "}
            See <Link href="/careers">open roles</Link>.
          </p>
        </div>
      </section>

      <section className="page-section wrap">
        <h2>Where the food comes from</h2>
        <ul className="week">
          {farms.map((farm) => (
            <li key={farm.name}>
              <span className="week-day">{farm.name}</span>
              <div>
                <p style={{ marginTop: 0, color: "var(--ink)" }}>{farm.what}</p>
              </div>
              <span className="week-time">{farm.distance}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
