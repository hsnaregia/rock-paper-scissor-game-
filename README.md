# Rock Paper Scissors

A five-round Rock Paper Scissors game built with vanilla JavaScript, HTML, and CSS. Play against a randomly selected computer choice and compare scores at the end of the match.

## Features

- Five timed rounds per match
- Rock, paper, and scissors choices
- Random computer opponent
- Five-second choice window per round
- Score tracking and missed-turn penalty
- Match result and rematch flow

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript

## Getting Started

No dependencies or build tools are required.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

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
├── script.js
└── style.css
```
