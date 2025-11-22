import {
  EyeOffIcon,
  LanguagesIcon,
  LightbulbIcon,
  WandSparklesIcon,
} from "lucide-react";
import { QuestionAnswerType } from "./types";
import { useState } from "react";
import ReadLoadButton from "./ReadLoadButton";

const QuestionView = ({
  question,
  num,
  maxNum,
}: {
  question: QuestionAnswerType;
  num: number;
  maxNum: number;
}) => {
  const [showHints, setShowHints] = useState<boolean>(
    question.showHints || false
  );

  const handleShowHints = () => {
    setShowHints(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-bold text-center border-b pb-1 border-white/30">
        Question {num}/{maxNum}
      </h2>
      <div className="p-4 bg-white/10 rounded-2xl rounded-tl-none self-start max-w-10/12">
        <p>{question.question}</p>
        <div className="flex gap-3 mt-4">
          <ReadLoadButton
            text={question.question || ""}
            className="size-4"
            autoPlay={question.answer === null}
          />
          <LanguagesIcon className="size-4" />
          <EyeOffIcon className="size-4" />
        </div>
      </div>
      <p className="mb-2 border border-l-0 border-r-0 border-white/30 py-2 italic text-white/60">
        <WandSparklesIcon className="size-4 inline mr-4" />
        {question.note}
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
          {question.hints}
        </p>
      )}
      {question.answer && (
        <div className="p-4 bg-white/10 rounded-2xl rounded-tr-none self-end max-w-10/12">
          <p>{question.answer}</p>
        </div>
      )}
      {question.feedback && (
        <div className="p-4 bg-white/10 rounded-2xl rounded-tl-none self-start max-w-10/12">
          <p>{question.feedback}</p>
          <p className="text-sm text-green-600 mt-2">Score: {question.score}</p>
        </div>
      )}
    </div>
  );
};

export default QuestionView;
