import { useEffect, useRef, useState, useCallback } from "react";
import { classifyGesture, type GestureLabel } from "@/lib/gestureClassifier";

interface WebcamPanelProps {
  isActive: boolean;
  onGestureDetected: (gesture: GestureLabel) => void;
}

export default function WebcamPanel({ isActive, onGestureDetected }: WebcamPanelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const handLandmarkerRef = useRef<any>(null);
  const animFrameRef = useRef<number>(0);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");

  const startCamera = useCallback(async () => {
    try {
      setStatus("loading");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      // Load MediaPipe HandLandmarker
      const vision = await import("@mediapipe/tasks-vision");
      const { HandLandmarker, FilesetResolver } = vision;

      const filesetResolver = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );

      handLandmarkerRef.current = await HandLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        numHands: 1,
      });

      setStatus("ready");
    } catch (err) {
      console.error("Camera/MediaPipe error:", err);
      setStatus("error");
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setStatus("idle");
  }, []);

  // Detection loop
  useEffect(() => {
    if (status !== "ready" || !handLandmarkerRef.current || !videoRef.current) return;

    let lastGesture: GestureLabel = null;
    let gestureCount = 0;

    const detect = () => {
      const video = videoRef.current;
      if (!video || video.readyState < 2) {
        animFrameRef.current = requestAnimationFrame(detect);
        return;
      }

      const result = handLandmarkerRef.current.detectForVideo(video, performance.now());

      // Draw landmarks on canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          if (result.landmarks?.[0]) {
            const lm = result.landmarks[0];
            // Draw dots
            ctx.fillStyle = "hsl(174, 62%, 38%)";
            for (const point of lm) {
              ctx.beginPath();
              ctx.arc(point.x * canvas.width, point.y * canvas.height, 4, 0, Math.PI * 2);
              ctx.fill();
            }

            // Classify
            const gesture = classifyGesture(lm);
            if (gesture === lastGesture) {
              gestureCount++;
            } else {
              lastGesture = gesture;
              gestureCount = 1;
            }
            // Require 5 consistent frames before emitting
            if (gestureCount === 5 && gesture) {
              onGestureDetected(gesture);
            }
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(detect);
    };

    detect();
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [status, onGestureDetected]);

  // Start/stop based on isActive
  useEffect(() => {
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isActive, startCamera, stopCamera]);

  return (
    <div className="relative w-full aspect-[4/3] bg-foreground/5 rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        className="w-full h-full object-cover -scale-x-100"
        playsInline
        muted
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full -scale-x-100 pointer-events-none"
      />

      {status === "idle" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
          <span className="text-sm">Camera off</span>
        </div>
      )}

      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            Loading hand tracking…
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm text-destructive">Camera access denied</span>
        </div>
      )}

      {status === "ready" && (
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded-md bg-foreground/60 text-primary-foreground text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-signal-live status-pulse" />
          Live
        </div>
      )}
    </div>
  );
}
