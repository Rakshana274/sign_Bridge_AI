import { useState } from "react";
import type { ContextMode } from "@/lib/translations";

interface Props {
  contextMode: ContextMode;
}

const LEARNING_DATA = [
  { gesture: "Hello 👋", meaning: "Greeting someone", example: "Wave your open hand to say hello to your teacher." },
  { gesture: "Yes 👍", meaning: "Agreement / Confirmation", example: "Thumbs up when you understand the lesson." },
  { gesture: "No ☝️", meaning: "Disagreement / Doubt", example: "Raise index finger to ask a question or disagree." },
  { gesture: "Help ✊", meaning: "Requesting help", example: "Make a fist to signal you need teacher's help." },
  { gesture: "Thank You 🙏", meaning: "Gratitude", example: "Press palms together to thank your teacher." },
  { gesture: "Please 🤲", meaning: "Polite request", example: "Open palms up to make a polite request." },
];

export default function LearningOverlay({ contextMode }: Props) {
  const [open, setOpen] = useState(false);

  if (contextMode !== "classroom") return null;

  return (
    <div className="glass-panel rounded-xl p-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-between w-full text-xs font-semibold uppercase tracking-wider text-muted-foreground"
      >
        <span>📚 Learning Guide</span>
        <span className="text-[10px]">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="mt-3 space-y-2 animate-fade-up">
          {LEARNING_DATA.map((item) => (
            <div
              key={item.gesture}
              className="px-3 py-2 rounded-lg bg-muted/50 border border-border/40"
            >
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-semibold">{item.gesture}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 font-medium">
                  {item.meaning}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground italic">
                💡 {item.example}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
