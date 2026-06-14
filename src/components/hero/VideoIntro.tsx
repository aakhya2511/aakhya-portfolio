"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import CinematicLayer from "./CinematicLayer";
import styles from "./VideoIntro.module.css";

const TECH_BADGES = [
  "Python",
  "SQL",
  "PySpark",
  "Databricks",
  "Snowflake",
  "BigQuery",
  "AWS",
  "Airflow",
  "dbt",
  "PostgreSQL",
  "Power BI",
  "Tableau",
  "Git",
  "Docker"
];

export default function VideoIntro() {
  const rootRef = useRef<HTMLElement | null>(null);
  const foregroundVideoRef = useRef<HTMLVideoElement | null>(null);
  const ambientVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(
          `.${styles.overlay}`,
          { opacity: 0 },
          { opacity: 1, duration: 0.95 }
        )
        .fromTo(
          `.${styles.content} > *`,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.06, duration: 0.62 },
          "-=0.8"
        )
        .fromTo(
          `.${styles.badge}`,
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, duration: 0.6 },
          "-=0.6"
        );
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const target = document.querySelector("#next-section");
    if (!target) {
      return;
    }
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const enableSound = async () => {
    const foregroundVideo = foregroundVideoRef.current;
    const ambientVideo = ambientVideoRef.current;
    if (!foregroundVideo) {
      return;
    }

    const endedOrNearEnd =
      foregroundVideo.ended ||
      (Number.isFinite(foregroundVideo.duration) &&
        foregroundVideo.duration > 0 &&
        foregroundVideo.currentTime >= foregroundVideo.duration - 0.1);

    if (endedOrNearEnd) {
      foregroundVideo.currentTime = 0;
      if (ambientVideo) {
        ambientVideo.currentTime = 0;
      }
      setHasEnded(false);
    }

    foregroundVideo.muted = false;
    foregroundVideo.volume = 1;
    setIsMuted(false);
    const foregroundStarted = await foregroundVideo.play().then(() => true).catch(() => false);
    if (foregroundStarted) {
      setIsPlaying(true);
    }
    if (ambientVideo && ambientVideo.paused) {
      await ambientVideo.play().then(() => setIsPlaying(true)).catch(() => undefined);
    }
  };

  const handleForegroundEnded = () => {
    const foregroundVideo = foregroundVideoRef.current;
    const ambientVideo = ambientVideoRef.current;
    foregroundVideo?.pause();
    if (ambientVideo) {
      ambientVideo.pause();
    }
    setHasEnded(true);
    setIsPlaying(false);
  };

  const togglePlayback = async () => {
    const foregroundVideo = foregroundVideoRef.current;
    const ambientVideo = ambientVideoRef.current;
    if (!foregroundVideo || !ambientVideo) {
      return;
    }

    if (isPlaying) {
      foregroundVideo.pause();
      ambientVideo.pause();
      setIsPlaying(false);
      return;
    }

    if (hasEnded || foregroundVideo.ended) {
      foregroundVideo.currentTime = 0;
      ambientVideo.currentTime = 0;
      setHasEnded(false);
    }

    const foregroundStarted = await foregroundVideo.play().then(() => true).catch(() => false);
    await ambientVideo.play().catch(() => undefined);
    if (foregroundStarted) {
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const foregroundVideo = foregroundVideoRef.current;
    if (!foregroundVideo) {
      return;
    }
    const nextMuted = !isMuted;
    foregroundVideo.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section className={styles.hero} ref={rootRef} onPointerDown={enableSound}>
      <div className={styles.ambientWrap} aria-hidden="true">
        {!videoError ? (
          <video
            ref={ambientVideoRef}
            className={styles.ambientVideo}
            src="/videos/aakhya-hero.mp4"
            poster="/assets/aakhya-photo.jpeg"
            autoPlay
            playsInline
            muted
            preload="metadata"
          />
        ) : (
          <div className={styles.videoFallback} />
        )}
      </div>

      <div className={styles.foregroundWrap}>
        {!videoError ? (
          <video
            ref={foregroundVideoRef}
            className={styles.foregroundVideo}
            src="/videos/aakhya-hero.mp4"
            poster="/assets/aakhya-photo.jpeg"
            autoPlay
            playsInline
            muted={isMuted}
            preload="metadata"
            onEnded={handleForegroundEnded}
            onError={() => setVideoError(true)}
          />
        ) : (
          <div
            className={styles.videoFallbackMessage}
            style={{ backgroundImage: "url('/assets/aakhya-photo.jpeg')" }}
          >
            <p>Drop your final generated talking-head video into `public/videos/aakhya-hero.mp4`.</p>
          </div>
        )}
      </div>

      <CinematicLayer />
      <div className={styles.overlay} />

      <div className={styles.layout}>
        <div className={styles.content}>
          <p className={styles.tagline}>DATA ENGINEER · CLOUD DATA SYSTEMS · ANALYTICS</p>
          <h1 className={styles.name}>
            <span>Aakhya</span>
            <span>Chaudhary</span>
          </h1>
          <p className={styles.subtitle}>
            I build scalable ETL/ELT pipelines, cloud data workflows, and reliable datasets that help
            teams turn raw data into trusted insights for analytics, reporting, and business
            decision-making.
          </p>

          <div className={styles.badges}>
            {TECH_BADGES.map((badge) => (
              <span key={badge} className={styles.badge}>
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button className={styles.scrollIndicator} onClick={scrollToNext} aria-label="Scroll to next section">
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollPulse} />
      </button>
      <div className={styles.controlsDock}>
        <button className={styles.controlButton} onClick={togglePlayback} aria-label="Toggle playback">
          {hasEnded ? "Replay" : isPlaying ? "Pause" : "Play"}
        </button>
        <button className={styles.controlButton} onClick={toggleMute} aria-label="Toggle sound">
          {isMuted ? "Unmute" : "Mute"}
        </button>
      </div>
      {isMuted && <p className={styles.soundHint}>Tap anywhere to enable sound</p>}
    </section>
  );
}
