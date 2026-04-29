import React from 'react'
import { useCallback } from 'react';
import { useState } from 'react'
import Display from './Display';

const UserCrud = () => {
    const[data,setData]=useState({
        name:"",
        age:"",
    });
    const[alldata,setAlldata]=useState([])
    const handlechange=(e)=>{
        const{name,value}=e.target;
        setData({
            ...data,
            [name]:value,
        });
    };
    // returns memoized function
    // to prevent/freeze unnecessary function
    const saveData= useCallback((e)=>{
        e.preventDefault();
        setAlldata([...alldata,data]);
    },[data])
  return (
    <div>
        <form action="#" method='post' onSubmit={saveData}>
            Name;
            <input type="text" name="name" id="name" value={data.name} onChange={handlechange} /><br /><br />
            Age:
            <input type="number" name="age" id="age" value={data.age} onChange={handlechange} /><br /><br />
            <input type="submit" value='save' />
        </form>
        <Display alldata={alldata}/>
    </div>
  )
}

export default UserCrud;