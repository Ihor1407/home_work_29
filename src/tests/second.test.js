import { weekFn } from "../main.js";

describe("Тестування функції WeekFn(cond)", () => {
  const weeks = [
    [1, "Понеділок"],
    [2, "Вівторок"],
    [3, "Середа"],
    [4, "Четвер"],
    [5, "П'ятниця"],
    [6, "Субота"],
    [7, "Неділя"],
    [9, null],
    [1.5, null],
    ["2", null],
  ];

  test.each(weeks)("День %i повинен повертати %p ", (day, expected) => {
    expect(weekFn(day)).toBe(expected);
  });
});

