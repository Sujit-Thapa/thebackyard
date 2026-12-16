import type { Metadata } from "next";
import Link from "next/link";
import { WeekList } from "../../components/events";
import PageHead from "../../components/page-head";

export const metadata: Metadata = {
  title: "Events - The Backyard",
  description: "Pasta classes, wine tastings, live music and Sunday brunch every week at The Backyard.",
};

export default function EventsPage() {
  return (
    <main>
      <PageHead title="Every week">
        <p>
          The same four things happen every week, so you can plan around them. Classes and
          tastings have 12 seats each.
        </p>
      </PageHead>

      <section className="page-section wrap" aria-label="Weekly events">
        <WeekList />
      </section>

      <section className="page-section wrap two-col">
        <div className="prose">
          <h2>Pasta class</h2>
          <p>
            Two hours at the long table with our chef. You make the dough, roll it, cut it and cook
            it, then sit down to eat it with a glass of wine. Aprons provided. Book at least two days
            ahead and tell us about allergies.
          </p>
        </div>
        <div className="prose">
          <h2>Wine by the fire</h2>
          <p>
            Five natural wines from small producers, each with a plate from the grill. Our bar lead
            talks through every bottle. Bottles from the night are 15% off to take home.
          </p>
        </div>
      </section>

      <section className="page-section wrap prose">
        <h2>Saving a seat</h2>
        <p>
          <Link href="/#visit">Book a table</Link> and add the event in the notes, or call us on{" "}
          <a href="tel:+15551234567">(555) 123-4567</a>. Live music and brunch are first come,
          first served.
        </p>
      </section>
    </main>
  );
}
