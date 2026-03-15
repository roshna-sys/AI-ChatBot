"use client";

import type React from "react";
import { useState } from "react";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";

interface ChatInputProps {
  input: string;
  setInput: (input: string) => void;
  onSend: (message: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ input, setInput, onSend, isLoading }: ChatInputProps) {
  const [isListening, setIsListening] = useState(false);
  const { startListening, stopListening, isSupported } = useSpeechRecognition(setInput);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input);
    }
  };

  const toggleVoice = () => {
    if (!isSupported) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    if (isListening) {
      stopListening();
      setIsListening(false);
    } else {
      startListening();
      setIsListening(true);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-border bg-card px-6 py-4">
      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tell me about your day or ask for a plan..."
          className="flex-1 rounded-lg border border-input bg-background px-4 py-2"
          disabled={isLoading}
        />

        <button
          type="button"
          onClick={toggleVoice}
          className={`rounded-lg px-4 py-2 font-medium transition-colors ${
            isListening
              ? "bg-red-600 text-white"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
          }`}
        >
          {isListening ? "Stop" : "Voice"}
        </button>

        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="rounded-lg bg-primary px-6 py-2 font-medium text-primary-foreground disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </form>
  );
}
