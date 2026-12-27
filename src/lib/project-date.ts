const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Accepts "In Progress", "Dec 2026" or "2026". A bare year ranks below every dated month of that year. */
function dateRank(dates: string) {
  if (dates === "In Progress") return Infinity;
  const [first, second] = dates.split(" ");
  return second ? Number(second) * 13 + MONTHS.indexOf(first) + 1 : Number(first) * 13;
}

/** Newest first, with unfinished projects on top. Ties keep the order used in the data file. */
export function sortByNewest<T extends { dates: string }>(projects: readonly T[]): T[] {
  return projects
    .map((project) => ({ project, rank: dateRank(project.dates) }))
    .sort((a, b) => (a.rank === b.rank ? 0 : b.rank > a.rank ? 1 : -1))
    .map(({ project }) => project);
}
