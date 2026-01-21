import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts, spacing, borderRadius, easing } from "../styles";
import { DotMatrixIcon } from "../DotMatrix";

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

export const UrlShorteningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleProgress = spring({
    fps,
    frame,
    config: { damping: 10, stiffness: 150 },
  });

  // URL typing
  const longUrl = "https://example.com/very/long/url";
  const typedLength = Math.min(
    Math.floor(interpolate(frame, [15, 40], [0, longUrl.length])),
    longUrl.length,
  );
  const cursorBlink = Math.sin(frame * 0.5) > 0;

  // Transform
  const arrowProgress = spring({
    fps,
    frame: frame - 38,
    config: easing.elastic,
  });

  // Result
  const resultProgress = spring({
    fps,
    frame: frame - 45,
    config: easing.bouncy,
  });
  const resultOpacity = interpolate(resultProgress, [0, 1], [0, 1]);
  const resultScale = interpolate(resultProgress, [0, 1], [0.7, 1]);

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
          top: 50,
          display: "flex",
          alignItems: "center",
          gap: spacing.md,
          opacity: interpolate(titleProgress, [0, 1], [0, 1]),
        }}
      >
        <DotMatrixIcon icon="link" size={10} color={colors.accent} glow />
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: colors.foreground,
            letterSpacing: 3,
          }}
        >
          SHORTEN
        </span>
        <DotMatrixIcon icon="link" size={10} color={colors.accent} glow />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: spacing.lg,
        }}
      >
        {/* Input box */}
        <div
          style={{
            backgroundColor: colors.card,
            border: `1px solid ${colors.cardBorder}`,
            borderRadius: borderRadius.sm,
            padding: spacing.md,
            width: 520,
            opacity: interpolate(frame, [10, 20], [0, 1]),
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: colors.muted,
              marginBottom: 10,
              letterSpacing: 2,
            }}
          >
            [ INPUT_URL ]
          </div>
          <div style={{ fontSize: 16, color: colors.foreground }}>
            {longUrl.slice(0, typedLength)}
            <span
              style={{
                display: typedLength < longUrl.length ? "inline-block" : "none",
                width: 2,
                height: 18,
                backgroundColor: cursorBlink ? colors.accent : "transparent",
                marginLeft: 2,
              }}
            />
          </div>
        </div>

        {/* Arrow */}
        <div style={{ opacity: interpolate(arrowProgress, [0, 1], [0, 1]) }}>
          <DotMatrixIcon
            icon="arrowDown"
            size={10}
            color={colors.accent}
            glow
          />
        </div>

        {/* Result */}
        <div
          style={{
            backgroundColor: colors.accent,
            padding: `${spacing.md}px ${spacing.xl}px`,
            borderRadius: borderRadius.sm,
            opacity: resultOpacity,
            transform: `scale(${resultScale})`,
            boxShadow: `0 0 40px ${colors.accent}40`,
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: colors.background,
              marginBottom: 6,
              letterSpacing: 2,
            }}
          >
            [ OUTPUT_SHORT ]
          </div>
          <div
            style={{ fontSize: 24, fontWeight: 700, color: colors.background }}
          >
            ndle.im/a1b2c3
          </div>
        </div>

        {/* Features */}
        <div
          style={{ display: "flex", gap: spacing.lg, marginTop: spacing.md }}
        >
          {[
            { icon: "chart" as const, label: "TRACKABLE" },
            { icon: "qr" as const, label: "QR CODES" },
            { icon: "link" as const, label: "CUSTOM" },
          ].map((feat, i) => {
            const featProgress = spring({
              fps,
              frame: frame - 52 - i * 5,
              config: easing.bouncy,
            });
            return (
              <div
                key={feat.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: spacing.xs,
                  padding: `${spacing.xs}px ${spacing.sm}px`,
                  border: `1px solid ${colors.cardBorder}`,
                  opacity: interpolate(featProgress, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(featProgress, [0, 1], [20, 0])}px)`,
                }}
              >
                <DotMatrixIcon
                  icon={feat.icon}
                  size={6}
                  color={colors.accent}
                />
                <span
                  style={{
                    fontSize: 12,
                    color: colors.muted,
                    letterSpacing: 1,
                  }}
                >
                  {feat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom status */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          fontSize: 11,
          color: colors.dimmed,
          letterSpacing: 2,
        }}
      >
        STATUS: READY &gt;&gt;&gt;
      </div>
    </AbsoluteFill>
  );
};
