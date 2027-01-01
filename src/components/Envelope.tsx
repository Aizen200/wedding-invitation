"use client";

import { useState, type ReactNode } from "react";

/** A sealed envelope over the whole screen. Tapping it breaks the seal, lifts the flap and uncovers the invitation. */
export function Envelope({ children }: { children: ReactNode }) {
  const [state, setState] = useState<"sealed" | "opening" | "gone">("sealed");
  return (
    <>
      <div inert={state === "sealed"}>{children}</div>
      {state !== "gone" && (
        <button
          type="button" className="envelope" aria-label="Open the invitation from Himakshi and Jatan"
          data-open={state === "opening" || undefined}
          onClick={() => setState("opening")}
          onAnimationEnd={(e) => e.animationName.startsWith("pocket") && setState("gone")}
        >
          <span className="pocket">
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fold-l"><stop stopColor="#5a181a" /><stop offset="1" stopColor="#7a2725" /></linearGradient>
                <linearGradient id="fold-r"><stop stopColor="#742321" /><stop offset="1" stopColor="#541517" /></linearGradient>
                <linearGradient id="fold-b" x2="0" y2="1"><stop stopColor="#8a2f2b" /><stop offset="1" stopColor="#5a171a" /></linearGradient>
              </defs>
              <path d="M0 0 L52 56 L0 100Z" fill="url(#fold-l)" />
              <path d="M100 0 L48 56 L100 100Z" fill="url(#fold-r)" />
              <path className="fold" d="M0 100 L47 52.5 Q50 49.5 53 52.5 L100 100Z" fill="url(#fold-b)" />
              <path className="gilt" d="M0 100 L47 52.5 Q50 49.5 53 52.5 L100 100" />
            </svg>
            <span className="addressed">
              <b>Himakshi <em>&amp;</em> Jatan</b>
              <span>2nd February 2027</span>
              <span className="tap">Tap to open</span>
            </span>
          </span>
          <span className="flap">
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs><linearGradient id="flap" x2="0" y2="1"><stop stopColor="#5f191b" /><stop offset="1" stopColor="#98352f" /></linearGradient></defs>
              <path d="M0 0 H100 L53 54 Q50 57.5 47 54Z" fill="url(#flap)" />
              <path className="gilt" d="M0 0 L47 54 Q50 57.5 53 54 L100 0" />
              <path className="gilt thin" d="M4 0 L47.3 49.6 Q50 52.6 52.7 49.6 L96 0" />
            </svg>
            <i className="ganesha" />
          </span>
          <span aria-hidden className="seal">H&amp;J</span>
        </button>
      )}
    </>
  );
}
