export const MAX_NAME_LENGTH = 24;

const SPECIAL: Record<string, string> = { ß: 'SS', æ: 'AE', œ: 'OE', ø: 'O', đ: 'D', ł: 'L', ð: 'D', þ: 'TH', ı: 'I' };

/** Splits typed text into words of A–Z letters. Accents are folded; anything without a sign is dropped. */
export function toSignWords(input: string): string[] {
  return input
    .replace(/[ßæœøđłðþı]/gi, char => SPECIAL[char.toLowerCase()] ?? char)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toUpperCase()
    .split(/[\s\-–—_.]+/)
    .map(word => word.replace(/[^A-Z]/g, ''))
    .filter(Boolean);
}

/** True when the text holds letters or digits that have no sign in the game, such as Devanagari or numbers. */
export function hasUnsupportedCharacters(input: string): boolean {
  const folded = input.replace(/[ßæœøđłðþı]/gi, '').normalize('NFD').replace(/\p{M}/gu, '');
  return /[\p{L}\p{N}]/u.test(folded.replace(/[A-Za-z]/g, ''));
}

function wrapWords(words: string[], columns: number): string[] {
  const rows: string[] = [];
  let row = '';
  for (const word of words) {
    let rest = word;
    if (row && row.length + 1 + rest.length <= columns) { row += ` ${rest}`; continue; }
    if (row) rows.push(row);
    while (rest.length > columns) { rows.push(rest.slice(0, columns)); rest = rest.slice(columns); }
    row = rest;
  }
  if (row) rows.push(row);
  return rows;
}

/** Picks the row layout that gives the largest square cell, keeping words whole where it can. */
export function layoutSigns(words: string[], width: number, height: number, maxCell: number): { rows: string[]; cell: number } {
  const longest = Math.max(0, ...words.map(word => word.length));
  let best: { rows: string[]; cell: number } = { rows: [], cell: 0 };
  for (let columns = longest <= 12 ? longest : 8; columns <= words.join(' ').length; columns++) {
    if (columns < 1) continue;
    const rows = wrapWords(words, columns);
    const widest = Math.max(...rows.map(row => row.length));
    const cell = Math.min(maxCell, width / widest, height / rows.length);
    if (cell > best.cell) best = { rows, cell };
  }
  return best;
}
