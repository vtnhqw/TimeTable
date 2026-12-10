"use client";
import { Button } from "@/components/ui/button";

import { useState } from "react";
import { createPortal } from "react-dom";
import {
  Palette,
  Moon,
  Sun,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { motion } from "framer-motion";
import { ClassEntry, WallpaperSettings } from "@/lib/schema";
import { DevicePicker } from "./DevicePicker";
import { WallpaperPreviewCanvas } from "./WallpaperPreviewCanvas";
import { WallpaperDetailsControls } from "./WallpaperDetailsControls";
import { getSubjectLabel } from "@/lib/labels";
import { ScheduleDetails } from "./ScheduleDetails";
import { MobilePreviewSheet } from "./MobilePreviewSheet";
import { PhonePreview } from "./PhonePreview";
import { THEMES } from "@/lib/themes";
import { getSubjectColor } from "@/lib/colors";
import { resolveDevice } from "@/lib/devices";

// Display warm-to-cool hues without changing the default subject assignments.
const SWATCH_ORDER = [6, 8, 2, 10, 1, 7, 5, 0, 11, 3, 9, 4] as const;

interface StyleStepProps {
  classes: ClassEntry[];
  settings: WallpaperSettings;
  onUpdateSettings: (settings: WallpaperSettings) => void;
  onUpdateSubjectColor: (subject: string, color: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function StyleStep({
  classes,
  settings,
  onUpdateSettings,
  onUpdateSubjectColor,
  onBack,
  onContinue,
}: StyleStepProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [shortenedIds, setShortenedIds] = useState<string[]>([]);
  // Extract unique subjects
  const uniqueSubjects = Array.from(
    new Set(classes.map((c) => c.subject.trim())),
  );
  const activeTheme = THEMES[settings.theme];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
      className="settings-layout"
    >
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-stone-800">
            Customize your wallpaper
          </h2>
          <p className="text-xs text-stone-500">
            Choose a wallpaper theme, device, and colors.
          </p>
        </div>

        {/* 1. Theme Selection: Dark Mode vs Light Mode */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-blue-700" />
            <span>Wallpaper appearance</span>
          </label>

          <div className="grid grid-cols-2 gap-4">
            {/* Dark Mode Card */}
            <button
              type="button"
              aria-pressed={settings.theme === "dark"}
              onClick={() => onUpdateSettings({ ...settings, theme: "dark" })}
              className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                settings.theme === "dark"
                  ? "bg-white border-blue-700 shadow-sm"
                  : "bg-white border-stone-200 hover:border-stone-200"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-stone-100 text-blue-700 flex items-center justify-center">
                    <Moon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-stone-800">
                    Dark Mode
                  </span>
                </div>
                {settings.theme === "dark" && (
                  <div className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>

              {/* Dark Mode Color Swatches */}
              <div className="flex gap-1 overflow-hidden rounded-lg p-1.5 bg-white border border-stone-200">
                {THEMES.dark.subjectColors.slice(0, 6).map((col, idx) => (
                  <div
                    key={idx}
                    className="h-4 flex-1 rounded-sm"
                    style={{ backgroundColor: col }}
                  />
                ))}
              </div>
              <p className="text-xs text-stone-500 mt-2">
                Deep navy. Bright classes.
              </p>
            </button>

            {/* Light Mode Card */}
            <button
              type="button"
              aria-pressed={settings.theme === "light"}
              onClick={() => onUpdateSettings({ ...settings, theme: "light" })}
              className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                settings.theme === "light"
                  ? "bg-white border-blue-700 shadow-sm"
                  : "bg-white border-stone-200 hover:border-stone-200"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center">
                    <Sun className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-stone-800">
                    Light Mode
                  </span>
                </div>
                {settings.theme === "light" && (
                  <div className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>

              {/* Light Mode Color Swatches */}
              <div className="flex gap-1 overflow-hidden rounded-lg p-1.5 bg-slate-100 border border-stone-200">
                {THEMES.light.subjectColors.slice(0, 6).map((col, idx) => (
                  <div
                    key={idx}
                    className="h-4 flex-1 rounded-sm"
                    style={{ backgroundColor: col }}
                  />
                ))}
              </div>
              <p className="text-xs text-stone-500 mt-2">
                Soft background. Clear details.
              </p>
            </button>
          </div>
        </div>

        <DevicePicker settings={settings} onChange={onUpdateSettings} />
        <details open className="advanced-settings">
          <summary>
            Schedule details and labels{" "}
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <WallpaperDetailsControls
            classes={classes}
            settings={settings}
            onChange={onUpdateSettings}
          />

          <label className="detail-control-row weekend-row">
            <span>
              Weekend columns
              <small>
                {settings.showWeekend === "auto"
                  ? "Show when you have a weekend class"
                  : settings.showWeekend === "always"
                    ? "Show Monday through Sunday"
                    : "Show weekdays only"}
              </small>
            </span>
            <span className="detail-select">
              <select
                aria-label="Weekend columns"
                value={settings.showWeekend}
                onChange={(e) =>
                  onUpdateSettings({
                    ...settings,
                    showWeekend: e.target.value as "auto" | "always" | "never",
                  })
                }
              >
                <option value="auto">Auto</option>
                <option value="never">Mon–Fri</option>
                <option value="always">Mon–Sun</option>
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </span>
          </label>
        </details>
        {/* 4. Subject Color Customization (12 curated colors) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-700" />
              <span>Subject Colors ({uniqueSubjects.length})</span>
            </label>
            <span className="text-xs text-stone-500"></span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {uniqueSubjects.map((subject, idx) => {
              // Find current color or default
              const existingClass = classes.find(
                (c) => c.subject.trim() === subject,
              );
              const currentColor =
                existingClass?.color ||
                getSubjectColor(subject, settings.theme, idx);

              return (
                <div
                  key={subject}
                  className="subject-color-row p-3 rounded-2xl bg-white border border-stone-200"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-5 h-5 rounded-lg flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: currentColor }}
                    />
                    <span className="text-xs font-bold text-stone-800 truncate">
                      {getSubjectLabel(subject, {
                        ...settings,
                        nameStyle: "full",
                      })}
                    </span>
                  </div>

                  {/* 12-color picker palette for this subject */}
                  <div className="subject-color-palette">
                    {SWATCH_ORDER.map((cIdx) => {
                      const colorHex = activeTheme.subjectColors[cIdx];
                      return (
                        <button
                          key={cIdx}
                          type="button"
                          onClick={() =>
                            onUpdateSubjectColor(subject, colorHex)
                          }
                          aria-label={`${subject}: color ${cIdx + 1}`}
                          aria-pressed={
                            currentColor.toLowerCase() ===
                            colorHex.toLowerCase()
                          }
                          className="color-swatch"
                          style={{ backgroundColor: colorHex }}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nav Actions */}
        <div className="step-actions">
          <Button
            variant="outline"
            type="button"
            onClick={onBack}
            className="button secondary"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Button>

          <Button
            variant="default"
            type="button"
            onClick={onContinue}
            className="button primary"
          >
            <span>Preview Wallpaper</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
      {typeof document !== "undefined" &&
        createPortal(
          <div className="mobile-preview-trigger">
            <Button
              variant="default"
              className="button primary"
              onClick={() => setPreviewOpen(true)}
              aria-haspopup="dialog"
            >
              View preview
            </Button>
          </div>,
          document.body,
        )}
      {previewOpen && (
        <MobilePreviewSheet aspectRatio={resolveDevice(settings).width / resolveDevice(settings).height} onClose={() => setPreviewOpen(false)}>
          <div className="preview-panel">
            <PhonePreview
              device={settings.device}
              theme={settings.theme}
              legacy={settings.device === "iphone-se"}
            >
              <WallpaperPreviewCanvas
                classes={classes}
                settings={settings}
                className="block w-full h-auto"
              />
            </PhonePreview>
          </div>
          <ScheduleDetails
            classes={classes}
            shortenedIds={shortenedIds}
            settings={settings}
          />
          <p className="entry-help">
            The clock is preview-only. Close this preview to keep adjusting your
            wallpaper.
          </p>
        </MobilePreviewSheet>
      )}
      <aside className="settings-preview">
        <div className="preview-panel">
          <PhonePreview
            device={settings.device}
            theme={settings.theme}
            legacy={settings.device === "iphone-se"}
          >
            <WallpaperPreviewCanvas
              classes={classes}
              settings={settings}
              onShortenedClasses={setShortenedIds}
              className="block w-full h-auto"
            />
          </PhonePreview>
        </div>
        <p>Live preview</p>
        <ScheduleDetails
          classes={classes}
          shortenedIds={shortenedIds}
          settings={settings}
        />
      </aside>
    </motion.div>
  );
}
