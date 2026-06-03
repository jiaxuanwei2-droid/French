"use client";

import { Language, translations } from "@/lib/i18n";
import { Topic } from "@/lib/topics";
import { FileText, Quote } from "lucide-react";

interface LiteraryTextViewerProps {
  lang: Language;
  topic: Topic;
}

export function LiteraryTextViewer({ lang, topic }: LiteraryTextViewerProps) {
  const t = translations[lang];

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-2">
        <FileText className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-foreground">{t.literaryText}</h3>
      </div>
      
      <div className="rounded-md border border-border/50 bg-muted/30 p-4">
        <div className="mb-3 flex items-center gap-2">
          <Quote className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">{topic.author}</span>
        </div>
        <div className="prose prose-sm prose-invert max-w-none">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
            {topic.excerpt[lang]}
          </p>
        </div>
      </div>

      <div className="rounded-md border border-primary/30 bg-primary/5 p-3">
        <p className="text-sm font-medium text-primary">{topic.prompt[lang]}</p>
      </div>

      {/* Copyright Notice */}
      <p className="text-xs italic text-muted-foreground">
        {t.copyrightNotice}
      </p>
    </div>
  );
}
