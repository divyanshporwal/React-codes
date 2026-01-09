import React, { useEffect, useState } from 'react'

function Github() {
    const [data,setData] = useState([])
    useEffect(() => {
      fetch('https://api.github.com/users/divyanshPorwal')
      .then((res)=>res.json())
      .then(
        (data)=>{
            console.log(data)
            setData(data);
        }
      )

    }, [])
    
  return (
    <div className='bg-amber-900 text-3xl text-amber-50 text-center p-10 flex justify-center items-center flex-col gap-5'>
        <p>Github : {data.name}</p>  
        <img className='rounded-full' src={data.avatar_url} alt="" />
        
    </div>
  )
}

export default Github