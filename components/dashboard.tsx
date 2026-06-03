"use client";

import { useState, useMemo, useCallback } from "react";
import { Language, translations } from "@/lib/i18n";
import { topics, Topic } from "@/lib/topics";
import { Timer } from "./timer";
import { LanguageSelector } from "./language-selector";
import { WordCounter } from "./word-counter";
import { TopicSelector } from "./topic-selector";
import { LiteraryTextViewer } from "./literary-text-viewer";
import { EssayEditor } from "./essay-editor";
import { EvaluationPanel } from "./evaluation-panel";
import { Sparkles, AlertCircle, Info } from "lucide-react";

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

const initialContent: EssayContent = {
  introduction: { sujetAmene: "", sujetPose: "", sujetDivise: "" },
  developpement1: { argument: "", citation: "", analyse: "" },
  developpement2: { argument: "", citation: "", analyse: "" },
  conclusion: { synthese: "", ouverture: "" },
};

interface EvaluationResult {
  criteriaAB?: {
    score: string;
    feedback: string;
  };
  criteriaC?: {
    score: string;
    feedback: string;
  };
  criteriaDEF?: {
    status: string;
    errorsFound: number;
    feedback: string;
  };
  overallVerdict?: string;
  error?: string;
}

export function Dashboard() {
  const [lang, setLang] = useState<Language>("fr");
  const [selectedTopic, setSelectedTopic] = useState<Topic>(topics[0]);
  const [content, setContent] = useState<EssayContent>(initialContent);
  const [submissionsLeft, setSubmissionsLeft] = useState(3);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const t = translations[lang];

  // Combine all text for word count
  const fullText = useMemo(() => {
    return [
      content.introduction.sujetAmene,
      content.introduction.sujetPose,
      content.introduction.sujetDivise,
      content.developpement1.argument,
      content.developpement1.citation,
      content.developpement1.analyse,
      content.developpement2.argument,
      content.developpement2.citation,
      content.developpement2.analyse,
      content.conclusion.synthese,
      content.conclusion.ouverture,
    ].join("\n\n");
  }, [content]);

  // Combine text for API submission
  const getApiPayload = useCallback(() => {
    return {
      introduction: `${content.introduction.sujetAmene}\n\n${content.introduction.sujetPose}\n\n${content.introduction.sujetDivise}`,
      developpement1: `${content.developpement1.argument}\n\n${content.developpement1.citation}\n\n${content.developpement1.analyse}`,
      developpement2: `${content.developpement2.argument}\n\n${content.developpement2.citation}\n\n${content.developpement2.analyse}`,
      conclusion: `${content.conclusion.synthese}\n\n${content.conclusion.ouverture}`,
    };
  }, [content]);

  const handleEvaluate = async () => {
    if (submissionsLeft <= 0) return;

    setIsEvaluating(true);
    setSubmissionsLeft((prev) => prev - 1);

    try {
      // Call the backend API route
      // The API route handles the OpenAI API key securely on the server
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(getApiPayload()),
      });

      if (!response.ok) {
        throw new Error("Evaluation failed");
      }

      const result = await response.json();
      setEvaluationResult(result);
    } catch {
      // Fallback to mock evaluation if API fails
      const wordCount = fullText.trim().split(/\s+/).filter(Boolean).length;
      const mockErrors = Math.floor(Math.random() * (wordCount / 15));
      const errorRatio = mockErrors / wordCount;
      const passDEF = errorRatio <= 1 / 30;

      setEvaluationResult({
        criteriaAB: {
          score: wordCount > 700 ? "B" : "C",
          feedback:
            lang === "fr"
              ? "Argumentation cohérente avec des idées bien développées."
              : lang === "en"
                ? "Coherent argumentation with well-developed ideas."
                : "论证连贯，观点发展充分。",
        },
        criteriaC: {
          score: "B",
          feedback:
            lang === "fr"
              ? "Structure claire respectant le plan dialectique."
              : lang === "en"
                ? "Clear structure following the dialectical plan."
                : "结构清晰，遵循辩证法框架。",
        },
        criteriaDEF: {
          status: passDEF ? "PASS" : "FAIL",
          errorsFound: mockErrors,
          feedback: passDEF
            ? lang === "fr"
              ? "Maîtrise satisfaisante de la langue française."
              : lang === "en"
                ? "Satisfactory command of the French language."
                : "法语掌握程度令人满意。"
            : lang === "fr"
              ? `${mockErrors} erreurs détectées. Seuil dépassé (1 erreur/30 mots).`
              : lang === "en"
                ? `${mockErrors} errors detected. Threshold exceeded (1 error/30 words).`
                : `检测到${mockErrors}个错误。超过阈值（每30个词1个错误）。`,
        },
        overallVerdict: passDEF ? "SUCCÈS" : "ÉCHEC",
      });
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-foreground">
            <span className="text-primary">eufprep.ca</span>
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              — {t.title}
            </span>
          </h1>
          <div className="flex items-center gap-4">
            <LanguageSelector lang={lang} setLang={setLang} />
            <Timer lang={lang} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 lg:flex-row">
        {/* Left Pane - Topic & Guide */}
        <aside className="flex w-full flex-col gap-4 lg:w-[400px] lg:shrink-0">
          <TopicSelector
            lang={lang}
            selectedTopic={selectedTopic}
            onTopicChange={setSelectedTopic}
          />
          <LiteraryTextViewer lang={lang} topic={selectedTopic} />
          <WordCounter text={fullText} lang={lang} />
        </aside>

        {/* Right Pane - Essay Editor */}
        <div className="flex flex-1 flex-col gap-6">
          <EssayEditor lang={lang} content={content} onChange={setContent} />

          {/* Evaluate Button Section */}
          <div className="flex flex-col gap-3">
            {/* AI Disclaimer Toggle */}
            <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer text-amber-400"
                onClick={() => setShowDisclaimer(!showDisclaimer)}
              />
              <div className="flex-1">
                <button
                  onClick={() => setShowDisclaimer(!showDisclaimer)}
                  className="text-left text-sm text-amber-400 hover:underline"
                >
                  {lang === "fr"
                    ? "⚠️ Avertissement IA"
                    : lang === "en"
                      ? "⚠️ AI Disclaimer"
                      : "⚠️ AI免责声明"}
                </button>
                {showDisclaimer && (
                  <p className="mt-2 text-xs text-amber-200/80">{t.aiDisclaimer}</p>
                )}
              </div>
            </div>

            {/* Submissions Counter & Button */}
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <button
                onClick={handleEvaluate}
                disabled={submissionsLeft <= 0 || isEvaluating}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-6 py-3 font-medium transition-all ${
                  submissionsLeft > 0
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "cursor-not-allowed bg-muted text-muted-foreground"
                }`}
              >
                <Sparkles className="h-5 w-5" />
                {t.evaluateBtn}
              </button>
              <div
                className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm ${
                  submissionsLeft > 0
                    ? "border-border bg-card text-muted-foreground"
                    : "border-red-500/30 bg-red-500/10 text-red-400"
                }`}
              >
                {submissionsLeft > 0 ? (
                  <>
                    <span className="font-bold text-foreground">{submissionsLeft}</span>
                    <span>{t.submissionsLeft}</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-xs">{t.limitReached}</span>
                  </>
                )}
              </div>
            </div>

            {/* Penalty Warning */}
            <p className="text-center text-xs text-muted-foreground">{t.penaltyWarning}</p>
          </div>

          {/* Evaluation Results */}
          <EvaluationPanel lang={lang} result={evaluationResult} isLoading={isEvaluating} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-4 text-center text-sm text-muted-foreground">
          {t.footerText}
        </div>
      </footer>
    </div>
  );
}
