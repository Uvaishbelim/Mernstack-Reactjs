import React, { useState } from 'react'

const UserComponent = () => {
    const [data, setData] =useState({
        name:"",
        age:"",
    });
    const[id ,setId] = useState("");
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
        if (id !== "") {
            //update
            let res = alldata.map((i,index)=>{
                      if(index==id){
                          i = data
                      }
                      return i
            })
            setAlldata(res)
          } else {
            //insert
            setAlldata([
              ...alldata,
                 data
            ]);
          }
        setData({
            name:"",
            age:"",
        });
    }
    const delData = (id) => {
        // 0 1 2 4 = id=3
        let res = alldata.filter((i, index) => {
          return index != id;
        });
        setAlldata(res);
      };
      const editData = (id) => {
        let res = alldata.find((i, index) => {
          return index == id;
        });
        setData(res);
        setId(id);
      };
  return (
    <div>
        <h3>UserComponent</h3>
        <form action="#" method='post' onSubmit={saveData}>
            <label htmlFor="">Name</label>
            <input type="text" name="name" id="name" value={data.name} onChange={handlechange}/> <br /><br />
            <label htmlFor="">Age</label>
            <input type="number" name="age" id="age" value={data.age} onChange={handlechange} /> <br /><br />
            <input type="submit"  value={"save data"}/> <br /><br />
        </form>
        <table border={"2"}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {alldata.map((i, index) => {
            return (
              <tr>
                <td>{index + 1}</td>
                <td>{i.name}</td>
                <td>{i.age}</td>
                <td>
                  <button onClick={() => editData(index)}>Edit</button>
                  <button onClick={() => delData(index)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  )
}

export default UserComponent