import Image from "next/image";
import Link from "next/link";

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

/** Builders grouped by how many people joined, as readable text beside the poster. */
export function BuilderNames({ builders }: { builders: Ranked[] }) {
  const counts = [...new Set(builders.map((builder) => builder.count))];
  return (
    <dl className="el-names">
      {counts.map((count) => (
        <div key={count}>
          <dt>
            <Marks count={count} />
          </dt>
          <dd>
            {builders
              .filter((builder) => builder.count === count)
              .map((builder) => `${builder.first} ${builder.last}`)
              .join(", ")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Each builder's own poster, as posted in the group. Opens full size. `openHref` adds the one empty slot. */
export function PosterGrid({ builders, month, name, openHref }: { builders: Ranked[]; month: string; name: string; openHref?: string }) {
  return (
    <ul className="el-poster-grid">
      {builders.map((builder) => {
        const src = `/media/elite-builders/${month}/${builder.id}.webp`;
        return (
          <li key={builder.id}>
            <a href={src} target="_blank" rel="noreferrer">
              <Image
                src={src}
                alt={`${name} poster of ${builder.first} ${builder.last} (opens full size)`}
                width={1080}
                height={1350}
                sizes="(min-width: 1000px) 220px, (min-width: 600px) 30vw, 46vw"
              />
            </a>
          </li>
        );
      })}
      {openHref ? (
        <li>
          <Link href={openHref} className="el-open-slot">
            <strong>Your name could be here</strong>
            <span>See how to start</span>
          </Link>
        </li>
      ) : null}
    </ul>
  );
}
