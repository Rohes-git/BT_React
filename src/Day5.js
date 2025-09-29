import React, { useState } from "react";

function State() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

  function cancelTime() {
    clearTimeout(timer);
  }

  console.log("Hello before the delay");
  const timer = setTimeout(() => {
    console.log("Hello after Delay");
  }, 3000);

  function AlertMessage() {
    alert("You have been alerted");
  }

  return (
    <>
      <h1>{count}</h1>
      <button onClick={AlertMessage}>Alert</button>
      <button onClick={cancelTime}>Cancel Timeout</button>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
    </>
  );
}

export default State;
