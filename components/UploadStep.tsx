"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import {
  Upload,
  ArrowUpRight,
  ArrowLeft,
  PenLine,
  Play,
  ImagePlus,
  Maximize2,
  LockKeyhole,
} from "lucide-react";
import { WallpaperPreviewCanvas } from "./WallpaperPreviewCanvas";
import { PhonePreview } from "./PhonePreview";
import { FullscreenWallpaperPreview } from "./FullscreenWallpaperPreview";
import { useWebsiteTheme } from "./WebsiteTheme";
import { IMAGE_ACCEPT, validateImageFile } from "@/lib/extraction/upload";
import { DEFAULT_SETTINGS } from "@/lib/settings";
import { ClassEntry, WallpaperSettings } from "@/lib/schema";
import { SAMPLE_CLASSES } from "@/lib/initialData";
export function UploadStep({
  classes,
  settings,
  onImageSelected,
  onSkipToManual,
  onUseSampleData,
  onKeepEditing,
}: {
  classes: ClassEntry[];
  settings: WallpaperSettings;
  onImageSelected: (file: File) => void;
  onSkipToManual: () => void;
  onUseSampleData: () => void;
  onKeepEditing?: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const { theme } = useWebsiteTheme();
  const [previewOpen, setPreviewOpen] = useState(false);
  const previewClasses = onKeepEditing ? classes : SAMPLE_CLASSES;
  const previewSettings: WallpaperSettings = onKeepEditing
    ? settings
    : {
        ...DEFAULT_SETTINGS,
        device: "iphone-16-pro",
        theme,
        showRooms: true,
        showWeekend: "auto",
        timeRange: "auto",
      };
  function handleFile(file: File) {
    const message = validateImageFile(file);
    setError(message ?? "");
    if (!message) onImageSelected(file);
  }
  useEffect(() => {
    function handlePaste(event: ClipboardEvent) {
      const target = event.target;
      if (target instanceof HTMLElement &&
          (target.closest("input, textarea, [contenteditable='true'], [role='dialog']") || previewOpen)) return;
      const file = Array.from(event.clipboardData?.files ?? []).find(file => file.type.startsWith("image/"));
      if (!file) return;
      event.preventDefault();
      const message = validateImageFile(file);
      setError(message ?? "");
      if (!message) onImageSelected(file);
    }
    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, [onImageSelected, previewOpen]);
  return (
    <div className="upload-layout">
      <section className="upload-content">
        {onKeepEditing ? (
          <>
            <div className="upload-return">
              <p>Your current schedule is still here.</p>
              <Button
                variant="outline"
                className="button secondary"
                onClick={onKeepEditing}
              >
                <ArrowLeft size={17} /> Back to review
              </Button>
            </div>
            <h1 className="upload-update-title">Update your timetable.</h1>
            <p className="hero-description">
              Choose a new image, or use the steps above to continue editing
              your schedule.
            </p>
          </>
        ) : (
          <>
            <h1>Turn your timetable into a wallpaper</h1>
            <p className="hero-description">
              Upload a screenshot or photo. Review your classes, then customize
              your wallpaper.
            </p>
          </>
        )}
        <div
          className={`upload-zone ${drag ? "dragging" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDrag(false);
          }}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
          }}
        >
          <input
            ref={input}
            type="file"
            accept={IMAGE_ACCEPT}
            aria-label="Upload timetable image"
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) handleFile(file);
            }}
          />
          <span className="upload-icon">
            <ImagePlus size={25} />
          </span>
          <h2>Drop your timetable here</h2>
          <p className="paste-hint">Or paste an image with Ctrl+V / ⌘V</p>
          <Button
            variant="default"
            className="button primary"
            onClick={() => input.current?.click()}
          >
            <Upload size={17} />
            Upload image
            <ArrowUpRight size={16} />
          </Button>
          <small>PNG, JPG, WebP & more · up to 20 MB</small>
        </div>
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}
        <div className="start-options">
          <Button
            variant="outline"
            className="button secondary"
            onClick={onSkipToManual}
          >
            <PenLine size={17} />
            {onKeepEditing ? "Start a blank schedule" : "Add classes manually"}
          </Button>
          {!onKeepEditing && (
            <Button
              variant="outline"
              className="button secondary"
              onClick={onUseSampleData}
            >
              <Play size={16} />
              Try a sample
            </Button>
          )}
        </div>
        <aside className="privacy-note" aria-label="About image processing">
          <LockKeyhole size={18} aria-hidden="true" />
          <div>
            <strong>Image processing with Gemini</strong>
            <p>Your image is sent to Google Gemini to identify your classes. You can review and edit the results.</p>
            <Link href="/guide#setup">Set up your own copy <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
        </aside>
      </section>
      <aside className="showcase" aria-label="iPhone lock screen preview">
        <div className="showcase-heading showcase-preview-heading">
          <h2>{onKeepEditing ? "Your wallpaper" : "Sample wallpaper"}</h2>
          <button
            type="button"
            className="icon-button"
            aria-label={
              onKeepEditing
                ? "Preview your wallpaper"
                : "Preview sample wallpaper"
            }
            title="Full-size preview"
            aria-haspopup="dialog"
            onClick={() => setPreviewOpen(true)}
          >
            <Maximize2 size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="phone-stage">
          <PhonePreview
            device={previewSettings.device}
            theme={previewSettings.theme}
            legacy={Boolean(onKeepEditing) && settings.device === "iphone-se"}
          >
            <WallpaperPreviewCanvas
              classes={previewClasses}
              settings={previewSettings}
              className="block w-full h-auto"
            />
          </PhonePreview>
        </div>
        <span className="preview-caption">
          <span /> A little more organized.
        </span>
      </aside>
      {previewOpen && (
        <FullscreenWallpaperPreview
          classes={previewClasses}
          settings={previewSettings}
          onClose={() => setPreviewOpen(false)}
        />
      )}
    </div>
  );
}
