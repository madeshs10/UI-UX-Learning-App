import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import confetti from "canvas-confetti";

import { lessons } from "../data/lessons";
import {
  getXP,
  saveXP,
  saveCompletedLesson,
} from "../utils/storage";


export default function Lesson() {
  const navigate = useNavigate();
  const { id } = useParams();

  const lessonId = Number(id);

  const lesson = lessons.find(
    (l) => l.id === lessonId
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [xp, setXp] = useState(getXP());
  const [lessonXP, setLessonXP] = useState(0);

  if (!lesson || !lesson.questions?.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Lesson not found</h1>
      </div>
    );
  }

  const questions = lesson.questions;
  const question = questions[currentQuestion];

  const isCorrect = selected === question.answer;

  const handleContinue = () => {
    let updatedXP = xp;

    if (isCorrect) {
      updatedXP += 20;
      setXp(updatedXP);
      setLessonXP((p) => p + 20);
    }

    const isLast =
      currentQuestion === questions.length - 1;

    if (isLast) {
  saveXP(updatedXP);
  saveCompletedLesson(lessonId);

  confetti({
    particleCount: 120,
    spread: 90,
    origin: { y: 0.6 },
  });

  setTimeout(() => {
    navigate("/");
  }, 1500);

  return;
}
    setCurrentQuestion((p) => p + 1);
    setSelected(null);
    setSubmitted(false);
  };

  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  if (currentQuestion >= questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
        <div className="bg-white p-8 rounded-3xl shadow-xl text-center max-w-md w-full">
          <h1 className="text-4xl font-bold mb-4">
            🎉 Lesson Complete!
          </h1>

          <p className="text-lg text-gray-600 mb-4">
            {lesson.title}
          </p>

          <p className="text-xl font-semibold text-green-600">
            🎯 +{lessonXP} XP earned
          </p>

          <p className="text-2xl font-bold mt-2">
            ⭐ Total XP: {xp}
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-blue-500 text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="w-full max-w-xl bg-white p-6 rounded-3xl shadow-xl">

        {/* TITLE */}
        <h2 className="text-2xl font-bold mb-2">
          {lesson.title}
        </h2>

        {/* PROGRESS */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span>Question {currentQuestion + 1}</span>
            <span>{questions.length}</span>
          </div>

          <div className="w-full bg-gray-200 h-3 rounded-full">
            <div
              className="bg-green-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* QUESTION */}
        <h3 className="text-lg font-semibold mb-4">
          {question.text}
        </h3>

        {/* OPTIONS */}
        <div className="space-y-3">
          {question.options.map((option: string) => {
            const isSelected = selected === option;
            const isCorrectOption =
              submitted && option === question.answer;
            const isWrong =
              submitted &&
              isSelected &&
              option !== question.answer;

            return (
              <button
                key={option}
                disabled={submitted}
                onClick={() => setSelected(option)}
                className={`
                  w-full p-3 rounded-xl border font-medium
                  transition-all duration-200 hover:scale-[1.01]

                  ${isCorrectOption ? "bg-green-500 text-white" : ""}
                  ${isWrong ? "bg-red-500 text-white" : ""}
                  ${
                    !submitted && isSelected
                      ? "bg-blue-500 text-white"
                      : ""
                  }
                  ${
                    !submitted && !isSelected
                      ? "bg-gray-100 hover:bg-gray-200"
                      : ""
                  }
                `}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* BUTTONS */}
        {!submitted ? (
          <button
            disabled={!selected}
            onClick={() => setSubmitted(true)}
            className="mt-6 w-full bg-green-500 text-white py-3 rounded-xl font-bold disabled:opacity-50 hover:scale-105 transition"
          >
            Submit
          </button>
        ) : (
          <>
            <div className="mt-4 text-center font-bold">
              {isCorrect
                ? "✅ Correct! +20 XP"
                : `❌ Wrong! Answer: ${question.answer}`}
            </div>

            <button
              onClick={handleContinue}
              className="mt-4 w-full bg-blue-500 text-white py-3 rounded-xl font-bold hover:scale-105 transition"
            >
              Continue
            </button>
          </>
        )}
      </div>
    </div>
  );
}