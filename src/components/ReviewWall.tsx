"use client";

import { useState, type ReactNode } from "react";

// The review wall on /reviews with topic chips. Every card is rendered on the server and stays in the HTML;
// the chips only hide and show them, so without JS all reviews are visible.

type Topic = { value: string; label: string; count: number };
type Item = { key: string; topic: string; node: ReactNode };

export function ReviewWall({
  items,
  topics,
}: {
  items: Item[];
  topics: Topic[];
}) {
  const [topic, setTopic] = useState("");
  const shown = items.filter((i) => !topic || i.topic === topic);

  return (
    <>
      <div
        className="wall-chips"
        role="group"
        aria-label="Filter reviews by job"
      >
        <button
          type="button"
          aria-pressed={topic === ""}
          onClick={() => setTopic("")}
        >
          All <span>{items.length}</span>
        </button>
        {topics.map((t) => (
          <button
            key={t.value}
            type="button"
            aria-pressed={topic === t.value}
            onClick={() => setTopic(t.value)}
          >
            {t.label} <span>{t.count}</span>
          </button>
        ))}
      </div>
      <p className="wall-count" aria-live="polite">
        {topic
          ? `${shown.length} reviews about ${topics.find((t) => t.value === topic)?.label.toLowerCase()}`
          : `All ${items.length} reviews, newest first`}
      </p>
      <div className="rev-cols wall">
        {shown.map((i) => (
          <div key={i.key}>{i.node}</div>
        ))}
      </div>
    </>
  );
}
