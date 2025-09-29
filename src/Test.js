//React Functional Components & Props
// Task: Build a functional component UserCard that:
// Receives props: name, email, age.
// Displays them in a styled card.
// Create a parent component that maps over an array of users and renders UserCard for each.

import "./run.css"
export const ClassTest = (props) =>{
    return (
        <>
            <div className={"card"}>
                <h2>Name:{props.name}</h2>
                <h2>Age :{props.age}</h2>
                <h2>Email : {props.email}</h2>
            </div>
        </>
);

}
