import "../styles/Dice.css";

type DiceProps = {
  dice: number;
  rollDice: () => void;
};

function Dice({ dice, rollDice }: DiceProps) {
  return (
    <div className="dice-container">
      <div key={dice} className="dice roll">🎲</div>
      <p>Value: {dice}</p>
      <button onClick={rollDice}>Roll Dice</button>
    </div>
  );
}

export default Dice;
