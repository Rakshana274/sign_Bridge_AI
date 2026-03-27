import { useState } from "react";

export interface CustomPhrase {
  gesture: string;
  sentence: string;
}

interface Props {
  phrases: CustomPhrase[];
  onAdd: (p: CustomPhrase) => void;
  onDelete: (gesture: string) => void;
}

const AVAILABLE_GESTURES = [
  "Hello", "Yes", "No", "Help", "Peace",
  "Thank You", "Goodbye", "Please", "I Love You", "Stop",
  "Water", "Food", "Doctor", "Pain",
];

export default function CustomPhraseBuilder({ phrases, onAdd, onDelete }: Props) {
  const [open, setOpen] = useState(false);
  const [gesture, setGesture] = useState(AVAILABLE_GESTURES[0]);
  const [sentence, setSentence] = useState("");

  const handleAdd = () => {
    if (!sentence.trim()) return;
    onAdd({ gesture, sentence: sentence.trim() });
    setSentence("");
  };

  return (
    <div className="glass-panel rounded-xl p-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-between w-full text-xs font-semibold uppercase tracking-wider text-muted-foreground"
      >
        <span>✏️ Custom Phrase Builder</span>
        <span className="text-[10px]">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="mt-3 space-y-3 animate-fade-up">
          <div className="flex gap-2">
            <select
              value={gesture}
              onChange={(e) => setGesture(e.target.value)}
              className="flex-shrink-0 rounded-md border border-input bg-background px-2 py-1.5 text-xs"
            >
              {AVAILABLE_GESTURES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            <input
              type="text"
              value={sentence}
              onChange={(e) => setSentence(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              placeholder="Custom sentence…"
              className="flex-1 rounded-md border border-input bg-background px-2 py-1.5 text-xs min-w-0"
            />
            <button
              onClick={handleAdd}
              className="px-2 py-1.5 rounded-md text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors active:scale-[0.97]"
            >
              Add
            </button>
          </div>

          {phrases.length > 0 && (
            <div className="space-y-1">
              {phrases.map((p) => (
                <div
                  key={p.gesture + p.sentence}
                  className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-md bg-muted/50 text-xs"
                >
                  <span>
                    <span className="font-semibold">{p.gesture}</span>
                    <span className="text-muted-foreground mx-1.5">→</span>
                    <span>{p.sentence}</span>
                  </span>
                  <button
                    onClick={() => onDelete(p.gesture)}
                    className="text-destructive hover:text-destructive/80 text-[10px] font-bold"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
