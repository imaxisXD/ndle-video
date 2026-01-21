import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { colors, easing } from "./styles";

// 5x5 Dot Matrix Icon patterns (1 = filled, 0 = empty)
const iconPatterns: Record<string, number[][]> = {
  // Analytics chart icon
  chart: [
    [0, 0, 0, 0, 1],
    [0, 0, 1, 0, 1],
    [0, 0, 1, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 1, 1, 1, 1],
  ],
  // Link icon
  link: [
    [0, 1, 1, 0, 0],
    [1, 0, 0, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 0, 0, 1],
    [0, 0, 1, 1, 0],
  ],
  // QR code icon
  qr: [
    [1, 1, 0, 1, 1],
    [1, 0, 0, 0, 1],
    [0, 0, 1, 0, 0],
    [1, 0, 0, 0, 1],
    [1, 1, 0, 1, 1],
  ],
  // Target/UTM icon
  target: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  // Robot/AI icon
  robot: [
    [1, 1, 1, 1, 1],
    [1, 0, 1, 0, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0],
  ],
  // Heart/health icon
  heart: [
    [0, 1, 0, 1, 0],
    [1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
  ],
  // Check mark icon
  check: [
    [0, 0, 0, 0, 1],
    [0, 0, 0, 1, 0],
    [1, 0, 1, 0, 0],
    [0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ],
  // Arrow down
  arrowDown: [
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [1, 0, 1, 0, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
  ],
  // Spark/lightning
  spark: [
    [0, 0, 1, 1, 0],
    [0, 1, 1, 0, 0],
    [1, 1, 1, 1, 0],
    [0, 0, 1, 1, 0],
    [0, 1, 1, 0, 0],
  ],
  // Globe/world icon
  globe: [
    [0, 1, 1, 1, 0],
    [1, 0, 1, 0, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 1, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  // Clock/time icon
  clock: [
    [0, 1, 1, 1, 0],
    [1, 0, 1, 0, 1],
    [1, 0, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  // Star icon
  star: [
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
    [1, 1, 1, 1, 1],
    [0, 1, 1, 1, 0],
    [0, 1, 0, 1, 0],
  ],
  // User icon
  user: [
    [0, 1, 1, 1, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
    [1, 1, 1, 1, 1],
  ],
  // Free/gift icon
  gift: [
    [0, 1, 0, 1, 0],
    [1, 1, 1, 1, 1],
    [0, 1, 1, 1, 0],
    [0, 1, 1, 1, 0],
    [0, 1, 1, 1, 0],
  ],
};

// Dot Matrix Icon Component
export const DotMatrixIcon: React.FC<{
  icon: keyof typeof iconPatterns;
  size?: number;
  color?: string;
  glow?: boolean;
  animate?: boolean;
  delay?: number;
}> = ({
  icon,
  size = 8,
  color = colors.accent,
  glow = false,
  animate = false,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pattern = iconPatterns[icon] || iconPatterns.star;

  const progress = animate
    ? spring({ fps, frame: frame - delay, config: easing.bouncy })
    : 1;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: size * 0.3,
        opacity: animate ? interpolate(progress, [0, 1], [0, 1]) : 1,
        transform: animate
          ? `scale(${interpolate(progress, [0, 1], [0.5, 1])})`
          : "none",
      }}
    >
      {pattern.map((row, rowIndex) => (
        <div key={rowIndex} style={{ display: "flex", gap: size * 0.3 }}>
          {row.map((dot, colIndex) => {
            // Stagger animation for each dot
            const dotDelay = animate ? (rowIndex * 5 + colIndex) * 0.5 : 0;
            const dotOpacity = animate
              ? interpolate(frame - delay - dotDelay, [0, 8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : 1;

            return (
              <div
                key={colIndex}
                style={{
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  backgroundColor: dot ? color : "rgba(0,0,0,0.06)",
                  opacity: dot ? dotOpacity : 0.3,
                  boxShadow: dot && glow ? `0 0 ${size}px ${color}` : "none",
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

// Dot Matrix Text Character patterns (5x7 grid for letters)
const charPatterns: Record<string, number[][]> = {
  n: [
    [1, 0, 0, 0, 1],
    [1, 1, 0, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 0, 1, 1],
    [1, 0, 0, 0, 1],
  ],
  d: [
    [1, 1, 1, 0, 0],
    [1, 0, 0, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 1, 0],
    [1, 1, 1, 0, 0],
  ],
  l: [
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  e: [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  s: [
    [0, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
  ],
  t: [
    [1, 1, 1, 1, 1],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
  ],
  o: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  p: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
  ],
  r: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 1, 0],
    [1, 0, 0, 0, 1],
  ],
  f: [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
  ],
  a: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  i: [
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
  ],
  u: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  m: [
    [1, 0, 0, 0, 1],
    [1, 1, 0, 1, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  g: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  k: [
    [1, 0, 0, 1, 0],
    [1, 0, 1, 0, 0],
    [1, 1, 0, 0, 0],
    [1, 0, 1, 0, 0],
    [1, 0, 0, 1, 0],
  ],
  h: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  c: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
  ],
  y: [
    [1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
  ],
  b: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
  ],
  w: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 1, 0, 1, 1],
    [1, 0, 0, 0, 1],
  ],
  " ": [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ],
};

// Dot Matrix Character Component
export const DotMatrixChar: React.FC<{
  char: string;
  size?: number;
  color?: string;
  glow?: boolean;
}> = ({ char, size = 8, color = colors.accent, glow = false }) => {
  const pattern = charPatterns[char.toLowerCase()] || charPatterns[" "];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: size * 0.25 }}>
      {pattern.map((row, ri) => (
        <div key={ri} style={{ display: "flex", gap: size * 0.25 }}>
          {row.map((dot, ci) => (
            <div
              key={ci}
              style={{
                width: size,
                height: size,
                borderRadius: "50%",
                backgroundColor: dot ? color : "rgba(0,0,0,0.06)",
                boxShadow:
                  dot && glow ? `0 0 ${size * 0.8}px ${color}` : "none",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

// Dot Matrix Word Component
export const DotMatrixWord: React.FC<{
  text: string;
  size?: number;
  color?: string;
  glow?: boolean;
  animate?: boolean;
  delay?: number;
}> = ({
  text,
  size = 10,
  color = colors.accent,
  glow = false,
  animate = false,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "flex", gap: size * 1.5 }}>
      {text.split("").map((char, i) => {
        const charProgress = animate
          ? spring({ fps, frame: frame - delay - i * 3, config: easing.bouncy })
          : 1;

        return (
          <div
            key={i}
            style={{
              opacity: animate ? interpolate(charProgress, [0, 1], [0, 1]) : 1,
              transform: animate
                ? `translateY(${interpolate(charProgress, [0, 1], [20, 0])}px)`
                : "none",
            }}
          >
            <DotMatrixChar char={char} size={size} color={color} glow={glow} />
          </div>
        );
      })}
    </div>
  );
};

// Dot Matrix Display Component (like LED counter)
export const DotMatrixDisplay: React.FC<{
  value: string | number;
  label: string;
  width?: number;
}> = ({ value, label, width = 240 }) => {
  return (
    <div
      style={{
        backgroundColor: colors.dotMatrixBg,
        borderRadius: 16,
        padding: 24,
        width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
      }}
    >
      <div
        style={{
          fontSize: 48,
          fontWeight: 700,
          color: colors.dotMatrixLed,
          fontFamily: "ui-monospace, monospace",
          textShadow: `0 0 20px ${colors.dotMatrixLed}60`,
          letterSpacing: 3,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 11,
          color: "#808080",
          fontFamily: "ui-monospace, monospace",
          marginTop: 8,
          letterSpacing: 1,
          textTransform: "uppercase",
        }}
      >
        [{label}]
      </div>
    </div>
  );
};

// Export icon names for reference
export const iconNames = Object.keys(iconPatterns);
