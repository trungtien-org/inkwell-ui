import * as React from "react";

/**
 * Shared invisible SVG filter definitions mounted by <InkwellProvider />.
 * Provides authentic watercolor edge bloom, subtle iron-gall ink bleed,
 * woodblock grain distress, and dry chalk texture.
 */
export function InkwellSvgDefs(): React.ReactElement {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{
        position: "absolute",
        width: 0,
        height: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <defs>
        {/* Cold-press watercolor edge displacement + subtle translucent pigment bloom */}
        <filter id="inkwell-watercolor-edge" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.032"
            numOctaves={3}
            seed={7}
            result="wcNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="wcNoise"
            scale={8}
            xChannelSelector="R"
            yChannelSelector="G"
            result="wcDisplaced"
          />
          <feGaussianBlur in="wcDisplaced" stdDeviation="6" result="wcBlur" />
          <feColorMatrix
            in="wcBlur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1.45 -0.18"
            result="wcBloom"
          />
          <feMerge>
            <feMergeNode in="wcBloom" />
            <feMergeNode in="wcDisplaced" />
          </feMerge>
        </filter>

        {/* Subtle iron-gall ink / dip-pen organic irregularity */}
        <filter id="inkwell-ink-bleed" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06"
            numOctaves={2}
            seed={13}
            result="inkNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="inkNoise"
            scale={1.8}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Dong Ho woodblock stamp ink-grain distress */}
        <filter id="inkwell-woodblock-carve" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.14"
            numOctaves={3}
            seed={29}
            result="wbNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="wbNoise"
            scale={2.4}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Powdery chalkboard dust edge */}
        <filter id="inkwell-chalk-dust" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.38"
            numOctaves={2}
            seed={41}
            result="chalkNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="chalkNoise"
            scale={2.2}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
