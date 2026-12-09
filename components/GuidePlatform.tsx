"use client";
import { useState } from "react";
import { GuideCode } from "./GuideCode";

export function GuidePlatform() {
  const [platform, setPlatform] = useState("mac");
  return (
    <div>
      <div
        className="guide-platform"
        role="group"
        aria-label="Your operating system"
      >
        <button
          type="button"
          aria-pressed={platform === "mac"}
          onClick={() => setPlatform("mac")}
        >
          macOS / Linux
        </button>
        <button
          type="button"
          aria-pressed={platform === "windows"}
          onClick={() => setPlatform("windows")}
        >
          Windows
        </button>
      </div>
      <p>{platform === "mac" ? "Run in Terminal:" : "Run in PowerShell:"}</p>
      <GuideCode key={platform}>
        {platform === "mac"
          ? "cp .env.example .env.local"
          : "Copy-Item .env.example .env.local"}
      </GuideCode>
    </div>
  );
}
