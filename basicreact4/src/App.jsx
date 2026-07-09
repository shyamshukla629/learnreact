import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import User from './component/User'
import "tailwindcss";
import Login from './component/Login'
import Square from './component/Square'
import Profile from './component/Profile'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <User/> */}
    <Login/>
    <Square/>
    <Profile/>
    </>
  )
}

export default App
