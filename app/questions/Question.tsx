import { MouseEvent, useEffect, useState } from "react";
import { feedbackSchema, QuestionAnswerType, QuestionType } from "./types";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import QuestionView from "./QuestionView";

const Question = ({
  num,
  maxNum,
  question,
  onFinish,
}: {
  num: number;
  maxNum: number;
  question: Partial<QuestionType>;
  onFinish: (qa: QuestionAnswerType) => void;
}) => {
  const [answer, setAnswer] = useState<string>("");
  const {
    object: feedback,
    submit,
    isLoading,
  } = useObject({
    api: `/api/questions/checkAnswer`,
    schema: feedbackSchema,
  });

  const handleSubmitAnswer = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const answerInput = document.getElementById(
      "answer"
    ) as HTMLTextAreaElement;
    const inputValue = answerInput.value.trim();
    if (inputValue) {
      submit({ answer: inputValue, question: question.question || "" });
      answerInput.value = "";
      setAnswer(inputValue);
    }
  };

  useEffect(() => {
    if (feedback) {
      onFinish({
        ...question,
        answer: answer,
        feedback: feedback.feedback || null,
        score: feedback.score || null,
        showHints: true,
      });
    }
  }, [feedback, onFinish]);

  return (
    <>
      <QuestionView
        question={{
          ...question,
          showHints: false,
          answer: null,
          feedback: null,
          score: null,
        }}
        num={num}
        maxNum={maxNum}
      />
      {!feedback && (
        <div className="fixed bottom-0 w-full max-w-md flex flex-col gap-2">
          <textarea
            id="answer"
            name="answer"
            placeholder="Type your answer here..."
            className="w-full p-4 rounded-2xl bg-white/10 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
          <button
            onClick={handleSubmitAnswer}
            disabled={isLoading}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-400"
          >
            {isLoading ? "Loading..." : "Submit Answer"}
          </button>
        </div>
      )}
    </>
  );
};

export default Question;
