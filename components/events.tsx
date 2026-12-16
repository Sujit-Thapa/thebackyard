export const week = [
  { day: "Tuesday", title: "Pasta class", text: "Roll, cut and cook tagliatelle with our chef, then eat it. $55 including dinner.", time: "6pm" },
  { day: "Wednesday", title: "Wine by the fire", text: "Five natural wines with small plates from the grill. $40.", time: "7pm" },
  { day: "Friday", title: "Live music in the garden", text: "Local acoustic acts under the lights. No cover charge.", time: "8:30pm" },
  { day: "Sunday", title: "Brunch", text: "Skillet pancakes, smoky eggs and coffee refills until 3pm.", time: "11am" },
];

export function WeekList() {
  return (
    <ul className="week">
      {week.map(({ day, title, text, time }) => (
        <li key={title}>
          <span className="week-day">{day}</span>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
          <span className="week-time">{time}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Events() {
  return (
    <section id="week" className="block" aria-labelledby="week-title">
      <div className="wrap">
        <h2 id="week-title" className="block-title">
          Every week
        </h2>
        <p className="block-intro">Classes and tastings have limited seats, so mention them when you book.</p>
        <WeekList />
      </div>
    </section>
  );
}
