'use client'
import React, { useState } from 'react'

const page = () => {

  const [num, setnum] = useState(0);

  const change = () =>{
    setnum(num+1);
  }

  const dec = () =>{
    setnum(num-1);
  }

  return (
    <div className='flex flex-col items-center justify-center h-screen gap-2'>
      <h1 className='text-4xl'>value of a is <span className='text-green-600'>{num} </span></h1>
      <button onClick={change} className='p-2 bg-blue-700 cursor-pointer rounded-2xl transition-all active:scale-75'>change+</button>
      <button onClick={dec} className='p-2 bg-red-700 cursor-pointer rounded-2xl transition-all active:scale-75'>change-</button>
    </div>
  )
}

export default page