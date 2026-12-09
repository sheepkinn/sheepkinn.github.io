import { useId } from "react";
import { BRAND, heroWordmarkImage } from "@/data/content";
import { cn } from "@/lib/utils";

/** Use the supplied lettering as a luminance mask: both its background and
 * stencil cuts reveal the poster underneath, without a black rectangle. */
export function StencilWordmark({ className }: { className?: string | undefined }) {
  const id = useId();
  return (
    <span className={cn("hero-stencil-wordmark", className)} role="img" aria-label={BRAND}>
      <svg viewBox="0 0 1760 308" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <filter id={`${id}-contrast`} colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.08" intercept="-0.06" />
              <feFuncG type="linear" slope="1.08" intercept="-0.06" />
              <feFuncB type="linear" slope="1.08" intercept="-0.06" />
            </feComponentTransfer>
          </filter>
          <mask
            id={`${id}-stencil`}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1760"
            height="308"
            style={{ maskType: "luminance" }}
          >
            <image
              href={heroWordmarkImage}
              x="-177"
              y="-203"
              width="2106"
              height="747"
              filter={`url(#${id}-contrast)`}
            />
          </mask>
        </defs>
        <rect width="1760" height="308" fill="currentColor" mask={`url(#${id}-stencil)`} />
      </svg>
    </span>
  );
}
