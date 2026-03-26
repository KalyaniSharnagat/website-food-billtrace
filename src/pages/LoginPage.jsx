import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="food-bg">
      <img
        src="public/logo.png"
        alt="Logo"
        className="mobile-logo-center"
      />
      <div className="main-wrapper">
        <div className="white-card auth-flex">
          <img
            src="public/logo.png"
            alt="Logo"
            className="logo-login top-logo"
          />
          <div className="auth-content">
            <h1 className="title">Login</h1>
            <p className="subtitle">Sign in to continue.</p>

            <div className="field">
              <label>NAME</label>
              <div className="input-with-icon">
                <i className="fas fa-user"></i>
                <input type="text" defaultValue="billtrace infotech" placeholder="Enter your name" />
              </div>
            </div>

            <div className="field">
              <label>PASSWORD</label>
              <div className="input-with-icon">
                <i className="fas fa-lock"></i>
                <input
                  type={showPassword ? "text" : "password"}
                  defaultValue="******"
                  placeholder="Enter your password"
                />
                <i
                  className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ cursor: "pointer" }}
                ></i>
              </div>
            </div>

            <button className="btn-dark" onClick={() => navigate("/dashboard")}>
              Log in
            </button>

            <div className="auth-links">
              <a href="#">Forgot Password?</a>
              <span onClick={() => navigate("/signup")}>Signup !</span>
            </div>
          </div>

          <div className="auth-img">
            <img
              src="public/loginpage.png"
              alt="delivery"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
