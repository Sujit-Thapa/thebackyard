import type { Course } from "../lib/menu";

export default function Courses({ courses }: { courses: Course[] }) {
  return courses.map((course) => (
    <div key={course.title} className="course">
      <h3>{course.title}</h3>
      <ul>
        {course.dishes.map((dish) => (
          <li key={dish.name}>
            <div className="dish-line">
              <span>
                {dish.name}
                {dish.tag && <span className="dish-tag"> ({dish.tag})</span>}
              </span>
              <span className="leader" aria-hidden="true" />
              <span className="price">
                <span className="sr-only">$</span>
                {dish.price}
              </span>
            </div>
            {dish.desc && <p className="dish-desc">{dish.desc}</p>}
          </li>
        ))}
      </ul>
    </div>
  ));
}
