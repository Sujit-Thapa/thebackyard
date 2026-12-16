import { hoursRows } from "../lib/hours";
import BookingForm from "./booking-form";

export default function Reservation() {
  return (
    <section id="visit" className="block visit" aria-labelledby="visit-title">
      <div className="wrap">
        <div>
          <h2 id="visit-title" className="block-title">
            Find us
          </h2>
          <div className="visit-details">
            <p>123 Backyard Lane, Downtown District</p>
            <p>
              <a href="tel:+15551234567">(555) 123-4567</a>
            </p>
            <p>
              <a href="mailto:hello@thebackyard.example">hello@thebackyard.example</a>
            </p>
            <p>Free street parking after 6pm and bike racks out front.</p>
          </div>
          <table className="hours">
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
        </div>

        <BookingForm />
      </div>
    </section>
  );
}
