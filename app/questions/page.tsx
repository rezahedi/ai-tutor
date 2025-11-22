"use client";

import { experimental_useObject as useObject } from "@ai-sdk/react";
import { QuestionAnswerType, questionSchema } from "./types";
import { useEffect, useState } from "react";
import Question from "./Question";
import QuestionView from "./QuestionView";

const MAX_QUESTIONS = 6;

export default function QuestionsPage() {
  const [num, setNum] = useState<number>(1);
  const [questions, setQuestions] = useState<QuestionAnswerType[]>([]);
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const {
    object: newQuestion,
    submit,
    isLoading,
  } = useObject({
    api: `/api/questions/${num}`,
    schema: questionSchema,
  });

  useEffect(() => {
    if (num > MAX_QUESTIONS) return;
    if (submit) submit({ messages });
  }, [num]);

  const handleNextQuestion = (questionAnswer: QuestionAnswerType) => {
    setQuestions((prev) => [...prev, questionAnswer]);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: questionAnswer.question || "" },
      { role: "user", content: questionAnswer.answer || "" },
    ]);
    setNum(num + 1);
  };

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch space-y-6">
      {questions.map((q, index) => (
        <QuestionView
          key={index}
          question={q}
          num={index + 1}
          maxNum={MAX_QUESTIONS}
        />
      ))}
      {newQuestion && (
        <Question
          num={num}
          maxNum={MAX_QUESTIONS}
          question={newQuestion}
          onFinish={handleNextQuestion}
        />
      )}
    </div>
  );
}
