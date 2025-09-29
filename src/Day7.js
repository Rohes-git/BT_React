import { useState} from "react";
function App(){
    const[toggle,setToggle]=useState(false);
    return(
        <>
        {

        }
        <button onClick={() =>setToggle(!toggle)}>ON/OFF</button>

        </>
    )
}