import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";

function Signup() {
  const navigate = useNavigate();
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  async function handelSignup() {
    if (!Name || !Email || !Password) {
      alert("Fill all the fields");
    } else {
      const formData = {
        myName: Name,
        myEmail: Email,
        myPassword: Password,
      };

      const result = await fetch("https://68870f26071f195ca97f1585.mockapi.io/users", {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (result.ok) {
        alert("Account created successfully");
        navigate("/login");
      } else {
        alert("Failed to create account");
        setName("");
        setEmail("");
        setPassword("");
      }
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Create an Account</h2>

        <label htmlFor="name">Name</label>
        <input
          id="name"
          value={Name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Enter your name"
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Enter your email"
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          value={Password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Enter your password"
        />

        <button onClick={handelSignup}>Sign Up</button>
      </div>
    </div>
  );
}

export default Signup;