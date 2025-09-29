import React, { useState } from "react";

function SimpleLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [cpassword, setCPassword] = useState("");
    const [error, setError] = useState({});
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^[a-zA-Z0-9._%+-]{8,}$/

    const handleSubmit = (e) => {
        e.preventDefault();

        let newErrors={};

        console.log(email,password,error)

        if(!email){
            console.log("Error : Email is required")
            newErrors.email="email is required"
        }
        else if(!emailRegex.test(email)){
            newErrors.emailRegex ="Email is not valid";
        }

        if(!password){
            console.log("Error : Password is required")
            newErrors.password="Password is required"
        }
        else if(!passwordRegex.test(password)){
            newErrors.passwordRegex=("Enter a valid password");
        }
        else if(password.length <= 5) newErrors.passwordLength = "Enter 6 characters";
        setError(newErrors);
        console.log(error);
        console.log(newErrors.passwordLength);


        if(!cpassword){
            newErrors.cpassword="Confirm password is required";
        }
        else if(password!==cpassword){
            newErrors.cpassword="Password doesn't Match";
        }

    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Login Form</h2>

            <input
                type="text"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                
                
            />
            <br /><br />
            {error && <p style={{color:"red"}}>{error.email}</p>}
            {error && <p style={{color:"red"}}>{error.emailRegex}</p>}

            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                
            />

            {error && <p style={{color:"red"}}>{error.passwordRegex}</p>}
            {error && <p style={{color:"red"}}>{error.password}</p>}
            {error && <p style={{color:"red"}}>{error.passwordLength}</p>}

            <input
                type="password"
                placeholder="Enter confirm Password"
                value={cpassword}
                onChange={(e) => setCPassword(e.target.value)}
                
            />
            <br></br>
            {error && <p style={{color:"red"}}>{error.cpassword}</p>}

            <button type="submit">Login</button>
        </form>
    );
}

export default SimpleLogin;