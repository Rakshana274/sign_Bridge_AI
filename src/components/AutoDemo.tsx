import { useRef, useState } from "react";

interface Props {
  onGesture: (gesture: string) => void;
  onSpeech: (text: string) => void;
}

const DEMO_SCRIPT: { source: "gesture" | "speech"; text: string }[] = [
  { source: "gesture", text: "Hello" },
  { source: "speech", text: "Hi there! How can I help you?" },
  { source: "gesture", text: "Help" },
  { source: "speech", text: "I'll get assistance right away." },
  { source: "gesture", text: "Thank You" },
  { source: "speech", text: "You're welcome!" },
  { source: "gesture", text: "I Love You" },
  { source: "speech", text: "That's so kind of you!" },
  { source: "gesture", text: "Goodbye" },
  { source: "speech", text: "Goodbye, take care!" },
];

export default function AutoDemo({ onGesture, onSpeech }: Props) {
  const [running, setRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const start = () => {
    setRunning(true);
    let i = 0;
    const step = () => {
      if (i >= DEMO_SCRIPT.length) {
        setRunning(false);
        return;
      }
      const item = DEMO_SCRIPT[i];
      if (item.source === "gesture") onGesture(item.text);
      else onSpeech(item.text);
      i++;
      timerRef.current = setTimeout(step, 1800);
    };
    step();
  };

  const stop = () => {
    clearTimeout(timerRef.current);
    setRunning(false);
  };

  return (
    <button
      onClick={running ? stop : start}
      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors active:scale-[0.97] ${
        running
          ? "bg-signal-warning/20 text-signal-warning hover:bg-signal-warning/30"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
      }`}
    >
      {running ? "⏹ Stop Demo" : "▶ Auto Demo"}
    </button>
  );
}
