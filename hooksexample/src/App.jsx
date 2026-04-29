import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Refexample from './Refexample'
import Contextexample from './Contextexample'
import UseContextExample from './UseContextExample'
import UserCrud from './UserCrud'
import MemoExample from './MemoExample'
import CustomHooks from './CustomHooks'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h3>Hooks examples</h3> */}
      {/* <Refexample/> */}
      {/* <Contextexample/> */}
      {/* <UseContextExample/> */}
      {/* <UserCrud/> */}
      {/* <MemoExample/> */}
      <CustomHooks/>
    </>
  )
}

export default App
