import { useState } from "react";

export default function Counter() {
  const [counter, setCounter] = useState(0);

  return (
    <div>
      <p>
        Number: <span className="text-red-700 font-bold">{counter}</span>
      </p>

      <button
        onClick={() => setCounter((prev) => prev + 1)}
        className="bg-blue-500 text-white font-bold px-3 py-1 m-1"
      >
        Increment
      </button>

      <br />

      <button
        onClick={() => setCounter((prev) => prev - 1)}
        className="bg-blue-500 text-white font-bold px-3 py-1 m-1"
      >
        Decrement
      </button>

      <br />

      <button
        onClick={() => setCounter(0)}
        className="bg-red-500 text-white font-bold px-3 py-1 m-1"
      >
        Reset
      </button>
    </div>
  );
}