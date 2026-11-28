"use client"
import { useRef, useState } from "react";

function driveToDirect(url) {
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (!match) return url; // agar Drive link nahi hai to waisa hi return
  return `https://drive.usercontent.google.com/download?id=${match[1]}&export=download&confirm=t`;
}

export default function VideoCard({ src, poster, ratio = "16 / 9", className = "" }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div
      className={`vc ${className}`}
      style={{ aspectRatio: ratio }}
      onClick={togglePlay}
    >
   <video
  ref={videoRef}
  className="vc__video"
  src={driveToDirect(src)}
  poster={poster}
  muted
  loop
  playsInline
  preload="metadata"
  onEnded={() => setPlaying(false)}
/>

      {/* Center play button */}
      <button
        type="button"
        className={`vc__play ${playing ? "is-hidden" : ""}`}
        aria-label="Play video"
        onClick={(e) => {
          e.stopPropagation();
          togglePlay();
        }}
      >
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </button>

      {/* Mute button */}
      <button
        type="button"
        className="vc__mute"
        aria-label={muted ? "Unmute" : "Mute"}
        onClick={toggleMute}
      >
        {muted ? (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.2l2.5 2.5c0-.2 0-.5 0-.7zM19 12a7 7 0 0 1-.6 2.8l1.5 1.5A9 9 0 0 0 21 12c0-4.3-3-7.9-7-8.8v2.1c2.9.9 5 3.5 5 6.7zM4.3 3 3 4.3 7.7 9H3v6h4l5 5v-6.7l4.3 4.3c-.7.5-1.4.9-2.3 1.1v2.1a9 9 0 0 0 3.7-1.8l2 2 1.3-1.3L4.3 3zM12 4 9.9 6.1 12 8.2V4z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1c2.9.9 5 3.5 5 6.7s-2.1 5.8-5 6.7v2.1c4-.9 7-4.5 7-8.8s-3-7.9-7-8.8z" />
          </svg>
        )}
      </button>
    </div>
  );
}
