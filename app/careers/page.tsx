import type { Metadata } from "next";
import PageHead from "../../components/page-head";

export const metadata: Metadata = {
  title: "Work with us - The Backyard",
  description: "Open roles at The Backyard: line cook, server and weekend bartender.",
};

const roles = [
  { title: "Line cook", hours: "Full time", pay: "$22 to $26 an hour", text: "Work the grill and the pizza oven. You've cooked on a busy line before; wood fire experience is a bonus, not a must." },
  { title: "Server", hours: "Part or full time", pay: "$12 an hour plus shared tips", text: "Look after tables in the garden. You know the menu well enough to steer people to the best thing on it." },
  { title: "Weekend bartender", hours: "Friday to Sunday", pay: "$14 an hour plus shared tips", text: "Run the garden bar on our busiest nights. You can make a good old fashioned quickly and keep the queue moving." },
];

const perks = [
  "Tips shared across the whole team, kitchen included",
  "Two days off in a row, every week",
  "A meal on every shift",
  "Paid time off from your first month",
];

export default function CareersPage() {
  return (
    <main>
      <PageHead title="Work with us">
        <p>
          We&apos;re a team of 22. Most of us have been here since the first summer, and we&apos;d
          like the next people to stay just as long.
        </p>
      </PageHead>

      <section className="page-section wrap">
        <h2>Open roles</h2>
        <ul className="week">
          {roles.map((role) => (
            <li key={role.title}>
              <span className="week-day">{role.title}</span>
              <div>
                <h3>{role.pay}</h3>
                <p>{role.text}</p>
              </div>
              <span className="week-time">{role.hours}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-section wrap two-col">
        <div className="prose">
          <h2>What you get</h2>
          <ul>
            {perks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
        </div>
        <div className="prose">
          <h2>How to apply</h2>
          <p>
            Email <a href="mailto:jobs@thebackyard.example">jobs@thebackyard.example</a> with the
            role in the subject line, a few lines about yourself and when you could start. A
            résumé helps but isn&apos;t required.
          </p>
          <p>We reply to everyone within a week, and the next step is a paid trial shift.</p>
        </div>
      </section>
    </main>
  );
}
