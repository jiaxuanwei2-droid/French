"use client";

import { useMemo } from "react";
import { Language, translations } from "@/lib/i18n";

interface WordCounterProps {
  text: string;
  lang: Language;
}

export function WordCounter({ text, lang }: WordCounterProps) {
  const t = translations[lang];

  const wordCount = useMemo(() => {
    if (!text.trim()) return 0;
    return text.trim().split(/\s+/).filter(Boolean).length;
  }, [text]);

  const getColorClass = () => {
    if (wordCount < 810) return "bg-red-500";
    if (wordCount > 1100) return "bg-orange-500";
    return "bg-emerald-500";
  };

  const getTextColorClass = () => {
    if (wordCount < 810) return "text-red-400";
    if (wordCount > 1100) return "text-orange-400";
    return "text-emerald-400";
  };

  const percentage = Math.min((wordCount / 900) * 100, 100);

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{t.wordCount}</span>
        <span className={`text-lg font-bold ${getTextColorClass()}`}>{wordCount}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full transition-all duration-300 ${getColorClass()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-xs text-muted-foreground">
        <span>0</span>
        <span className="text-emerald-400">810-1100</span>
        <span>1200+</span>
      </div>
    </div>
  );
}
