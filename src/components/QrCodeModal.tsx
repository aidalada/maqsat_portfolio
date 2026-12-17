"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { X, Download, QrCode, Copy, Check } from "lucide-react";

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  targetUrl: string;
}

export function QrCodeModal({
  isOpen,
  onClose,
  title,
  subtitle,
  targetUrl,
}: QrCodeModalProps) {
  const [dataUrl, setDataUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen || !targetUrl) return;
    let active = true;

    const fullUrl = targetUrl.startsWith("http")
      ? targetUrl
      : `${window.location.origin}${targetUrl}`;

    QRCode.toDataURL(fullUrl, {
      width: 320,
      margin: 2,
      color: {
        dark: "#121417",
        light: "#F5F4F0",
      },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl("");
      });

    return () => {
      active = false;
    };
  }, [isOpen, targetUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resolvedDisplayUrl =
    typeof window !== "undefined" && !targetUrl.startsWith("http")
      ? `${window.location.origin}${targetUrl}`
      : targetUrl;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resolvedDisplayUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard might be restricted in some frames
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-asphalt/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="QR-код арқылы ашу"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-asphalt-border bg-asphalt p-6 text-chalk shadow-tactical sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-asphalt-border bg-asphalt-surface text-chalk/75 transition-colors hover:border-court hover:text-court"
          aria-label="Жабу"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-volt/30 bg-volt/10 px-3 py-1 font-mono text-xs font-bold text-volt uppercase">
          <QrCode className="h-3.5 w-3.5" />
          <span>Лезде QR-код генераторы</span>
        </div>

        <h3 className="font-display text-xl font-bold text-chalk">{title}</h3>
        <p className="mt-1 text-xs text-chalk/65">{subtitle}</p>

        <div className="my-6 flex flex-col items-center justify-center rounded-2xl border border-asphalt-border bg-chalk p-5">
          {dataUrl ? (
            <img
              src={dataUrl}
              alt={`${title} QR-коды`}
              className="h-56 w-56 rounded-lg object-contain"
            />
          ) : (
            <div className="flex h-56 w-56 items-center justify-center font-mono text-xs text-asphalt/60">
              QR-код жасалуда...
            </div>
          )}
          <div className="mt-3 text-center font-mono text-[11px] font-semibold text-asphalt/70">
            Смартфон камерасымен сканерлеңіз
          </div>
        </div>

        <div className="mb-4 flex items-center gap-2 rounded-xl border border-asphalt-border bg-asphalt-surface px-3 py-2">
          <input
            type="text"
            readOnly
            value={resolvedDisplayUrl}
            className="w-full bg-transparent font-mono text-xs text-chalk/80 focus:outline-none"
            aria-label="Сілтеме мекенжайы"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-asphalt-elevated px-2.5 py-1.5 font-mono text-[11px] font-bold text-volt hover:bg-court hover:text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Көшірілді" : "Көшіру"}</span>
          </button>
        </div>

        {dataUrl && (
          <a
            href={dataUrl}
            download={`qr-${title.slice(0, 24).replace(/\s+/g, "_")}.png`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-court px-4 py-3 font-display text-sm font-bold tracking-wide text-white uppercase transition-colors hover:bg-court-hover"
          >
            <Download className="h-4 w-4" />
            <span>QR-кодты PNG форматында жүктеу</span>
          </a>
        )}
      </div>
    </div>
  );
}
