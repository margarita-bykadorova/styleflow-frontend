import React from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./NotFound.css";

export default function NotFound() {
  const navigate = useNavigate();
  const { isLoggedIn } = React.useContext(AuthContext);

  return (
    <div className="not-found">
      <div className="not-found-card">
        <span className="material-symbols-outlined not-found-icon">link_off</span>
        <h2>Page not found</h2>
        <p>This page doesn't exist or may have been deleted.</p>
        <div className="not-found-actions">
          {isLoggedIn && (
            <button className="btn-primary only-desktop" onClick={() => navigate("/pages")}>
              Go to Dashboard
            </button>
          )}
          <button className="btn-secondary" onClick={() => navigate("/")}>
            Back to home
          </button>
        </div>
      </div>
    </div>
  );
}
