import { useState } from 'react'
import './App.css'
import Chai from './chai'

function App() {
  const [counter,setCounter] = useState(0)

  const addValue=()=>{
    if(counter<20){
    setCounter(counter+1)
    console.log("Clicked", counter);
    // counter=counter+1 
    }
  }
  const removeValue=()=>{
    if(counter>0){
    // console.log("Clicked",counter);
    setCounter(counter-1)
  }
};
  
  return (
     <>
     <Chai/>
    <h1>Chai aur react</h1>
    <h2> Counter:{counter}</h2>
    <button onClick={addValue}
     >Add value</button>
    <br/>
    <button onClick={removeValue}
    >Remove value</button>
   </>

  )
}

export default App
