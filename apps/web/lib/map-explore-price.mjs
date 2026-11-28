// A menu entry matches a ceiling only when a complete documented price
// is at or below it. Never parse formatted strings or treat missing as zero.
export function priceWithinCeiling(row, maxMinor) {
  if (maxMinor === null) return true;
  if (!Number.isSafeInteger(maxMinor) || maxMinor < 0) return false;
  const [, , min, kind, max] = row;
  if (!Number.isSafeInteger(min) || min <= 0) return false;
  if (kind === "exact") return min <= maxMinor;
  if (kind === "multiple") return Number.isSafeInteger(max) && max >= min && max <= maxMinor;
  return false;
}
