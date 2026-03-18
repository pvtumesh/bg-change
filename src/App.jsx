import "tailwindcss";
import './App.css'
import { useState } from "react";

// function changeColor(){
//   let [color, setColor] = useState(black);
//   return(
//     <>
//       {backgroundColor=color}
//     </>
//   )
// }



function App() {
  let [color, setColor] = useState("purple");
  return (
    <>
      <div className="w-screen h-screen" style={{ backgroundColor: color }} >
        <div className="flex flex-wrap justify-center">
          <button onClick={()=> setColor("blue")} className="px-5 py-2 mt-20 bg-blue-500 rounded-xl m-4 outline-dashed hover:bg-blue-700" style={{ color: "white" }}>Blue</button>
          <button onClick={()=> setColor("red")} className="px-5 py-2 mt-20 bg-red-500 rounded-xl m-4 outline-dashed hover:bg-red-700" style={{ color: "white" }}>Red</button>
          <button onClick={()=> setColor("green")} className="px-5 py-2 mt-20 bg-green-500 rounded-xl m-4 outline-dashed hover:bg-green-700" style={{ color: "white" }}>Green</button>
          <button onClick={()=> setColor("pink")} className="px-5 py-2 mt-20 bg-pink-500 rounded-xl m-4 outline-dashed hover:bg-pink-700" style={{ color: "white" }}>Pink</button>
          <button onClick={()=> setColor("olive")} className="px-5 py-2 mt-20 bg-olive-500 rounded-xl m-4 outline-dashed hover:bg-olive-700" style={{ color: "white" }}>Olive</button>
          <button onClick={()=> setColor("black")} className="px-5 py-2 mt-20 bg-black rounded-xl m-4 outline-dashed hover:bg-black-700" style={{ color: "white" }}>Black</button>
        </div>
      </div>
    </>
  )
}

export default App
