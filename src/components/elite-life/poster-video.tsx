"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Looping poster video. Plays without sound while it is on screen, and waits for the visitor when they asked for less
 * motion or used "Pause animations". Turning its music on turns the music of the other posters off.
 */
export function PosterVideo({ src, poster, width, height, label }: { src: string; poster: string; width: number; height: number; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !stopped.current && root.dataset.motion !== "off" && !reduced.matches) video.play().catch(() => {});
      else if (!visible || root.dataset.motion === "off") video.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    const motion = new MutationObserver(update);
    motion.observe(root, { attributeFilter: ["data-motion"] });
    return () => {
      observer.disconnect();
      motion.disconnect();
    };
  }, []);

  function togglePlay() {
    const video = ref.current!;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  function toggleSound() {
    const video = ref.current!;
    if (video.muted) {
      document.querySelectorAll<HTMLVideoElement>(".el-poster video").forEach((other) => (other.muted = true));
      stopped.current = false;
      video.muted = false;
      video.play().catch(() => {});
    } else video.muted = true;
  }

  return (
    <figure className="el-poster" data-loop>
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        aria-label={label}
        style={{ backgroundImage: `url(${poster})` }}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
      />
      <figcaption>
        <button type="button" onClick={togglePlay}>
          {playing ? <Pause size={17} aria-hidden /> : <Play size={17} aria-hidden />}
          {playing ? "Pause" : "Play"}
          <span className="sr-only"> video: {label}</span>
        </button>
        <button type="button" onClick={toggleSound}>
          {muted ? <VolumeX size={17} aria-hidden /> : <Volume2 size={17} aria-hidden />}
          {muted ? "Turn music on" : "Turn music off"}
          <span className="sr-only">: {label}</span>
        </button>
      </figcaption>
    </figure>
  );
}
