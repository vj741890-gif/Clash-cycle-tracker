import { useState } from "react";

export default function OpponentCycleTracker() {
  const [hand, setHand] = useState(["?", "?", "?", "?"]);
  const [next, setNext] = useState(["?", "?", "?", "?"]);

  const playCard = (index: number) => {
    const playedCard = hand[index];
    if (playedCard === "?") return;

    const newHand = [...hand];
    newHand[index] = next[0];
    const newNext = [...next.slice(1), playedCard];

    setHand(newHand);
    setNext(newNext);
  };

  const updateCard = (index: number) => {
    const cardName = prompt("Enter card name:", hand[index]);
    if (cardName) {
      const newHand = [...hand];
      newHand[index] = cardName;
      setHand(newHand);
    }
  };

  return (
    <div className="p-6 grid gap-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-center">Opponent Cycle Tracker</h1>

      <div className="grid grid-cols-4 gap-2">
        {hand.map((card, i) => (
          <button
            key={i}
            className="border p-2 rounded-xl h-16"
            onClick={() => playCard(i)}
            onDoubleClick={() => updateCard(i)}
          >
            {card}
          </button>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-center">Next in Cycle</h2>
      <div className="grid grid-cols-4 gap-2">
        {next.map((card, i) => (
          <div key={i} className="border p-2 rounded-xl h-16 flex items-center justify-center">
            {card}
          </div>
        ))}
      </div>

      <button
        className="mt-4 bg-red-500 text-white p-2 rounded-xl"
        onClick={() => {
          setHand(["?", "?", "?", "?"]);
          setNext(["?", "?", "?", "?"]);
        }}
      >
        Reset
      </button>
    </div>
  );
}