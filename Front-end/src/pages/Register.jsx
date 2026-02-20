import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosConfig";
import "../styles/register.css";

const Register = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();
    setError("");

    try {

      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      alert("Registration successful!");
      navigate("/login");

    } catch (err) {

      setError("Registration failed. Email may already exist.");

    }
  };

  return (

    <div className="register-wrapper">

      <div className="register-card">

        <h1 className="register-title">Create Account</h1>
        <p className="register-subtitle">Join ShopEase today</p>

        {error && <div className="register-error">{error}</div>}

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Full Name"
            className="register-input"
            required
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email address"
            className="register-input"
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="register-input"
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="register-button">
            Register
          </button>

        </form>

        <p className="register-login">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

      </div>

    </div>

  );

};

export default Register;
