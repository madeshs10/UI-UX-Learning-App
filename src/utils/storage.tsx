export const getXP = () => {
  return Number(localStorage.getItem("xp")) || 0;
};

export const saveXP = (xp: number) => {
  localStorage.setItem("xp", String(xp));
};

export const getCompletedLessons = (): number[] => {
  return JSON.parse(
    localStorage.getItem("completedLessons") || "[]"
  );
};

export const saveCompletedLesson = (lessonId: number) => {
  const completed = getCompletedLessons();

  if (!completed.includes(lessonId)) {
    completed.push(lessonId);

    localStorage.setItem(
      "completedLessons",
      JSON.stringify(completed)
    );
  }
};