import "./Auth.css";
import React from "react"
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import DemoButton from "./DemoButton";

export default function Signup() {
  const [form, setForm] = React.useState({ email: "", password: "" });
  const [error, setError] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false)
  const { signup } = React.useContext(AuthContext)
  const navigate = useNavigate();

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
    setIsLoading(true)

    try {
      const result = await signup(form.email, form.password);

      if (result.error || !result.data?.accessToken) {
        setError(result.error?.message || "Sign up failed.");
        return;
      }
      navigate("/pages");

    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h2>Sign Up</h2>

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

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? "Signing up..." : "Sign up"}
          </button>

        </form>

        <DemoButton />

        <div className="auth-footer">
          <p> Already have an account? <Link to="/login"> Login </Link></p>
        </div>

      </div>
    </div>
  )
}
