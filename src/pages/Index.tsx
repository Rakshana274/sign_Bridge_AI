import { useState, useCallback, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import WebcamPanel from "@/components/WebcamPanel";
import SpeechInput from "@/components/SpeechInput";
import SignOutput from "@/components/SignOutput";
import GestureGuide from "@/components/GestureGuide";
import ContextModeSelector from "@/components/ContextModeSelector";
import SystemStatus from "@/components/SystemStatus";
import AutoDemo from "@/components/AutoDemo";
import GestureErrorAlert from "@/components/GestureErrorAlert";
import SilentModeToggle from "@/components/SilentModeToggle";
import SilentVisualDisplay from "@/components/SilentVisualDisplay";
import IntentAlert from "@/components/IntentAlert";
import ExportChat from "@/components/ExportChat";
import CustomPhraseBuilder, { type CustomPhrase } from "@/components/CustomPhraseBuilder";
import LearningOverlay from "@/components/LearningOverlay";
import { speakText } from "@/lib/speechUtils";
import {
  translateToTamil, isUrgent, generateConfidence, toSmartSentence,
  getContextTheme, detectIntent, detectRepeatedDistress, type ContextMode,
} from "@/lib/translations";
import type { GestureLabel } from "@/lib/gestureClassifier";

interface LogEntry {
  id: number;
  source: "gesture" | "speech";
  text: string;
  smartText: string;
  tamilText: string;
  timestamp: Date;
  urgent: boolean;
  confidence: number | null;
  isLatest: boolean;
}

let logId = 0;

export default function Index() {
  const [cameraOn, setCameraOn] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [silentMode, setSilentMode] = useState(false);
  const [contextMode, setContextMode] = useState<ContextMode>("general");
  const [currentGesture, setCurrentGesture] = useState<GestureLabel>(null);
  const [currentConfidence, setCurrentConfidence] = useState<number | null>(null);
  const [speechText, setSpeechText] = useState<string | null>(null);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [gestureError, setGestureError] = useState(false);
  const [silentText, setSilentText] = useState<string | null>(null);
  const [silentUrgent, setSilentUrgent] = useState(false);
  const [customPhrases, setCustomPhrases] = useState<CustomPhrase[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  const theme = getContextTheme(contextMode);

  const getCustomSentence = useCallback(
    (text: string) => customPhrases.find((p) => p.gesture === text)?.sentence,
    [customPhrases]
  );

  const addLog = useCallback(
    (source: "gesture" | "speech", text: string) => {
      const conf = source === "gesture" ? generateConfidence() : null;
      const custom = getCustomSentence(text);
      const smart = custom ?? toSmartSentence(text, contextMode);
      const urgent = isUrgent(text, contextMode);
      setLog((prev) =>
        [
          ...prev.slice(-49).map((e) => ({ ...e, isLatest: false })),
          {
            id: ++logId,
            source,
            text,
            smartText: smart,
            tamilText: translateToTamil(text, contextMode),
            timestamp: new Date(),
            urgent,
            confidence: conf,
            isLatest: true,
          },
        ]
      );
      if (source === "gesture") setCurrentConfidence(conf);

      if (silentMode) {
        setSilentText(smart);
        setSilentUrgent(urgent);
      }

      setTimeout(() => logEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    },
    [contextMode, silentMode, getCustomSentence]
  );

  const handleGesture = useCallback(
    (gesture: GestureLabel) => {
      if (!gesture) {
        setGestureError(true);
        return;
      }
      setCurrentGesture(gesture);
      addLog("gesture", gesture);
      if (!silentMode) {
        const custom = getCustomSentence(gesture);
        speakText(custom ?? toSmartSentence(gesture, contextMode));
      }
    },
    [addLog, contextMode, silentMode, getCustomSentence]
  );

  const handleTranscript = useCallback(
    (text: string) => {
      setSpeechText(text);
      addLog("speech", text);
    },
    [addLog]
  );

  const recentTexts = useMemo(() => log.map((e) => e.text), [log]);
  const intent = useMemo(() => detectIntent(recentTexts, contextMode), [recentTexts, contextMode]);
  const repeatedDistress = useMemo(() => detectRepeatedDistress(recentTexts), [recentTexts]);

  const GESTURE_EMOJI: Record<string, string> = {
    Hello: "👋", Yes: "👍", No: "☝️", Help: "✊", Peace: "✌️",
    "Thank You": "🙏", Goodbye: "🤚", Please: "🤲", "I Love You": "🤟", Stop: "✋",
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <GestureErrorAlert visible={gestureError} onDismiss={() => setGestureError(false)} />
      <SilentVisualDisplay text={silentText} urgent={silentUrgent} />

      {/* Header */}
      <header className={`border-b border-border/60 px-6 py-4 flex items-center justify-between animate-fade-up ${theme.headerAccent}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
            SB
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">SignBridge AI</h1>
            <p className="text-xs text-muted-foreground">Real-time sign language ↔ speech</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <SilentModeToggle silentMode={silentMode} onToggle={setSilentMode} />
          <ContextModeSelector mode={contextMode} onChange={setContextMode} />
          <AutoDemo
            onGesture={(g) => handleGesture(g as GestureLabel)}
            onSpeech={handleTranscript}
          />
          <Link
            to="/conversation"
            className="px-3 py-1.5 rounded-md text-xs font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors active:scale-[0.97]"
          >
            💬 Conversation
          </Link>
          <SystemStatus cameraOn={cameraOn} micOn={micOn} contextMode={contextMode} />
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 lg:p-6 max-w-7xl mx-auto w-full">
        {/* Left — Webcam */}
        <section className="flex flex-col gap-4 animate-slide-left" style={{ animationDelay: "0.1s" }}>
          <div className={`glass-panel rounded-xl p-4 ${theme.glowRing}`}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold">Camera — Gesture Detection</h2>
              <button
                onClick={() => setCameraOn((v) => !v)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors active:scale-[0.97] ${
                  cameraOn
                    ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {cameraOn ? "Stop Camera" : "Start Camera"}
              </button>
            </div>
            <WebcamPanel isActive={cameraOn} onGestureDetected={handleGesture} />
          </div>

          {/* Current gesture */}
          <div className="glass-panel rounded-xl p-4">
            <h3 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
              Detected Gesture
            </h3>
            <div className="flex items-center gap-3">
              <span className="text-3xl">
                {currentGesture ? (GESTURE_EMOJI[currentGesture] ?? "—") : "—"}
              </span>
              <div>
                <span className="text-xl font-semibold">{currentGesture ?? "No gesture"}</span>
                {currentGesture && (
                  <span className="text-xs text-muted-foreground ml-2 font-mono">
                    AI {currentConfidence}%
                  </span>
                )}
                {currentGesture && (
                  <>
                    <p className="text-sm text-foreground/80">
                      {getCustomSentence(currentGesture) ?? toSmartSentence(currentGesture, contextMode)}
                    </p>
                    <p className="text-xs text-muted-foreground italic">
                      {translateToTamil(currentGesture, contextMode)}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          <CustomPhraseBuilder
            phrases={customPhrases}
            onAdd={(p) => setCustomPhrases((prev) => [...prev.filter((x) => x.gesture !== p.gesture), p])}
            onDelete={(g) => setCustomPhrases((prev) => prev.filter((x) => x.gesture !== g))}
          />

          <LearningOverlay contextMode={contextMode} />
          <GestureGuide />
        </section>

        {/* Right — Text & Speech */}
        <section className="flex flex-col gap-4 animate-slide-right" style={{ animationDelay: "0.15s" }}>
          {/* Speech input */}
          <div className={`glass-panel rounded-xl p-4 ${theme.glowRing}`}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold">Microphone — Speech to Text</h2>
              <button
                onClick={() => setMicOn((v) => !v)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors active:scale-[0.97] ${
                  micOn
                    ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
                    : "bg-accent text-accent-foreground hover:bg-accent/90"
                }`}
              >
                {micOn ? "Stop Mic" : "Start Mic"}
              </button>
            </div>
            <SpeechInput isListening={micOn} onTranscript={handleTranscript} onStatusChange={setMicOn} />
            <div className="min-h-[80px] rounded-lg bg-muted/50 p-3 text-sm font-mono">
              {speechText ? (
                <p className="animate-fade-up" key={speechText}>{speechText}</p>
              ) : (
                <p className="text-muted-foreground italic">
                  {micOn ? "Listening…" : "Microphone off"}
                </p>
              )}
            </div>
          </div>

          {/* Sign output */}
          <div className="glass-panel rounded-xl p-4">
            <h3 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
              Sign Language Output
            </h3>
            <SignOutput text={speechText} />
          </div>

          {/* Intent alerts */}
          <IntentAlert intent={intent} repeatedDistress={repeatedDistress} />

          {/* Conversation log */}
          <div className="glass-panel rounded-xl p-4 flex-1 min-h-[160px]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Conversation Log
              </h3>
              <ExportChat messages={log} />
            </div>
            <div className="h-[200px] overflow-y-auto space-y-1.5 pr-1">
              {log.length === 0 && (
                <p className="text-sm text-muted-foreground italic">No messages yet — try Auto Demo</p>
              )}
              {log.map((entry) => (
                <div
                  key={entry.id}
                  className={`text-sm flex items-start gap-2 py-1.5 px-2 rounded animate-fade-up transition-colors duration-500 ${
                    entry.isLatest ? "bg-primary/10" : ""
                  } ${entry.urgent ? "urgent-pulse" : ""} ${
                    entry.source === "gesture"
                      ? "border-l-2 border-primary/30"
                      : "border-l-2 border-accent/30"
                  }`}
                >
                  <span className="text-xs mt-0.5 shrink-0">
                    {entry.source === "gesture" ? "🤚" : "🎤"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-medium">{entry.smartText}</span>
                      <span
                        className={`px-1 py-0.5 rounded text-[9px] font-bold uppercase ${
                          entry.urgent
                            ? "bg-destructive/15 text-destructive"
                            : "bg-signal-success/15 text-signal-success"
                        }`}
                      >
                        {entry.urgent ? "URGENT" : "NORMAL"}
                      </span>
                      {entry.confidence !== null && (
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {entry.confidence}%
                        </span>
                      )}
                    </div>
                    {entry.tamilText !== entry.text && (
                      <span className="text-[11px] text-muted-foreground italic">{entry.tamilText}</span>
                    )}
                  </div>
                  <span className="text-[10px] text-muted-foreground tabular-nums shrink-0 mt-0.5">
                    {entry.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                  </span>
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
