import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // let count=0;
  function increaseClick(){
    // count++;
    // console.log(count)
    if(count<20)
      setCount(count+1)
    else{
      alert('count will not go above 20')
    }
  }
  function decreaseClick(){
    // count--;
    // console.log(count)
    if(count>0)
       setCount(count-1)
    else{
      alert('negative will not appear')
    }
  }


  return (
    <>
      <h2>Our count is {count}</h2>
     <button onClick={increaseClick}>increaseCount</button>
     <button onClick={decreaseClick}>DecreaseCount</button>
    </>
  )
}

export default App
