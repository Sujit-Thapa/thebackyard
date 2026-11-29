const specials = [
  { name: "Tomahawk for two", price: "$89", text: "A 1.2kg bone-in rib, chimichurri and ember-roasted potatoes. We cook four a night." },
  { name: "Lobster cacio e pepe", price: "$34", text: "Fresh tonnarelli, butter-poached lobster, plenty of black pepper." },
  { name: "Peach and burrata", price: "$15", text: "Grilled peaches from Miller Farm, basil, good olive oil." },
];

export default function Chalkboard() {
  return (
    <section className="block" aria-labelledby="board-title">
      <div className="wrap">
        <div className="board">
          <div className="board-grid">
            <div>
              <h2 id="board-title">On the board tonight</h2>
              <p className="board-intro">Written up at 4pm. When they&apos;re gone, they&apos;re gone.</p>
            </div>
            <ul>
              {specials.map(({ name, price, text }) => (
                <li key={name}>
                  <h3>
                    <span>{name}</span>
                    <span>{price}</span>
                  </h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
