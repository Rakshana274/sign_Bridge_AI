import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import SpeechInput from "@/components/SpeechInput";
import SignOutput from "@/components/SignOutput";
import WebcamPanel from "@/components/WebcamPanel";
import ContextModeSelector from "@/components/ContextModeSelector";
import SystemStatus from "@/components/SystemStatus";
import AutoDemo from "@/components/AutoDemo";
import GestureErrorAlert from "@/components/GestureErrorAlert";
import SilentModeToggle from "@/components/SilentModeToggle";
import SilentVisualDisplay from "@/components/SilentVisualDisplay";
import IntentAlert from "@/components/IntentAlert";
import ExportChat from "@/components/ExportChat";
import LearningOverlay from "@/components/LearningOverlay";
import { speakText } from "@/lib/speechUtils";
import {
  translateToTamil, isUrgent, generateConfidence, toSmartSentence,
  getContextTheme, detectIntent, detectRepeatedDistress, type ContextMode,
} from "@/lib/translations";
import type { GestureLabel } from "@/lib/gestureClassifier";

interface Message {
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

const GESTURE_EMOJI: Record<string, string> = {
  Hello: "👋", Yes: "👍", No: "☝️", Help: "✊", Peace: "✌️",
  "Thank You": "🙏", Goodbye: "🤚", Please: "🤲", "I Love You": "🤟", Stop: "✋",
};

let msgId = 0;

export default function Conversation() {
  const [cameraOn, setCameraOn] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [silentMode, setSilentMode] = useState(false);
  const [contextMode, setContextMode] = useState<ContextMode>("general");
  const [messages, setMessages] = useState<Message[]>([]);
  const [gestureError, setGestureError] = useState(false);
  const [silentText, setSilentText] = useState<string | null>(null);
  const [silentUrgent, setSilentUrgent] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const theme = getContextTheme(contextMode);

  const addMessage = useCallback(
    (source: "gesture" | "speech", text: string) => {
      const smart = toSmartSentence(text, contextMode);
      const urgent = isUrgent(text, contextMode);
      setMessages((prev) => [
        ...prev.map((m) => ({ ...m, isLatest: false })),
        {
          id: ++msgId,
          source,
          text,
          smartText: smart,
          tamilText: translateToTamil(text, contextMode),
          timestamp: new Date(),
          urgent,
          confidence: source === "gesture" ? generateConfidence() : null,
          isLatest: true,
        },
      ]);
      if (silentMode) {
        setSilentText(smart);
        setSilentUrgent(urgent);
      }
    },
    [contextMode, silentMode]
  );

  const handleGesture = useCallback(
    (gesture: GestureLabel) => {
      if (!gesture) {
        setGestureError(true);
        return;
      }
      addMessage("gesture", gesture);
      if (!silentMode) {
        speakText(toSmartSentence(gesture, contextMode));
      }
    },
    [addMessage, contextMode, silentMode]
  );

  const handleTranscript = useCallback(
    (text: string) => addMessage("speech", text),
    [addMessage]
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const recentTexts = useMemo(() => messages.map((m) => m.text), [messages]);
  const intent = useMemo(() => detectIntent(recentTexts, contextMode), [recentTexts, contextMode]);
  const repeatedDistress = useMemo(() => detectRepeatedDistress(recentTexts), [recentTexts]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <GestureErrorAlert visible={gestureError} onDismiss={() => setGestureError(false)} />
      <SilentVisualDisplay text={silentText} urgent={silentUrgent} />

      {/* Header */}
      <header className={`border-b border-border/60 px-6 py-4 flex items-center justify-between animate-fade-up ${theme.headerAccent}`}>
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors active:scale-[0.97]"
          >
            ←
          </Link>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Conversation</h1>
            <p className="text-xs text-muted-foreground">Chat using gestures & speech</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <SilentModeToggle silentMode={silentMode} onToggle={setSilentMode} />
          <ContextModeSelector mode={contextMode} onChange={setContextMode} />
          <AutoDemo
            onGesture={(g) => handleGesture(g as GestureLabel)}
            onSpeech={handleTranscript}
          />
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
      </header>

      <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 lg:p-6 max-w-7xl mx-auto w-full">
        {/* Sidebar */}
        <aside className="lg:w-80 flex flex-col gap-4 animate-slide-left" style={{ animationDelay: "0.1s" }}>
          <div className={`glass-panel rounded-xl p-3 ${theme.glowRing}`}>
            <WebcamPanel isActive={cameraOn} onGestureDetected={handleGesture} />
          </div>
          <div className="glass-panel rounded-xl p-4">
            <h3 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
              Sign Output
            </h3>
            <SignOutput text={messages.filter((m) => m.source === "speech").at(-1)?.text ?? null} />
          </div>
          <SpeechInput isListening={micOn} onTranscript={handleTranscript} onStatusChange={setMicOn} />
          <LearningOverlay contextMode={contextMode} />
        </aside>

        {/* Chat area */}
        <section className={`flex-1 flex flex-col glass-panel rounded-xl animate-slide-right ${theme.glowRing}`} style={{ animationDelay: "0.15s" }}>
          <div className="px-4 py-3 border-b border-border/60 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Messages</h2>
              <p className="text-xs text-muted-foreground">
                {messages.length} message{messages.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <ExportChat messages={messages} />
              <SystemStatus cameraOn={cameraOn} micOn={micOn} contextMode={contextMode} />
            </div>
          </div>

          {/* Intent alerts */}
          {(intent || repeatedDistress) && (
            <div className="px-4 pt-3">
              <IntentAlert intent={intent} repeatedDistress={repeatedDistress} />
            </div>
          )}

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[300px]">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2 py-16">
                <span className="text-4xl opacity-30">💬</span>
                <p className="text-sm">Start the camera or microphone, or try Auto Demo</p>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex animate-fade-up ${
                  msg.source === "gesture" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 transition-colors duration-500 ${
                    msg.isLatest ? "ring-2 ring-primary/30" : ""
                  } ${msg.urgent ? "urgent-pulse" : ""} ${
                    msg.source === "gesture"
                      ? "bg-primary/10 text-foreground rounded-bl-sm border-l-2 border-primary/40"
                      : "bg-accent/10 text-foreground rounded-br-sm border-r-2 border-accent/40"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      {msg.source === "gesture" ? "🤚 Sign User" : "🎤 Voice User"}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        msg.urgent
                          ? "bg-destructive/15 text-destructive"
                          : "bg-signal-success/15 text-signal-success"
                      }`}
                    >
                      {msg.urgent ? "URGENT" : "NORMAL"}
                    </span>
                    {msg.confidence !== null && (
                      <span className="text-[10px] text-muted-foreground font-mono">
                        AI {msg.confidence}%
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium flex items-center gap-2">
                    {msg.source === "gesture" && GESTURE_EMOJI[msg.text] && (
                      <span className="text-xl">{GESTURE_EMOJI[msg.text]}</span>
                    )}
                    {msg.smartText}
                  </p>
                  {msg.tamilText !== msg.text && (
                    <p className="text-xs text-muted-foreground mt-0.5 italic">{msg.tamilText}</p>
                  )}
                  <span className="text-[10px] text-muted-foreground tabular-nums mt-1 block">
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Status bar */}
          <div className="px-4 py-3 border-t border-border/60 flex items-center gap-4 text-xs text-muted-foreground">
            {silentMode && (
              <span className="flex items-center gap-1.5 text-primary font-medium">
                🔇 Silent Mode
              </span>
            )}
            {cameraOn && (
              <span className="flex items-center gap-1.5 text-signal-success font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-signal-success status-pulse" />
                Camera active
              </span>
            )}
            {micOn && (
              <span className="flex items-center gap-1.5 text-accent font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-accent status-pulse" />
                Listening…
              </span>
            )}
            {!cameraOn && !micOn && !silentMode && <span>Both inputs off — try Auto Demo</span>}
          </div>
        </section>
      </div>
    </div>
  );
}
