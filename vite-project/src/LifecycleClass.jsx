import React, { Component } from 'react'
// shorcut key -> rcc 
 class LifecycleClass extends Component {
    constructor(){
        console.log("constructor called..");
        super();
        this.state ={
            name:"abc",
            age:24,
        };
    }
    componentDidMount(){
        console.log("componentDidMount called..");
        setTimeout(()=>{
            this.setState({
                name:"test",
            });
        },2000);
    }
    static getDerivedStateFromProps(props, state) {
        console.log('getDerivedStateFromProps called.');
        console.log('state is ');
        console.log(state);
        return null
    }
    shouldComponentUpdate(){
        console.log('shouldComponentUpdate called..');
        return true
    }
    getSnapshotBeforeUpdate(prevProps,prevState){
        console.log('prev state is --');
        console.log(prevState);
        return null
    }
    componentDidUpdate(){
        console.log('Finally value updated..');
    }

  render() {
    return (
      <div>
        <h3>LifecycleClass</h3>
        <h4>
            Name & age is -- {this.state.name}---{this.state.age}
        </h4>
      </div>
    );
  }
}

export default LifecycleClass;