"use client";

import { Language, translations } from "@/lib/i18n";
import { PenLine, Quote, Search } from "lucide-react";

interface EssayContent {
  introduction: {
    sujetAmene: string;
    sujetPose: string;
    sujetDivise: string;
  };
  developpement1: {
    argument: string;
    citation: string;
    analyse: string;
  };
  developpement2: {
    argument: string;
    citation: string;
    analyse: string;
  };
  conclusion: {
    synthese: string;
    ouverture: string;
  };
}

interface EssayEditorProps {
  lang: Language;
  content: EssayContent;
  onChange: (content: EssayContent) => void;
}

export function EssayEditor({ lang, content, onChange }: EssayEditorProps) {
  const t = translations[lang];

  const updateField = (
    section: keyof EssayContent,
    field: string,
    value: string
  ) => {
    onChange({
      ...content,
      [section]: {
        ...content[section],
        [field]: value,
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Introduction */}
      <section className="rounded-lg border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-3">
          <PenLine className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-foreground">{t.introduction}</h3>
        </div>
        <div className="flex flex-col gap-4 p-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.sujetAmene}
            </label>
            <textarea
              value={content.introduction.sujetAmene}
              onChange={(e) =>
                updateField("introduction", "sujetAmene", e.target.value)
              }
              placeholder={t.placeholders.sujetAmene}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.sujetPose}
            </label>
            <textarea
              value={content.introduction.sujetPose}
              onChange={(e) =>
                updateField("introduction", "sujetPose", e.target.value)
              }
              placeholder={t.placeholders.sujetPose}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.sujetDivise}
            </label>
            <textarea
              value={content.introduction.sujetDivise}
              onChange={(e) =>
                updateField("introduction", "sujetDivise", e.target.value)
              }
              placeholder={t.placeholders.sujetDivise}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* Développement 1 */}
      <section className="rounded-lg border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-3">
          <Quote className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-foreground">{t.developpement1}</h3>
        </div>
        <div className="flex flex-col gap-4 p-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.argument}
            </label>
            <textarea
              value={content.developpement1.argument}
              onChange={(e) =>
                updateField("developpement1", "argument", e.target.value)
              }
              placeholder={t.placeholders.argument}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.citation}
            </label>
            <textarea
              value={content.developpement1.citation}
              onChange={(e) =>
                updateField("developpement1", "citation", e.target.value)
              }
              placeholder={t.placeholders.citation}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.analyse}
            </label>
            <textarea
              value={content.developpement1.analyse}
              onChange={(e) =>
                updateField("developpement1", "analyse", e.target.value)
              }
              placeholder={t.placeholders.analyse}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* Développement 2 */}
      <section className="rounded-lg border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-3">
          <Quote className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-foreground">{t.developpement2}</h3>
        </div>
        <div className="flex flex-col gap-4 p-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.argument}
            </label>
            <textarea
              value={content.developpement2.argument}
              onChange={(e) =>
                updateField("developpement2", "argument", e.target.value)
              }
              placeholder={t.placeholders.argument}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.citation}
            </label>
            <textarea
              value={content.developpement2.citation}
              onChange={(e) =>
                updateField("developpement2", "citation", e.target.value)
              }
              placeholder={t.placeholders.citation}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.analyse}
            </label>
            <textarea
              value={content.developpement2.analyse}
              onChange={(e) =>
                updateField("developpement2", "analyse", e.target.value)
              }
              placeholder={t.placeholders.analyse}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="rounded-lg border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-3">
          <Search className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-foreground">{t.conclusion}</h3>
        </div>
        <div className="flex flex-col gap-4 p-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.synthese}
            </label>
            <textarea
              value={content.conclusion.synthese}
              onChange={(e) =>
                updateField("conclusion", "synthese", e.target.value)
              }
              placeholder={t.placeholders.synthese}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              {t.ouverture}
            </label>
            <textarea
              value={content.conclusion.ouverture}
              onChange={(e) =>
                updateField("conclusion", "ouverture", e.target.value)
              }
              placeholder={t.placeholders.ouverture}
              className="min-h-[100px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
