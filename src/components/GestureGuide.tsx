const GESTURES = [
  { emoji: "👋", label: "Hello", desc: "Open palm" },
  { emoji: "👍", label: "Yes", desc: "Thumbs up" },
  { emoji: "☝️", label: "No", desc: "Index finger" },
  { emoji: "✊", label: "Help", desc: "Closed fist" },
  { emoji: "✌️", label: "Peace", desc: "Peace sign" },
  { emoji: "🙏", label: "Thank You", desc: "3 fingers (I/M/R)" },
  { emoji: "🤚", label: "Goodbye", desc: "Pinky only" },
  { emoji: "🤲", label: "Please", desc: "Middle only" },
  { emoji: "🤟", label: "I Love You", desc: "Thumb+Index+Pinky" },
  { emoji: "✋", label: "Stop", desc: "4 fingers (no thumb)" },
];

export default function GestureGuide() {
  return (
    <div className="glass-panel rounded-xl p-4">
      <h3 className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
        Gesture Guide
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {GESTURES.map((g) => (
          <div
            key={g.label}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-muted/50 text-sm"
          >
            <span className="text-lg">{g.emoji}</span>
            <div className="min-w-0">
              <span className="font-medium text-foreground block leading-tight">{g.label}</span>
              <span className="text-[10px] text-muted-foreground">{g.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
