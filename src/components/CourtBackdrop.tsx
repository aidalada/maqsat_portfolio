import React from "react";

interface CourtBackdropProps {
  variant?: "dark" | "chalk";
  className?: string;
}

export function CourtBackdrop({ variant = "dark", className = "" }: CourtBackdropProps) {
  const strokeColor =
    variant === "dark" ? "rgba(255, 255, 255, 0.06)" : "rgba(18, 20, 23, 0.07)";
  const accentColor =
    variant === "dark" ? "rgba(255, 85, 0, 0.14)" : "rgba(255, 85, 0, 0.12)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {/* Outer court boundary */}
        <rect
          x="48"
          y="40"
          width="1344"
          height="720"
          rx="12"
          stroke={strokeColor}
          strokeWidth="2"
        />
        {/* Half-court center line */}
        <line x1="720" y1="40" x2="720" y2="760" stroke={strokeColor} strokeWidth="2" />
        {/* Center jump circle */}
        <circle cx="720" cy="400" r="110" stroke={accentColor} strokeWidth="2" />
        <circle cx="720" cy="400" r="36" stroke={strokeColor} strokeWidth="2" strokeDasharray="6 6" />
        {/* Left three-point arc and key */}
        <path
          d="M 48 160 H 210 A 240 240 0 0 1 210 640 H 48"
          stroke={strokeColor}
          strokeWidth="2"
        />
        <rect x="48" y="300" width="230" height="200" stroke={accentColor} strokeWidth="2" />
        <circle cx="278" cy="400" r="70" stroke={strokeColor} strokeWidth="2" strokeDasharray="8 8" />
        {/* Right three-point arc and key */}
        <path
          d="M 1392 160 H 1230 A 240 240 0 0 0 1230 640 H 1392"
          stroke={strokeColor}
          strokeWidth="2"
        />
        <rect x="1162" y="300" width="230" height="200" stroke={accentColor} strokeWidth="2" />
        <circle cx="1162" cy="400" r="70" stroke={strokeColor} strokeWidth="2" strokeDasharray="8 8" />
      </svg>
    </div>
  );
}
