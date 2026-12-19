import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const THEME_ICONS = { light: 'light_mode', dark: 'dark_mode' }

export default function Header({ variant = "default", onOpenAi }) {
  const navigate = useNavigate();
  const { isLoggedIn, isDemo, logout } = React.useContext(AuthContext)
  const { theme, cycleTheme } = React.useContext(ThemeContext)

  const isHome = variant === "home";
  const isEditor = variant === "editor";
  const isDashboard = variant === "dashboard";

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

        {isDemo && <span className="demo-chip">Demo</span>}

        <div className="nav-actions">
          {isEditor && (
            <button className="icon-btn" onClick={onOpenAi} title="AI Assistant" >
              <span className="material-symbols-outlined">auto_awesome</span>
            </button>
          )}

          <button className="icon-btn" onClick={cycleTheme} title={`Theme: ${theme}`} >
            <span className="material-symbols-outlined">{THEME_ICONS[theme]}</span>
          </button>

          {isLoggedIn ? (
            <>
              {!isDashboard && (
                <Link to="/pages" className="icon-btn only-desktop" title="Dashboard" aria-label="Dashboard">
                  <span className="material-symbols-outlined">grid_view</span>
                </Link>
              )}

              {isDemo ? (
                <button type="button" className="nav-link-button" onClick={handleLogout}>
                  Exit demo
                </button>
              ) : (
                <button type="button" className="icon-btn" onClick={handleLogout} title="Logout">
                  <span className="material-symbols-outlined">logout</span>
                </button>
              )}
            </>
          ) : (
            <>
              <button className="nav-link-button only-desktop" onClick={() => navigate("/login")}>
                Login
              </button>

              {isHome ? (
                <button className="btn-primary nav-cta only-desktop" onClick={() => navigate("/signup")}>
                  Get Started
                </button>
              ) : (
                <button className="nav-link-button only-desktop" onClick={() => navigate("/signup")}>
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
