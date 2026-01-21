const CELL_SIZE = 50;
const BOARD_SIZE = 10;

export function getCellCenter(cell: number) {
  const index = cell - 1;
  const row = Math.floor(index / BOARD_SIZE);
  const col =
    row % 2 === 0
      ? index % BOARD_SIZE
      : BOARD_SIZE - 1 - (index % BOARD_SIZE);

  return {
    x: col * CELL_SIZE + CELL_SIZE / 2,
    y: (BOARD_SIZE - 1 - row) * CELL_SIZE + CELL_SIZE / 2,
  };
}
