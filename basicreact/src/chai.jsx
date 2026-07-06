import { useState } from 'react'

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
    <h1>Counter {counter}</h1>
    <button onClick={addValue}
    >Add Value</button>
    <button onClick={removeValue}
    >Remove Value</button>
    </>
    )
}

export default Chai