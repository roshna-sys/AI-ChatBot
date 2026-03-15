"use client";

import { useEffect, useRef, useState } from "react";

export function useSpeechRecognition(onResult: (text: string) => void) {
  // Prevent SSR issues (NEXT.JS hydration fix)
  if (typeof window === "undefined") {
    return { startListening: () => {}, stopListening: () => {}, isSupported: false };
  }

  const recognitionRef = useRef<any>(null);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);

    const recognition = new SpeechRecognition();
    recognition.continuous = true;         // MUCH BETTER UX
    recognition.interimResults = true;     // Live text updates
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join("");
      onResult(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
    };

    return () => {
      recognition.stop();
    };
  }, [onResult]);

  const startListening = () => {
    try {
      recognitionRef.current?.start();
    } catch (e) {
      console.log("Error starting speech:", e);
    }
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
  };

  return { startListening, stopListening, isSupported };
}
