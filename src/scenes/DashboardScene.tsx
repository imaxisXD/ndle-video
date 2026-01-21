import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts, spacing, easing } from "../styles";
import { DotMatrixIcon } from "../DotMatrix";
// Direct import to ensure it loads
import dashboardImg from "../assets/dashboard.png";

// Scanlines
const Scanlines: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px)",
      pointerEvents: "none",
      zIndex: 10,
    }}
  />
);

export const DashboardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleProgress = spring({
    fps,
    frame,
    config: { damping: 10, stiffness: 120 },
  });

  // Dashboard image animation - slide up and scale in
  const dashboardProgress = spring({
    fps,
    frame: frame - 15,
    config: { damping: 12, stiffness: 80, mass: 0.8 },
  });

  const dashboardScale = interpolate(dashboardProgress, [0, 1], [0.9, 1]);
  const dashboardY = interpolate(dashboardProgress, [0, 1], [50, 0]);
  const dashboardOpacity = interpolate(dashboardProgress, [0, 1], [0, 1]);

  // Glow pulse effect
  const glowPulse = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 1],
    [0.2, 0.4], // Toned down glow for clarity
  );

  // Pointer cursor animation
  const cursorProgress = spring({
    fps,
    frame: frame - 50,
    config: easing.bouncy,
  });
  const cursorX = interpolate(cursorProgress, [0, 1], [-50, 280]);
  const cursorY = interpolate(cursorProgress, [0, 1], [50, 180]);
  const cursorOpacity = interpolate(cursorProgress, [0, 1], [0, 1]);

  // Click effect
  const clickFrame = frame - 65;
  const clickScale =
    clickFrame > 0 && clickFrame < 15
      ? interpolate(clickFrame, [0, 5, 15], [0, 1.5, 0])
      : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: fonts.mono,
        overflow: "hidden",
      }}
    >
      {/* Background elements */}
      <Scanlines />

      {/* Background decorations - Subtle grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${colors.cardBorder} 1px, transparent 1px), linear-gradient(90deg, ${colors.cardBorder} 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
          opacity: 0.1,
          zIndex: 0,
        }}
      />

      {/* Header - Moved up and smaller for more space */}
      <div
        style={{
          position: "absolute",
          top: 30, // Higher up
          display: "flex",
          alignItems: "center",
          gap: spacing.md,
          opacity: interpolate(titleProgress, [0, 1], [0, 1]),
          zIndex: 5,
        }}
      >
        <DotMatrixIcon icon="globe" size={6} color={colors.accent} glow />
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: colors.foreground,
            letterSpacing: 3,
          }}
        >
          THE DASHBOARD
        </span>
        <DotMatrixIcon icon="globe" size={6} color={colors.accent} glow />
      </div>

      {/* Dashboard image container - MAXIMIZED SIZE */}
      <div
        style={{
          position: "relative",
          transform: `scale(${dashboardScale}) translateY(${dashboardY}px)`,
          opacity: dashboardOpacity,
          zIndex: 20, // Above scanlines
          marginTop: -20, // Move up slightly to center vertically
        }}
      >
        {/* Glow effect behind image */}
        <div
          style={{
            position: "absolute",
            inset: -20,
            background: `radial-gradient(ellipse at center, ${colors.accent}${Math.round(
              glowPulse * 40,
            )
              .toString(16)
              .padStart(2, "0")} 0%, transparent 60%)`,
            borderRadius: 16,
            zIndex: -1,
          }}
        />

        {/* Border frame */}
        <div
          style={{
            border: `1px solid ${colors.accent}`,
            borderRadius: 12,
            backgroundColor: colors.card,
            boxShadow: `0 0 40px ${colors.accent}15`,
            overflow: "hidden",
            // Increase max width relative to viewport
            width: "min(1100px, 90vw)",
          }}
        >
          {/* Dashboard image - Imported directly */}
          <Img
            src={dashboardImg}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              filter: "contrast(1.05)", // Enhance visibility
            }}
          />
        </div>

        {/* Tactical Corner brackets */}
        <div
          style={{
            position: "absolute",
            top: -15,
            left: -15,
            color: colors.accent,
            fontSize: 32,
            fontWeight: 200,
            lineHeight: 1,
          }}
        >
          ┌
        </div>
        <div
          style={{
            position: "absolute",
            top: -15,
            right: -15,
            color: colors.accent,
            fontSize: 32,
            fontWeight: 200,
            lineHeight: 1,
          }}
        >
          ┐
        </div>
        <div
          style={{
            position: "absolute",
            bottom: -15,
            left: -15,
            color: colors.accent,
            fontSize: 32,
            fontWeight: 200,
            lineHeight: 1,
          }}
        >
          └
        </div>
        <div
          style={{
            position: "absolute",
            bottom: -15,
            right: -15,
            color: colors.accent,
            fontSize: 32,
            fontWeight: 200,
            lineHeight: 1,
          }}
        >
          ┘
        </div>

        {/* Animated cursor */}
        <div
          style={{
            position: "absolute",
            top: cursorY,
            left: cursorX,
            opacity: cursorOpacity,
            zIndex: 30,
            pointerEvents: "none",
          }}
        >
          {/* Cursor pointer */}
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: "12px solid transparent", // Slightly larger cursor
              borderRight: "12px solid transparent",
              borderTop: `20px solid ${colors.foreground}`,
              transform: "rotate(-30deg)",
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
            }}
          />

          {/* Click ripple */}
          <div
            style={{
              position: "absolute",
              top: -15,
              left: -15,
              width: 30,
              height: 30,
              borderRadius: "50%",
              border: `3px solid ${colors.accent}`,
              transform: `scale(${clickScale})`,
              opacity: clickScale > 0 ? 0.8 : 0,
            }}
          />
        </div>
      </div>

      {/* Features callout - Moved to very bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 30,
          display: "flex",
          gap: spacing.xl,
          zIndex: 5,
        }}
      >
        {[
          { icon: "link" as const, label: "SHORTEN" },
          { icon: "chart" as const, label: "ANALYTICS" },
          { icon: "heart" as const, label: "MONITOR" },
        ].map((item, i) => {
          const itemProgress = spring({
            fps,
            frame: frame - 40 - i * 6,
            config: easing.bouncy,
          });

          return (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: spacing.sm,
                opacity: interpolate(itemProgress, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(itemProgress, [0, 1], [20, 0])}px)`,
              }}
            >
              <DotMatrixIcon icon={item.icon} size={4} color={colors.accent} />
              <span
                style={{
                  fontSize: 12,
                  color: colors.muted,
                  letterSpacing: 2,
                  fontWeight: 600,
                }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
