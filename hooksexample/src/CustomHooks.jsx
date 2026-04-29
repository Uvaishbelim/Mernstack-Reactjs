import React, {useEffect,useState} from 'react'
import useApi from './useApi'

const CustomHooks = () => {
    const[user]=useApi("https://jsonplaceholder.typicode.com/users")
    const[post]=useApi("https://jsonplaceholder.typicode.com/posts")
    // useEffect(()=>{
    //     fetch('https://jsonplaceholder.typicode.com/todos/1')
    //         .then(res => res.json())
    //         .then((result)=>setPost(result))
    //     fetch('https://jsonplaceholder.typicode.com/todos/1')
    //         .then(res => res.json())
    //         .then((result)=>setUser(result))
    // })
  return (
    <div>
        <h3>CustomHooks</h3>
        <table>
            <thead>
             <tr>
            <th>Id</th>
            <th>Name</th>
            <th>email</th>
           </tr>
            </thead>
            <tbody>
                {
                    user.map((i,index)=>{
                        return(
                            <tr>
                                <td>{i.id}</td>
                                <td>{i.name}</td>
                                <td>{i.email}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    </div>
  )
}

export default CustomHooks