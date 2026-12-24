import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_FACTORS,
  DEFAULT_GRAMS,
  energyBreakdown,
  formatShare,
} from "./nutrition";

test("default mixed meal uses Atwater factors plus fiber and polyols", () => {
  const result = energyBreakdown(DEFAULT_GRAMS, DEFAULT_FACTORS);
  // 25*4 + 45*4 + 18*9 + 0*7 + 6*2 + 0*2.4 = 100+180+162+12 = 454
  assert.equal(result.totalKcal, 454);
  const protein = result.macros.find((macro) => macro.id === "protein");
  assert.ok(protein);
  assert.equal(protein.kcal, 100);
  assert.equal(formatShare(protein.share), "22.0%");
});

test("fiber and polyol factors change only those contributions", () => {
  const grams = { ...DEFAULT_GRAMS, fiber: 10, polyols: 5 };
  const labeled = energyBreakdown(grams, {
    fiberKcalPerG: 2,
    polyolKcalPerG: 2.4,
  });
  const zeroed = energyBreakdown(grams, {
    fiberKcalPerG: 0,
    polyolKcalPerG: 0,
  });
  assert.equal(labeled.totalKcal - zeroed.totalKcal, 10 * 2 + 5 * 2.4);
});

test("an empty plate reports zero shares", () => {
  const result = energyBreakdown(
    {
      protein: 0,
      carbohydrate: 0,
      fat: 0,
      alcohol: 0,
      fiber: 0,
      polyols: 0,
    },
    DEFAULT_FACTORS,
  );
  assert.equal(result.totalKcal, 0);
  assert.ok(result.macros.every((macro) => macro.share === 0));
});
