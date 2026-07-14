import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-form">

        {/* Toggle Buttons */}
        <div className="form-toggle">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        {/* Login Form */}
        {isLogin ? (
          <div className="form">
            <h2>Login Form</h2>

            <input type="email" placeholder="Email Address" />

            <input type="password" placeholder="Password" />

            <a href="/" onClick={(e) => e.preventDefault()}>
              Forgot Password?
            </a>

            <button className="login-btn" onClick={() => navigate("/")}>
              Login
            </button>

            <p>
              Not a user?{" "}
              <span
                className="toggle-link"
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </span>
            </p>
          </div>
        ) : (
          /* Signup Form */
          <div className="form">
            <h2>Sign Up Form</h2>

            <input type="text" placeholder="Full Name" />

            <input type="email" placeholder="Email Address" />

            <input type="password" placeholder="Password" />

            <input type="password" placeholder="Confirm Password" />

            <button className="login-btn" onClick={() => navigate("/")}>
              Create Account
            </button>

            <p>
              Already have an account?{" "}
              <span
                className="toggle-link"
                onClick={() => setIsLogin(true)}
              >
                Login
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;