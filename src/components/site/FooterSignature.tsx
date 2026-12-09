import { useEffect, useId, useRef, type PointerEvent } from "react";
import { footerSignature } from "@/data/content";

/** A local metallic reflection drawn only on the lettering's outline. */
export function FooterSignature() {
  const id = useId();
  const reflection = useRef<SVGRadialGradientElement>(null);
  const frame = useRef<number | null>(null);
  const pointer = useRef({ x: 800, y: 140 });

  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );

  function move(event: PointerEvent<SVGSVGElement>) {
    if (event.pointerType === "touch") return;
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();
    pointer.current = {
      x: ((event.clientX - rect.left) / rect.width) * 1600,
      y: ((event.clientY - rect.top) / rect.height) * 280,
    };
    svg.dataset["active"] = "true";
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      reflection.current?.setAttribute("cx", String(pointer.current.x));
      reflection.current?.setAttribute("cy", String(pointer.current.y));
      frame.current = null;
    });
  }

  function leave(event: PointerEvent<SVGSVGElement>) {
    event.currentTarget.dataset["active"] = "false";
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  }

  return (
    <div className="footer-signature">
      <svg
        viewBox="0 0 1600 280"
        role="img"
        aria-label={footerSignature}
        onPointerMove={move}
        onPointerLeave={leave}
        onPointerCancel={leave}
      >
        <defs>
          <text
            id={`${id}-letters`}
            className="footer-signature-letters"
            x="20"
            y="276"
            textLength="1560"
            lengthAdjust="spacing"
          >
            {footerSignature}
          </text>
          <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.2" stopColor="white" />
            <stop offset="0.65" stopColor="white" stopOpacity="0.55" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={`${id}-mask`}>
            <rect width="1600" height="280" fill={`url(#${id}-fade)`} />
          </mask>
          <radialGradient
            ref={reflection}
            id={`${id}-reflection`}
            gradientUnits="userSpaceOnUse"
            cx="800"
            cy="140"
            r="240"
          >
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.2" stopColor="#e6edf5" stopOpacity="0.95" />
            <stop offset="0.55" stopColor="#a7b5c5" stopOpacity="0.45" />
            <stop offset="1" stopColor="#a7b5c5" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g fill="none" mask={`url(#${id}-mask)`}>
          <use href={`#${id}-letters`} stroke="#484848" strokeWidth="1.1" />
          <use
            className="footer-signature-reflection"
            href={`#${id}-letters`}
            stroke={`url(#${id}-reflection)`}
            strokeWidth="1.8"
          />
        </g>
      </svg>
    </div>
  );
}
