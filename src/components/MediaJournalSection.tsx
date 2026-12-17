"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Film,
  Image as ImageIcon,
} from "lucide-react";
import type { MediaCategory, PhotoMaterial, VideoMaterial } from "@/lib/materials";

interface MediaJournalSectionProps {
  photos: PhotoMaterial[];
  videos: VideoMaterial[];
}

type CategoryFilter = "Барлығы" | MediaCategory;

function formatVideoTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function MediaJournalSection({ photos, videos }: MediaJournalSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("Барлығы");
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Custom video player state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const filteredVideos = useMemo(() => {
    if (categoryFilter === "Барлығы") return videos;
    return videos.filter((v) => v.category === categoryFilter);
  }, [videos, categoryFilter]);

  const filteredPhotos = useMemo(() => {
    if (categoryFilter === "Барлығы") return photos;
    return photos.filter((p) => p.category === categoryFilter);
  }, [photos, categoryFilter]);

  const currentVideo = filteredVideos[activeVideoIndex] ?? filteredVideos[0] ?? null;

  useEffect(() => {
    setActiveVideoIndex(0);
    setIsPlaying(false);
    setCurrentTime(0);
  }, [categoryFilter]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [currentVideo?.id]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = videoRef.current;
    if (!el) return;
    const next = Number(e.target.value);
    el.currentTime = next;
    setCurrentTime(next);
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="media"
      className="relative bg-chalk py-16 text-asphalt sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-chalk-border pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-md bg-court px-3 py-1 font-mono text-xs font-bold tracking-wider text-white uppercase">
              <Camera className="h-3.5 w-3.5" />
              <span>05 • Медиа-күнделік</span>
            </div>
            <h2 className="font-display text-3xl font-black tracking-tight text-asphalt uppercase sm:text-5xl">
              Практика фото және бейнекүнделігі
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-asphalt/75">
              <code className="rounded bg-chalk-muted px-1.5 py-0.5 font-mono text-xs">
                ./materials
              </code>{" "}
              бумасынан автоматты жүктелген нақты сабақ сәттері, спорттық
              ойындар және мектеп өмірінен көріністер.
            </p>
          </div>

          {/* Category Filters */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-chalk-border bg-chalk-muted p-1.5">
            {(
              [
                "Барлығы",
                "Сабақ барысы",
                "Спорттық ойындар",
                "Мектеп өмірі",
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                  categoryFilter === cat
                    ? "bg-asphalt text-volt"
                    : "text-asphalt/75 hover:text-asphalt"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* VIDEO JOURNAL BLOCK */}
        <div className="mb-14">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Video className="h-5 w-5 text-court" />
              <h3 className="font-display text-2xl font-extrabold uppercase text-asphalt">
                Бейнематериалдар ({filteredVideos.length})
              </h3>
            </div>
            <span className="font-mono text-xs text-asphalt/55">
              MP4 / WEBM / MOV
            </span>
          </div>

          {currentVideo ? (
            <div className="grid gap-6 rounded-3xl border border-asphalt-border bg-asphalt p-4 text-chalk shadow-tactical sm:p-6 lg:grid-cols-12">
              {/* Custom Video Player */}
              <div className="lg:col-span-7">
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-asphalt-border bg-black">
                  <video
                    ref={videoRef}
                    src={currentVideo.url}
                    playsInline
                    preload="metadata"
                    onClick={togglePlay}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    className="h-full w-full cursor-pointer object-contain"
                  />

                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Бейнені ойнату"
                      className="absolute inset-0 flex items-center justify-center bg-asphalt/35 transition-colors hover:bg-asphalt/20"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-court text-white shadow-xl transition-transform hover:scale-110">
                        <Play className="ml-1 h-7 w-7" />
                      </span>
                    </button>
                  )}
                </div>

                {/* Custom Player Controls Bar */}
                <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-asphalt-border bg-asphalt-surface px-4 py-2.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-court text-white hover:bg-court-hover"
                    aria-label={isPlaying ? "Кідірту" : "Ойнату"}
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    aria-label="Бейне уақыты"
                    className="h-1.5 flex-1 cursor-pointer accent-[#FF5500]"
                  />

                  <span className="font-mono text-xs text-volt">
                    {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
                  </span>

                  <button
                    type="button"
                    onClick={toggleMute}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-asphalt-border bg-asphalt-elevated text-chalk hover:text-volt"
                    aria-label={isMuted ? "Дыбысты қосу" : "Дыбысты өшіру"}
                  >
                    {isMuted ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-asphalt-border bg-asphalt-elevated text-chalk hover:text-volt"
                    aria-label="Толық экран"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 px-1">
                  <span className="inline-block rounded bg-volt/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-volt">
                    {currentVideo.category}
                  </span>
                  <h4 className="mt-2 font-display text-xl font-bold text-chalk">
                    {currentVideo.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-chalk/70">
                    {currentVideo.description}
                  </p>
                </div>
              </div>

              {/* Video Playlist */}
              <div className="flex flex-col gap-2.5 lg:col-span-5">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-volt">
                  Сабақ бейнелері тізімі
                </div>
                <div className="max-h-[410px] space-y-2.5 overflow-y-auto pr-1">
                  {filteredVideos.map((vid, idx) => {
                    const active = idx === activeVideoIndex;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setActiveVideoIndex(idx)}
                        className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                          active
                            ? "border-court bg-court/15"
                            : "border-asphalt-border bg-asphalt-surface hover:border-chalk/30"
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                            active
                              ? "bg-court text-white"
                              : "bg-asphalt-elevated text-volt"
                          }`}
                        >
                          {active ? (
                            <Play className="h-4 w-4" />
                          ) : (
                            String(idx + 1).padStart(2, "0")
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-mono text-[10px] text-volt/90">
                            {vid.category} • {vid.ext.replace(".", "").toUpperCase()}
                          </div>
                          <div className="mt-0.5 line-clamp-1 font-display text-sm font-bold text-chalk">
                            {vid.title}
                          </div>
                          <div className="mt-0.5 line-clamp-2 text-[11px] text-chalk/60">
                            {vid.description}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-chalk-border bg-white p-10 text-center">
              <Film className="mb-3 h-8 w-8 text-court" />
              <div className="font-display text-base font-bold text-asphalt">
                Бұл санатта бейнематериалдар табылмады
              </div>
              <p className="mt-1 text-xs text-asphalt/60">
                Басқа санатты таңдаңыз немесе <code>./materials</code> бумасына
                бейне қосыңыз.
              </p>
            </div>
          )}
        </div>

        {/* PHOTO GALLERY BLOCK */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ImageIcon className="h-5 w-5 text-court" />
              <h3 className="font-display text-2xl font-extrabold uppercase text-asphalt">
                Фотогалерея ({filteredPhotos.length})
              </h3>
            </div>
            <span className="font-mono text-xs text-asphalt/55">
              Үлкейту үшін суретті басыңыз
            </span>
          </div>

          {filteredPhotos.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPhotos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden rounded-2xl border border-chalk-border bg-asphalt text-left shadow-card transition-all hover:-translate-y-1 hover:border-court ${
                    idx === 0 && filteredPhotos.length >= 4 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={photo.url}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/20 to-transparent opacity-85"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-asphalt/85 px-2.5 py-1 font-mono text-[10px] font-bold text-volt backdrop-blur-sm">
                      {photo.category}
                    </span>
                  </div>

                  <div className="p-4 text-chalk">
                    <h4 className="font-display text-base font-bold leading-snug group-hover:text-volt">
                      {photo.title}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs text-chalk/70">
                      {photo.description}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-chalk-border bg-white p-10 text-center">
              <Camera className="mb-3 h-8 w-8 text-court" />
              <div className="font-display text-base font-bold text-asphalt">
                Бұл санатта фотосуреттер табылмады
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-asphalt/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-asphalt-border bg-asphalt text-chalk shadow-tactical"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-asphalt-border px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="rounded bg-court px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                  {activePhoto.category}
                </span>
                <span className="font-mono text-xs text-chalk/60">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`${activePhoto.url}?download=1`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-asphalt-border bg-asphalt-surface px-3 py-1.5 font-mono text-xs font-bold text-volt hover:border-volt"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Жүктеу</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-asphalt-border bg-asphalt-surface text-chalk hover:border-court hover:text-court"
                  aria-label="Жабу"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-[300px] flex-1 items-center justify-center bg-black p-4">
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                className="max-h-[68vh] w-auto rounded-lg object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-asphalt-border bg-asphalt/80 text-chalk hover:border-volt hover:text-volt"
                    aria-label="Алдыңғы фото"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-asphalt-border bg-asphalt/80 text-chalk hover:border-volt hover:text-volt"
                    aria-label="Келесі фото"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-asphalt-border bg-asphalt-surface px-6 py-4">
              <h4 className="font-display text-lg font-bold text-chalk">
                {activePhoto.title}
              </h4>
              <p className="mt-1 text-xs text-chalk/75">
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
