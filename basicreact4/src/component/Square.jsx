import {useState} from 'react'

function Square() {
  const[value, setValue]=useState(null);
  function handleClick(){
    setValue('X')
  }
  return (  
    <>
    <div className="board=row">
    <button className="square">1</button>
    <button className="sqaure">2</button>
    <button className="sqaure">3</button>
    </div>
     <div className="board-row">
    <button className="square">4</button>
    <button className="sqaure">5</button>
    <button className="sqaure">6</button>
    </div>
     <div className="board-row">
    <button className="square">7</button>
    <button className="sqaure">8</button>
    <button className="sqaure">9</button>
    </div>
    </>
  )
}

export default Square