import React, { useState } from "react";
import "./auth.css";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); // toggle between login/signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const toggleForm = () => {
    setError("");
    setEmail("");
    setPassword("");
    setConfirm("");
    setIsLogin(!isLogin);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password || (!isLogin && !confirm)) {
      setError("Please fill all required fields");
      return;
    }

    if (!isLogin && password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    if (isLogin) {
      const savedUser = JSON.parse(localStorage.getItem("ticketapp_user"));
      if (!savedUser || savedUser.email !== email || savedUser.password !== password) {
        setError("Invalid email or password");
        return;
      }
    } else {
      const user = { email, password };
      localStorage.setItem("ticketapp_user", JSON.stringify(user));
    }

    localStorage.setItem("ticketapp_session", JSON.stringify({ email }));
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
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
          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          )}
          <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
        </form>
        <p className="switch-link">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span onClick={toggleForm}>{isLogin ? "Sign Up" : "Login"}</span>
        </p>
      </div>
    </div>
  );
};

export default Auth;
