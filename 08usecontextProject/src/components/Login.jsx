import React, { useContext, useState } from 'react'
import userContext from '../Context/UserContext'

function Login() {
    const [username,setUsername] = useState('')
    const [password,setPassword] = useState('')

    const {setUser} = useContext(userContext)

    const handleCLick = (e) => {
        e.preventDefault()
        setUser({username,password})
    }

  return (
    <div>
        <h2>Login</h2>
        <input type="text"
         value={username}
         onChange={(e)=>(setUsername(e.target.value))}
         placeholder='userName' />
        <input type="text"
         value={password}
         onChange={(e)=>setPassword(e.target.value)}
        placeholder='Password' />
        <button onClick={handleCLick} >Button</button>
    </div>
  )
}

export default Login