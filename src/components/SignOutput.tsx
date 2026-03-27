interface SignOutputProps {
  text: string | null;
}

const SIGN_MAP: Record<string, { emoji: string; label: string }> = {
  hello: { emoji: "👋", label: "Wave hand — Hello" },
  yes: { emoji: "👍", label: "Thumbs up — Yes" },
  no: { emoji: "☝️", label: "Index finger — No" },
  help: { emoji: "✊", label: "Closed fist — Help" },
  thanks: { emoji: "🙏", label: "Palms together — Thanks" },
  "thank you": { emoji: "🙏", label: "Palms together — Thank You" },
  goodbye: { emoji: "🤚", label: "Open hand — Goodbye" },
  bye: { emoji: "🤚", label: "Open hand — Goodbye" },
  please: { emoji: "🤲", label: "Open palms — Please" },
  peace: { emoji: "✌️", label: "Peace sign" },
  "i love you": { emoji: "🤟", label: "ILY hand sign — I Love You" },
  love: { emoji: "🤟", label: "ILY hand sign — Love" },
  stop: { emoji: "✋", label: "Raised hand — Stop" },
  wait: { emoji: "✋", label: "Raised hand — Wait" },
  sorry: { emoji: "🤜", label: "Fist on chest — Sorry" },
  okay: { emoji: "👌", label: "OK sign — Okay" },
  ok: { emoji: "👌", label: "OK sign — OK" },
};

function findSign(text: string): { emoji: string; label: string } | null {
  const lower = text.toLowerCase();
  for (const [keyword, sign] of Object.entries(SIGN_MAP)) {
    if (lower.includes(keyword)) return sign;
  }
  return null;
}

export default function SignOutput({ text }: SignOutputProps) {
  const sign = text ? findSign(text) : null;

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      {sign ? (
        <>
          <span className="text-6xl animate-fade-up" key={sign.emoji}>
            {sign.emoji}
          </span>
          <span className="text-sm text-muted-foreground font-medium">
            {sign.label}
          </span>
        </>
      ) : (
        <div className="text-center text-muted-foreground">
          <span className="text-4xl opacity-30">🤟</span>
          <p className="text-sm mt-2">
            {text ? `"${text}" — no sign mapping` : "Waiting for speech input…"}
          </p>
        </div>
      )}
    </div>
  );
}
