# Rock Paper Scissors

A five-round Rock Paper Scissors game built with vanilla JavaScript, HTML, and CSS. Play against a randomly selected computer choice and compare scores at the end of the match.

## Features

- Five timed rounds per match
- Rock, paper, and scissors choices
- Random computer opponent
- Five-second choice window per round
- Keyboard-accessible choice selection
- Countdown based on a deadline to reduce timer drift
- Score tracking and missed-turn penalty
- Match result and rematch flow

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript ES modules
- Node.js built-in test runner

## Getting Started

Requirements: Node.js 22 or later.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Tests

Run the pure game-rule tests:

```bash
node --test
```

The tests cover all choice combinations, ties, missed turns, score updates, match results, and the five-round limit.

## Rules

- Rock beats scissors.
- Scissors beats paper.
- Paper beats rock.
- A tie awards no points.
- Failing to choose before the timer expires awards the round to the computer.
- The match ends after five rounds.

## Project Structure

```text
rock-paper-scissor-game-/
├── assets/
├── index.html
├── package.json
├── rps-utils.mjs
├── script.js
├── style.css
└── tests/
    └── rps-utils.test.mjs
```

## Continuous Integration

GitHub Actions checks JavaScript module syntax and runs the game-rule tests on pull requests and pushes to `main`. Browser timing and visual behavior still need manual verification.
