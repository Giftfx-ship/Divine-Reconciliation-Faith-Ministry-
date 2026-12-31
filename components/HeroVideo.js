"use client";
import { useEffect, useRef } from "react";

// Faint worship background video for the homepage hero. It must start
// playing by itself on phones: muted is set as a property (React's
// muted attribute alone does not always satisfy autoplay policies),
// play() is retried until it takes, and the element stays invisible
// until frames are actually moving so no play button ever shows.
// If it cannot play, the white hero underneath already looks complete.
export default function HeroVideo({ src }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.volume = 0;
    let dead = false;
    const tryPlay = () => {
      if (dead || document.hidden) return;
      video.muted = true;
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    };
    const onPlaying = () => { video.style.opacity = "1"; };
    const onError = () => { dead = true; video.style.display = "none"; };
    video.addEventListener("playing", onPlaying);
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("error", onError);
    document.addEventListener("visibilitychange", tryPlay);
    window.addEventListener("touchstart", tryPlay, { passive: true });
    window.addEventListener("click", tryPlay);
    const retry = setInterval(() => { if (video.paused && !dead) tryPlay(); }, 1200);
    const stopRetry = setTimeout(() => clearInterval(retry), 20000);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) tryPlay();
        else if (!video.paused) video.pause();
      });
    }, { threshold: 0.05 });
    io.observe(video);
    tryPlay();
    return () => {
      dead = true;
      clearInterval(retry);
      clearTimeout(stopRetry);
      io.disconnect();
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", tryPlay);
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("click", tryPlay);
    };
  }, [src]);
  if (!src) return null;
  return <video ref={ref} className="heroVideo" src={src} autoPlay muted loop playsInline preload="auto" disablePictureInPicture controlsList="nodownload noplaybackrate noremoteplayback" aria-hidden="true" tabIndex={-1} />;
}
