import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts, spacing, easing } from "../styles";
import { DotMatrixWord } from "../DotMatrix";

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

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo animation
  const logoProgress = spring({
    fps,
    frame,
    config: easing.bouncy,
  });
  const logoScale = interpolate(logoProgress, [0, 1], [2, 1]);
  const logoOpacity = interpolate(frame, [0, 15], [0, 1]);

  // Underline
  const lineProgress = spring({
    fps,
    frame: frame - 20,
    config: easing.snappy,
  });
  const lineWidth = interpolate(lineProgress, [0, 1], [0, 320]);

  // Tagline words
  const words = ["SHORT.", "SHARP.", "SMARTER."];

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

      {/* Corner decorations */}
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
        ┌─ NDLE_SYS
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
        VER 2.0 ─┐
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
        └─ ACTIVE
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
        OPERATIONAL ─┘
      </div>

      {/* Main logo */}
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
          size={18}
          color={colors.accent}
          glow
          animate
          delay={5}
        />

        {/* Accent underline */}
        <div
          style={{
            width: lineWidth,
            height: 4,
            backgroundColor: colors.accent,
            marginTop: spacing.lg,
            boxShadow: `0 0 20px ${colors.accent}60`,
          }}
        />
      </div>

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          bottom: 280,
          display: "flex",
          gap: spacing.lg,
        }}
      >
        {words.map((word, index) => {
          const wordProgress = spring({
            fps,
            frame: frame - 30 - index * 8,
            config: { damping: 12, stiffness: 120 },
          });
          const y = interpolate(wordProgress, [0, 1], [40, 0]);
          const opacity = interpolate(wordProgress, [0, 1], [0, 1]);
          const isLast = index === words.length - 1;

          return (
            <div
              key={word}
              style={{
                fontSize: 36,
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
    </AbsoluteFill>
  );
};
