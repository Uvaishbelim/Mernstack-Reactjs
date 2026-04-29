import { Component } from "react";


class ClassExamples extends Component{
    constructor(){
        super()
        this.state = {
            count:0
        }
    }
    addCounter = ()=>{
        this.setState({
            count:this.state.count+1
        })
    }
  render(){
    return(
        <div>
            <h3>Class Component Examples</h3>
            <h4>Count is -- {this.state.count}</h4>
            <button onClick={this.addCounter}>Add</button>
            <button onClick={()=>this.setState({count:this.state.count-1})}>Minus</button>
        </div>
    )
  }
}

export default ClassExamples