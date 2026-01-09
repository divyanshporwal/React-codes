import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
  const { id } = useParams()
  return (
    <div className='text-center bg-amber-950 text-2xl text-white p-4 w-full h-screen '>User: {id}</div>
  )
}

export default User