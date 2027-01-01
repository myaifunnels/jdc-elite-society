import { aspects, type AspectId } from "@/data/coach-site";

const size = 400;
const center = size / 2;

function point(angle: number, radius: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return [center + radius * Math.cos(rad), center + radius * Math.sin(rad)].map((n) => n.toFixed(2)).join(" ");
}

function slice(index: number, inner: number, outer: number) {
  const start = index * 72 + 2;
  const end = (index + 1) * 72 - 2;
  return `M${point(start, outer)} A${outer} ${outer} 0 0 1 ${point(end, outer)} L${point(end, inner)} A${inner} ${inner} 0 0 0 ${point(start, inner)} Z`;
}

/** The Five Aspects wheel. Each aspect fills outward with its score (0 to 1). */
export function AspectWheel({
  scores,
  focus,
  label,
}: {
  scores: Record<AspectId, number>;
  focus?: AspectId;
  label: string;
}) {
  const inner = 46;
  const outer = 150;
  return (
    <svg viewBox={`-50 20 ${size + 100} 370`} className="cj-wheel" role="img" aria-label={label}>
      {aspects.map((aspect, index) => {
        const reach = inner + (outer - inner) * Math.max(0.04, scores[aspect.id]);
        const [x, y] = point(index * 72 + 36, 164).split(" ").map(Number);
        return (
          <g key={aspect.id} className={aspect.id === focus ? "is-focus" : undefined}>
            <path d={slice(index, inner, outer)} className="cj-wheel-track" />
            <path d={slice(index, inner, reach)} className="cj-wheel-fill" style={{ ["--i" as string]: index }} />
            <text x={x} y={y + (index === 2 ? 8 : 0)} textAnchor={index < 2 ? "start" : index === 2 ? "middle" : "end"} dominantBaseline="middle">
              {aspect.name}
            </text>
          </g>
        );
      })}
      {[0.25, 0.5, 0.75].map((step) => (
        <circle key={step} cx={center} cy={center} r={inner + (outer - inner) * step} className="cj-wheel-ring" />
      ))}
    </svg>
  );
}
