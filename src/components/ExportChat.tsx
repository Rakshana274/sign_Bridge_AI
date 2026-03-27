import { useState } from "react";

interface LogEntry {
  source: string;
  text: string;
  smartText: string;
  tamilText: string;
  timestamp: Date;
  urgent: boolean;
  confidence: number | null;
}

interface Props {
  messages: LogEntry[];
}

export default function ExportChat({ messages }: Props) {
  const [copied, setCopied] = useState(false);

  const formatLog = () => {
    const header = "=== SignBridge AI — Conversation Log ===\n\n";
    const lines = messages.map((m) => {
      const time = m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      const src = m.source === "gesture" ? "🤚 Sign" : "🎤 Voice";
      const badge = m.urgent ? "[URGENT]" : "[NORMAL]";
      const conf = m.confidence ? ` (AI ${m.confidence}%)` : "";
      return `[${time}] ${src} ${badge}${conf}\n  EN: ${m.smartText}\n  TA: ${m.tamilText}`;
    });
    return header + lines.join("\n\n");
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(formatLog());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTxt = () => {
    const blob = new Blob([formatLog()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `signbridge-log-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (messages.length === 0) return null;

  return (
    <div className="flex items-center gap-1.5">
      <button
        onClick={copyToClipboard}
        className="px-2 py-1 rounded-md text-[10px] font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors active:scale-[0.97]"
      >
        {copied ? "✓ Copied" : "📋 Copy"}
      </button>
      <button
        onClick={downloadTxt}
        className="px-2 py-1 rounded-md text-[10px] font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors active:scale-[0.97]"
      >
        📥 Download
      </button>
    </div>
  );
}
