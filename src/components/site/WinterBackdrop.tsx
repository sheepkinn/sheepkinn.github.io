import { useEffect, useId, useState } from "react";

/** Extract the uploaded drawing's ink; the paper is replaced by the CSS ground. */
export function WinterBackdrop() {
  const id = useId();
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  return (
    <div className="hero-winter-backdrop" aria-hidden="true">
      <svg className="hero-ink-pattern" width="100%" height="100%">
        <defs>
          <filter id={`${id}-ink`} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="-.2126 -.7152 -.0722 0 1  -.2126 -.7152 -.0722 0 1  -.2126 -.7152 -.0722 0 1  0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.14" intercept="-.12" />
              <feFuncG type="linear" slope="1.14" intercept="-.12" />
              <feFuncB type="linear" slope="1.14" intercept="-.12" />
            </feComponentTransfer>
          </filter>
          <mask
            id={`${id}-mask`}
            x="0"
            y="0"
            width="100%"
            height="100%"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "luminance" }}
          >
            <image
              href="/images/winter-doodles-source.png"
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid slice"
              filter={`url(#${id}-ink)`}
            />
          </mask>
          <linearGradient id={`${id}-flow`} x1="-50%" y1="0%" x2="150%" y2="100%">
            <stop offset="0" className="winter-ink-deep" />
            <stop offset=".28" className="winter-ink-theme" />
            <stop offset=".5" className="winter-ink-warm" />
            <stop offset=".72" className="winter-ink-cool" />
            <stop offset="1" className="winter-ink-deep" />
            {motion && (
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                values="-.45 0;.45 0;-.45 0"
                dur="20s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;.5;1"
                keySplines=".45 0 .55 1;.45 0 .55 1"
              />
            )}
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id}-flow)`} mask={`url(#${id}-mask)`} />
      </svg>
    </div>
  );
}
