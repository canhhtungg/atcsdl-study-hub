import { day1 } from './day1.js';
import { day2 } from './day2.js';
import { day3 } from './day3.js';
import { day4 } from './day4.js';
import { day5 } from './day5.js';
import { day6 } from './day6.js';

export const DAYS = [day1, day2, day3, day4, day5, day6];

export function getDayByNumber(num) {
  return DAYS.find((d) => d.day === Number(num)) || DAYS[0];
}

export function getAllQuizzes() {
  return DAYS.flatMap((d) => d.quizzes.map((q) => ({ ...q, day: d.day, dayTitle: d.shortTitle })));
}

export function getAllOral() {
  return DAYS.flatMap((d) => d.oral.map((o) => ({ ...o, day: d.day, dayTitle: d.shortTitle })));
}

export function getAllLabs() {
  return DAYS.flatMap((d) => d.labs.map((l) => ({ ...l, day: d.day, dayTitle: d.shortTitle })));
}
