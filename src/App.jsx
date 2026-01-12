import { useState } from "react"

function App() {

  const [color, setColor] = useState("linear-gradient(135deg, #f6d365 0%, #fda085 25%, #a1c4fd 50%, #c2e9fb 75%, #fbc2eb 100%)")

  return (
    <>
      <div
        className="w-full min-h-screen duration-300 p-4"
        style={{ background: color }}
      >
        {/* Bottom Control Panel */}
        <div
          className="
            fixed bottom-4 left-1/2 -translate-x-1/2
            bg-white rounded-2xl shadow-lg
            p-3
            flex flex-wrap justify-center gap-2
            max-w-[95%] sm:max-w-[80%] md:max-w-[70%]
          "
        >
          {/* Buttons */}
          <button className="bg-orange-400 px-3 py-1 rounded-lg font-semibold" onClick={() => setColor("orange")}>
            Orange
          </button>

          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg font-semibold" onClick={() => setColor("blue")}>
            Blue
          </button>

          <button className="bg-green-500 px-3 py-1 rounded-lg font-semibold" onClick={() => setColor("green")}>
            Green
          </button>

          <button className="bg-black text-white px-3 py-1 rounded-lg font-semibold" onClick={() => setColor("black")}>
            Black
          </button>

          <button className="bg-pink-400 px-3 py-1 rounded-lg font-semibold" onClick={() => setColor("hotpink")}>
            Pink
          </button>

          <button className="bg-yellow-300 px-3 py-1 rounded-lg font-semibold" onClick={() => setColor("yellow")}>
            Yellow
          </button>

          <button className="bg-red-500 px-3 py-1 rounded-lg font-semibold" onClick={() => setColor("red")}>
            Red
          </button>

          {/* Color Picker */}
          <div className="flex flex-col items-center">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="cursor-pointer w-10 h-10 rounded-full"
            />
            <p className="text-[10px] opacity-70">
              Custom
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
