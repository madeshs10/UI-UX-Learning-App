// src/utils/level.ts

export function getLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

export function getCurrentLevelXP(level: number): number {
  return Math.pow(level - 1, 2) * 100;
}

export function getNextLevelXP(xp: number): number {
  const level = getLevel(xp);
  return Math.pow(level, 2) * 100;
}

export function getCurrentLevelProgress(
  xp: number
): number {
  const level = getLevel(xp);

  const currentXP = getCurrentLevelXP(level);
  const nextXP = getNextLevelXP(xp);

  return (
    ((xp - currentXP) /
      (nextXP - currentXP)) *
    100
  );
}