declare module "@mediapipe/tasks-vision" {
  export class FilesetResolver {
    static forVisionTasks(wasmPath: string): Promise<any>;
  }

  export class HandLandmarker {
    static createFromOptions(
      filesetResolver: any,
      options: {
        baseOptions: {
          modelAssetPath: string;
          delegate?: string;
        };
        runningMode: string;
        numHands?: number;
      }
    ): Promise<HandLandmarker>;

    detectForVideo(
      video: HTMLVideoElement,
      timestamp: number
    ): {
      landmarks: Array<Array<{ x: number; y: number; z: number }>>;
    };
  }
}
