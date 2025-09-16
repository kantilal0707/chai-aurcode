import { useState } from 'react'
import './App.css'
// assignment when valuer is  equal to 20 so counter is stopped
// when counter vlaue is not go beyond 0
function App() {
  let[counter , setCounter] = useState(15)
 
  const addValue = () => {
    if (counter >= 20){
      alert("counter value is greater than 20")

       
    }
    counter = counter +1;
      setCounter((prevCounter)=>prevCounter+1);
      setCounter((prevCounter)=>prevCounter+1);
      setCounter((prevCounter)=>prevCounter+1);
    
   
    
  }
    const removeValue = ()=>{
      if (counter){
      counter = counter -1;
      setCounter((prevCounter)=>prevCounter-1);
      setCounter((prevCounter)=>prevCounter-1);
      setCounter((prevCounter)=>prevCounter-1);
      }
       

  }
  

  return (
   
    <>
      <h1>Kanti and react</h1>
      <h2>counter values:{counter} </h2>
      
      <button 
      onClick={addValue}>Add Value:{counter}</button>
      <br />
      <br />
      <button 
      onClick={removeValue}>decrease Value:{counter}</button>

    </>
  )
}

export default App
