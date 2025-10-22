import React, { useState } from 'react'
import Silk from './silk'
import { log } from 'three/tsl'

function App() {
  const [count, setcount] = useState(0);
  function increameNum() {
    setcount(count+1);
  }
  function decreasNum() {
    setcount(count-1);
  }
  return (
    <div className='relative h-screen w-screen '>
      <div className='absolute inset-0 -z-10'>
        <Silk />
      </div>
      <div className='flex items-center justify-center h-full'>
        <div className='h-[500px] w-[400px] bg-neutral-400/30 rounded-4xl text-neutral-300 backdrop-blur-2xl p-10'>
        <div className='flex justify-center py-15 pb-25 text-8xl '><h1>{count}</h1></div>
        <div className='flex justify-center gap-17  pt-20'>
          <div><button onClick={increameNum} className='p-3 px-4 w-[100px] bg-neutral-300/30 rounded-4xl text-neutral-200 backdrop-blur-2xl hover:bg-neutral-100/30 text-4xl'>+</button></div>
          <div><button onClick={decreasNum} className='p-3 px-4  w-[100px] bg-neutral-300/30 rounded-4xl text-neutral-200 backdrop-blur-2xl hover:bg-neutral-100/30 text-4xl'>-</button></div>
        </div>
        </div>
      </div>
    </div>
  )
}

export default App
