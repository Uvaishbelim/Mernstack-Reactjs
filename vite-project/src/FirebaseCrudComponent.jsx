import { addDoc, collection , query , onSnapshot, deleteDoc, doc, getDoc, updateDoc } from 'firebase/firestore'
import React, { useState , useEffect } from 'react'
import { db } from './firebase'

const FirebaseCrudComponent = () => {
    const [data , setData] =useState({
        name:"",
        age:""
    })
    const[alldata , setAlldata]=useState([])
    const[id ,setId] =useState('')
    const handlechange =(e)=>{
        const{name ,value }= e.target
        setData({
            ...data,
            [name]: value,
        })
    }
    const saveData =async(e)=>{
        e.preventDefault();
        if (id!='') {
          await updateDoc(doc(db,"empdb",id),data)
        } else {
          await addDoc(collection(db ,"empdb"),data)   
        }
        setId('')
        setData({
          name:'',
          age:''
        })
    }
    useEffect(() => {
      const q = query(collection(db, 'empdb'))
      onSnapshot(q, (i) => {
        setAlldata (i.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })))
      })
    },[])
    const editData =async(id)=>{
      let res = await getDoc(doc(db,"empdb",id))
      setData(res.data())
      setId(id)
    }
    const delData =async(id)=>{
      await deleteDoc(doc(db,"empdb",id))
    }
  return (
    <div>
        <form action="#" method='post' onSubmit={saveData}>
            Name:
            <input type="text" name="name" id="" onChange={handlechange} value={data.name} />
            Age:
            <input type="number" name="age" id=""  onChange={handlechange} value={data.age}/>
            <input type="submit" value={'save'} />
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

export default FirebaseCrudComponent