"use client";

import { LoaderCircleIcon, Volume2Icon } from "lucide-react";
import { useEffect, useState } from "react";

export default function ReadLoadButton({
  text,
  className,
  autoPlay = false,
}: {
  text: string;
  className?: string;
  autoPlay?: boolean;
}) {
  const [isLoading, setIsLoading] = useState(false);

  const playSpeech = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({ text });
      const response = await fetch(`/api/tts?${params.toString()}`, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Failed to generate speech");
      }

      const blob = await response.blob();
      const audioUrl = URL.createObjectURL(blob);
      const audio = new Audio(audioUrl);
      audio.play();
    } catch (error) {
      console.error(error);
      alert("Error playing speech");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (autoPlay) {
      playSpeech();
    }
  }, [autoPlay]);

  return (
    <button
      onClick={playSpeech}
      disabled={isLoading}
      className="cursor-pointer"
    >
      {isLoading ? (
        <LoaderCircleIcon className={`${className} animate-spin`} />
      ) : (
        <Volume2Icon className={className} />
      )}
    </button>
  );
}
