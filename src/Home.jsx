import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import { Dashboard } from './Dashboard';
import { About } from './About';
import { Contact } from './Contact';
import {LoginValidation} from './LoginValidation';
import { Signin } from './Signin';

export const Home = () => {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<LoginValidation />} />

                <Route path="/signin" element={<Signin />} />

                <Route path="/home" element={
                    <div style={{ textAlign: "center" }}>
                        <h1>🍴 Kamali's Restaurant</h1>

                        <nav>
                            <Link to="/home">Home</Link> |{" "}
                            <Link to="/about">About</Link> |{" "}
                            <Link to="/contact">Contact</Link>
                        </nav>

                        <hr />

                        <Dashboard />
                    </div>
                } />

                <Route path="/about" element={
                    <div style={{ textAlign: "center" }}>
                        <h1>🍴 Kamali's Restaurant</h1>

                        <nav>
                            <Link to="/home">Home</Link> |{" "}
                            <Link to="/about">About</Link> |{" "}
                            <Link to="/contact">Contact</Link>
                        </nav>

                        <hr />

                        <About />
                    </div>
                } />

                <Route path="/contact" element={
                    <div style={{ textAlign: "center" }}>
                        <h1>🍴 Kamali's Restaurant</h1>

                        <nav>
                            <Link to="/home">Home</Link> |{" "}
                            <Link to="/about">About</Link> |{" "}
                            <Link to="/contact">Contact</Link>
                        </nav>

                        <hr />

                        <Contact />
                    </div>
                } />

            </Routes>

        </BrowserRouter>
    );
}