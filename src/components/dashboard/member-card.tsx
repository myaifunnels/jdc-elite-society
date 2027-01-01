"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download } from "lucide-react";

export type MemberCardData = {
  name: string;
  photoUrl?: string;
  memberId: string;
  tier: "Elite Builder" | "Elite Member" | "Coach";
  verified: boolean;
  memberSince: string;
  directs: number;
  partnerUrl?: string;
};

const CROWN_EVERY = 5;

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function Rank({ directs }: { directs: number }) {
  if (directs <= 0) return null;
  const crowns = Math.floor(directs / CROWN_EVERY);
  const stars = directs % CROWN_EVERY;
  return (
    <span className="mc-rank" aria-label={`${directs} direct${directs === 1 ? "" : "s"}`}>
      {"👑".repeat(Math.min(crowns, 6))}
      {"⭐".repeat(stars)}
    </span>
  );
}

function Chip() {
  return (
    <svg className="mc-chip" viewBox="0 0 46 34" aria-hidden>
      <defs>
        <linearGradient id="mc-chip-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f6fb" />
          <stop offset=".45" stopColor="#9aa3b5" />
          <stop offset=".7" stopColor="#e6e9f1" />
          <stop offset="1" stopColor="#7d8598" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="44" height="32" rx="6" fill="url(#mc-chip-g)" />
      <path
        d="M1 12h13M1 22h13M32 12h13M32 22h13M14 1v32M32 1v32M14 17h18"
        stroke="rgba(20,26,40,.45)"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}

export function MemberCard({ data }: { data: MemberCardData }) {
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!data.partnerUrl) return;
    let cancelled = false;
    QRCode.toDataURL(data.partnerUrl, { width: 240, margin: 1, color: { dark: "#010309", light: "#ffffff" } }).then(
      (value) => {
        if (!cancelled) setQr(value);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [data.partnerUrl]);

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el || event.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--mc-rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--mc-ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--mc-gx", `${x * 100}%`);
    el.style.setProperty("--mc-gy", `${y * 100}%`);
  }

  function onLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--mc-rx", "0deg");
    el.style.setProperty("--mc-ry", "0deg");
  }

  async function copyId() {
    try {
      await navigator.clipboard.writeText(data.memberId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  }

  return (
    <section className="mc-wrap" aria-labelledby="mc-title">
      <div className="mc-head">
        <div>
          <p className="mc-kicker">Your virtual card</p>
          <h2 id="mc-title" className="mc-title">
            JDC Elite Society membership
          </h2>
          <p className="mc-sub">
            JDC Elite Society is part of Elite Life International.{" "}
            {data.partnerUrl
              ? "Show it at events, or let people scan the QR to join through your partner link."
              : "Show it at events and sessions. Your member ID is how the team finds you fast."}
          </p>
        </div>
        <div className="mc-actions">
          <button type="button" className="mc-btn pressable" onClick={copyId}>
            {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            {copied ? "Copied" : "Copy member ID"}
          </button>
          {qr ? (
            <a className="mc-btn pressable" href={qr} download={`jdc-partner-qr-${data.memberId.toLowerCase()}.png`}>
              <Download size={16} aria-hidden />
              Download QR
            </a>
          ) : null}
        </div>
      </div>

      <div className="mc-stage">
        <div
          ref={cardRef}
          className="mc-card"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          role="img"
          aria-label={`JDC Elite Society ${data.tier} card for ${data.name}, member ID ${data.memberId}`}
        >
          <span className="mc-sheen" aria-hidden />
          <span className="mc-grain" aria-hidden />

          <div className="mc-top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mc-logo" src="/brand/jdc-elite-society-logo-web.webp" alt="" />
            <span className={data.verified ? "mc-status is-verified" : "mc-status"}>
              <span className="mc-dot" aria-hidden />
              {data.verified ? "Verified" : "In review"}
            </span>
          </div>

          <div className="mc-mid">
            <Chip />
            <span className="mc-tier">{data.tier}</span>
          </div>

          <div className="mc-bottom">
            <div className="mc-person">
              {data.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="mc-photo" src={data.photoUrl} alt="" referrerPolicy="no-referrer" />
              ) : (
                <span className="mc-photo mc-initials" aria-hidden>
                  {initials(data.name)}
                </span>
              )}
              <div className="mc-id">
                <strong className="mc-name">{data.name}</strong>
                <span className="mc-meta">
                  <span>{data.memberId}</span>
                  <span aria-hidden>·</span>
                  <span>Since {data.memberSince}</span>
                </span>
                <Rank directs={data.directs} />
              </div>
            </div>
            {data.partnerUrl ? (
              <div className="mc-qr">
                {qr ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={qr} alt="" />
                ) : (
                  <span className="mc-qr-wait" />
                )}
                <em>Scan to join</em>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
