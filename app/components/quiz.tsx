import { useState } from "react";

const Quiz = ({
  question,
  answerOptions,
  answer,
}: {
  question: string;
  answerOptions: string[];
  answer: number;
}) => {
  const [result, setResult] = useState<string>("");

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const currentIndex = Number(e.currentTarget.dataset.index);
    if (currentIndex === answer) setResult("🎉 Correct!");
    else setResult("❌ Incorrect");
  };

  return (
    <div className="rounded-md border p-4">
      <p>{question}</p>
      <ul className="space-y-2">
        {answerOptions.map((answerOption, i) => {
          return (
            <li key={i}>
              <button
                data-index={i}
                onClick={handleClick}
                className="border rounded-md p-2 cursor-pointer"
              >
                {answerOption}
              </button>
            </li>
          );
        })}
      </ul>
      <p>{result}</p>
    </div>
  );
};

export default Quiz;
