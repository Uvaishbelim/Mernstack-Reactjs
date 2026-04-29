import React, { useState} from 'react'
import styled from 'styled-components'
import mystyle from './mystyle.module.css'
// hooks= usestate
export const StateExample = () => {
    const[count,setCount] =useState(0)
    const addCounter = ()=>{
        setCount(count+1)
    }

    let H4 = styled.h4`
             color:red;
             background-color:yellow`
  return (
    <div>
        {/* <h3>StateExample</h3> */}
        <H4>statExamples</H4>
        <h4>count is -- {count}</h4>
        <button onClick={addCounter}>Add</button>
        <button onClick={()=>setCount(count-1)}>minus</button>
        <div className={mystyle.box}>
          
        </div>
    </div>
  )
}
