import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>404 — Page not found</h2>
      <button onClick={() => navigate("/pages")}>
        Go to My Pages
      </button>
    </div>
  );
}
