// ChildB.js
import React, { useContext } from "react";
import { userContext } from "./App";

export default function ChildB() {
    const user = useContext(userContext);

    return (
        <>
            <h1>This page is from ChildB</h1>
            <p>Data from App: {user.col1}</p>
        </>
    );
}
