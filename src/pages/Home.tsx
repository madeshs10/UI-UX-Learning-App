import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

import { getXP, getCompletedLessons } from "../utils/storage";
import {
  getLevel,
  getNextLevelXP,
  getCurrentLevelProgress,
} from "../utils/level";

import { lessons } from "../data/lessons";


export default function Home() {
  const navigate = useNavigate();

  const xp = getXP();
  const completedLessons = getCompletedLessons();

  const level = getLevel(xp);
  const nextLevelXP = Math.floor(getNextLevelXP(xp));
  const progress = getCurrentLevelProgress(xp);

  const isUnlocked = (lessonId: number) => {
    if (lessonId === 1) return true;
    return completedLessons.includes(lessonId - 1);
  };
  

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-blue-50 via-white to-green-50">
      <Header xp={xp} />

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-3xl shadow p-5">
          <p className="text-gray-500 text-sm">Total XP</p>
          <h2 className="text-4xl font-extrabold mt-2">⭐ {xp}</h2>
        </div>

        <div className="bg-white rounded-3xl shadow p-5">
          <p className="text-gray-500 text-sm">Completed</p>
          <h2 className="text-4xl font-extrabold mt-2">
            🏆 {completedLessons.length}
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow p-5">
          <p className="text-gray-500 text-sm">Level</p>
          <h2 className="text-4xl font-extrabold mt-2">
            🚀 {level}
          </h2>
        </div>
      </div>

      {/* PROGRESS */}
      <div className="bg-white rounded-3xl shadow p-5 mb-10">
        <div className="flex justify-between mb-2">
          <span className="font-medium">Level Progress</span>
          <span>
            {xp}/{nextLevelXP} XP
          </span>
        </div>

        <div className="w-full bg-gray-200 h-4 rounded-full">
          <div
            className="bg-blue-500 h-4 rounded-full transition-all duration-500"
            style={{
              width: `${Math.max(0, Math.min(progress, 100))}%`,
            }}
          />
        </div>
      </div>

      {/* LESSON PATH */}
      <div className="flex flex-col items-center mt-10">
        {lessons.map((lesson, index) => {
          const unlocked = isUnlocked(lesson.id);
          const completed = completedLessons.includes(lesson.id);

          return (
            <div key={lesson.id} className="flex flex-col items-center">
              <button
                disabled={!unlocked}
                onClick={() =>
                  unlocked && navigate(`/lesson/${lesson.id}`)
                }
                className={`
                  w-28 h-28 rounded-full text-white text-3xl font-bold shadow-xl
                  transition-all duration-200 hover:scale-105

                  ${
                    completed
                      ? "bg-green-500"
                      : unlocked
                      ? "bg-blue-500"
                      : "bg-gray-400 cursor-not-allowed"
                  }
                `}
              >
                {unlocked ? lesson.id : "🔒"}
              </button>

              <p className="mt-2 font-medium text-center">
                {lesson.title}
              </p>

              {index !== lessons.length - 1 && (
                <div className="w-2 h-12 bg-gray-300 rounded-full my-3" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}