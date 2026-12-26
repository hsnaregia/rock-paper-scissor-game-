const VALID_CHOICES = new Set([0, 1, 2]);

export function getRoundOutcome(playerChoice, opponentChoice) {
  if (!VALID_CHOICES.has(opponentChoice)) {
    throw new RangeError("Opponent choice must be rock, paper, or scissors.");
  }

  if (playerChoice === null || playerChoice === undefined) {
    return "opponent";
  }

  if (!VALID_CHOICES.has(playerChoice)) {
    throw new RangeError("Player choice must be rock, paper, or scissors.");
  }

  if (playerChoice === opponentChoice) return "draw";

  const playerWins =
    (playerChoice === 0 && opponentChoice === 2) ||
    (playerChoice === 1 && opponentChoice === 0) ||
    (playerChoice === 2 && opponentChoice === 1);

  return playerWins ? "player" : "opponent";
}

export function applyRoundScore(scores, outcome) {
  const userScore = Number.isFinite(scores?.userScore)
    ? Math.max(0, Math.trunc(scores.userScore))
    : 0;
  const opponentScore = Number.isFinite(scores?.opponentScore)
    ? Math.max(0, Math.trunc(scores.opponentScore))
    : 0;

  return {
    userScore: userScore + (outcome === "player" ? 1 : 0),
    opponentScore: opponentScore + (outcome === "opponent" ? 1 : 0),
  };
}

export function getMatchOutcome(scores) {
  const userScore = Number.isFinite(scores?.userScore) ? scores.userScore : 0;
  const opponentScore = Number.isFinite(scores?.opponentScore) ? scores.opponentScore : 0;

  if (userScore > opponentScore) return "player";
  if (opponentScore > userScore) return "opponent";
  return "draw";
}

export function getRoundCount(rounds, totalRounds = 5) {
  const completed = Number.isFinite(rounds) ? Math.max(0, Math.trunc(rounds)) : 0;
  const total = Number.isInteger(totalRounds) && totalRounds > 0 ? totalRounds : 5;
  return Math.min(completed, total);
}
