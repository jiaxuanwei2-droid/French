"use client";

import { useState, useEffect, useCallback } from "react";
import { Clock, Pause, Play, AlertCircle } from "lucide-react";
import { Language, translations } from "@/lib/i18n";

interface TimerProps {
  lang: Language;
}

export function Timer({ lang }: TimerProps) {
  const t = translations[lang];
  const [timeLeft, setTimeLeft] = useState(4.5 * 60 * 60); // 4:30:00 in seconds
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const formatTime = useCallback((seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }, []);

  const isUrgent = timeLeft < 15 * 60; // Less than 15 minutes

  return (
    <div
      className={`flex items-center gap-3 rounded-lg border px-4 py-2 font-mono transition-all ${
        isUrgent
          ? "animate-pulse border-red-500/50 bg-red-500/10 text-red-400"
          : "border-border bg-card text-foreground"
      }`}
    >
      <Clock className={`h-5 w-5 ${isUrgent ? "text-red-400" : "text-muted-foreground"}`} />
      <div className="flex flex-col">
        <span className="text-xs text-muted-foreground">{t.timer}</span>
        <span className={`text-lg font-bold ${isUrgent ? "text-red-400" : ""}`}>
          {formatTime(timeLeft)}
        </span>
      </div>
      <button
        onClick={() => setIsPaused(!isPaused)}
        className="ml-2 rounded-md p-1.5 transition-colors hover:bg-accent"
        title={isPaused ? t.resume : t.pause}
      >
        {isPaused ? (
          <Play className="h-4 w-4 text-emerald-400" />
        ) : (
          <Pause className="h-4 w-4 text-muted-foreground" />
        )}
      </button>
      {isUrgent && <AlertCircle className="h-4 w-4 text-red-400" />}
    </div>
  );
}
