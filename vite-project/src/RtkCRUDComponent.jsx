import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addFun,deleteFun,updateFun } from './RTK/Rtkreducer';
const RtkCRUDComponent = () => {
    const [data, setData] =useState({
                name:"",
                age:"",
            });
            const[id ,setId] = useState('')
            const alldata=useSelector((state)=>state.Emp.data);
            const handlechange = (e)=>{
                const{name, value} =e.target;
                setData({
                    ...data,
                    [name]: value,
                });
            };
            const dispatch = useDispatch()
            const saveData =(e)=>{
              e.preventDefault()
              if(id!==''){
                dispatch(updateFun({id,data}))
              }else{
                dispatch(addFun(data))
              }
              setId('')
              setData({
                name:'',
                age:''
              })
            }
            const editData =(id)=>{
              let res = alldata.find((i,index)=> index==id)
              setData(res);
              setId(id);
            }
  return (
    <div>
         <form action="#" method='post' onSubmit={saveData} >
            Name:
            <input type="text" name="name" id="" value={data.name} onChange={handlechange}/> <br /><br />
            Age:
            <input type="number" name="age" id="" value={data.age} onChange={handlechange} /> <br /><br />
            <input type="submit"  value={"save data"}/> <br /><br />
        </form>
        <table border={2}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
            {alldata.map((i,index) => {
            return (
              <tr>
                <td>{index+1}</td>
                <td>{i.name}</td>
                <td>{i.age}</td>
                <td>
                  <button onClick={() => editData(index)}>Edit</button>
                  <button onClick={()=>dispatch(deleteFun(index))}>Delete</button>
                </td>
              </tr>
            );
          })}
            </tbody>
        </table>
    </div>
  )
}

export default RtkCRUDComponent