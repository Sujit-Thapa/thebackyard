import type { Metadata } from "next";
import Courses from "../../components/courses";
import PageHead from "../../components/page-head";
import { drinks } from "../../lib/menu";

export const metadata: Metadata = {
  title: "Drinks - The Backyard",
  description: "Cocktails, draft beer, wine by the glass and homemade sodas at The Backyard.",
};

export default function DrinksPage() {
  const half = Math.ceil(drinks.length / 2);

  return (
    <main>
      <PageHead title="Drinks">
        <p>
          Cocktails from the garden bar, beer on draft and a short wine list we change every month.
          Happy hour is Tuesday to Friday, 5pm to 6:30pm, with $2 off everything below.
        </p>
      </PageHead>

      <section className="page-section wrap" aria-label="Drinks list">
        <div className="paper two-col">
          <div>
            <Courses courses={drinks.slice(0, half)} />
          </div>
          <div>
            <Courses courses={drinks.slice(half)} />
          </div>
        </div>
      </section>

      <section className="page-section wrap prose">
        <h2>Bottles to share</h2>
        <p>
          We keep a few bottles that aren&apos;t on this list. Ask at the bar and we&apos;ll tell
          you what&apos;s open. We ask for ID from anyone who looks under 30.
        </p>
      </section>
    </main>
  );
}
