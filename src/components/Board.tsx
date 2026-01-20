import Player from "./Player";
import "../styles/Board.css";

type BoardProps = {
  position: number;
};

function Board({ position }: BoardProps) {
  return (
    <div className="board">
      {[...Array(100)].map((_, index) => {
        const cellNumber = 100 - index;

        return (
          <div key={cellNumber} className="cell">
            {cellNumber}

            <Player position={position} cellNumber={cellNumber} />

            {cellNumber === 14 && <span className="snake">🐍</span>}
            {cellNumber === 3 && <span className="ladder">🪜</span>}
          </div>
        );
      })}
    </div>
  );
}

export default Board;
