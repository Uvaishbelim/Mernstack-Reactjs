import React, { useState } from 'react'

const CrudTest1 = () => {
    const[name,setName]=useState('')
    const[age,setAge]=useState('')
    const[id,setId]=useState('')
    const[alldata,setAlldata]=useState([])
    const saveData =(e)=>{
        e.preventDefault()
        if (id !== "") {
            //update
            let res = alldata.map((i,index)=>{
                if(index==id){
                    i.name =name
                    i.age=age
                }
                return i
            })
            setAlldata(res)
        } else {
            //insert
            setAlldata([
                ...alldata,
                {
                    "name":name,
                    "age":age
                }
            ])
        }
        setId("")
        setName("")
        setAge("")
    }
    const delfun=(id)=>{
        let res = alldata.filter((i,index)=>{
            return index!=id
        })
        setAlldata(res)
    }
    const editfun=(id)=>{
        let res =alldata.find((i,index)=>{
            return index==id
        })
        setName(res.name)
        setAge(res.age)
        setId(id)
    }
  return (
    <div>
        <h3>user information</h3>
        <form action="#" method='post' onSubmit={saveData}>
            <label htmlFor="">Name:</label>
            <input type="text" name="name" id="" value={name} onChange={(e)=>{setName(e.target.value)}} /><br /><br />
            <label htmlFor="">Age</label>
            <input type="number" name="age" value={age} id="" onChange={(e)=>{setAge(e.target.value)}}  /><br /><br />
            <input type="submit" value={'save'}  /><br /><br />

        </form>
        <table border={2} width={300}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Age</th>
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
                                <td>
                                    <button onClick={()=>{editfun(index)}}>Edit</button>
                                    <button onClick={()=>{delfun(index)}}>Delete</button>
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

export default CrudTest1