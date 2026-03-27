import { useEffect, useState } from "react";

interface Props {
  text: string | null;
  urgent?: boolean;
}

export default function SilentVisualDisplay({ text, urgent }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (text) {
      setVisible(true);
      const t = setTimeout(() => setVisible(false), 4000);
      return () => clearTimeout(t);
    }
  }, [text]);

  if (!visible || !text) return null;

  return (
    <div
      className={`fixed inset-x-0 top-20 z-50 flex justify-center pointer-events-none animate-fade-up ${
        urgent ? "silent-pulse" : ""
      }`}
    >
      <div
        className={`px-8 py-5 rounded-2xl shadow-2xl max-w-lg text-center ${
          urgent
            ? "bg-destructive text-destructive-foreground"
            : "bg-card border border-border"
        }`}
      >
        <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">
          🔇 Silent Communication Mode
        </p>
        <p className={`text-2xl font-bold ${urgent ? "" : "text-foreground"}`}>
          {text}
        </p>
      </div>
    </div>
  );
}
