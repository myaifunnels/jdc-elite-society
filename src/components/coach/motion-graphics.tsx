/** Looping graphics for the Coach JDC pages. Each one draws the point its section makes. Styles: coach-motion.css. */

const month = ["Salary lands", "Remittance goes out", "Family is okay", "Still no plan"];

/** The same month on repeat: a light runs the circle and always ends where it began. */
export function SameMonth() {
  return (
    <div className="cj-month" data-loop role="img" aria-label="A circle that repeats: salary lands, remittance goes out, family is okay, still no plan.">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="200" cy="200" r="158" />
        <g className="cj-month-run">
          <path d="M88.3 88.3 A158 158 0 0 1 200 42" />
          <circle cx="200" cy="42" r="9" />
        </g>
      </svg>
      <p aria-hidden="true">
        Same month.
        <br />
        Again.
      </p>
      <ul aria-hidden="true">
        {month.map((label, index) => (
          <li key={label} style={{ ["--i" as string]: index }}>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

const C = 200;
const R = 150;

function slice(index: number) {
  const at = (deg: number, radius: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return `${(C + radius * Math.cos(rad)).toFixed(1)} ${(C + radius * Math.sin(rad)).toFixed(1)}`;
  };
  // Slice 0 points straight up, so the wheel starts with its weak side away from the road.
  const from = index * 72 - 35;
  const to = index * 72 + 35;
  return `M${at(from, R)} A${R} ${R} 0 0 1 ${at(to, R)} L${at(to, 30)} A30 30 0 0 0 ${at(from, 30)} Z`;
}

/** The Five Aspects as a wheel. One short slice makes the ride bump; once it is full, the wheel rolls smoothly. */
export function LifeWheel() {
  return (
    <figure className="cj-ride" data-loop>
      <svg viewBox="0 0 400 390" role="img" aria-label="A wheel with five slices. One slice is short, so the wheel bumps along the road. When that slice fills up, it rolls smoothly.">
        <g className="cj-ride-bump">
          <g className="cj-ride-turn">
            {[0, 1, 2, 3, 4].map((index) => (
              <path key={index} d={slice(index)} className={index === 0 ? "is-weak" : undefined} />
            ))}
          </g>
        </g>
        <path className="cj-ride-road" d="M-200 354H600" />
      </svg>
      <figcaption>
        <span>One weak aspect makes a bumpy ride.</span>
        <span>Work on it, and the whole wheel turns.</span>
      </figcaption>
    </figure>
  );
}
