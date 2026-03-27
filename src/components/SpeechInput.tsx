import { useEffect, useRef, useCallback, useState } from "react";

interface SpeechInputProps {
  isListening: boolean;
  onTranscript: (text: string) => void;
  onStatusChange: (listening: boolean) => void;
}

export default function SpeechInput({ isListening, onTranscript, onStatusChange }: SpeechInputProps) {
  const recognitionRef = useRef<any>(null);
  const [supported, setSupported] = useState(true);

  const startListening = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: any) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      if (transcript.trim()) {
        onTranscript(transcript.trim());
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      if (event.error !== "no-speech") {
        onStatusChange(false);
      }
    };

    recognition.onend = () => {
      // Auto-restart if still supposed to be listening
      if (recognitionRef.current) {
        try {
          recognition.start();
        } catch {
          onStatusChange(false);
        }
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [onTranscript, onStatusChange]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
  }, []);

  useEffect(() => {
    if (isListening) {
      startListening();
    } else {
      stopListening();
    }
    return () => stopListening();
  }, [isListening, startListening, stopListening]);

  if (!supported) {
    return <span className="text-xs text-destructive">Speech recognition not supported in this browser</span>;
  }

  return null; // Headless component - UI handled by parent
}
