import React from "react"
import { useNavigate } from "react-router-dom";
import { auth } from "../../api";

export default function Signup() {
  const [form, setForm] = React.useState({ email: "", password: "" });
  const [error, setError] = React.useState("");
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

    const result = await auth("signup", form.email, form.password);

    if (result.error || !result.data?.accessToken) {
      setError(result.error?.message || "Sign up failed.");
      return;
    }

    localStorage.setItem("token", result.data.accessToken);
    navigate("/pages");
  }

  return (
    <>
      {error && <p className="auth-error">{error}</p>}
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>

        <label htmlFor="email">Email:</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="Enter your email"
        />

        <label htmlFor="password">Password:</label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
          placeholder="Enter your password"
        />

        <button type="submit">Sign up</button>

      </form>

      <p>Already have an account?</p>
      <button type="button" onClick={() => navigate("/login")}>
        Login
      </button>
    </>
  )
}
