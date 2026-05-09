import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const THEME_ICONS = { light: 'light_mode', dark: 'dark_mode' }

export default function Header({ variant = "default" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, logout } = React.useContext(AuthContext)
  const { theme, cycleTheme } = React.useContext(ThemeContext)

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
          <button
            type="button"
            className="icon-btn"
            onClick={cycleTheme}
            title={`Theme: ${theme}`}
          >
            <span className="material-symbols-outlined">{THEME_ICONS[theme]}</span>
          </button>

          {isLoggedIn ? (
            <>
              {location.pathname !== '/pages' && <Link to="/pages" className="nav-link-button">My Pages</Link>}
              <button type="button" className="icon-btn" onClick={handleLogout} title="Logout">
                <span className="material-symbols-outlined">logout</span>
              </button>
            </>
          ) : (
            <>
              <button className="nav-link-button" onClick={() => navigate("/login")}>
                Login
              </button>

              {variant === "home" ? (
                <button className="btn-primary nav-cta" onClick={() => navigate("/signup")}>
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
