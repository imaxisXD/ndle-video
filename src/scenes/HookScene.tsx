import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts, spacing, easing } from "../styles";
import { DotMatrixWord, DotMatrixIcon } from "../DotMatrix";

// Scanline effect
const Scanlines: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)",
      pointerEvents: "none",
    }}
  />
);

// Grid pattern background
const GridPattern: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage: `
        linear-gradient(${colors.cardBorder} 1px, transparent 1px),
        linear-gradient(90deg, ${colors.cardBorder} 1px, transparent 1px)
      `,
      backgroundSize: "40px 40px",
      opacity: 0.3,
    }}
  />
);

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "STOP" entrance
  const stopProgress = spring({
    fps,
    frame: frame - 8,
    config: { damping: 10, stiffness: 120 },
  });
  const stopScale = interpolate(stopProgress, [0, 1], [2, 1]);
  const stopOpacity = interpolate(frame, [8, 18], [0, 1]);

  // "USING BORING LINKS" fade
  const boringOpacity = interpolate(frame, [25, 35], [0, 1]);
  const boringY = interpolate(frame, [25, 35], [20, 0]);

  // Strikethrough
  const strikeWidth = interpolate(frame, [45, 58], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "USE SMART LINKS" reveal
  const smartProgress = spring({
    fps,
    frame: frame - 58,
    config: easing.bouncy,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: fonts.mono,
      }}
    >
      <GridPattern />
      <Scanlines />

      {/* Tech label top left */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 40,
          fontSize: 12,
          color: colors.muted,
          letterSpacing: 2,
        }}
      >
        NDLE-VID-01 REV 1.0
      </div>

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: spacing.lg,
        }}
      >
        {/* STOP - dot matrix */}
        <div
          style={{
            transform: `scale(${stopScale})`,
            opacity: stopOpacity,
          }}
        >
          <DotMatrixWord
            text="stop"
            size={16}
            color={colors.destructive}
            glow
            animate
            delay={8}
          />
        </div>

        {/* USING BORING LINKS */}
        <div
          style={{
            position: "relative",
            opacity: boringOpacity,
            transform: `translateY(${boringY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 500,
              color: colors.muted,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            using boring links
          </div>

          {/* Strikethrough */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              width: `${strikeWidth}%`,
              height: 3,
              backgroundColor: colors.destructive,
            }}
          />
        </div>

        {/* USE SMART LINKS */}
        <div
          style={{
            marginTop: spacing.lg,
            opacity: interpolate(smartProgress, [0, 1], [0, 1]),
            transform: `scale(${interpolate(smartProgress, [0, 1], [0.7, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: spacing.md,
              padding: `${spacing.md}px ${spacing.lg}px`,
              border: `2px solid ${colors.accent}`,
              backgroundColor: "rgba(230, 184, 0, 0.1)",
            }}
          >
            <DotMatrixIcon icon="spark" size={10} color={colors.accent} glow />
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: colors.accent,
                letterSpacing: 3,
              }}
            >
              USE SMART LINKS
            </span>
            <DotMatrixIcon icon="spark" size={10} color={colors.accent} glow />
          </div>
        </div>
      </div>

      {/* Bottom label */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          fontSize: 11,
          color: colors.dimmed,
          letterSpacing: 3,
        }}
      >
        [ NDLE.APP ] — URL SHORTENER
      </div>
    </AbsoluteFill>
  );
};
