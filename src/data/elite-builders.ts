/**
 * Elite Builders shown on the Elite Life site. Same list as the approved "Elite Builders of the Year 2026" poster
 * (tools/elite-builders-poster): `joined` = the signup date of each person who joined through them, and sign-ups still
 * in payment verification count (owner, Dec 31). Posters and videos: public/media/elite-builders/ (files under /elite-life/ get redirected), made in tools/elite-builders-poster.
 */
export type EliteBuilder = { id: string; first: string; last: string; joined: string[] };

export const buildersUpdated = "December 31, 2026";

const builders: EliteBuilder[] = [
  { id: "mark", first: "Mark", last: "Pigar", joined: ["2026-11-07"] },
  { id: "lucky", first: "Lucky", last: "Caigoy", joined: ["2026-10-30", "2026-11-09"] },
  { id: "roy", first: "Roy", last: "Remulta", joined: ["2026-11-09", "2026-11-13", "2026-11-14"] },
  { id: "amira", first: "Amira", last: "Estayani", joined: ["2026-11-10", "2026-11-14", "2026-11-17", "2026-11-27", "2026-11-30"] },
  { id: "rad", first: "Rad", last: "Reyes", joined: ["2026-11-10", "2026-11-10", "2026-11-10", "2026-11-23", "2026-11-30", "2026-11-30"] },
  { id: "lenie", first: "Lenie", last: "Del Rosario", joined: ["2026-11-11"] },
  { id: "thoby", first: "Thoby", last: "Magtibay", joined: ["2026-11-13"] },
  { id: "bernadette", first: "Bernadette", last: "Haguring", joined: ["2026-11-16"] },
  { id: "malvin", first: "Malvin", last: "Pontecilla", joined: ["2026-11-14"] },
  { id: "eva", first: "Eva", last: "Prieto", joined: ["2026-11-21", "2026-12-21"] },
  { id: "grace", first: "Grace", last: "Guatlo", joined: ["2026-11-22", "2026-12-03"] },
  { id: "jedh", first: "Jedh", last: "Marcus Mamangon", joined: ["2026-10-10"] },
  { id: "francis", first: "Francis", last: "Joel Ishikawa Agor", joined: ["2026-10-16"] },
  { id: "daniel", first: "Daniel", last: "Malicdem", joined: ["2026-10-19", "2026-12-02"] },
  { id: "michelle", first: "Michelle", last: "Escobido", joined: ["2026-11-23"] },
  { id: "randy", first: "Randy", last: "Dolorito", joined: ["2026-11-24", "2026-11-26", "2026-12-04", "2026-12-28"] },
  { id: "rowena", first: "Rowena", last: "Villalobos", joined: ["2026-11-28", "2026-12-05", "2026-12-05"] },
  { id: "lucy", first: "Jaymie", last: "Gonzales", joined: ["2026-11-30"] },
  { id: "reynante", first: "Reynante", last: "Flores", joined: ["2026-11-21", "2026-11-22", "2026-12-05"] },
  { id: "marilou", first: "Marilou", last: "Mendoza", joined: ["2026-12-03"] },
  { id: "mariavioleta", first: "Maria Violeta", last: "Elises", joined: ["2026-12-05"] },
  { id: "raynand", first: "Raynand", last: "Dionido", joined: ["2026-12-14"] },
  { id: "bing", first: "Bing", last: "Perez De Tagle", joined: ["2026-12-19"] },
  { id: "cynthia", first: "Cynthia", last: "Avila", joined: ["2026-12-25"] },
  { id: "amy", first: "Amy", last: "Cablay", joined: ["2026-12-30"] },
  { id: "elvira", first: "Elvira", last: "Almodiel", joined: ["2026-12-30"] },
  { id: "marisyl", first: "Marisyl", last: "Guro", joined: ["2026-12-30"] },
  { id: "richard", first: "Richard", last: "Abalorio", joined: ["2026-11-30", "2026-11-30"] },
];

export type Ranked = EliteBuilder & { count: number };

/** Most sign-ups first. Ties go to whoever reached that count first. Pass "2026-12" for one month. */
export function rankBuilders(month = ""): Ranked[] {
  return builders
    .map((builder) => ({ ...builder, joined: builder.joined.filter((date) => date.startsWith(month)) }))
    .filter((builder) => builder.joined.length > 0)
    .map((builder) => ({ ...builder, count: builder.joined.length }))
    .sort((a, b) => b.count - a.count || a.joined.at(-1)!.localeCompare(b.joined.at(-1)!) || a.joined[0].localeCompare(b.joined[0]));
}

export const totalJoined = (list: Ranked[]) => list.reduce((sum, builder) => sum + builder.count, 0);
