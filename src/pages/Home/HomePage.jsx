import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import { DARK_VIDEOS, LIGHT_VIDEOS, DARK_POSTERS, LIGHT_POSTERS } from "../../assets/videos";
import { AuthContext } from "../../context/AuthContext";
import { ThemeContext } from "../../context/ThemeContext";
import DemoButton from "../Authentication/DemoButton";
import DemoVideo from "./DemoVideo";
import SmallScreenNote from "../../components/SmallScreenNote";

const TAB_LABELS = ["Build Structure", "Style Visually", "Export Code"];
const TAB_TEXT = [
  "Build the layout or import your own HTML.",
  "Adjust styles and see the canvas update live.",
  "Copy or download CSS, HTML or Tailwind.",
];

function HomeActions() {
  const navigate = useNavigate();
  const { isLoggedIn } = React.useContext(AuthContext);

  if (isLoggedIn) {
    return (
      <div className="home-actions only-desktop">
        <button className="btn-primary home-action-btn" onClick={() => navigate("/pages")}>
          Open dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="home-actions only-desktop">
      <DemoButton className="btn-primary home-action-btn" />
      <button className="btn-secondary home-action-btn" onClick={() => navigate("/signup")}>
        Sign up
      </button>
    </div>
  );
}

function scrollToHowItWorks(e) {
  e.preventDefault();
  document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
}

export default function Home() {
  const { theme } = React.useContext(ThemeContext);
  const videos = theme === "dark" ? DARK_VIDEOS : LIGHT_VIDEOS;
  const posters = theme === "dark" ? DARK_POSTERS : LIGHT_POSTERS;
  const [activeTab, setActiveTab] = React.useState(1);

  return (
    <section className="home">

      {/* --- Hero --- */}
      <div className="home-hero">
        <div className="home-intro">
          <div className="home-heading">
            <h1>
              Design pages visually.<br />
              <span className="home-hero-accent">Export clean code.</span>
            </h1>

            <p className="home-subtext">
              Build layouts, style them in real time, and export
              production-ready CSS and HTML for your projects.
            </p>
          </div>

          <HomeActions />
          <SmallScreenNote
            className="only-small home-note small-screen-note--card"
            icon="desktop_windows"
            title="Creativity needs space."
            text="StyleFlow is designed for larger screens. Open it on your computer to start building."
            desktopText="StyleFlow is designed for larger screens. Make your browser window wider to start building."
          />

          <a href="#how-it-works" className="home-scroll-hint only-small" onClick={scrollToHowItWorks}>
            See how it works
            <span className="material-symbols-outlined">expand_more</span>
          </a>
        </div>

        <section id="how-it-works" className="home-how">
          <h2 className="home-section-title">How it works</h2>

          <div className="home-hero-tabs">
            {TAB_LABELS.map((label, i) => (
              <button
                key={i}
                className={"home-hero-tab" + (activeTab === i ? " active" : "")}
                onClick={() => setActiveTab(i)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="home-preview">
            <div className="home-preview-chrome">
              <div className="home-preview-dots">
                <span /><span /><span />
              </div>
              <span className="home-preview-chrome-title">
                {TAB_LABELS[activeTab]}
              </span>
            </div>
            <div className="home-preview-body">
              <DemoVideo
                key={`${theme}-${activeTab}`}
                src={videos[activeTab]}
                poster={posters[activeTab]}
                label={TAB_LABELS[activeTab]}
                text={TAB_TEXT[activeTab]}
              />
            </div>
          </div>
        </section>
      </div>

      {/* --- Bento grid --- */}
      <h2 className="home-section-title">Built for developers</h2>
      <div className="home-bento">

        <article className="home-bento-card home-bento-card--wide home-bento-card--split">
          <div className="home-card-content">
            <div className="home-card-header">
              <span className="material-symbols-outlined home-card-icon">auto_fix_high</span>
              <span className="home-card-label">Visual Styling</span>
            </div>
            <h3 className="home-card-title">Edit visually. See it instantly.</h3>
            <p className="home-card-text">
              Adjust styles with controls and see the canvas update in real time.
            </p>
          </div>

          <div className="home-card-visual home-style-visual">
            <div className="home-style-controls">
              <div><span>Width</span><strong>72px</strong></div>
              <div><span>Margin</span><strong>24px</strong></div>
              <div><span>Radius</span><strong>6px</strong></div>
              <div><span>Color</span><strong>#353534</strong></div>
            </div>

            <div className="home-style-preview">
              <div className="home-style-preview-box" />
            </div>
          </div>
        </article>

        <article className="home-bento-card">
          <div className="home-card-header">
            <span className="material-symbols-outlined home-card-icon">code</span>
            <span className="home-card-label">Production-ready Code</span>
          </div>
          <h3 className="home-card-title">Export clean code.</h3>
          <p className="home-card-text">Export clean HTML and CSS you can integrate directly into your project.</p>
        </article>

        <article className="home-bento-card">
          <div className="home-card-header">
            <span className="material-symbols-outlined home-card-icon">upload_file</span>
            <span className="home-card-label">Import HTML</span>
          </div>
          <h3 className="home-card-title">Bring your own markup.</h3>
          <p className="home-card-text">Upload an HTML file and style it visually with full control.</p>
        </article>

        <article className="home-bento-card home-bento-card--wide home-output-layout">
          <div className="home-card-content">
            <div className="home-card-header">
              <span className="material-symbols-outlined home-card-icon">tune</span>
              <span className="home-card-label">Flexible Output</span>
            </div>

            <h3 className="home-card-title">CSS or Tailwind — your choice.</h3>
            <p className="home-card-text">
              Export utility-based markup or clean standalone CSS.
            </p>
          </div>

          <div className="home-card-visual home-output-visual">
            <div className="home-output-tabs">
              <span className="home-output-tab active">CSS</span>
              <span className="home-output-tab">Tailwind</span>
            </div>

            <div className="home-output-code">
              <span>.card &#123;</span>
              <span>&nbsp;&nbsp;padding: 24px;</span>
              <span>&nbsp;&nbsp;border-radius: 6px;</span>
              <span>&nbsp;&nbsp;background: #353534;</span>
              <span>&#125;</span>
            </div>
          </div>
        </article>
      </div>

      {/* --- CTA --- */}
      <section className="home-cta">
        <h2>Start building today.</h2>
        <HomeActions />
        <SmallScreenNote
          className="only-small small-screen-note--on-primary"
          text="Copy the link and open it on your computer."
          desktopText="Make your browser window wider to get started."
        />
      </section>

      {/* --- Footer --- */}
      <footer className="home-footer">
        <span className="home-footer-copy">© 2026 StyleFlow</span>
      </footer>

    </section>
  );
}
