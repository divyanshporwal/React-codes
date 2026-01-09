import { useState } from 'react'
import './App.css'

function App() {
  const [color,setColor]=useState("red");

  function handleClick(currColor){
     setColor(currColor)
  }

  return (
    <div className="w-full h-screen duration-200"
      style={{backgroundColor:color}}>
        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>

          <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-2xl'>
             <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg focus:ring-2 focus:ring-blue-500' style={{backgroundColor:"red"}} onClick={() => handleClick("red")}>Red</button>
            <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor:"blue"}} onClick={() => handleClick("blue")}>blue</button>
            <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor:"olive"}} onClick={() => handleClick("olive")}>olive</button>
            <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor:"yellow"}} onClick={() => handleClick("yellow")}>yellow</button>
            <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor:"green"}} onClick={() => handleClick("green")}>green</button>
            <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor:"black"}} onClick={() => handleClick("black")}>black</button>
            <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor:"grey"}} onClick={() => handleClick("white")}>white</button>
            <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor:"orange"}} onClick={() => handleClick("orange")}>orange</button>
            <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor:"violet"}} onClick={() => handleClick("violet")}>violent</button>

          </div>
        </div>
       
          
   </div>
    
  )
}

export default App
