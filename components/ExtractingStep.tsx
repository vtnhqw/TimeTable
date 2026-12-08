"use client";
import { Button } from "@/components/ui/button";

import { useEffect, useState } from "react";
import { Check, Image as ImageIcon, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./Scan.module.css";

interface ExtractingStepProps {
  progress: number;
  statusText: string;
  file: File | null;
  onCancel: () => void;
}

export function ExtractingStep({
  progress,
  statusText,
  file,
  onCancel,
}: ExtractingStepProps) {
  const [source, setSource] = useState<string>();
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setSource(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const stage = progress >= 90 ? 2 : progress >= 30 ? 1 : 0;
  const stages = ["Prepare", "Read timetable", "Check details"];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className={styles.panel}
      aria-labelledby="scan-title"
    >
      <figure className={styles.source}>
        <div className={styles.paper}>
          {source && <img src={source} alt="Timetable being scanned" />}
        </div>
        <div className={styles.caption}>
          <span className="scan-file-icon">
            <ImageIcon size={18} aria-hidden="true" />
          </span>
          <div>
            <strong>{file?.name ?? "Your timetable"}</strong>
            <span>
              {file
                ? `${file.size < 1024 * 1024 ? `${Math.max(1, Math.round(file.size / 1024))} KB` : `${(file.size / 1024 / 1024).toFixed(1)} MB`} · `
                : ""}
              Image selected
            </span>
          </div>
          <Check
            size={16}
            className="scan-file-check"
            aria-label="Image selected"
          />
        </div>
      </figure>
      <div className={styles.details}>
        <h2 id="scan-title">Reading your timetable</h2>
        <p>Next, you’ll review the classes we find.</p>
        <div className="scan-activity">
          <div
            role="progressbar"
            aria-label="Reading timetable"
            aria-valuetext={statusText}
            className="scan-activity-track"
          >
            <span />
          </div>
          <p role="status" aria-live="polite">
            {statusText}
          </p>
        </div>
        <ol className={styles.stages} aria-label="Scanning stages">
          {stages.map((label, index) => (
            <li
              key={label}
              className={
                index === stage ? "current" : index < stage ? "done" : ""
              }
              aria-current={index === stage ? "step" : undefined}
            >
              <span>{index < stage ? <Check size={12} /> : index + 1}</span>
              {label}
            </li>
          ))}
        </ol>
        <Button
          variant="outline"
          type="button"
          className="button secondary scan-cancel"
          aria-label="Cancel scanning"
          onClick={onCancel}
        >
          <ArrowLeft size={15} />
          Cancel scanning
        </Button>
      </div>
    </motion.section>
  );
}
