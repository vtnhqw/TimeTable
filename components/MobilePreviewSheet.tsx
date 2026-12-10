"use client";
import { Button } from "@/components/ui/button";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";

export function MobilePreviewSheet({
  children,
  onClose,
  aspectRatio,
}: {
  children: ReactNode;
  onClose: () => void;
  aspectRatio: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef(onClose);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [fitWidth, setFitWidth] = useState(240);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const resize = () => {
      const header =
        element.querySelector("header")?.getBoundingClientRect().height ?? 78;
      // Reserve space for controls, panel padding, and the phone bezel.
      setFitWidth(
        Math.max(
          80,
          Math.min(420, (element.clientHeight - header - 144) * aspectRatio),
        ),
      );
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, [aspectRatio]);
  close.current = onClose;
  function requestClose() {
    if (closeTimer.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      close.current();
      return;
    }
    setClosing(true);
    closeTimer.current = setTimeout(() => close.current(), 220);
  }
  useEffect(() => {
    const element = dialog.current;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 761px)");
    const resized = () => {
      if (desktop.matches) close.current();
    };
    desktop.addEventListener("change", resized);
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      desktop.removeEventListener("change", resized);
      element?.close();
      document.body.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="mobile-preview-sheet"
      data-closing={closing || undefined}
      onAnimationEnd={(event) => {
        if (
          event.target === event.currentTarget &&
          event.animationName === "preview-sheet-out"
        ) {
          if (closeTimer.current) clearTimeout(closeTimer.current);
          close.current();
        }
      }}
      aria-labelledby="mobile-preview-title"
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          requestClose();
      }}
    >
      <header>
        <h2 id="mobile-preview-title">Live wallpaper preview</h2>
        <Button
          variant="outline"
          className="button secondary close-button"
          autoFocus
          onClick={requestClose}
          aria-label="Close preview"
        >
          <X size={20} />
        </Button>
      </header>
      <div
        className="mobile-preview-zoom"
        role="group"
        aria-label="Live preview zoom"
      >
        <Button
          variant="outline"
          className="button secondary"
          aria-pressed={!zoomed}
          onClick={() => {
            setZoomed(false);
            dialog.current?.scrollTo({ top: 0 });
          }}
        >
          Fit to screen
        </Button>
        <Button
          variant="outline"
          className="button secondary"
          aria-pressed={zoomed}
          onClick={() => setZoomed(true)}
        >
          Zoom in
        </Button>
      </div>
      <div
        className="mobile-preview-content"
        style={
          {
            "--preview-phone-width": `${zoomed ? 420 : fitWidth}px`,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </dialog>
  );
}
