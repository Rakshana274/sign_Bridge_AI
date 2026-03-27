interface Props {
  cameraOn: boolean;
  micOn: boolean;
}

export default function AccessibilityIndicators({ cameraOn, micOn }: Props) {
  return (
    <div className="flex items-center gap-2 text-[10px] font-medium">
      <span
        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full ${
          micOn
            ? "bg-signal-success/15 text-signal-success"
            : "bg-muted text-muted-foreground"
        }`}
      >
        🔊 Voice {micOn ? "Enabled" : "Off"}
      </span>
      <span
        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full ${
          cameraOn
            ? "bg-signal-success/15 text-signal-success"
            : "bg-muted text-muted-foreground"
        }`}
      >
        👁️ Visual {cameraOn ? "Active" : "Off"}
      </span>
    </div>
  );
}
