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

export const MonitoringScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleProgress = spring({
    fps,
    frame,
    config: { damping: 10, stiffness: 150 },
  });

  // Pulse animation
  const pulseOpacity = interpolate(
    Math.sin((frame / fps) * Math.PI * 3),
    [-1, 1],
    [0.5, 1],
  );

  // Links
  const links = [
    { name: "ndle.im/docs", status: "ONLINE", uptime: "99.99%" },
    { name: "ndle.im/api", status: "ONLINE", uptime: "99.95%" },
    { name: "ndle.im/blog", status: "ONLINE", uptime: "100%" },
  ];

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
        <DotMatrixIcon icon="heart" size={10} color={colors.success} glow />
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: colors.foreground,
            letterSpacing: 3,
          }}
        >
          MONITORING
        </span>
        <DotMatrixIcon icon="heart" size={10} color={colors.success} glow />
      </div>

      {/* Status indicator */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: spacing.md,
          marginTop: -60,
          marginBottom: spacing.lg,
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: "50%",
            backgroundColor: colors.success,
            opacity: pulseOpacity,
            boxShadow: `0 0 ${20 * pulseOpacity}px ${colors.success}`,
          }}
        />
        <span
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: colors.success,
            letterSpacing: 2,
          }}
        >
          ALL SYSTEMS OPERATIONAL
        </span>
      </div>

      {/* Links table */}
      <div
        style={{
          backgroundColor: colors.card,
          border: `1px solid ${colors.cardBorder}`,
          width: 550,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            padding: `${spacing.sm}px ${spacing.md}px`,
            borderBottom: `1px solid ${colors.cardBorder}`,
            fontSize: 10,
            color: colors.muted,
            letterSpacing: 2,
          }}
        >
          <div style={{ flex: 0.25 }}>STATUS</div>
          <div style={{ flex: 1 }}>ENDPOINT</div>
          <div style={{ flex: 0.25, textAlign: "right" }}>UPTIME</div>
        </div>

        {/* Rows */}
        {links.map((link, i) => {
          const rowProgress = spring({
            fps,
            frame: frame - 12 - i * 6,
            config: easing.snappy,
          });

          return (
            <div
              key={link.name}
              style={{
                display: "flex",
                alignItems: "center",
                padding: `${spacing.sm}px ${spacing.md}px`,
                borderBottom:
                  i < links.length - 1
                    ? `1px solid ${colors.cardBorder}`
                    : "none",
                opacity: interpolate(rowProgress, [0, 1], [0, 1]),
                transform: `translateX(${interpolate(rowProgress, [0, 1], [-20, 0])}px)`,
              }}
            >
              <div
                style={{
                  flex: 0.25,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <DotMatrixIcon icon="check" size={5} color={colors.success} />
                <span
                  style={{
                    fontSize: 11,
                    color: colors.success,
                    letterSpacing: 1,
                  }}
                >
                  {link.status}
                </span>
              </div>
              <div style={{ flex: 1, fontSize: 14, color: colors.foreground }}>
                {link.name}
              </div>
              <div
                style={{
                  flex: 0.25,
                  fontSize: 14,
                  color: colors.success,
                  textAlign: "right",
                }}
              >
                {link.uptime}
              </div>
            </div>
          );
        })}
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
        [ HEALTH_CHECK ] — CONTINUOUS
      </div>
    </AbsoluteFill>
  );
};
