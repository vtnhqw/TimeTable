"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function GuideSetup({ children }: { children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const reveal = () => {
      const hash = window.location.hash;
      if (hash !== "#setup" && hash !== "#api") return;
      if (details.current) details.current.open = true;
      document.getElementById(hash.slice(1))?.scrollIntoView();
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return (
    <details ref={details} id="setup" className="guide-advanced guide-setup">
      <summary>
        Run your own copy{" "}
        <span>Optional · developer setup with your Gemini key</span>
      </summary>
      {children}
    </details>
  );
}
