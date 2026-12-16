import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "../../components/page-head";
import { hoursRows } from "../../lib/hours";

export const metadata: Metadata = {
  title: "Find us - The Backyard",
  description: "Address, opening hours, parking, transit and accessibility for The Backyard in the Downtown District.",
};

export default function VisitPage() {
  return (
    <main>
      <PageHead title="Find us">
        <p>123 Backyard Lane, Downtown District. The garden gate is on the left side of the building.</p>
      </PageHead>

      <section className="page-section wrap two-col">
        <div>
          <table className="hours" style={{ marginTop: 0 }}>
            <caption>Opening hours</caption>
            <tbody>
              {hoursRows().map(([days, hours]) => (
                <tr key={days}>
                  <th scope="row">{days}</th>
                  <td>{hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="visit-details">
            <p>
              <a href="tel:+15551234567">(555) 123-4567</a>
            </p>
            <p>
              <a href="mailto:hello@thebackyard.example">hello@thebackyard.example</a>
            </p>
          </div>
        </div>

        <div className="prose">
          <h2>Getting here</h2>
          <p>
            <strong>On foot or by bike:</strong> we&apos;re two blocks from the river path. There are
            bike racks out front for about 12 bikes.
          </p>
          <p>
            <strong>By bus:</strong> routes 4 and 11 stop at Market Street, a three-minute walk away.
          </p>
          <p>
            <strong>By car:</strong> street parking is free after 6pm. The public garage on Elm
            Street is open until 1am.
          </p>
        </div>
      </section>

      <section className="page-section wrap prose">
        <h2>Access</h2>
        <p>
          The garden gate and the path to every table are step-free, and there&apos;s an accessible
          restroom inside. If you need a particular table, mention it when you{" "}
          <Link href="/book">book</Link> and we&apos;ll keep it for you.
        </p>
      </section>
    </main>
  );
}
