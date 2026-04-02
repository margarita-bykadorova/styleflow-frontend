import React from "react"
import { useNavigate } from "react-router-dom";
import { auth } from "../../api";

export default function Login() {
  const [form, setForm] = React.useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const data = await auth("login", form.email, form.password);

    if (!data || !data.accessToken) {
      console.warn("Login failed");
      return;
    }

    localStorage.setItem("token", data.accessToken);
    navigate("/");
  }

  return (
    <>
      <h2>Login</h2>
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

        <button type="submit">Login</button>

      </form>

      <p>Don't have an account yet?</p>
      <button type="button" onClick={() => navigate("/signup")}>
        Sign up
      </button>
    </>
  )
}
