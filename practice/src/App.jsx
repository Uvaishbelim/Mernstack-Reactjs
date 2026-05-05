import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ApiCrudTest from './ApiCrudTest'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <ApiCrudTest/>
    </>
  )
}

export default App
