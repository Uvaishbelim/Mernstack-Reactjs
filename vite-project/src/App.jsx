import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ClassExamples from './ClassExamples'
import LifecycleClass from './LifecycleClass'
import LifecycleFunc from './LifecycleFunc'
import UserCrud from './UserCrud'
import UserCrud1 from './UserCrud1'
import Crud from './Crud'
import CrudTest from './CrudTest'
import UserComponent from './UserComponent'
import CrudTest1 from './CrudTest1'
import UserComponent1 from './UserComponent1'
import Empcomponent from './Empcomponent'
import RtkCRUDComponent from './RtkCRUDComponent'
import FirebaseCrudComponent from './FirebaseCrudComponent'

function App() {
  let [num,setNum] =useState(0)
  const addCounter = ()=>{
    setNum(num+1)
  }

  return (
    <>
    {/* <FirebaseCrudComponent/> */}
    {/* <RtkCRUDComponent/> */}
    {/* <Empcomponent/> */}
    {/* <UserComponent1/> */}
    <CrudTest1/>
    {/* <UserComponent/> */}
    {/* <CrudTest/> */}
    {/* <Crud/> */}
    {/* <UserCrud1/> */}
    {/* <UserCrud/> */}
    {/* <ClassExamples/> */}
    {/* <LifecycleClass/> */}
    {/* <LifecycleFunc/> */}
    
    </>
  )
}

export default App
