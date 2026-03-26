import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function SignupPage() {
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

        <div className="white-card auth-flex reverse">
          <img
            src="public/logo.png"
            alt="Logo"
            className="logo-signup"
          />
          <div className="auth-img">
            <img
              src="public/signup.png"
              alt="delivery"
            />
          </div>

          <div className="auth-content">
            <h1 className="title">Create new Account</h1>
            <p className="subtitle" onClick={() => navigate("/login")}>
              Already Registered? Log in here.
            </p>

            <div className="field">
              <label>NAME</label>
              <div className="input-with-icon">
                <i className="fas fa-user"></i>
                <input type="text" placeholder="billtrace infotech" />
              </div>
            </div>

            <div className="field">
              <label>EMAIL</label>
              <div className="input-with-icon">
                <i className="fas fa-envelope"></i>
                <input type="email" placeholder="billtraceinfotech@gmail.com" />
              </div>
            </div>

            <div className="field">
              <label>PASSWORD</label>
              <div className="input-with-icon">
                <i className="fas fa-lock"></i>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="******"
                />
                <i
                  className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ cursor: "pointer" }}
                ></i>
              </div>
            </div>

            <div className="field">
              <label>DATE OF BIRTH</label>
              <div className="input-with-icon">
                <i className="fas fa-calendar"></i>
                <input type="date" />
              </div>
            </div>

            <button className="btn-dark" onClick={() => navigate("/dashboard")}>
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
