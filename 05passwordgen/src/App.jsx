import { useState,useCallback,useEffect,useRef } from "react"

function App() {
  
   const [length, setLength]= useState(8);
   const [numberAllowed, setNumberAllowed] =useState(false);
   const [charAllowed, setCharAllowed] =useState(false);
   const [password, setPassword]=useState("");
   //usecallback hook
  const passgen= useCallback(()=>{ 
  let pass = ""
  let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  if(numberAllowed)str += "0123456789"
  if(charAllowed)str+= "!@#$%^&*()_+-={}[]>."
  for (let i =1; i<= length; i++){
    let char = Math.floor(Math.random()*str.length +1)
    pass += str.charAt(char)
  }
  setPassword(pass)
  },
  [length,numberAllowed,charAllowed,setPassword]
)
const copyPasswordToclipboard = useCallback(()=>{
  passref.current?.select();
  passref.current?.setSelctRange(0,5);
   window.navigator.clipboard.writeText(password)
}, [password])
// use effect hook
useEffect(()=>{
  passgen()
},
  [length,numberAllowed,charAllowed,setPassword,passgen]
)
//use ref hook: it is a reference a value that's not needed for rendering
const passref = useRef()

  return (   
    <>
   
     <div className="w-full flex max-w-mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-grey ">
      <div className="flex w-full shadow rounded-lg overflow-hidden mb-4">
        <input type="text" value={password} className="outline-none w-full py-1 px-3
        " placeholder="password" readOnly ref ={passref} />
      </div>
      <button className="outine-none bg-blue-700 text-white px-3 py-0.5 shrink-0">Copy</button>
     </div>
     <div className="flex text-sm gap-x-2">
      <div className="flex -items-center gap-x-1" >
        <input type="range" min={6} max={20} value={length} className="cursor-pointer"onChange={(e) =>{setLength(e.target.value)}} />
        <label htmlFor="">Length:{length}</label>
        <button onClick={copyPasswordToclipboard} className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">Password</button>
      </div>
      <div className="flex -items-center gap-x-1" >
        <input type="checkbox"defaultChecked={numberAllowed}  id= "numberInput"onChange={() =>{setNumberAllowed((prev)=>
          !prev);
        }} />
        <label htmlFor="">numberInput:{length}</label>
        <button onClick={copyPasswordToclipboard} className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">Password</button>
      </div>
       <div className="flex -items-center gap-x-1" >
        <input type="checkbox"defaultChecked={charAllowed}  id= "characterInput"onChange={() =>{setCharAllowed((prev)=>
          !prev);
        }} />
        <label htmlFor="">characterInput:{length}</label>
        <button onClick={copyPasswordToclipboard} className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">Password</button>
      </div>
     </div>
      
    </>
  )
}

export default App
