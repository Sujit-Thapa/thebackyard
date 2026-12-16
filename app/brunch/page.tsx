import type { Metadata } from "next";
import Link from "next/link";
import Courses from "../../components/courses";
import PageHead from "../../components/page-head";
import { brunch } from "../../lib/menu";

export const metadata: Metadata = {
  title: "Sunday brunch - The Backyard",
  description: "Skillet pancakes, smoky eggs and coffee refills in the garden, Sundays from 11am to 3pm.",
};

export default function BrunchPage() {
  return (
    <main>
      <PageHead title="Sunday brunch">
        <p>
          Every Sunday from 11am to 3pm. We cook brunch on the same fire as dinner, so expect a
          little smoke in everything. Dogs are welcome in the garden.
        </p>
      </PageHead>

      <section className="page-section wrap two-col">
        <div className="paper">
          <Courses courses={brunch} />
        </div>
        <div className="prose">
          <h2>Good to know</h2>
          <p>
            Brunch is walk-in for groups of up to four. For bigger tables, <Link href="/#visit">book
            ahead</Link> so we can push the picnic tables together.
          </p>
          <p>The kitchen takes its last brunch order at 2:30pm. The dinner menu starts at 3pm.</p>
        </div>
      </section>
    </main>
  );
}
