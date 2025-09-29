import React, {useEffect, useReducer} from "react";
import {reducer,initialState} from "./Action";
import "./run.css"
function ProductCart() {
    const products = [
        { id: 1, name: "Diary Milk", price: 10 },
        { id: 2, name: "Ferraro Roacher", price: 240 },
        { id: 3, name: "Kinder Joy", price: 35 },
    ]
    const [state,dispatch] = useReducer(reducer, initialState);
    useEffect(() => {
        console.log(state);
    },[state]);
    const mapApi = process.env.REACT_APP_MAP;
    console.log(mapApi);

    const ThemeEnv = process.env.REACT_APP_THEME;
    console.log(ThemeEnv);
    return (
        <>
            {products.map((pro) => (
                <div key={pro.id} className={"prd"}>
                    {pro.name}:₹{pro.price}
                    <br></br>
                    <button onClick={()=>{
                        dispatch({type: "ADD", product: pro})
                    }}>Add to Cart</button>
                    <br></br>

                </div>

            ))}
        <hr/>
            <h2>Cart</h2>
            {state.cart.map((item) => (
                <li key={item.id} >
                    {item.name} - ${item.price}
                    <button onClick={()=>{
                        dispatch({type:"REMOVE",id:item.id})
                    }}>Remove</button>
                </li>
            ))}
            <button className={"clearbtn"} onClick={()=>{
                dispatch({type:"CLEAR",})
            }}>CLEAR ALL</button>
        </>



    )

}
export default ProductCart;