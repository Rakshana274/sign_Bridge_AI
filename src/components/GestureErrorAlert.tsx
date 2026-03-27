import { useState, useEffect, useCallback } from "react";

interface Props {
  visible: boolean;
  onDismiss: () => void;
}

export default function GestureErrorAlert({ visible, onDismiss }: Props) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        onDismiss();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [visible, onDismiss]);

  if (!show) return null;

  return (
    <div className="animate-fade-up fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-signal-warning/15 border border-signal-warning/30 text-sm font-medium text-foreground shadow-lg flex items-center gap-2">
      <span className="text-base">⚠️</span>
      Gesture not recognized, please try again
    </div>
  );
}
