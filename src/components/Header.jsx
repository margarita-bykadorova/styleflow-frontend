import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Header({ variant = "default" }) {
  const navigate = useNavigate();
  const { isLoggedIn, logout } = React.useContext(AuthContext)

  async function handleLogout() {
    navigate("/", { replace: true });
    await logout();
  }

  return (
    <header className="app-header">
      <nav className="app-nav">
        <span className="logo" onClick={() => navigate("/")}>
          <span className="logo-style">Style</span><span className="logo-flow">Flow</span>
        </span>

        <div className="nav-actions">
          {isLoggedIn ? (
            <>
              <Link to="/pages">My Pages</Link>
              <button type="button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="nav-link-button" onClick={() => navigate("/login")}>
                Login
              </button>

              {variant === "home" ? (
                <button className="btn-primary nav-cta" onClick={() => navigate("/signup")} >
                  Get Started
                </button>
              ) : (
                <button className="nav-link-button" onClick={() => navigate("/signup")}>
                  Sign up
                </button>
              )}
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
