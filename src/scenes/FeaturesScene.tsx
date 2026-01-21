import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts, spacing, borderRadius, easing } from "../styles";
import { DotMatrixIcon, DotMatrixDisplay } from "../DotMatrix";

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

// Feature card with dot matrix icon
const FeatureBox: React.FC<{
  icon: "chart" | "qr" | "target" | "robot" | "heart" | "gift";
  label: string;
  delay: number;
}> = ({ icon, label, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ fps, frame: frame - delay, config: easing.bouncy });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: spacing.sm,
        padding: spacing.md,
        border: `1px solid ${colors.cardBorder}`,
        backgroundColor: colors.card,
        minWidth: 110,
        opacity: interpolate(progress, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(progress, [0, 1], [30, 0])}px)`,
      }}
    >
      <DotMatrixIcon icon={icon} size={8} color={colors.accent} glow />
      <span
        style={{
          fontSize: 10,
          color: colors.muted,
          letterSpacing: 1,
          textAlign: "center",
        }}
      >
        {label}
      </span>
    </div>
  );
};

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleProgress = spring({
    fps,
    frame,
    config: { damping: 10, stiffness: 120 },
  });

  // FREE badge
  const freeProgress = spring({
    fps,
    frame: frame - 12,
    config: easing.elastic,
  });
  const freeScale = interpolate(freeProgress, [0, 1], [0, 1]);
  const freeRotation = interpolate(freeProgress, [0, 1], [-15, 3]);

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

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 60,
          display: "flex",
          alignItems: "center",
          gap: spacing.md,
        }}
      >
        <span
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: colors.foreground,
            letterSpacing: 3,
            opacity: interpolate(titleProgress, [0, 1], [0, 1]),
          }}
        >
          EVERYTHING YOU NEED
        </span>

        {/* FREE badge */}
        <div
          style={{
            backgroundColor: colors.success,
            color: colors.background,
            fontSize: 14,
            fontWeight: 800,
            padding: "6px 14px",
            borderRadius: borderRadius.sm,
            transform: `scale(${freeScale}) rotate(${freeRotation}deg)`,
            boxShadow: `0 0 20px ${colors.success}60`,
            letterSpacing: 2,
          }}
        >
          FREE
        </div>
      </div>

      {/* Features grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: spacing.lg,
          justifyContent: "center",
          maxWidth: 650,
          marginTop: 20,
        }}
      >
        <FeatureBox icon="chart" label="ANALYTICS" delay={20} />
        <FeatureBox icon="link" label="CUSTOM SLUGS" delay={26} />
        <FeatureBox icon="qr" label="QR CODES" delay={32} />
        <FeatureBox icon="target" label="UTM TRACKING" delay={38} />
        <FeatureBox icon="robot" label="AI CHAT" delay={44} />
        <FeatureBox icon="heart" label="HEALTH CHECKS" delay={50} />
      </div>

      {/* Bottom label */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          fontSize: 11,
          color: colors.dimmed,
          letterSpacing: 2,
        }}
      >
        [ FEATURE_SET ] — ALL INCLUDED
      </div>
    </AbsoluteFill>
  );
};
