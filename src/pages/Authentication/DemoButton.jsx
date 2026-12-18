import React from "react"
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

// Starts a throwaway demo session with copies of the example pages
export default function DemoButton({ className = "btn-secondary" }) {
  const [error, setError] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false)
  const { demoLogin } = React.useContext(AuthContext)
  const navigate = useNavigate();

  async function handleClick() {
    setError("");
    setIsLoading(true)

    try {
      const result = await demoLogin();

      if (result.error || !result.data?.accessToken) {
        setError(result.error?.message || "Could not start the demo.")
        return
      }
      navigate("/pages", { replace: true });

    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-demo">
      <button type="button" className={className} onClick={handleClick} disabled={isLoading}>
        {isLoading ? "Starting demo…" : "Try demo"}
      </button>

      {error && <p className="auth-error">{error}</p>}
    </div>
  )
}
