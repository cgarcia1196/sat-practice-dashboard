// components/ui/ProgressBar.tsx

import React from "react";

interface Props {
  /** The progress value (0 to 100) */
  value: number;
  /** Tailwind CSS class for the filled bar color (e.g., 'bg-purple-600') */
  colorClass: string;
}

export function ProgressBar({ value, colorClass }: Props) {
  // Ensure the value is clamped between 0 and 100
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className="h-2 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
      <div
        className={`h-full rounded-full ${colorClass}`}
        style={{ width: `${safeValue}%` }}
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={100}
        role="progressbar"
      />
    </div>
  );
}
