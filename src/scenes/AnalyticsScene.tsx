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

export const AnalyticsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleProgress = spring({
    fps,
    frame,
    config: { damping: 10, stiffness: 150 },
  });

  // Counter animation
  const counterProgress = spring({
    fps,
    frame: frame - 10,
    config: easing.bouncy,
  });
  const clickCount = Math.floor(
    interpolate(counterProgress, [0, 1], [0, 12847]),
  );
  const counterScale = interpolate(counterProgress, [0, 1], [0.6, 1]);
  const counterOpacity = interpolate(counterProgress, [0, 1], [0, 1]);

  // Stats
  const stats = [
    { value: 8523, label: "VISITORS" },
    { value: 66, label: "CONV %", suffix: "%" },
  ];

  // Chart data
  const chartData = [35, 52, 48, 70, 65, 85, 78, 92, 88, 105];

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
        <DotMatrixIcon icon="chart" size={10} color={colors.accent} glow />
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: colors.foreground,
            letterSpacing: 3,
          }}
        >
          ANALYTICS
        </span>
        <DotMatrixIcon icon="chart" size={10} color={colors.accent} glow />
      </div>

      {/* Main counter */}
      <div
        style={{
          transform: `scale(${counterScale})`,
          opacity: counterOpacity,
          marginTop: -40,
        }}
      >
        <DotMatrixDisplay
          value={clickCount.toLocaleString()}
          label="total clicks"
        />
      </div>

      {/* Stats row */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          display: "flex",
          gap: spacing.lg,
        }}
      >
        {stats.map((stat, i) => {
          const statProgress = spring({
            fps,
            frame: frame - 28 - i * 6,
            config: easing.bouncy,
          });
          const statValue = Math.floor(
            interpolate(statProgress, [0, 1], [0, stat.value]),
          );

          return (
            <div
              key={stat.label}
              style={{
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                padding: spacing.md,
                minWidth: 130,
                textAlign: "center",
                opacity: interpolate(statProgress, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(statProgress, [0, 1], [25, 0])}px)`,
              }}
            >
              <div
                style={{ fontSize: 32, fontWeight: 700, color: colors.accent }}
              >
                {statValue.toLocaleString()}
                {stat.suffix || ""}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: colors.muted,
                  marginTop: 8,
                  letterSpacing: 1,
                }}
              >
                [{stat.label}]
              </div>
            </div>
          );
        })}
      </div>

      {/* Mini chart */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          display: "flex",
          alignItems: "flex-end",
          gap: 8,
          height: 80,
          opacity: interpolate(frame, [40, 50], [0, 1]),
        }}
      >
        {chartData.map((value, i) => {
          const barProgress = spring({
            fps,
            frame: frame - 42 - i * 2,
            config: easing.snappy,
          });
          const barHeight = interpolate(barProgress, [0, 1], [0, value * 0.6]);
          const isLast = i === chartData.length - 1;

          return (
            <div
              key={i}
              style={{
                width: 20,
                height: barHeight,
                backgroundColor: isLast ? colors.accent : colors.cardBorder,
                boxShadow: isLast ? `0 0 15px ${colors.accent}60` : "none",
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
