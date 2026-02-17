import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Components/counter'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>My task</h1>
        <Counter/>
      </div>
      
    </>
  )
}

export default App
