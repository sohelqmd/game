import Player from "./Player";
import "../styles/Board.css";

type BoardProps = {
  position: number;
};

function Board({ position }: BoardProps) {
  const size = 10;

  const getCellNumber = (row: number, col: number) => {
    const base = row * size;
    return row % 2 === 0
      ? base + col + 1
      : base + (size - col);
  };

  return (
    <div className="board">
      {[...Array(size)].map((_, row) =>
        [...Array(size)].map((_, col) => {
          const cellNumber = getCellNumber(9 - row, col);

          return (
            <div key={cellNumber} className="cell">
              <span className="cell-number">{cellNumber}</span>
              <Player position={position} cellNumber={cellNumber} />
            </div>
          );
        })
      )}
    </div>
  );
}


export default Board;
