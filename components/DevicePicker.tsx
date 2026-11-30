"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { DEVICES, resolveDevice } from "@/lib/devices";
import type { DeviceId, WallpaperSettings } from "@/lib/schema";

export function DevicePicker({
  settings,
  onChange,
}: {
  settings: WallpaperSettings;
  onChange: (value: WallpaperSettings) => void;
}) {
  const device = resolveDevice(settings);
  const family = device.id.startsWith("iphone")
    ? "Apple"
    : device.id === "universal"
      ? "Universal"
      : "Android";
  const [width, setWidth] = useState(
    String(settings.customSize?.width ?? 1080),
  );
  const [height, setHeight] = useState(
    String(settings.customSize?.height ?? 2400),
  );
  const content = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState<number>();
  useLayoutEffect(() => {
    const node = content.current;
    if (!node) return;
    const measure = () => setPanelHeight(node.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [family]);
  const w = Number(width),
    h = Number(height);
  const valid =
    Number.isInteger(w) &&
    Number.isInteger(h) &&
    w >= 320 &&
    h >= w &&
    h <= 4096;
  return (
    <section className="wallpaper-controls device-picker">
      <h3 className="font-semibold">Wallpaper size</h3>
      <div role="group" aria-label="Phone family" className="device-family">
        {(["Apple", "Android", "Universal"] as const).map((f) => (
          <button
            type="button"
            key={f}
            aria-pressed={f === family}
            onClick={() => {
              if (f !== family)
                onChange({
                  ...settings,
                  device:
                    f === "Apple"
                      ? "iphone-16-pro"
                      : f === "Android"
                        ? "galaxy-s23"
                        : "universal",
                });
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="device-panel" style={{ height: panelHeight }}>
        <div ref={content}>
          {family !== "Universal" ? (
            <label className="detail-control-row">
              <span>
                {family === "Apple" ? "iPhone model" : "Samsung model"}
              </span>
              <span className="detail-select model-select">
                <select
                  value={device.id}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      device: e.target.value as DeviceId,
                    })
                  }
                >
                  {Object.values(DEVICES)
                    .filter(
                      (d) =>
                        d.id.startsWith(
                          family === "Apple" ? "iphone" : "galaxy",
                        ) &&
                        (d.id !== "iphone-se" || device.id === d.id),
                    )
                    .map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            </label>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (valid)
                  onChange({
                    ...settings,
                    customSize: { width: w, height: h },
                  });
              }}
            >
              <p className="text-sm">
                Use the default size or enter your screen resolution in pixels.
              </p>
              <div className="custom-dimensions">
                {(["Width", "Height"] as const).map((axis) => (
                  <label key={axis}>
                    {axis} (px)
                    <input
                      type="number"
                      min={320}
                      max={4096}
                      required
                      value={axis === "Width" ? width : height}
                      onChange={(e) =>
                        (axis === "Width" ? setWidth : setHeight)(
                          e.target.value,
                        )
                      }
                    />
                  </label>
                ))}
              </div>
              {!valid && (
                <p role="status">
                  Enter whole numbers from 320 to 4096. Height must be at least
                  the width.
                </p>
              )}
              <button
                className="button secondary"
                disabled={!valid || (w === device.width && h === device.height)}
              >
                Apply size
              </button>
            </form>
          )}
        </div>
      </div>
      <p className="text-xs mt-3" aria-live="polite">
        Export size · {device.width} × {device.height} px
      </p>
    </section>
  );
}
