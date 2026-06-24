import { useState } from "react";
import { questions } from "../data/questions";

export default function Lesson() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [xp, setXp] = useState(0);

  if (currentQuestion >= questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h1 className="text-4xl font-bold mb-4">
            🎉 Lesson Complete!
          </h1>

          <p className="text-xl mb-4">
            XP Earned: {xp}
          </p>

          <button
            onClick={() => window.location.href = "/"}
            className="bg-blue-500 text-white px-6 py-3 rounded-xl font-bold"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const isCorrect = selected === question.answer;

  const handleContinue = () => {
    if (isCorrect) {
      setXp((prev) => prev + 20);
    }

    if (currentQuestion === questions.length - 1) {
      setCurrentQuestion(questions.length);
      return;
    }

    setCurrentQuestion((prev) => prev + 1);
    setSelected(null);
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        <div className="mb-6">
          <p className="text-gray-500">
            Question {currentQuestion + 1} / {questions.length}
          </p>

          <div className="w-full bg-gray-200 h-3 rounded-full mt-2">
            <div
              className="bg-green-500 h-3 rounded-full transition-all"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h1 className="text-3xl font-bold mb-8">
            {question.text}
          </h1>

          <div className="space-y-4">
            {question.options.map((option) => (
              <button
                key={option}
                onClick={() => setSelected(option)}
                className={`w-full p-4 rounded-xl border-2 text-left transition
                  ${
                    selected === option
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-blue-300"
                  }
                `}
              >
                {option}
              </button>
            ))}
          </div>

          {!submitted ? (
            <button
              disabled={!selected}
              onClick={() => setSubmitted(true)}
              className="w-full mt-8 bg-blue-500 text-white py-4 rounded-xl font-bold disabled:opacity-50"
            >
              Check Answer
            </button>
          ) : (
            <>
              {isCorrect ? (
                <div className="mt-6 bg-green-100 text-green-700 p-4 rounded-xl">
                  ✅ Correct! +20 XP
                </div>
              ) : (
                <div className="mt-6 bg-red-100 text-red-700 p-4 rounded-xl">
                  ❌ Wrong! Correct answer: {question.answer}
                </div>
              )}

              <button
                onClick={handleContinue}
                className="w-full mt-4 bg-green-500 text-white py-4 rounded-xl font-bold"
              >
                Continue
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}