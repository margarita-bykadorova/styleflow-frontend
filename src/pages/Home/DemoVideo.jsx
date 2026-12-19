import React from "react";

export default function DemoVideo({ src, poster, label, text }) {
  const videoRef = React.useRef(null);
  const [status, setStatus] = React.useState("idle"); // idle | playing | paused | ended

  function play() {
    const video = videoRef.current;
    if (video.ended) video.currentTime = 0;
    video.play().catch((err) => {
      if (err.name !== "AbortError") setStatus("idle"); // pause during loading isn't a failure
    });
  }

  function toggle() {
    if (videoRef.current.paused) play();
    else videoRef.current.pause();
  }

  const showCard = status === "idle" || status === "ended";

  return (
    <div className="demo-video">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="none"
        className="home-preview-video"
        onClick={toggle}
        onPlay={() => setStatus("playing")}
        onPause={(e) => { if (!e.currentTarget.ended) setStatus("paused"); }}
        onEnded={() => setStatus("ended")}
      />

      {showCard ? (
        <button
          type="button"
          className="demo-video-card"
          onClick={play}
          aria-label={status === "ended" ? `Replay ${label} video` : `Play ${label} video`}
        >
          <span className="demo-video-heading">
            <span className="demo-video-label">{label}</span>
            {status === "idle" && <span className="demo-video-text">{text}</span>}
          </span>
          <span className="material-symbols-outlined demo-video-icon">
            {status === "ended" ? "replay" : "play_arrow"}
          </span>
        </button>
      ) : (
        <button
          type="button"
          className="demo-video-toggle"
          onClick={(e) => { e.stopPropagation(); toggle(); }}
          aria-label={status === "playing" ? "Pause video" : "Play video"}
        >
          <span className="material-symbols-outlined">
            {status === "playing" ? "pause" : "play_arrow"}
          </span>
        </button>
      )}
    </div>
  );
}
