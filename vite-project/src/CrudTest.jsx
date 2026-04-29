import React, { useState } from 'react'
import { Form, Button, Table, Container, Row, Col } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';

const CrudTest = () => {
    const[name,setName]=useState('')
    const[age,setAge]=useState('')
    const[id, setId]= useState('')
    const[salary,setSalary]=useState('')
    const[alldata,setAlldata]=useState([])

    const savedata = (e)=>{
        e.preventDefault();
        setAlldata([
            ...alldata,
            {
                "name":name,
                "age":age,
                "salary":salary
            }
        ])
        setId("")
        setName("")
        setAge("")
        setSalary("")
    }

    const delData =(id)=>{
        let res = alldata.filter((i,index)=>{
            return index != id;
        })
        setAlldata(res);
    }

  return (
    <Container className="mt-5">
        <Row className="justify-content-center">
            <Col md={6}>
                <h3 className="text-center mb-4">User Info</h3>

                <Form onSubmit={savedata} className="p-4 shadow rounded bg-light">
                    
                    <Form.Group className="mb-3">
                        <Form.Label>Name:</Form.Label>
                        <Form.Control 
                            type="text"
                            value={name}
                            onChange={(e)=>setName(e.target.value)}
                            placeholder="Enter name"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Age:</Form.Label>
                        <Form.Control 
                            type="number"
                            value={age}
                            onChange={(e)=>setAge(e.target.value)}
                            placeholder="Enter age"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Salary:</Form.Label>
                        <Form.Control 
                            type="number"
                            value={salary}
                            onChange={(e)=>setSalary(e.target.value)}
                            placeholder="Enter salary"
                        />
                    </Form.Group>

                    <div className="d-grid">
                        <Button variant="primary" type="submit">
                            Save
                        </Button>
                    </div>

                </Form>
            </Col>
        </Row>

        <Row className="mt-5">
            <Col>
                <Table striped bordered hover responsive>
                    <thead className="table-dark">
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Salary</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            alldata.map((i,index)=>{
                                return(
                                    <tr key={index}>
                                        <td>{index+1}</td>
                                        <td>{i.name}</td>
                                        <td>{i.age}</td>
                                        <td>{i.salary}</td>
                                        <td>
                                            <Button variant="danger" size="sm" onClick={()=>delData(index)}>
                                                Delete
                                            </Button>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </Table>
            </Col>
        </Row>
    </Container>
  )
}

export default CrudTest