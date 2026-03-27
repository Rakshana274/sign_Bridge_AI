/** Simple English → Tamil dictionary with accurate sentence-level translations */
const TAMIL_MAP: Record<string, string> = {
  Hello: "வணக்கம்",
  Yes: "ஆம்",
  No: "இல்லை",
  Help: "உதவி",
  Peace: "அமைதி",
  "Thank You": "நன்றி",
  Goodbye: "விடைபெறுகிறேன்",
  Please: "தயவுசெய்து",
  "I Love You": "நான் உன்னை நேசிக்கிறேன்",
  Stop: "நிறுத்துங்கள்",
  Water: "தண்ணீர்",
  Food: "உணவு",
  Doctor: "மருத்துவர்",
  Pain: "வலி",
};

/** Accurate Tamil sentence translations per mode */
const TAMIL_SENTENCE_GENERAL: Record<string, string> = {
  Help: "எனக்கு உதவி தேவை",
  Water: "எனக்கு தண்ணீர் வேண்டும்",
  Food: "எனக்கு உணவு வேண்டும்",
  Hello: "வணக்கம், நீங்கள் எப்படி இருக்கிறீர்கள்?",
  Yes: "ஆம், நான் ஒப்புக்கொள்கிறேன்",
  No: "இல்லை, எனக்கு அது வேண்டாம்",
  Goodbye: "விடைபெறுகிறேன், பின்னர் சந்திப்போம்",
  "Thank You": "மிக்க நன்றி",
  Please: "தயவுசெய்து எனக்கு உதவுங்கள்",
  Stop: "தயவுசெய்து நிறுத்துங்கள்",
  Peace: "நான் அமைதியாக வருகிறேன்",
  "I Love You": "நான் உன்னை மிகவும் நேசிக்கிறேன்",
  Doctor: "எனக்கு மருத்துவர் தேவை",
  Pain: "எனக்கு வலிக்கிறது",
};

const TAMIL_SENTENCE_HOSPITAL: Record<string, string> = {
  Help: "🚨 அவசரம்! எனக்கு உடனடியாக உதவி தேவை",
  Water: "எனக்கு அவசரமாக தண்ணீர் வேண்டும்",
  Food: "எனக்கு உணவு தேவை, தயவுசெய்து உதவுங்கள்",
  Hello: "வணக்கம், எனக்கு மருத்துவ உதவி தேவை",
  Yes: "ஆம், உறுதிப்படுத்துகிறேன்",
  No: "இல்லை, தயவுசெய்து நிறுத்துங்கள்",
  Goodbye: "நன்றி, நான் வீடு திரும்புகிறேன்",
  "Thank You": "நன்றி, மருத்துவரே",
  Please: "தயவுசெய்து உதவுங்கள், அவசரம்",
  Stop: "🚨 நிறுத்துங்கள்! எனக்கு கஷ்டமாக இருக்கிறது",
  Peace: "நான் அமைதியாக இருக்கிறேன்",
  "I Love You": "உங்கள் கவனிப்புக்கு நன்றி",
  Doctor: "🚨 எனக்கு உடனடியாக மருத்துவர் தேவை",
  Pain: "🚨 எனக்கு கடுமையான வலி, உதவுங்கள்",
};

const TAMIL_SENTENCE_CLASSROOM: Record<string, string> = {
  Help: "மன்னிக்கவும், எனக்கு உதவி தேவை",
  Water: "தயவுசெய்து தண்ணீர் கொடுக்க முடியுமா?",
  Food: "சிற்றுண்டி இடைவேளை எடுக்கலாமா?",
  Hello: "காலை வணக்கம், ஆசிரியரே!",
  Yes: "ஆம், புரிகிறது",
  No: "இல்லை, எனக்கு சந்தேகம் உள்ளது",
  Goodbye: "விடைபெறுகிறேன் ஆசிரியரே! நாளை சந்திப்போம்",
  "Thank You": "விளக்கியதற்கு நன்றி, ஆசிரியரே",
  Please: "தயவுசெய்து மீண்டும் விளக்குங்கள்",
  Stop: "சற்று இடைவேளை எடுக்கலாமா?",
  Peace: "நாம் ஒருவருக்கொருவர் அன்பாக இருப்போம்",
  "I Love You": "இந்த வகுப்பு எனக்கு மிகவும் பிடிக்கும்!",
  Doctor: "ஆசிரியரே, எனக்கு உடம்பு சரியில்லை",
  Pain: "ஆசிரியரே, எனக்கு உடம்பு சரியில்லை",
};

const TAMIL_SENTENCES: Record<ContextMode, Record<string, string>> = {
  general: TAMIL_SENTENCE_GENERAL,
  hospital: TAMIL_SENTENCE_HOSPITAL,
  classroom: TAMIL_SENTENCE_CLASSROOM,
};

export type ContextMode = "general" | "hospital" | "classroom";

export function translateToTamil(text: string, mode: ContextMode = "general"): string {
  return TAMIL_SENTENCES[mode][text] ?? TAMIL_MAP[text] ?? text;
}

