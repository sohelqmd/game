import "./App.css"; 

import { useState } from "react";
import Board from "./components/Board";
import Dice from "./components/Dice";
import snakesAndLadders from "./data/snakesandladders";

function App() {
  const [position, setPosition] = useState<number>(0);
  const [dice, setDice] = useState<number>(0);

  function rollDice() {
    const diceValue = Math.floor(Math.random() * 6) + 1;
    let newPosition = position + diceValue;

    if (newPosition > 100) return;

    if (snakesAndLadders[newPosition]) {
      newPosition = snakesAndLadders[newPosition];
    }

    setDice(diceValue);
    setPosition(newPosition);

    if (newPosition === 100) {
      setTimeout(() => {
        if (window.confirm("🎉 You won! Play again?")) {
          setPosition(0);
          setDice(0);
        }
      }, 100);
    }
  }

  return (
     <div className="game-container">
      
      {/* LEFT SIDE */}
      <div className="left">
        <Board position={position} />
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <Dice dice={dice} rollDice={rollDice} />
        <p>Player Position: {position}</p>
      </div>
    </div>
    
  );
}

export default App;
