import Image from "next/image";

import type { Ranked } from "@/data/elite-builders";

const starPath = "M12 2.2l3 6.3 6.8.9-5 4.7 1.3 6.8L12 17.6l-6.1 3.3 1.3-6.8-5-4.7 6.8-.9Z";
const crownPath = "M3 7.5l4.6 3.6L12 4l4.4 7.1L21 7.5 19.3 18H4.7ZM4.9 19.6h14.2v1.9H4.9Z";

/** One star for each person who joined. Every five stars become one crown. */
export function Marks({ count }: { count: number }) {
  const crowns = Math.floor(count / 5);
  return (
    <span className="el-marks">
      <span className="sr-only">{count === 1 ? "1 person joined" : `${count} people joined`}</span>
      {Array.from({ length: crowns + (count % 5) }, (_, index) => (
        <svg key={index} viewBox="0 0 24 24" aria-hidden="true">
          <path d={index < crowns ? crownPath : starPath} />
        </svg>
      ))}
    </span>
  );
}

const places = ["First place", "Second place", "Third place"];

export function BuilderCard({ builder, place }: { builder: Ranked; place?: number }) {
  return (
    <li className="el-builder" data-place={place}>
      <div>
        {builder.photo === false ? (
          <span className="el-builder-initials" aria-hidden="true">
            {builder.first[0]}
            {builder.last[0]}
          </span>
        ) : (
          <Image
            src={`/elite-life/builders/${builder.id}.webp`}
            alt=""
            width={480}
            height={560}
            sizes={place ? "(min-width: 760px) 360px, 45vw" : "(min-width: 1000px) 200px, (min-width: 600px) 24vw, 46vw"}
          />
        )}
        <p>
          {place ? <span className="sr-only">{places[place - 1]}: </span> : null}
          <strong>{builder.first}</strong> <span>{builder.last}</span>
          <Marks count={builder.count} />
        </p>
      </div>
    </li>
  );
}

/** First place stands in the centre in gold, second on the left in silver, third on the right in bronze. */
export function Podium({ builders }: { builders: Ranked[] }) {
  return (
    <ol className="el-podium" data-loop>
      {builders.slice(0, 3).map((builder, index) => (
        <BuilderCard key={builder.id} builder={builder} place={index + 1} />
      ))}
    </ol>
  );
}

export function BuilderGrid({ builders, columns, children }: { builders: Ranked[]; columns: number; children?: React.ReactNode }) {
  return (
    <ul className="el-builders" style={{ ["--cols" as string]: columns }}>
      {builders.map((builder) => (
        <BuilderCard key={builder.id} builder={builder} />
      ))}
      {children}
    </ul>
  );
}
