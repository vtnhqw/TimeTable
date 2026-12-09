"use client";
import { useEffect, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";
export function GuideCode({ children }: { children: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setStatus("Copied");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setStatus(""), 2000);
    } catch {
      setStatus("Select the text to copy manually");
    }
  }
  return (
    <div className="guide-code">
      <pre>
        <code>{children}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={status === "Copied" ? "Copied" : "Copy commands"}
        title={status === "Copied" ? "Copied" : "Copy commands"}
      >
        {status === "Copied" ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
      </button>
      <span
        role="status"
        className={status === "Copied" ? "sr-only" : undefined}
      >
        {status}
      </span>
    </div>
  );
}
