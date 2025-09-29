import React from "react";

const Jsformchild = ({sendToParent})=>{
    const handle = ()=>{
        sendToParent("This value is transfer to parent form child.")
    }
    return(
        <>
        <h1>JSFORM CHILD</h1>
        <button onClick={handle}>Send</button>
        </>
    )
}

export default Jsformchild