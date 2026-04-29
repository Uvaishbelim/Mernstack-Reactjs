import React, { useState } from 'react'

const Crud = () => {

  const[name,setName]=useState('')
  const[age,setAge]=useState('')
  const[id,setId]=useState('')
  const[salary,setSalary]=useState('')
  const[alldata,setAlldata]=useState([])

  const savedata =(e)=>{
    e.preventDefault();
    setAlldata([
      ...alldata,
      {
        "name":name,
        "age":age,
        "salary":salary,
      }
    ])
  }

  const deldata =(id)=>{
    let res = alldata.filter((i,index)=>{
      return index != id;
    })
    setAlldata(res);
  }
  const editdata = (id) => {
    let res = alldata.find((i,index)=>{
      return index === id
    })
    setName(res.name);
    setAge(res.age);
    setSalary(res.salary);
    setId(id);
  }

  return (
    <div>
      <h3>user information</h3>
      <form action="#" method='post' onSubmit={savedata}>
        <label htmlFor="">Name:</label>
        <input type="text" name="name" id="" onChange={(e)=>setName(e.target.value)}/><br /><br />
        <label htmlFor="">Age:</label>
        <input type="number" name="age" id="" onChange={(e)=>setAge(e.target.value)}/><br /><br />
        <label htmlFor="">Salary:</label>
        <input type="number" name="salary" id="" onChange={(e)=>setSalary(e.target.value)}/><br /><br />
        <input type="submit" value={'save'} /><br /><br />
      </form>
      <table border={2}>
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>age</th>
            <th>salary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            alldata.map((i,index)=>{
                   return(
                    <tr>
                      <td>{index+1}</td>
                      <td>{i.name}</td>
                      <td>{i.age}</td>
                      <td>{i.salary}</td>
                      <td>
                        <button onClick={()=>deldata(index)} >Delete</button>
                        <button onClick={()=>editdata(index)} >Edit</button>
                      </td>
                    </tr>
                   )
            })
          }
        </tbody>
      </table>
    </div>
  )
}

export default Crud