import { useState } from 'react'
import './App.css'
import Chai from './chai'
// import Card from './componenet/Card'
import 'tailwindcss'
import Counter from './componenet/Counter'
import BgChanger from './componenet/BgChanger'
import Passwordgen from './componenet/Passwordgen'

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
     {/* <Chai/> */}
    <h1 className="text-6xl font-extrabold text-yellow-300">Chai aur react</h1>
    <h2 className="text-7xl font-extrabold text-red-400"> Counter:{counter}</h2>
    <button onClick={addValue}
    className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-red-600 active:scale-95 transition-all duration-300 text-white font-semibold shadow-lg"
     >Add value</button>
    <br/>
    <button onClick={removeValue}
    className="px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 active:scale-95 transition-all duration-300 text-white font-semibold shadow-lg">
    Remove value</button>
    {/* <Card/> */}
    <Counter/>
    <BgChanger/>
    <Passwordgen/>
   </>

  )
}

export default App
