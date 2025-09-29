import React from "react";
import { useDispatch, useSelector } from "react-redux";

const ChildrenForRedux = () => {
    const products = [
        { id: 1, name: "HP", price: 45000 },
        { id: 2, name: "DELL", price: 56000 },
        { id: 3, name: "ACER", price: 38000 }
    ];

    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    return (
        <>
            <h1>CHILDREN FOR REDUX</h1>
            {products.map((item) => (
                <div key={item.id}>
                    <h2>{item.name} - ₹{item.price}</h2>
                    <button
                        onClick={() =>
                            dispatch({ type: "ADD_TO_CART", product: item })
                        }
                    >Add to Cart</button>
                </div>
            ))}

            <h2>Cart Items:</h2>
            {cart.map((i, index) => (
                <div key={index}>
                    <h3>{i.name} - ₹{i.price}</h3>
                </div>
            ))}

            {cart.length > 0 && (
                <button onClick={() => dispatch({ type: "RESET" })}>
                    Clear Cart
                </button>
            )}
        </>
    );
};

export default ChildrenForRedux;
