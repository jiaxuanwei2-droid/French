"use client";

import { Language, translations } from "@/lib/i18n";
import { topics, Topic } from "@/lib/topics";
import { BookOpen } from "lucide-react";

interface TopicSelectorProps {
  lang: Language;
  selectedTopic: Topic;
  onTopicChange: (topic: Topic) => void;
}

export function TopicSelector({ lang, selectedTopic, onTopicChange }: TopicSelectorProps) {
  const t = translations[lang];

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
        <BookOpen className="h-4 w-4 text-muted-foreground" />
        {t.topicLabel}
      </label>
      <select
        value={selectedTopic.id}
        onChange={(e) => {
          const topic = topics.find((t) => t.id === e.target.value);
          if (topic) onTopicChange(topic);
        }}
        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      >
        {topics.map((topic) => (
          <option key={topic.id} value={topic.id}>
            {topic.title[lang]}
          </option>
        ))}
      </select>
    </div>
  );
}
