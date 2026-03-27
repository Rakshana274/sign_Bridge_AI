interface Props {
  intent: string | null;
  repeatedDistress: boolean;
}

export default function IntentAlert({ intent, repeatedDistress }: Props) {
  if (!intent && !repeatedDistress) return null;

  return (
    <div className="space-y-2 animate-fade-up">
      {repeatedDistress && (
        <div className="px-3 py-2 rounded-lg bg-destructive/15 border border-destructive/30 text-destructive text-xs font-semibold urgent-pulse flex items-center gap-2">
          <span className="text-base">⚠️</span>
          Repeated distress detected — multiple urgent signals received
        </div>
      )}
      {intent && (
        <div className="px-3 py-2 rounded-lg bg-signal-warning/15 border border-signal-warning/30 text-foreground text-xs font-medium flex items-center gap-2">
          <span className="text-base">🧠</span>
          <span>
            <span className="font-semibold">Smart Intent:</span> {intent}
          </span>
        </div>
      )}
    </div>
  );
}
