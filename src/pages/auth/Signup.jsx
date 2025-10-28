import React, { useState } from "react";
import AuthForm from "./Auth";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password || !confirm) {
      setError("Please fill all fields");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    const user = { email, password };
    localStorage.setItem("ticketapp_user", JSON.stringify(user));
    localStorage.setItem("ticketapp_session", JSON.stringify({ email }));
    navigate("/dashboard");
  };

  return (
    <AuthForm title="Sign Up" switchText="Already have an account?" switchLink="/login">
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <button type="submit">Sign Up</button>
      </form>
    </AuthForm>
  );
};

export default Signup;
