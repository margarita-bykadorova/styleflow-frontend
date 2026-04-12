import "./HomePage.css"
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="home">

      {/* --- Hero --- */}
      <div className="home-hero">
        <h1>Design pages visually. Export clean code.</h1>

        <p className="home-subtext">
          Build layouts, style them in real time, and export production-ready CSS and HTML for your projects.
        </p>

        <button onClick={() => navigate("/login")}>
          Get started
        </button>
      </div>

      {/* --- Feature Cards --- */}
      <div className="home-features">

        <article className="home-feature-card">
          <h3>Build structure</h3>
          <div className="home-feature-preview">
            Preview
          </div>
          <p>Create sections and elements visually.</p>
        </article>

        <article className="home-feature-card">
          <h3>Style visually</h3>
          <div className="home-feature-preview">
            Preview
          </div>
          <p>Control spacing, layout, and typography in real time.</p>
        </article>

        <article className="home-feature-card">
          <h3>Export clean code</h3>
          <div className="home-feature-preview">
            Preview
          </div>
          <p>Get production-ready CSS or HTML with Tailwind classes.</p>
        </article>

      </div>

    </section>
  );
}
