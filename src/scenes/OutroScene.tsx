import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts, spacing, borderRadius, easing } from "../styles";
import { DotMatrixWord, DotMatrixIcon } from "../DotMatrix";

// Scanlines
const Scanlines: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px)",
      pointerEvents: "none",
    }}
  />
);

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo entrance
  const logoProgress = spring({
    fps,
    frame,
    config: { damping: 8, stiffness: 80 },
  });
  const logoScale = interpolate(logoProgress, [0, 1], [2.5, 1]);
  const logoOpacity = interpolate(frame, [0, 12], [0, 1]);

  // Underline
  const lineProgress = spring({
    fps,
    frame: frame - 15,
    config: easing.snappy,
  });
  const lineWidth = interpolate(lineProgress, [0, 1], [0, 350]);

  // Tagline
  const words = ["SHORT.", "SHARP.", "SMARTER."];

  // CTA
  const ctaProgress = spring({ fps, frame: frame - 28, config: easing.bouncy });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: fonts.mono,
      }}
    >
      <Scanlines />

      {/* Corner accents */}
      <div
        style={{
          position: "absolute",
          top: 30,
          left: 30,
          color: colors.dimmed,
          fontSize: 11,
          letterSpacing: 2,
        }}
      >
        ┌─ NDLE
      </div>
      <div
        style={{
          position: "absolute",
          top: 30,
          right: 30,
          color: colors.dimmed,
          fontSize: 11,
          letterSpacing: 2,
        }}
      >
        ─┐
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 30,
          left: 30,
          color: colors.dimmed,
          fontSize: 11,
          letterSpacing: 2,
        }}
      >
        └─
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 30,
          right: 30,
          color: colors.dimmed,
          fontSize: 11,
          letterSpacing: 2,
        }}
      >
        ─┘
      </div>

      {/* Logo */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${logoScale})`,
          opacity: logoOpacity,
        }}
      >
        <DotMatrixWord
          text="ndle"
          size={20}
          color={colors.accent}
          glow
          animate
          delay={3}
        />

        <div
          style={{
            width: lineWidth,
            height: 4,
            backgroundColor: colors.accent,
            marginTop: spacing.lg,
            boxShadow: `0 0 25px ${colors.accent}60`,
          }}
        />
      </div>

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          bottom: 250,
          display: "flex",
          gap: spacing.lg,
        }}
      >
        {words.map((word, index) => {
          const wordProgress = spring({
            fps,
            frame: frame - 12 - index * 5,
            config: { damping: 10, stiffness: 120 },
          });
          const y = interpolate(wordProgress, [0, 1], [50, 0]);
          const opacity = interpolate(wordProgress, [0, 1], [0, 1]);
          const isLast = index === words.length - 1;

          return (
            <div
              key={word}
              style={{
                fontSize: 40,
                fontWeight: 700,
                color: isLast ? colors.accent : colors.foreground,
                letterSpacing: 4,
                transform: `translateY(${y}px)`,
                opacity,
                textShadow: isLast ? `0 0 30px ${colors.accent}` : "none",
              }}
            >
              {word}
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div
        style={{
          position: "absolute",
          bottom: 140,
          opacity: interpolate(ctaProgress, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(ctaProgress, [0, 1], [25, 0])}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: colors.accent,
            padding: `${spacing.sm}px ${spacing.xl}px`,
            fontSize: 20,
            fontWeight: 700,
            color: colors.background,
            letterSpacing: 2,
            boxShadow: `0 0 40px ${colors.accent}50`,
          }}
        >
          NDLE.APP
        </div>
      </div>
    </AbsoluteFill>
  );
};
