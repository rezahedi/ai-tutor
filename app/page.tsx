"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import Quiz from "./components/quiz";

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage } = useChat();

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      {messages.map((message) => (
        <div key={message.id} className="whitespace-pre-wrap">
          {message.role === "user" ? "User: " : "AI: "}
          {message.parts.map((part, i) => {
            switch (part.type) {
              case "text":
                return <div key={`${message.id}-${i}`}>{part.text}</div>;
              case "tool-quiz":
                if (part.state === "input-streaming")
                  return <div key={`${message.id}-${i}`}>Loading ...</div>;

                if (part.state === "input-available") {
                  const quizQuestion = part.input as {
                    question: string;
                    answerOptions: string[];
                    answer: number;
                  };
                  return <Quiz key={`${message.id}-${i}`} {...quizQuestion} />;
                }
                return <div key={`${message.id}-${i}`}>Error occurred!</div>;
            }
          })}
        </div>
      ))}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input
          className="fixed bottom-0 dark:bg-zinc-900 w-full max-w-md p-2 mb-8 border border-zinc-300 dark:border-zinc-800 rounded shadow-xl"
          value={input}
          placeholder="Say something..."
          onChange={(e) => setInput(e.currentTarget.value)}
        />
      </form>
    </div>
  );
}
