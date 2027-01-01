"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Poster first: the video file is only requested after a tap, so a page of stories costs no mobile data. */
export function VideoCard({
  src,
  poster,
  title,
  detail,
  length,
  sizes = "(min-width: 960px) 33vw, 100vw",
  className = "",
}: {
  src: string;
  poster: string;
  title: string;
  detail?: string;
  length?: string;
  sizes?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (open) ref.current?.focus();
  }, [open]);

  return (
    <figure className={`vc ${className}`}>
      <div className="vc-frame">
        {open ? (
          <video
            ref={ref}
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            onError={() => setFailed(true)}
            aria-label={title}
          />
        ) : (
          <button type="button" className="vc-play" onClick={() => setOpen(true)}>
            <Image src={poster} alt="" fill sizes={sizes} />
            <span className="vc-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="sr-only">Play video: {title}</span>
            {length ? (
              <span className="vc-length" aria-hidden="true">
                {length}
              </span>
            ) : null}
          </button>
        )}
      </div>
      <figcaption>
        <strong>{title}</strong>
        {detail ? <span>{detail}</span> : null}
        {failed ? <span role="alert">This video could not load. Check your connection and try again.</span> : null}
      </figcaption>
    </figure>
  );
}
