import type { Metadata } from "next";
import Link from "next/link";
import BookingForm from "../../components/booking-form";
import PageHead from "../../components/page-head";

export const metadata: Metadata = {
  title: "Book a table - The Backyard",
  description: "Book a table in the garden at The Backyard for dinner, brunch or a weekly event.",
};

export default function BookPage() {
  return (
    <main>
      <PageHead title="Book a table">
        <p>
          Tables are held for 15 minutes past your booking time. We keep the bar and part of the
          garden for walk-ins, so you can always try your luck.
        </p>
      </PageHead>

      <section className="page-section wrap two-col">
        <BookingForm />
        <div className="prose">
          <h2>Before you book</h2>
          <p>
            We take bookings for up to 8 people here. For 9 or more, see{" "}
            <Link href="/#visit">find us</Link> for our phone and email and we&apos;ll set up the
            long table.
          </p>
          <p>
            Coming for the pasta class or wine tasting? Add it in the notes. Seats for those are
            limited, and you can see what&apos;s on in <Link href="/events">every week</Link>.
          </p>
          <p>
            If your plans change, call us on <a href="tel:+15551234567">(555) 123-4567</a> so we
            can give the table to someone else. There&apos;s no charge for cancelling.
          </p>
        </div>
      </section>
    </main>
  );
}
