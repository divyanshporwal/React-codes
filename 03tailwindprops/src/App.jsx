import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-green-400 p-3 rounded-xl mb-4'>Test tailwind</h1>
      <div className='flex flex-row space-x-3.5'>
          <Card username="Divyansh" btn="Show me"/>
          <Card username="Modern time" btn="read me"/>
      </div>
      
    </>
  )
}

export default App
