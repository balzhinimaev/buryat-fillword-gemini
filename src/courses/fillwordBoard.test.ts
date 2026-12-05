import { expect, it } from 'vitest';
import { generateFillwordBoard } from './fillwordBoard';

it('covers every size from a single letter to a 10×10 board with continuous word paths', () => {
  for (let count = 1; count <= 100; count++) {
    const text = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.repeat(4).slice(0, count);
    const { grid, size, placedWords } = generateFillwordBoard([{ bur: text, ru: 'пример' }], Array.from);
    expect(size).toBe(Math.ceil(Math.sqrt(count)));
    const path = placedWords[0].path;
    expect(new Set(path.map(({ r, c }) => r + ',' + c)).size).toBe(count);
    expect(path.map(({ r, c }) => grid[r][c]).join('')).toBe(text);
    expect(grid.flat().filter(Boolean)).toHaveLength(count);
    expect(path.slice(1).every(({ r, c }, i) => Math.abs(r - path[i].r) + Math.abs(c - path[i].c) === 1)).toBe(true);
    const rows = grid.filter(row => row.some(Boolean));
    const columns = rows[0].map((_, c) => rows.map(row => row[c]));
    const centred = [rows, columns].some(lines => {
      if (!lines.slice(0, -1).every(line => line.every(Boolean))) return false;
      const edge = lines[lines.length - 1];
      const first = edge.findIndex(Boolean);
      const length = edge.filter(Boolean).length;
      return edge.slice(first, first + length).every(Boolean) &&
        Math.abs(first - (edge.length - first - length)) <= 1;
    });
    expect(centred, 'layout for ' + count + ' letters').toBe(true);
  }
});
