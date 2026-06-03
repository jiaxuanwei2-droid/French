"use client";

import { Language, translations } from "@/lib/i18n";
import { CheckCircle, XCircle, AlertTriangle, Award } from "lucide-react";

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

interface EvaluationPanelProps {
  lang: Language;
  result: EvaluationResult | null;
  isLoading: boolean;
}

export function EvaluationPanel({ lang, result, isLoading }: EvaluationPanelProps) {
  const t = translations[lang];

  if (isLoading) {
    return (
      <div className="rounded-lg border border-border bg-card p-6">
        <div className="flex flex-col items-center justify-center gap-4 py-8">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">
            {lang === "zh" ? "正在评估中..." : lang === "en" ? "Evaluating..." : "Évaluation en cours..."}
          </p>
        </div>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  if (result.error) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6">
        <div className="flex items-center gap-2 text-destructive">
          <XCircle className="h-5 w-5" />
          <span>{result.error}</span>
        </div>
      </div>
    );
  }

  const getScoreColor = (score: string) => {
    if (score === "A" || score === "B") return "text-emerald-400";
    if (score === "C") return "text-yellow-400";
    return "text-red-400";
  };

  const isPass = result.criteriaDEF?.status === "PASS";
  const isSuccess = result.overallVerdict === "SUCCÈS";

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-3">
        <Award className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-foreground">{t.evaluationResults}</h3>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {/* Criteria A/B */}
        {result.criteriaAB && (
          <div className="rounded-md border border-border/50 bg-muted/20 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">{t.criteriaAB}</span>
              <span className={`text-lg font-bold ${getScoreColor(result.criteriaAB.score)}`}>
                {result.criteriaAB.score}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{result.criteriaAB.feedback}</p>
          </div>
        )}

        {/* Criteria C */}
        {result.criteriaC && (
          <div className="rounded-md border border-border/50 bg-muted/20 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">{t.criteriaC}</span>
              <span className={`text-lg font-bold ${getScoreColor(result.criteriaC.score)}`}>
                {result.criteriaC.score}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{result.criteriaC.feedback}</p>
          </div>
        )}

        {/* Criteria D/E/F */}
        {result.criteriaDEF && (
          <div
            className={`rounded-md border p-4 ${
              isPass
                ? "border-emerald-500/30 bg-emerald-500/10"
                : "border-red-500/30 bg-red-500/10"
            }`}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">{t.criteriaDEF}</span>
              <div className="flex items-center gap-2">
                {isPass ? (
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-400" />
                )}
                <span className={`font-bold ${isPass ? "text-emerald-400" : "text-red-400"}`}>
                  {isPass ? t.pass : t.fail}
                </span>
              </div>
            </div>
            <p className="mb-2 text-sm text-muted-foreground">
              {t.errorsFound}: {result.criteriaDEF.errorsFound}
            </p>
            <p className="text-sm text-muted-foreground">{result.criteriaDEF.feedback}</p>
          </div>
        )}

        {/* Overall Verdict */}
        {result.overallVerdict && (
          <div
            className={`flex items-center justify-center gap-3 rounded-lg p-4 ${
              isSuccess
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {isSuccess ? (
              <CheckCircle className="h-6 w-6" />
            ) : (
              <AlertTriangle className="h-6 w-6" />
            )}
            <span className="text-xl font-bold">
              {t.overallVerdict}: {isSuccess ? t.success : t.failure}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
