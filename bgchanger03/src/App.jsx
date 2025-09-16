import { useState } from 'react'
import './App.css'

function App() {
 
    const [color , setColor] = useState()
    
  return (
    <>
      <div className='w-full h-screen duratio-200' style ={{backgroundColor:color}}>
        <div className='fixed flex justify-center bottom-12 insert-x-0 px-2'>
          <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl text-white'>
            <button className=' outline-none px-4 py-1 rounded-full' style ={{background:"red"}} onClick={()=>setColor("red")} >Red</button>
            <button className=' outline-none px-4 py-1 rounded-full' style ={{background:"green"}} onClick={()=>setColor("green")} >Green</button>
            <button className=' outline-none px-4 py-1 rounded-full' style ={{background:"yellow"}} onClick={()=>setColor("yellow")} >Yelllow</button>
            <button className=' outline-none px-4 py-1 rounded-full' style ={{background:"blue"}} onClick={()=>setColor("blue")}>Blue</button>
            <button className=' outline-none px-4 py-1 rounded-full' style ={{background:"black"}}onClick={()=>setColor("black")}>black</button>
            <button className=' outline-none px-4 py-1 rounded-full' style ={{background:"orange"}}onClick={()=>setColor("orange")} >Orange</button>
            <button className=' outline-none px-4 py-1 rounded-full' style ={{background:"grey"}} onClick={()=>setColor("grey")}>Grey</button>
            <button className=' outline-none px-4 py-1 rounded-full' style ={{background:"pink"}} onClick={()=>setColor("pink")}>Pink</button>
            <button className=' outline-none px-4 py-1 rounded-full' style ={{background:"brown"}} onClick={()=>setColor("brown")}>Brown</button>
            
          </div>
        </div>
          </div>
    
      
    </>
  )
}

export default App
