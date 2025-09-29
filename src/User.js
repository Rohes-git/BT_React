import React from "react";
import {useParams} from "react-router-dom";
import iphone17 from "./iphone17.jpeg"
import iphone16 from "./iphone16.jpeg"
export const User = () => {
    const {id}  = useParams();
    return (
        <>
            {id==16 && <div>
                <img src={iphone16} alt="Apple" />
                <h1>Iphone 16 pro max</h1>
            </div>}

            {id==17 && <div>
                <img src={iphone17} />
                <h1>Iphone 17 pro max</h1>
            </div>}


        </>
    );
}