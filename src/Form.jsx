import {useEffect, useRef, useState} from "react"
import './JSFORMCSS.css'
import Jsformchild from "./Jsformchild";

function JSForm(props){
    const nameref=useRef()
    const passref=useRef()
    // function handlechangeUserName(e){
    //     console.log(e.target.value);
    //     setUser(e.target.value)
    // }

    // function handlechangePass(e){
    //     console.log(e.target.value)
    // }
    function submitaction(e){
        e.preventDefault();
        console.log("name",nameref.current.value);
        console.log("pass",passref.current.value);
    }
    console.log(props.theme);
    function recieve(props){
        console.log(props)
    }

    return(
        <>
        <form onSubmit={submitaction} className={props.theme ? 'box':'boxlight'}>

            USERNAME:
            <input type="text" name="username" className="label" ref={nameref} required/>
            <br></br>
            <br></br>
            PASSWORD:
            <input type="password" name="pass" className="label" id="" ref={passref} required/>
            <br></br><br></br>
            <button type="submit" className="btn">Submit</button>
        </form>
        <h1>Hi </h1>
        <Jsformchild theme={props.theme} sendToParent={recieve}/>
        </>
    )
}

export default JSForm;