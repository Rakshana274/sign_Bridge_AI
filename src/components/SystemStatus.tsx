import type { ContextMode } from "@/lib/translations";
import { getUseCaseTag } from "@/lib/translations";
import AccessibilityIndicators from "./AccessibilityIndicators";

interface Props {
  cameraOn: boolean;
  micOn: boolean;
  contextMode?: ContextMode;
}

export default function SystemStatus({ cameraOn, micOn, contextMode }: Props) {
  return (
    <div className="flex items-center gap-3 text-xs">
      {contextMode && (
        <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium">
          {getUseCaseTag(contextMode)}
        </span>
      )}
      <AccessibilityIndicators cameraOn={cameraOn} micOn={micOn} />
      <span className={`flex items-center gap-1.5 font-medium ${cameraOn ? "text-signal-success" : "text-muted-foreground"}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${cameraOn ? "bg-signal-success status-pulse" : "bg-muted-foreground/40"}`} />
        Camera
      </span>
      <span className={`flex items-center gap-1.5 font-medium ${micOn ? "text-accent" : "text-muted-foreground"}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${micOn ? "bg-accent status-pulse" : "bg-muted-foreground/40"}`} />
        Mic
      </span>
      <span className="flex items-center gap-1.5 font-medium text-signal-success">
        <span className="w-1.5 h-1.5 rounded-full bg-signal-success" />
        Online
      </span>
    </div>
  );
}
