"use client";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  Camera,
  Flashlight,
  Signal,
  Wifi,
  BatteryFull,
  LockKeyhole,
} from "lucide-react";
import type { ThemeMode } from "@/lib/schema";
export function PhonePreview({
  children,
  theme = "light",
  overlay = true,
  legacy = false,
  device = "iphone-16-pro",
}: {
  children: ReactNode;
  theme?: ThemeMode;
  overlay?: boolean;
  legacy?: boolean;
  device?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    // Keep the original 280px frame proportions at every responsive width.
    const resize = () => {
      element.style.setProperty("--phone-unit", `${element.offsetWidth / 280}px`);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  const apple = device.startsWith("iphone");
  const notch =
    /^iphone-(13|14)(?:$|-mini$|-plus$)/.test(device) ||
    device.startsWith("iphone-13") ||
    ["iphone-16e", "iphone-17e"].includes(device);
  const time =
    now?.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) ??
    "9:41";
  const date =
    now?.toLocaleDateString("en-GB", {
      weekday: "long",
      month: "long",
      day: "numeric",
    }) ?? "Your weekly schedule";
  return (
    <div
      ref={frame}
      className={`phone-device ${apple ? "phone-apple" : ""} ${legacy ? "phone-legacy" : ""}`}
    >
      <span className="phone-side phone-silent" />
      <span className="phone-side phone-volume" />
      <span className="phone-side phone-power" />
      {apple && !legacy && (
        <span className="antenna-bands" aria-hidden="true" />
      )}
      <div className={`phone-display phone-${theme}`}>
        {children}
        {overlay && (
          <div className="phone-ui" aria-hidden="true">
            {!legacy && device.startsWith("iphone") && (
              <span className={notch ? "display-notch" : "dynamic-island"}>
                <i />
              </span>
            )}
            <div className="phone-status">
              <span>
                <LockKeyhole size={12} />
              </span>
              <span>
                {apple ? (
                  <svg
                    className="ios-indicators"
                    viewBox="0 0 65 16"
                    fill="currentColor"
                  >
                    {[5, 8, 11, 14].map((height, index) => (
                      <rect
                        key={height}
                        x={index * 5}
                        y={15 - height}
                        width="3.6"
                        height={height}
                        rx="1"
                      />
                    ))}
                    <path d="M22 5Q30 -2 38 5l-2 2q-6-5-12 0zm3 4q5-5 10 0l-2 2q-3-3-6 0zm4 4q1-2 3 0l-1.5 2z" />
                    <rect
                      x="42"
                      y="3"
                      width="20"
                      height="10"
                      rx="3"
                      fill="none"
                      stroke="currentColor"
                      opacity=".65"
                    />
                    <rect x="44" y="5" width="16" height="6" rx="1.4" />
                    <path d="M63 6q3 2 0 4z" />
                  </svg>
                ) : (
                  <>
                    <Signal />
                    <Wifi />
                    <BatteryFull />
                  </>
                )}
              </span>
            </div>
            <div className="lock-clock">
              <span>{date}</span>
              <strong>{time}</strong>
            </div>
            <div className="phone-shortcuts">
              <span>
                <Flashlight />
              </span>
              <span>
                <Camera />
              </span>
            </div>
            {!legacy && <span className="phone-home" />}
          </div>
        )}
      </div>
      {legacy && <span className="legacy-home" />}
    </div>
  );
}
