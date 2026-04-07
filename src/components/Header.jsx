import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api";

export default function Header() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  async function handleLogout() {
    await logout();
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <header className="app-header">
      <nav className="app-nav">
        <span className="logo" onClick={() => navigate("/")}>
          CSS Visual Page Designer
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
              <button type="button" onClick={() => navigate("/login")}>
                Login
              </button>
              <button type="button" onClick={() => navigate("/signup")}>
                Sign up
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
