/**
 * Simple gesture classifier based on hand landmark positions.
 * Uses relative positions of fingertips vs knuckles to determine poses.
 */

export type GestureLabel =
  | "Hello"
  | "Help"
  | "Yes"
  | "No"
  | "Peace"
  | "Thank You"
  | "Goodbye"
  | "Please"
  | "I Love You"
  | "Stop"
  | null;

interface Landmark {
  x: number;
  y: number;
  z: number;
}

// Finger tip and pip (proximal interphalangeal) landmark indices
const FINGER_TIPS = [4, 8, 12, 16, 20]; // thumb, index, middle, ring, pinky
const FINGER_PIPS = [3, 6, 10, 14, 18];

function isFingerExtended(landmarks: Landmark[], tipIdx: number, pipIdx: number, isThumb = false): boolean {
  if (isThumb) {
    const wrist = landmarks[0];
    const tipDist = Math.abs(landmarks[tipIdx].x - wrist.x);
    const pipDist = Math.abs(landmarks[pipIdx].x - wrist.x);
    return tipDist > pipDist;
  }
  return landmarks[tipIdx].y < landmarks[pipIdx].y;
}

function fingersCurled(landmarks: Landmark[], indices: number[]): boolean {
  return indices.every((i) => {
    const tipIdx = FINGER_TIPS[i];
    const pipIdx = FINGER_PIPS[i];
    return !isFingerExtended(landmarks, tipIdx, pipIdx, i === 0);
  });
}

export function classifyGesture(landmarks: Landmark[]): GestureLabel {
  if (!landmarks || landmarks.length < 21) return null;

  const extended = FINGER_TIPS.map((tip, i) =>
    isFingerExtended(landmarks, tip, FINGER_PIPS[i], i === 0)
  );

  const [thumb, index, middle, ring, pinky] = extended;
  const allExtended = extended.every(Boolean);
  const allClosed = !index && !middle && !ring && !pinky;

  // I Love You (thumb + index + pinky extended, middle + ring closed)
  if (thumb && index && !middle && !ring && pinky) return "I Love You";

  // Open palm → Hello
  if (allExtended) return "Hello";

  // Fist (all closed, including thumb) → Help
  if (allClosed && !thumb) return "Help";

  // Thumbs up → Yes
  if (thumb && allClosed) return "Yes";

  // Stop (all fingers extended, thumb tucked) — palm facing out
  // We approximate: all 4 fingers extended, thumb closed
  if (!thumb && index && middle && ring && pinky) return "Stop";

  // Peace sign (index + middle extended, rest closed) → Peace
  if (index && middle && !ring && !pinky && !thumb) return "Peace";

  // Thank You — index + middle + ring extended, pinky + thumb closed
  if (!thumb && index && middle && ring && !pinky) return "Thank You";

  // Goodbye — pinky only extended
  if (!thumb && !index && !middle && !ring && pinky) return "Goodbye";

  // Please — middle only extended
  if (!thumb && !index && middle && !ring && !pinky) return "Please";

  // Index only → No (pointing/wagging)
  if (index && !middle && !ring && !pinky && !thumb) return "No";

  return null;
}
