import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Form from './Form.jsx'
import "tailwindcss";
// import Users from './componenet/Users.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      

{/* <Users/> */}
      <Form/>
    </>
  )
}

export default App
