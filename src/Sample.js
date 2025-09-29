import React, { useEffect } from "react";

function Name() {
  useEffect(() => {
    let arr = [1, 2, 3, 5, 4, 6, 7, 8];

    // Example: max value using reduce
    let valAns = arr.reduce((acc, cur) => (acc > cur ? acc : cur));
    console.log("Max:", valAns);

    let ans;
    console.log(ans);

    console.log("Hello");

    setTimeout(() => {
      console.log("Hello with delay");
    }, 5000);

    // Fetch data
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched Data:", data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  console.log("hello");

  // Original car object
  const car = {
    vari: "top mode",
    color: "blue",
    price: "10000",
    name: "maruthi"
  };

  // ✅ Spread operator: copy car and update properties
  const newCar = {
    ...car,
    color: "red",       // override color
    owner: "Ravi"       // add new property
  };

  console.log("Original Car:", car);
  console.log("New Car with spread:", newCar);

  return <h2>Check the console for output</h2>;
}

export default Name;
