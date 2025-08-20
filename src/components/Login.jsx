import React from 'react'
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({setUser}) => {
    const [username, setUsername] = useState("");
    const navigate = useNavigate();
    function handleSubmit(e) {
        e.preventDefault();

        if (!username) return; // simple validation

        // ✅ update App's user state
        setUser({ username });

        // ✅ navigate to dashboard
        navigate("/dashboard");
    }

  return (
    <div>
      <div style={{ padding: "2rem" }}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
    </div>
  )
}

export default Login
