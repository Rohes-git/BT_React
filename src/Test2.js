
import {useState} from "react";
import "./run.css"

export const Theme=()=>{
    const [theme,setTheme]=useState("light");

    const changeTheme=()=>{
        setTheme(theme==="light"?"dark":"light");
    }
    const style={
        backgroundColor: theme === "light" ? "black": "white",
        color:theme === "light" ? "white" : "black"
    }



    return (
        <>
            <h1 align={"center"}>Theme Changer</h1>
            <button onClick={changeTheme}>ON/OFF</button>
            <div style={style}>
            <br></br>
                <h1>Theme:{theme}</h1>
            </div>


        </>
    );
}