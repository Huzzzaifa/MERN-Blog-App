import React, { useState } from "react";
import Header from "../Header";

export default function LoginPage() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    async function login(ev) {
        ev.preventDefault();
        await fetch('http://localhost:4000/login', {
            method: 'POST',
            body: JSON.stringify({username, password}),
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',
        })
    }
    return (
        <div>
            <main>
                <form className="login" onSubmit={login}>
                    <h1>Login</h1>
                    <input
                        type="text"
                        placeholder="username"
                        value={username}
                        onChange={e => setUsername(e.target.value)} />
                    <input
                        type="password" 
                        placeholder="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)} />
                    <button onClick={login}>Login</button>
                </form>
            </main>
        </div>
    );
};