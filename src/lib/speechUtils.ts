/**
 * Text-to-speech utility using SpeechSynthesis API
 */

let lastSpokenText = "";
let speakTimeout: ReturnType<typeof setTimeout> | null = null;

export function speakText(text: string): void {
  if (!text || !window.speechSynthesis) return;

  // Debounce: don't repeat the same text within 2s
  if (text === lastSpokenText) return;
  lastSpokenText = text;

  if (speakTimeout) clearTimeout(speakTimeout);
  speakTimeout = setTimeout(() => {
    lastSpokenText = "";
  }, 2000);

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  window.speechSynthesis?.cancel();
}
