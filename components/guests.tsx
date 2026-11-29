const quotes = [
  { text: "We came for one drink and stayed until they turned the lights off. The half chicken is the best thing on the menu.", name: "Maya, regular since the first summer" },
  { text: "They fitted twenty of us in for a birthday on a Friday and nobody waited long for anything.", name: "Daniel, booked a birthday dinner" },
  { text: "Sunday brunch in the garden with the dog is my favorite part of the week.", name: "Priya, comes most Sundays" },
];

export default function Guests() {
  return (
    <section className="block" aria-labelledby="guests-title">
      <div className="wrap">
        <h2 id="guests-title" className="block-title">
          What guests tell us
        </h2>
        <ul className="guests">
          {quotes.map(({ text, name }) => (
            <li key={name}>
              <figure style={{ margin: 0 }}>
                <blockquote>“{text}”</blockquote>
                <figcaption>{name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
