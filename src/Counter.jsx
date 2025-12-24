import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  // increment handler //

  const handleIncrement = () => {
    setCount(count + 1);
  };

  // decrement handler //

  const handleDecrement = () => {
    if (count > 0) setCount(count - 1);
  };

  // reset handler //

  const handleReset = () => {
    setCount(0);
  };
  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <div className="p-6 rounded-lg bg-white shadow-md text-center">
        <h1 className="text-2xl text-gray-800 mb-5 font-bold">
          My Counter App
        </h1>
        <p className="text-gray-600 text-xl m-6">Count: {count}</p>
        <div className="flex space-x-4">
          {/* increase button */}
          <button
            onClick={handleIncrement}
            className="bg-green-500 text-white font-semibold hover:bg-green-800 rounded-lg px-4 py-2 transition"
          >
            Incease (+)
          </button>
          {/* decrease button */}

          <button
            onClick={handleDecrement}
            className="bg-red-500 text-white font-semibold hover:bg-red-800 rounded-lg px-4 py-2 transition"
          >
            Decease (-)
          </button>

          {/* reset button */}

          <button
            onClick={handleReset}
            className="bg-blue-500 text-white font-semibold hover:bg-blue-800 rounded-lg px-4 py-2 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
