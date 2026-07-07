import { useState } from 'react'
import "tailwindcss";

function Chai(){
    const [counter,setCounter]=useState(0);
    const addValue=()=>{
        if(counter<20){
        setCounter(counter+1)
        console.log("Clicked",counter)
    }
    };
    const removeValue=()=>{
        if(counter>0){
            setCounter(counter-1)
        }
    }

    return (
    <>
    <h1 className="text-6xl font-extrabold text-white bg-red-600 px-6 py-3 rounded-x2">Counter {counter}</h1>
    <button onClick={addValue} 
    className="px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 active:scale-95 transition-all duration-300 text-white font-semibold shadow-lg"
    >Add </button>
    <button onClick={removeValue}
    className="px-6 py-3 rounded-xl bg-green-500 hover:bg-red-600 active:scale-95 transition-all duration-300 text-white font-semibold shadow-lg"
    >Remove </button>
    </>
    )
}

export default Chai