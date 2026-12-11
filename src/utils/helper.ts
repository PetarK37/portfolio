// First job started Jul 2023 (FortixTech). Floors to whole years, e.g. 2y11m -> 2.
export function getYearsOfExperience(now: Date = new Date()): number {
  const start = new Date(2023, 6);
  const months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  return Math.floor(months / 12);
}

