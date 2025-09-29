import React,{ useEffect,useState } from "react";

const OTP = () => {
    const [count,setCount]=useState(0);
    
    useEffect( () => {
        console.log(`count changed for count ${count}`);
    },[count]);

    function alertmsg(){
        setCount(count+1);
        alert(`${count}`);
    }

    return (
        <>
        <button onClick={alertmsg}>Alert and Count</button>
        </>
        
    )
}

export default OTP;