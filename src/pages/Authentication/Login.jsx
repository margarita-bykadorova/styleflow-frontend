import React from "react"
import { useNavigate, useLocation, Link } from "react-router-dom";
import { auth } from "../../api";

export default function Login() {
  const [form, setForm] = React.useState({ email: "", password: "" });
  const [error, setError] = React.useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const message = location.state?.message;
  const from = location.state?.from?.pathname || "/pages";

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const result = await auth("login", form.email, form.password);

    if (result.error || !result.data?.accessToken) {
      setError(result.error?.message || "Login failed.")
      return
    }

    localStorage.setItem("token", result.data.accessToken);
    navigate(from, { replace: true });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        {message && <h3>{message}</h3>}

        <h2>Login</h2>

        <form className="auth-form" onSubmit={handleSubmit}>

          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit">Login</button>

        </form>

        <div className="auth-footer">
          <p> Don't have an account? <Link to="/signup"> Sign up </Link></p>
        </div>

      </div>
    </div>
  )
}
