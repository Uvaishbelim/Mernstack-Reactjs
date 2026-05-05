import axios from 'axios'
import React, { useEffect ,useState } from 'react'

const ApiCrud = () => {
  const[data,setData]=useState({
    name:'',
    age:'',
  })
  const[id,setId]=useState('')
  const[alldata,setAlldata]=useState([])
  const handlechange=(e)=>{
    const{name , value} =e.target
    setData({
      ...data,
      [name]:value,
    })
  }
  useEffect(()=>{
    disp()
  },[])
  const disp=()=>{
    axios.get("http://localhost:3000/users",data)
    .then((res)=>setAlldata(res.data))
  }
  const savedata =(e)=>{
    e.preventDefault();
    if (id!=="") {
      axios.put("http://localhost:3000/users/"+id,data)
      .then(()=>{console.log('updated')
        disp()
      })
    } else {
      axios.post("http://localhost:3000/users",data)
      .then(()=>{console.log('data saved')
        disp()
      })
    }
  }
  const delData=(id)=>{
    axios.delete("http://localhost:3000/users/"+id)
      .then(()=>{console.log('deleted')
        disp()
      })
  }
  const editData=(id)=>{
    axios.patch("http://localhost:3000/users/"+id)
      .then((res)=>setData(res.data))
      setId(id)
  }
  return (
    <div>
      <h3>ApiCrud</h3>
      <form action="#" method='post' onSubmit={savedata}>
        <label htmlFor="" >Name:</label>
        <input type="text" name="name" id="name" value={data.name} onChange={handlechange} /><br /><br />
        <label htmlFor="">Age:</label>
        <input type="number" name="age" id="age" value={data.age} onChange={handlechange} /><br /><br />
        <input type="submit" value={'save'}/><br /><br />
      </form>
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            alldata.map((i)=>{
              return(
                <tr>
                  <td>{i.id}</td>
                  <td>{i.name}</td>
                  <td>{i.age}</td>
                  <td>
                    <button onClick={()=>editData(i.id)}>edit</button>
                    <button onClick={()=>delData(i.id)}>delete</button>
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

export default ApiCrud