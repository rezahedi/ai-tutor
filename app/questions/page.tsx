"use client";

import { experimental_useObject as useObject } from "@ai-sdk/react";
import { questionSchema } from "./types";
import {
  EyeOffIcon,
  LanguagesIcon,
  LightbulbIcon,
  Volume2Icon,
  WandSparklesIcon,
} from "lucide-react";
import { useState } from "react";

export default function QuestionsPage() {
  const [showHints, setShowHints] = useState<boolean>(false);
  const {
    object: newQuestion,
    submit,
    isLoading,
  } = useObject({
    api: "/api/questions",
    schema: questionSchema,
  });

  const handleShowHints = () => {
    setShowHints(true);
  };

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      {newQuestion && (
        <div className="flex flex-col gap-6">
          <h2 className="font-bold text-center border-b pb-1 border-white/30">
            Question 1/6
          </h2>
          <div className="p-4 bg-white/10 rounded-2xl rounded-tl-none self-start max-w-10/12">
            <p>{newQuestion.question}</p>
            <div className="flex gap-3 mt-4">
              <Volume2Icon className="size-4" />
              <LanguagesIcon className="size-4" />
              <EyeOffIcon className="size-4" />
            </div>
          </div>
          <p className="mb-2 border border-l-0 border-r-0 border-white/30 py-2 italic text-white/60">
            <WandSparklesIcon className="size-4 inline mr-4" />
            {newQuestion.note}
          </p>
          {!showHints ? (
            <p
              className="font-semibold mb-1 rounded-2xl rounded-tr-none border border-white/30 text-white/60 p-4 self-end flex items-center gap-4 cursor-pointer"
              role="button"
              onClick={handleShowHints}
            >
              Hints
              <LightbulbIcon className="size-4 inline" />
            </p>
          ) : (
            <p className="mb-1 rounded-2xl border border-white/30 text-white/60 p-4 self-end max-w-10/12">
              <b>TRY SAYING:</b>
              <br />
              {newQuestion.hints}
            </p>
          )}
        </div>
      )}
      <div className="fixed bottom-0 w-full max-w-md flex flex-col gap-2">
        <textarea
          id="answer"
          name="answer"
          placeholder="Type your answer here..."
          className="w-full p-4 rounded-2xl bg-white/10 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
        />
        <button
          onClick={() => submit("next question")}
          disabled={isLoading}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-400"
        >
          {isLoading ? "Loading..." : "Get New Question"}
        </button>
      </div>
    </div>
  );
}
