import React, { useMemo, useState } from 'react'

const MemoExample = () => {
    const[count,setCount]=useState(0)
    const[num,setNum]=useState(10)
    let addcalc=(count)=>{
        console.log ('add count func called..');
        for(let i=0;i<=10000;i++){
            count+=i
        }
        return count
    }
    let calc = useMemo(()=>{
        return addcalc(count)
    },[count])
    const addcount=()=>{
        console.log('add count func called..')
        setCount(num+1)
    }
    const addNum=()=>{
        console.log('add num func called..')
        setNum(num+2)
    }
  return (
    <div>
        <h3>calc is --{calc} </h3>
        <h4>count is --{count}</h4>
        <button onClick={addcount}>Add Count</button>
        <h4>number is --{num}</h4>
        <button onClick={addNum}>Add Number</button>
    </div>
  )
}

export default MemoExample