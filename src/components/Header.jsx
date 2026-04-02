import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <header className="app-header">
      <nav className="app-nav">
        <span className="logo">CSS Visual Page Designer</span>

        <div className="nav-actions">
          {isLoggedIn ? (
            <>
              <Link to="/">My Pages</Link>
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
