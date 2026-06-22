import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Signin = () => {

    const navigate = useNavigate();

    const [name, setUser] = useState("");
    const [phno, setPhno] = useState("");
    const [email, setEmail] = useState("");
    const [dob, setDob] = useState("");
    const [pass, setPass] = useState("");
    const [passcon, setPasscon] = useState("");

    const hasNumber = /\d/.test(pass);
    const hasSpecial = /[!@#$%^&*]/.test(pass);

    const handleClick = () => {

        if (!hasNumber) {
            alert("Password must contain at least 1 number");
            return;
        }

        if (!hasSpecial) {
            alert("Password must contain at least 1 special character");
            return;
        }

        if (pass === passcon) {
            alert("Sign in successful");
            navigate("/home");
        }
        else {
            alert("Passwords do not match");
        }
    }

    return (
        <div>
            <h2>Sign Up</h2>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setUser(e.target.value)}
            />

            <br /><br />

            <input
                type="number"
                placeholder="Enter your contact number"
                value={phno}
                onChange={(e) => setPhno(e.target.value)}
            />

            <br /><br />

            <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Enter your password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Re-enter your password"
                value={passcon}
                onChange={(e) => setPasscon(e.target.value)}
            />

            <br /><br />

            <button onClick={handleClick}>Sign Up</button>
        </div>
    )
}