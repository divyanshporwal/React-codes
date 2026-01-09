import { useEffect, useRef, useState } from 'react'
import './App.css'
import { useCallback } from 'react';

function App() {
  const [length, setLength] =useState(5);
  const [numberAllowed,setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password,setPassword] = useState("");
  const passwordRef=useRef(null);

  const passwordGenerator = useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*()_+-=[]{}|<>/?`~"
    for(let i=0;i<length;i++){
      let index=Math.floor(Math.random()*str.length+1)
      pass+=str.charAt(index)
    }
    setPassword(pass)

  },[length,numberAllowed,charAllowed,setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,20)
    window.navigator.clipboard.writeText(password)
  },[password])

  

  // useEffect(()=>{
  //   passwordGenerator()
  // },[passwordGenerator])  //other dependencies such as length,numberAllowed,charAllowed are not necessary because all this make changes invokes usecallback and which changes the passwordGenerator , so passwordGenerator is sufficient

  return (
    <div >
      
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg py-4 my-15 text-orange-400 bg-gray-600 '>
        <h1 className='text-4xl text-center text-white'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white mx-4 my-3'>
          <input type="text" value={password} className='outline-none w-full py-1 px-3 text-gray-400' placeholder="password" ref={passwordRef}  readOnly/>
          <button className='bg-blue-700 px-3 py-0.5 shrink-0 cursor-pointer hover:bg-blue-800' onClick={copyPasswordToClipboard}>copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
            <div className='flex items-center gap-x-1'>
              <input type="range" min={6} max={50} value={length} className='cursor-pointer'
              onChange={(e)=>setLength(e.target.value)}/>
              <label > Length: {length}</label>
            </div>
            <div className='flex items-center gap-x-1'>
              <input type="checkbox" 
              defaultChecked={numberAllowed} 
              id='numberInput'
              onChange={()=>setNumberAllowed((allot)=>!allot)}/>
              <label htmlFor="numberInput">Numbers</label>
            </div>
            <div className='flex items-center gap-x-1'>
              <input type="checkbox" 
              defaultChecked={charAllowed} 
              id='charInput'
              onChange={()=>setCharAllowed((allot)=>!allot)}/>
              <label htmlFor="charInput">Characters</label>
            </div>
        </div>
        <button className='flex items-center bg-blue-800 rounded-2xl p-2 mt-2 mx-auto' onClick={passwordGenerator}>Generate Password</button>

      </div>
    </div>
  )
}


export default App
