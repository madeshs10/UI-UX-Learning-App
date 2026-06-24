import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const lessons = [
    { id: 1, title: "UI Basics", completed: true },
    { id: 2, title: "Colors", completed: false },
    { id: 3, title: "Typography", completed: false },
    { id: 4, title: "Spacing", completed: false },
    { id: 5, title: "Hierarchy", completed: false },
  ];

  return (
  <div className="min-h-screen p-6">
    <Header />

    <div className="flex flex-col items-center gap-6 mt-10">
      {lessons.map((lesson, index) => (
        <div
          key={lesson.id}
          className={index % 2 === 0 ? "-ml-20" : "ml-20"}
        >
          <button
  onClick={() => navigate(`/lesson/${lesson.id}`)}
  className={`
    w-24 h-24 rounded-full text-white font-bold text-2xl
    ${
      lesson.completed
        ? "bg-green-500"
        : "bg-blue-500"
    }
    shadow-lg hover:scale-110 transition
  `}
>
  {lesson.id}
            </button>
        </div>
      ))}
    </div>
  </div>
);
}