const Firstcomponent = ({myname,myage})=>{
    return(
        <>
        <div>
            <h3>Component is created by me..</h3>
            {/* <h4>my Name is - {props.myname}</h4>
            <h4>my Age is - {props.myage}</h4> */}
            <h4>my Name is - {myname}</h4>
            <h4>my Age is - {myage}</h4>
        </div>
        </>
    )
}

export default Firstcomponent
