import test from "node:test";
import assert from "node:assert/strict";

import {
  applyRoundScore,
  getMatchOutcome,
  getRoundCount,
  getRoundOutcome,
} from "../rps-utils.mjs";

test("covers every rock-paper-scissors result", () => {
  const cases = [
    [0, 0, "draw"],
    [0, 1, "opponent"],
    [0, 2, "player"],
    [1, 0, "player"],
    [1, 1, "draw"],
    [1, 2, "opponent"],
    [2, 0, "opponent"],
    [2, 1, "player"],
    [2, 2, "draw"],
  ];

  for (const [player, opponent, expected] of cases) {
    assert.equal(getRoundOutcome(player, opponent), expected);
  }
});

test("a missed player choice awards the round to the computer", () => {
  assert.equal(getRoundOutcome(null, 0), "opponent");
  assert.equal(getRoundOutcome(undefined, 2), "opponent");
});

test("invalid choices are rejected rather than silently scored", () => {
  assert.throws(() => getRoundOutcome(3, 0), RangeError);
  assert.throws(() => getRoundOutcome(0, -1), RangeError);
});

test("round scoring changes only the winner's score", () => {
  assert.deepEqual(applyRoundScore({ userScore: 0, opponentScore: 0 }, "player"), {
    userScore: 1,
    opponentScore: 0,
  });
  assert.deepEqual(applyRoundScore({ userScore: 2, opponentScore: 1 }, "opponent"), {
    userScore: 2,
    opponentScore: 2,
  });
  assert.deepEqual(applyRoundScore({ userScore: 2, opponentScore: 2 }, "draw"), {
    userScore: 2,
    opponentScore: 2,
  });
});

test("invalid score values are normalized to zero", () => {
  assert.deepEqual(applyRoundScore({ userScore: Number.NaN, opponentScore: -3 }, "player"), {
    userScore: 1,
    opponentScore: 0,
  });
});

test("match outcome compares final scores", () => {
  assert.equal(getMatchOutcome({ userScore: 3, opponentScore: 2 }), "player");
  assert.equal(getMatchOutcome({ userScore: 1, opponentScore: 4 }), "opponent");
  assert.equal(getMatchOutcome({ userScore: 2, opponentScore: 2 }), "draw");
});

test("round count is bounded by the match length", () => {
  assert.equal(getRoundCount(0), 0);
  assert.equal(getRoundCount(3), 3);
  assert.equal(getRoundCount(8), 5);
  assert.equal(getRoundCount(-2), 0);
  assert.equal(getRoundCount(Number.NaN), 0);
  assert.equal(getRoundCount(8, 3), 3);
});
