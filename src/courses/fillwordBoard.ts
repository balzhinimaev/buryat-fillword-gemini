import type { Coord, GameState, WordData } from '../gameEngine';

// Leave room for a centred final strip. An even-sided rectangle has a cycle
// which can be opened exactly where that strip meets the preceding row.
function compactPath(count: number, size: number): Coord[] {
  let width = size;
  if (count % width && width % 2 && Math.floor(count / width) % 2) width--;
  const height = Math.floor(count / width);
  const extra = count % width;
  const left = Math.floor((width - extra) / 2);
  const path: Coord[] = [];

  if (!extra || height === 1) {
    for (let r = 0; r < height; r++) {
      for (let c = 0; c < width; c++) path.push({ r, c: r % 2 ? width - 1 - c : c });
    }
    // The only one-row rectangle with a partial strip is a three-cell board.
    if (extra) path.reverse();
  } else {
    const transpose = height % 2 === 1;
    const rows = transpose ? width : height;
    const cols = transpose ? height : width;
    const visit = (r: number, c: number) => path.push(transpose ? { r: c, c: r } : { r, c });
    visit(0, 0);
    for (let r = 0; r < rows; r++) {
      for (let step = 1; step < cols; step++) visit(r, r % 2 ? cols - step : step);
    }
    for (let r = rows - 1; r > 0; r--) visit(r, 0);

    const join = path.findIndex(cell => cell.r === height - 1 && cell.c === left);
    path.push(...path.splice(0, join + 1));
  }

  for (let i = 0; i < extra; i++) path.push({ r: height, c: left + i });
  // Keep the full width of the display in the narrower rectangle case.
  return width === size ? path : path.map(({ r, c }) => ({ r: c, c: r }));
}

export function generateFillwordBoard(words: WordData[], letters: (text: string) => string[]): GameState {
  const entries = words.map(word => ({ word, units: letters(word.bur) }));
  const count = entries.reduce((sum, entry) => sum + entry.units.length, 0);
  if (!count || entries.some(entry => !entry.units.length)) throw new Error('В филлворде есть пустое слово');
  const size = Math.ceil(Math.sqrt(count));
  const path = compactPath(count, size);

  // Reconnect an endpoint to one of its neighbours and reverse the segment
  // between them. Each move preserves a single continuous path over the same cells.
  for (let step = 0; step < count; step++) {
    if (Math.random() < 0.5) path.reverse();
    const head = path[0];
    const neighbours = path.flatMap((cell, index) =>
      index > 1 && Math.abs(cell.r - head.r) + Math.abs(cell.c - head.c) === 1 ? [index] : []);
    if (neighbours.length) {
      const cut = neighbours[Math.floor(Math.random() * neighbours.length)];
      const prefix = path.splice(0, cut).reverse();
      path.unshift(...prefix);
    }
  }

  for (let i = entries.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [entries[i], entries[j]] = [entries[j], entries[i]];
  }
  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
  let offset = 0;
  const placedWords = entries.map(({ word, units }) => {
    const cells = path.slice(offset, offset + units.length);
    offset += units.length;
    cells.forEach(({ r, c }, index) => { grid[r][c] = units[index]; });
    return { word, path: cells };
  });
  return { size, grid, placedWords };
}
