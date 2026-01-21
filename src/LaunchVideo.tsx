import React from "react";
import { Sequence } from "remotion";
import { HookScene } from "./scenes/HookScene";
import { IntroScene } from "./scenes/IntroScene";
import { DashboardScene } from "./scenes/DashboardScene";
import { UrlShorteningScene } from "./scenes/UrlShorteningScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { AnalyticsScene } from "./scenes/AnalyticsScene";
import { MonitoringScene } from "./scenes/MonitoringScene";
import { OutroScene } from "./scenes/OutroScene";

/**
 * NDLE Launch Video Composition
 *
 * Total duration: 540 frames @ 30fps = 18 seconds
 * Dimensions: 1280x1000px
 *
 * Scene breakdown:
 * - Hook: 0-85 (2.8s) - "Stop using boring links"
 * - Intro: 75-155 (2.7s) - ndle logo reveal
 * - Dashboard: 150-240 (3s) - Dashboard showcase with animation
 * - URL Shortening: 235-310 (2.5s) - Demo
 * - Features: 305-395 (3s) - FREE, QR, UTM, etc.
 * - Analytics: 390-460 (2.3s) - Stats
 * - Monitoring: 455-510 (1.8s) - Health checks
 * - Outro: 505-545 (1.3s) - CTA
 */
export const LaunchVideo: React.FC = () => {
  return (
    <>
      {/* Scene 1: Hook - "Stop using boring links" */}
      <Sequence from={0} durationInFrames={85}>
        <HookScene />
      </Sequence>

      {/* Scene 2: Brand Intro - ndle logo */}
      <Sequence from={75} durationInFrames={85}>
        <IntroScene />
      </Sequence>

      {/* Scene 3: Dashboard Showcase */}
      <Sequence from={150} durationInFrames={95}>
        <DashboardScene />
      </Sequence>

      {/* Scene 4: URL Shortening Demo */}
      <Sequence from={235} durationInFrames={80}>
        <UrlShorteningScene />
      </Sequence>

      {/* Scene 5: Features - FREE, QR, UTM, etc. */}
      <Sequence from={305} durationInFrames={95}>
        <FeaturesScene />
      </Sequence>

      {/* Scene 6: Analytics Dashboard */}
      <Sequence from={390} durationInFrames={75}>
        <AnalyticsScene />
      </Sequence>

      {/* Scene 7: Link Monitoring */}
      <Sequence from={455} durationInFrames={60}>
        <MonitoringScene />
      </Sequence>

      {/* Scene 8: Outro with Tagline & CTA */}
      <Sequence from={505} durationInFrames={40}>
        <OutroScene />
      </Sequence>
    </>
  );
};
