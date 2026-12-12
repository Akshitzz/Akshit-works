"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/content";
import styles from "./portfolio.module.css";
import player from "./song-player.module.css";

function timestamp(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function SongPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = audio.current;
    if (!media) return;
    function syncDuration() {
      if (media && Number.isFinite(media.duration) && media.duration > 0) {
        setDuration(media.duration);
      }
    }
    // Metadata can arrive before hydration attaches the event listeners.
    syncDuration();
    media.addEventListener("durationchange", syncDuration);
    return () => media.removeEventListener("durationchange", syncDuration);
  }, []);

  async function togglePlayback() {
    const media = audio.current;
    if (!media) return;
    if (!media.paused) {
      media.pause();
      return;
    }

    setFailed(false);
    if (media.error) media.load();
    try {
      await media.play();
    } catch (error) {
      // A second click can pause before the first play request resolves.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setFailed(true);
    }
  }

  return (
    <section className={styles.songCard} aria-labelledby="song-heading">
      {/* <h2 className={styles.eyebrow} id="song-heading">On repeat</h2> */}
      <div className={player.card}>
        <audio
          ref={audio}
          src={track.preview}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={({ currentTarget }) => setPosition(currentTarget.currentTime)}
          onEnded={({ currentTarget }) => {
            currentTarget.currentTime = 0;
            setPlaying(false);
          }}
          onError={() => {
            setPlaying(false);
            setFailed(true);
          }}
        />
        <a className={player.track} href={track.href} target="_blank" rel="noopener noreferrer"
          aria-label={`Open the full track on Spotify: ${track.title} by ${track.artist}`}>
          <Image className={player.cover} src={track.cover} alt="" width={60} height={60} unoptimized />
          <span className={player.info}>
            <strong>{track.title}</strong>
            <span>{track.artist}</span>
          </span>
          <svg className={player.logo} viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
            <circle cx="12" cy="12" r="11.5" fill="currentColor"/>
            <g fill="none" stroke="var(--album)" strokeLinecap="round">
              <path d="M5 8.7Q12 6.6 19 10.1" strokeWidth="2.1"/>
              <path d="M5.9 12.1Q12 10.2 17.8 13.4" strokeWidth="1.8"/>
              <path d="M6.7 15.3Q12 13.8 16.6 16.5" strokeWidth="1.5"/>
            </g>
          </svg>
        </a>
        <div className={player.controls}>
          {failed ? (
            <span role="status">Audio unavailable. <a href={track.href}>Open Spotify ↗</a></span>
          ) : (
            <>
              <span>{timestamp(position)}</span>
              <input type="range" data-sound="none" aria-label="Seek in F1" min={0} max={duration || 1}
                step="0.1" value={duration ? position : 0} disabled={!duration}
                aria-valuetext={`${timestamp(position)} of ${timestamp(duration)}`}
                style={{ backgroundSize: `${duration ? position / duration * 100 : 0}% 3px, 100% 3px` }}
                onChange={event => {
                  const seconds = event.currentTarget.valueAsNumber;
                  if (audio.current) audio.current.currentTime = seconds;
                  setPosition(seconds);
                }}
              />
              <span>{duration ? timestamp(duration) : "–:––"}</span>
            </>
          )}
          <button type="button" data-sound="none" className={player.play} onClick={togglePlayback}
            aria-label={`${playing ? "Pause" : "Play"} ${track.title} by ${track.artist}`}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d={playing ? "M4 3h4v14H4zm8 0h4v14h-4z" : "M6 2.8v14.4L17 10Z"}/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
