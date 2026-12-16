import type { Metadata } from "next";
import Link from "next/link";
import Courses from "../../components/courses";
import PageHead from "../../components/page-head";
import { dessert, food, sides } from "../../lib/menu";

export const metadata: Metadata = {
  title: "Menu - The Backyard",
  description: "Small plates, food from the wood fire, pizza, pasta and dessert at The Backyard.",
};

export default function MenuPage() {
  const [smallPlates, ...mains] = food;

  return (
    <main>
      <PageHead title="Menu">
        <p>
          Almost everything goes over the oak fire. The menu follows what the farms bring us, so a
          few dishes change each week. Prices are in dollars.
        </p>
      </PageHead>

      <section className="page-section wrap" aria-label="Food menu">
        <div className="paper two-col">
          <div>
            <Courses courses={[smallPlates, sides]} />
          </div>
          <div>
            <Courses courses={mains} />
          </div>
        </div>
      </section>

      <section className="page-section wrap two-col">
        <div className="paper">
          <Courses courses={[dessert]} />
        </div>
        <div className="prose">
          <h2>Allergies and diets</h2>
          <p>
            Most dishes can be made gluten-free or vegetarian, and there are vegan options every
            night. Tell your server about allergies before you order, or add a note when you book.
          </p>
          <p>
            Looking for something to drink? See the <Link href="/drinks">drinks list</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
