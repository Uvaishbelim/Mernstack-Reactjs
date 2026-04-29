import axios from 'axios';
import React, { useEffect, useState } from 'react'

const UserComponent1 = () => {
      const [data, setData] =useState({
            name:"",
            age:"",
        });
        const[id ,setId] = useState('')
        const[alldata, setAlldata]=useState([]);
        const handlechange = (e)=>{
            const{name, value} =e.target;
            setData({
                ...data,
                [name]: value,
            });
    
        };
        const saveData =(e)=>{
            e.preventDefault();
            if(id !== ""){
                axios
                .put("http://localhost:3000/users/" +id,data)
                .then(()=> {console.log("updated")
                    disp()
                });
                
            } else{
                axios
                .post("http://localhost:3000/users",data)
                .then(()=> {console.log("Inserted")
                    disp()
                });
            }
            setData({
                name:'',
                age:""
            })
            setId('')
        };
        useEffect(()=>{
            disp()
        },[]);
        const disp =()=>{
            axios
            .get("http://localhost:3000/users")
            .then((res)=> setAlldata(res.data));
        };
        const delData = (id)=>{
            axios
            .delete("http://localhost:3000/users/"+ id)
            .then(()=>{ console.log("Deleted")
                disp()
            });
        };

        const editData =(id) =>{
            axios
            .patch("http://localhost:3000/users/" +id)
            .then((res)=> setData(res.data));
            setId(id);
        };
  return (
    <div>
        
        <form action="#" method='post' onSubmit={saveData} >
            Name:
            <input type="text" name="name" id="name" value={data.name} onChange={handlechange}/> <br /><br />
            Age:
            <input type="number" name="age" id="age" value={data.age} onChange={handlechange} /> <br /><br />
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
            {alldata.map((i) => {
            return (
              <tr>
                <td>{i.id}</td>
                <td>{i.name}</td>
                <td>{i.age}</td>
                <td>
                  <button onClick={() => editData(i.id)}>Edit</button>
                  <button onClick={() => delData(i.id)}>Delete</button>
                </td>
              </tr>
            );
          })}
            </tbody>
        </table>
    </div>
  )
}

export default UserComponent1