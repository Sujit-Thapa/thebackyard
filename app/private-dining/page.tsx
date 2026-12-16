import type { Metadata } from "next";
import Courses from "../../components/courses";
import PageHead from "../../components/page-head";
import type { Course } from "../../lib/menu";

export const metadata: Metadata = {
  title: "Private dining - The Backyard",
  description: "Birthdays, rehearsal dinners and team nights for up to 60 guests in the garden at The Backyard.",
};

const spaces = [
  { name: "The long table", guests: "10 to 24 guests", text: "One table under the lights at the back of the garden. Yours for the evening, the rest of the garden stays open." },
  { name: "The whole garden", guests: "Up to 60 guests", text: "Every table, the fire pits and the bar. Available Tuesday to Thursday, and Sundays after 4pm." },
];

const setMenus: Course[] = [
  {
    title: "Set menus, per person",
    dishes: [
      { name: "Fire", price: "45", desc: "Shared small plates, pizza and pasta, one dessert" },
      { name: "Feast", price: "65", desc: "Small plates, ribeye and half chickens for the table, sides, two desserts" },
      { name: "Drinks package, 3 hours", price: "35", desc: "Beer, house wine and the garden spritz" },
    ],
  },
];

export default function PrivateDiningPage() {
  return (
    <main>
      <PageHead title="Private dining">
        <p>
          Birthdays, rehearsal dinners, leaving dos and team nights. We set the menu with you and
          look after everything on the night.
        </p>
      </PageHead>

      <section className="page-section wrap two-col">
        {spaces.map((space) => (
          <div key={space.name} className="prose">
            <h2>{space.name}</h2>
            <p>
              <strong>{space.guests}.</strong> {space.text}
            </p>
          </div>
        ))}
      </section>

      <section className="page-section wrap two-col">
        <div className="paper">
          <Courses courses={setMenus} />
        </div>
        <div className="prose">
          <h2>Ask about a date</h2>
          <p>
            Email <a href="mailto:events@thebackyard.example">events@thebackyard.example</a> with your
            date, how many people are coming and the kind of evening you have in mind. We reply
            within two working days.
          </p>
          <p>
            We take a 20% deposit to hold the date, and you can change numbers up to 72 hours
            before. Vegetarian, vegan and allergy menus are part of every package.
          </p>
        </div>
      </section>
    </main>
  );
}
