import React from 'react';
import { useNavigate } from 'react-router-dom';

export const LoginValidation = () => {

    const navigate = useNavigate();

    const handleClick = () => {
        const userName = document.getElementById("userid").value;
        const userPass = document.getElementById("psid").value;

        const name = "Kamali";
        const pass = "1234";

        if (userName === name && userPass === pass) {
            alert("Login Done...");
            navigate("/home");
        }
        else if (userName === name && userPass !== pass) {
            alert("Login failed.. Check your password");
        }
        else if (userName !== name && userPass === pass) {
            alert("Login Failed.. Check your name");
        }
        else {
            alert("Login failed.. Check your details..");
        }
    }

    return (
        <div>
            <h2>Login</h2>

            <label>Enter name:</label>
            <input type="text" id="userid" />

            <br /><br />

            <label>Enter your Password:</label>
            <input type="password" id="psid" />

            <br /><br />

            <button onClick={handleClick}>Login</button>

            <br /><br />

            <button onClick={() => navigate("/signin")}>
                Create Account
            </button>
        </div>
    );
};