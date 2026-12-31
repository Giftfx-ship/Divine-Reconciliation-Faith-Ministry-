"use client";
import { useEffect, useRef } from "react";

// Faint worship background video for the homepage hero.
// Enhancement only: if it fails or is slow, the white hero underneath
// already looks complete. Pauses when the hero scrolls off-screen and
// respects data-saver mode so it does not waste visitors' data.
export default function HeroVideo({ src }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return;
    if (navigator.connection && navigator.connection.saveData) {
      video.removeAttribute("autoplay");
      video.pause();
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) video.play().catch(() => {});
        else video.pause();
      });
    }, { threshold: 0.05 });
    io.observe(video);
    return () => io.disconnect();
  }, [src]);
  if (!src) return null;
  return <video ref={ref} className="heroVideo" src={src} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />;
}
