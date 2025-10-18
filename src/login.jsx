import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handelLogin() {
    const result = await fetch("https://68870f26071f195ca97f1585.mockapi.io/users");
    const response = await result.json();
    const data = response.find(item => item.myEmail === Email && item.myPassword === Password);

    if (data) {
      alert("Login success");
      navigate("/home");
    } else {
      alert("Login failed");
      setEmail("");
      setPassword("");
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login to Your Account</h2>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={Password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <button onClick={handelLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
