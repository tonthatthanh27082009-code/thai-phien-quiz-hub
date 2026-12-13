import crypto from 'node:crypto';

export function shuffleCrypto<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function pickRandomUnique<T>(items: readonly T[], count: number): T[] {
  if (!Number.isInteger(count) || count < 0 || count > items.length) {
    throw new Error(`Invalid draw count ${count} for pool of size ${items.length}`);
  }
  return shuffleCrypto(items).slice(0, count);
}
