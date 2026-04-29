import React, { useState } from 'react'

const UserCrud1 = () => {
    const [name,setName]=useState('');
    const [age,setAge]=useState('');
    const[id,setId]=useState('');
    const [salary,setSalary]=useState('');
    const [alldata,setAlldata]=useState([]);

    const saveData = (e)=>{
        e.preventDefault();

        if (id !== "") {
            //update
            let res = alldata.map((i,index)=>{
                if (index === id) {
                    i.name = name
                    i.age = age
                    i.salary=salary
                }
                return i
            })
            setAlldata(res)
        } else {
            //insert
            setAlldata([
                ...alldata,
                {
                    name:name,
                    age:age,
                    salary:salary
                }
            ]);
        }

        setId("")
        setName("")
        setAge("")
        setSalary("")
    };
    const delData=(id)=>{
        let res = alldata.filter((i,index)=>{
            return index != id;
        })
        setAlldata(res);
    }
    const editData=(id)=>{
        let res = alldata.find((i,index)=>{
            return index ==id;
        })
        setName(res.name);
        setAge(res.age);
        setSalary(res.salary);
        setId(id);
    }


  return (
    <div>
        <h3>User Information</h3>
        <form action="#" method='post' onSubmit={saveData} >
            <label htmlFor="">Name:</label>
            <input type="text" name='name' id='' value={name} onChange={(e)=>setName(e.target.value)}/><br /><br />
            <label htmlFor="">Age:</label>
            <input type="number" name='age' id='' value={age} onChange={(e)=>setAge(e.target.value)}/><br /><br />
            <label htmlFor="">Salary:</label>
            <input type="number" name='salary' id='' value={salary}  onChange={(e)=>setSalary(e.target.value)}/><br /><br />
            <input type="submit" value="save" /><br /><br />
        </form>
        <br />
        <br />
        <table border="2">
            <thead>
                <tr>
                    <td>Id</td>
                    <td>Name</td>
                    <td>Age</td>
                    <td>Salary</td>
                    <td>Action</td>
                </tr>
            </thead>
            <tbody>
                {alldata.map((i,index)=>{
                   return(
                    <tr>
                        <td>{index + 1}</td>
                        <td>{i.name}</td>
                        <td>{i.age}</td>
                        <td>{i.salary}</td>
                        <td>
                            <button onClick={()=> editData(index)}>Edit</button>
                            <button onClick={()=> delData(index)}>Delete</button>
                        </td>
                    </tr>
                   ) 
                })}
            </tbody>
        </table>
    </div>
  )
}

export default UserCrud1

