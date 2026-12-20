"use client";

import { useEffect, useId, useMemo, useRef, useState, type DragEvent } from "react";
import type { PermitDocumentInfo } from "@/data/registration";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const ACCEPTED_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png"];

interface PermitUploaderProps {
  doc: PermitDocumentInfo;
  file: File | null;
  error?: string;
  isRecommended?: boolean;
  onFileChange: (file: File | null, validationError?: string) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validatePermitFile(candidate: File): string | null {
  const lowerName = candidate.name.toLowerCase();
  const hasValidExtension = ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = ACCEPTED_TYPES.includes(candidate.type);

  if (!hasValidMime && !hasValidExtension) {
    return "Unsupported format. Please upload a PDF, JPG, or PNG file.";
  }
  if (candidate.size > MAX_FILE_SIZE_BYTES) {
    return `File exceeds 5MB limit (${formatBytes(candidate.size)}).`;
  }
  return null;
}

export function PermitUploader({
  doc,
  file,
  error,
  isRecommended = false,
  onFileChange,
}: PermitUploaderProps) {
  const inputId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const previewUrl = useMemo(() => {
    if (!file || !file.type.startsWith("image/")) return null;
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleSelectedFile = (candidate: File | undefined) => {
    if (!candidate) return;
    const validationError = validatePermitFile(candidate);
    if (validationError) {
      onFileChange(null, validationError);
      return;
    }
    onFileChange(candidate, undefined);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleSelectedFile(e.dataTransfer.files?.[0]);
  };

  const handleRemove = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    onFileChange(null, undefined);
  };

  return (
    <div
      className={`rounded-md border p-4 transition-colors ${
        error
          ? "border-red-400 bg-red-50/50"
          : isRecommended
          ? "border-[#0f2942]/40 bg-slate-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
        <div>
          <label htmlFor={inputId} className="text-sm font-semibold text-[#0f2942] block">
            {doc.title}
          </label>
          <p className="text-xs text-slate-600 mt-0.5">{doc.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 text-xs font-medium">
          {doc.required ? (
            <span className="text-[#0f2942]">Required</span>
          ) : (
            <span className="text-slate-500">Optional</span>
          )}

          {isRecommended && (
            <span className="text-[#EE7600] font-semibold">
              · Recommended for Food/Resto
            </span>
          )}
        </div>
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(e) => handleSelectedFile(e.target.files?.[0])}
        className="sr-only"
      />

      {!file ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`rounded-md border border-dashed p-4 text-center transition-colors ${
            isDragging
              ? "border-[#EE7600] bg-slate-50"
              : "border-slate-300 hover:border-slate-400 bg-slate-50/70"
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#FBE6BF] text-[#022658] flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </div>
            <div className="text-xs text-slate-600 text-center sm:text-left">
              <p className="font-semibold text-[#022658]">
                Drag &amp; drop your file here, or{" "}
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="text-[#EE7600] hover:underline font-bold cursor-pointer"
                >
                  browse files
                </button>
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Accepted: PDF, JPG, PNG (max 5MB)
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`Preview of ${file.name}`}
                className="h-12 w-12 rounded-lg object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="h-12 w-12 rounded-lg bg-[#022658] text-[#F5A800] flex items-center justify-center text-xs font-extrabold shrink-0">
                PDF
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-[#022658] truncate">{file.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="inline-block rounded-md bg-[#FBE6BF] px-2 py-0.5 text-[10px] font-bold text-[#022658]">
                  {formatBytes(file.size)}
                </span>
                <span className="text-[11px] font-semibold text-emerald-700">Ready to upload</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-lg bg-white hover:bg-slate-100 border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#022658] cursor-pointer"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="rounded-lg bg-white hover:bg-red-50 border border-slate-300 px-3 py-1.5 text-xs font-semibold text-red-600 cursor-pointer"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {error && (
        <p id={errorId} className="mt-2 text-xs font-semibold text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
