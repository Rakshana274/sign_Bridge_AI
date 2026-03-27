import type { ContextMode } from "@/lib/translations";
import { getContextLabel, getModeLabel, getContextTheme } from "@/lib/translations";

interface Props {
  mode: ContextMode;
  onChange: (mode: ContextMode) => void;
}

const MODES: ContextMode[] = ["general", "hospital", "classroom"];

export default function ContextModeSelector({ mode, onChange }: Props) {
  const theme = getContextTheme(mode);
  const modeLabel = getModeLabel(mode);

  return (
    <div className="flex items-center gap-2">
      <select
        value={mode}
        onChange={(e) => onChange(e.target.value as ContextMode)}
        className={`px-3 py-1.5 rounded-md text-xs font-medium bg-secondary text-secondary-foreground border border-border focus:outline-none focus:ring-2 focus:ring-ring ${theme.glowRing}`}
      >
        {MODES.map((m) => (
          <option key={m} value={m}>
            {getContextLabel(m)}
          </option>
        ))}
      </select>
      {modeLabel && (
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${theme.badgeBg}`}>
          {modeLabel}
        </span>
      )}
    </div>
  );
}
