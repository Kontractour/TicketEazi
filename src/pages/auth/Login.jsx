import React, { useState } from "react";
import AuthForm from "./Auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("ticketapp_user"));
    if (!savedUser || savedUser.email !== email || savedUser.password !== password) {
      setError("Invalid email or password");
      return;
    }

    localStorage.setItem("ticketapp_session", JSON.stringify({ email }));
    navigate("/dashboard");
  };

  return (
    <AuthForm title="Login" switchText="Don't have an account?" switchLink="/signup">
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleLogin}>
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
        <button type="submit">Login</button>
      </form>
    </AuthForm>
  );
};

export default Login;
