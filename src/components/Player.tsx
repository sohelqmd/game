type PlayerProps = {
  position: number;
  cellNumber: number;
};

function Player({ position, cellNumber }: PlayerProps) {
  if (position !== cellNumber) return null;
  return <span className="player">🔴</span>;
}

export default Player;
