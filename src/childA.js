// ChildA.js
import React from "react";
import ChildB from "./ChildB";

export default function ChildA() {
    return (
        <>
            <h2>This page is Child A</h2>
            <ChildB />
        </>
    );
}
