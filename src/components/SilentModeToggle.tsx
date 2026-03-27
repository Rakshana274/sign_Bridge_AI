import { Switch } from "@/components/ui/switch";

interface Props {
  silentMode: boolean;
  onToggle: (v: boolean) => void;
}

export default function SilentModeToggle({ silentMode, onToggle }: Props) {
  return (
    <div className="flex items-center gap-2">
      <Switch checked={silentMode} onCheckedChange={onToggle} />
      <span className="text-xs font-medium text-muted-foreground">
        {silentMode ? "🔇 Silent" : "🔊 Voice"}
      </span>
    </div>
  );
}
