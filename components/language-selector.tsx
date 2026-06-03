"use client";

import { Globe } from "lucide-react";
import { Language } from "@/lib/i18n";

interface LanguageSelectorProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

const languages: { code: Language; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
];

export function LanguageSelector({ lang, setLang }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-2 py-1">
      <Globe className="h-4 w-4 text-muted-foreground" />
      <div className="flex gap-1">
        {languages.map(({ code, label }) => (
          <button
            key={code}
            onClick={() => setLang(code)}
            className={`rounded px-2 py-1 text-sm font-medium transition-all ${
              lang === code
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
