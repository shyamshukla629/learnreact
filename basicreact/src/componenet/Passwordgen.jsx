import {useState,useCallback,useEffect,useRef} from 'react'
import 'tailwindcss'


function Passwordgen() {
  const[length,setLength]= useState(8)
  const[numberAllowed,setNumberAllowed]=useState()
  const[charAllowed,setCharAllowed]=useState(false)
  const[password,setPassword]=useState("")
  // useRef hook 
  const passwordRef=useRef(null)
  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%&*"
    for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*str.length)
      pass+=str.charAt(char)
    }

    setPassword(pass)

  }, [length,numberAllowed,charAllowed,setPassword])

  const CopyPasswordToClipboard = useCallback(()=>{
    navigator.clipboard.writeText(password);
    alert("Password Copied");
  },[password])

  useEffect(()=>{passwordGenerator()},[length,numberAllowed, charAllowed, passwordGenerator])
  
 
 
 
 
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient from-indigo-600 via-purple-600 to-pink-500 p-5 bg-gray-500 ">
        <div className="w-full max-w-md rounded-3xl  backdrop-blur-xl border border-white/30 shadow-2xl p-8 text-center bg-cyan-400">
          <h1 className='text-4xl text-center text-white'>Password Generator</h1>
          <div className="flex shadow rounded-lg overflow-hidden mb-4">
            <input 
             type="text"
             value={password}
             className="outline-none w-full py-4 px-6"
             placeholder="Password"
             readOnly
             re={passwordRef}
            />
            <button 
            onClick={CopyPasswordToClipboard}
          className='outline-none bg-blue-600 text-white w-20'> Copy</button>
          </div>
          
        
        <div className='flex text-sm gap-x-2' >
          <div className='flex items-center gap-x-1'>
            <input
             type="range"
             min={8}
             max={30}
             value={length}
             onChange={(e)=>setLength(e.target.value)}
             className='cursor-pointer'
            />
            <label>Length:{length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox"
            checked={numberAllowed}
            id="numberInput"
            onChange={()=>{
              setNumberAllowed((prev)=>!prev);
            }}
            />
             <label htmlFor="numberInput">Numbers</label>

          </div>
          
          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox"
            checked={charAllowed}
            id="charInput"
            onChange={()=>
              setCharAllowed((prev)=>!prev)}
            />
            <label htmlFor="characterInput">Characters</label>

          </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Passwordgen