export function getContextLabel(mode: ContextMode): string {
  switch (mode) {
    case "hospital": return "🏥 Hospital";
    case "classroom": return "🏫 Classroom";
    default: return "🌐 General";
  }
}

export function getUseCaseTag(mode: ContextMode): string {
  switch (mode) {
    case "hospital": return "Healthcare Assistant";
    case "classroom": return "Learning Assistant";
    default: return "Daily Communication Tool";
  }
}

export function getModeLabel(mode: ContextMode): string | null {
  switch (mode) {
    case "hospital": return "Emergency Support Mode";
    case "classroom": return "Learning Mode";
    default: return "Standard Mode";
  }
}

/** Mode-specific sentence dictionaries */
const SENTENCE_GENERAL: Record<string, string> = {
  Help: "I need help",
  Water: "I need water",
  Food: "I need food",
  Hello: "Hello, how are you?",
  Yes: "Yes, I agree",
  No: "No, I don't want that",
  Goodbye: "Goodbye, see you later",
  "Thank You": "Thank you very much",
  Please: "Please help me",
  Stop: "Please stop",
  Peace: "I come in peace",
  "I Love You": "I love you so much",
  Doctor: "I need a doctor",
  Pain: "I am in pain",
};

const SENTENCE_HOSPITAL: Record<string, string> = {
  Help: "🚨 Emergency! I need help immediately",
  Water: "I urgently need water",
  Food: "I need food, please assist",
  Hello: "Hello, I need medical attention",
  Yes: "Yes, I confirm",
  No: "No, please stop",
  Goodbye: "Thank you, I am being discharged",
  "Thank You": "Thank you, doctor",
  Please: "Please help me, it's urgent",
  Stop: "🚨 Stop! I am in distress",
  Peace: "I am calm",
  "I Love You": "I appreciate your care",
  Doctor: "🚨 I need a doctor immediately",
  Pain: "🚨 I am in severe pain, help me",
};

const SENTENCE_CLASSROOM: Record<string, string> = {
  Help: "Excuse me, I need some help",
  Water: "May I get some water please?",
  Food: "May I have a snack break?",
  Hello: "Good morning, teacher!",
  Yes: "Yes, I understand",
  No: "No, I have a doubt",
  Goodbye: "Goodbye, teacher! See you tomorrow",
  "Thank You": "Thank you for explaining, teacher",
  Please: "Please explain again",
  Stop: "Can we take a pause?",
  Peace: "Let's be kind to each other",
  "I Love You": "I enjoy this class!",
  Doctor: "I'm not feeling well, teacher",
  Pain: "Teacher, I'm not feeling well",
};

const MODE_SENTENCES: Record<ContextMode, Record<string, string>> = {
  general: SENTENCE_GENERAL,
  hospital: SENTENCE_HOSPITAL,
  classroom: SENTENCE_CLASSROOM,
};

export function toSmartSentence(text: string, mode: ContextMode = "general"): string {
  return MODE_SENTENCES[mode][text] ?? SENTENCE_GENERAL[text] ?? text;
}

export function isUrgent(text: string, mode: ContextMode): boolean {
  if (mode === "classroom") return false;
  const urgentWords = ["Help", "Stop", "Pain", "Doctor"];
  if (mode === "hospital") urgentWords.push("Please", "Water", "Food");
  return urgentWords.some((w) => text.includes(w));
}

export function generateConfidence(): number {
  return Math.floor(Math.random() * 14) + 85;
}

/** CSS class tokens for context-based theming */
export function getContextTheme(mode: ContextMode) {
  switch (mode) {
    case "hospital":
      return {
        headerAccent: "border-b-2 border-destructive/40",
        badgeBg: "bg-destructive/10 text-destructive",
        glowRing: "ring-1 ring-destructive/20",
      };
    case "classroom":
      return {
        headerAccent: "border-b-2 border-blue-400/40",
        badgeBg: "bg-blue-500/10 text-blue-600",
        glowRing: "ring-1 ring-blue-400/20",
      };
    default:
      return {
        headerAccent: "",
        badgeBg: "",
        glowRing: "",
      };
  }
}

/** Smart intent detection: combine recent gestures to infer higher-level meaning */
export function detectIntent(recentTexts: string[], mode: ContextMode): string | null {
  const last3 = recentTexts.slice(-5).map(t => t.toLowerCase());
  
  if (last3.includes("help") && last3.includes("pain"))
    return "🚨 Possible medical emergency detected";
  if (last3.includes("help") && last3.includes("doctor"))
    return "🚨 Medical assistance requested";
  if (last3.includes("water") && last3.includes("food"))
    return "Basic needs assistance required";
  if (last3.includes("help") && last3.includes("stop"))
    return "🚨 Immediate intervention needed";
  if (last3.includes("hello") && last3.includes("help"))
    return "New user seeking assistance";

  return null;
}

/** Check for repeated distress signals */
export function detectRepeatedDistress(recentTexts: string[]): boolean {
  const last6 = recentTexts.slice(-6);
  const helpCount = last6.filter(t => ["Help", "Pain", "Doctor", "Stop"].includes(t)).length;
  return helpCount >= 3;
}
