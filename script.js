import {
  applyRoundScore,
  getMatchOutcome,
  getRoundCount,
  getRoundOutcome,
} from "./rps-utils.mjs";

const first = document.querySelector('.container1');
const playButton = document.getElementById('play');
const gameScreen = document.querySelector('.container2');
const rematchButton = document.getElementById('rematch');
const resultScreen = document.querySelector('.container3');
const timerDisplay = document.getElementById('timing');
const rockButton = document.getElementById('rck');
const paperButton = document.getElementById('ppr');
const scissorsButton = document.getElementById('scss');
const choiceButtons = [rockButton, paperButton, scissorsButton];
const userScoreDisplay = document.getElementById('u_score');
const opponentScoreDisplay = document.getElementById('o_score');
const userChoicePanel = document.querySelector('.choice-bck');
const revealedChoicePanel = document.querySelector('.left-bck');
const userImage = document.getElementById('ch-img');
const opponentImage = document.getElementById('op_img');
const resultTitle = document.getElementById('w-l');
const resultScore = document.getElementById('s_show');

const choices = ['rock', 'paper', 'scissors'];
const imagePaths = [
  './assets/icons8-rock-96.png',
  './assets/icons8-paper-100.png',
  './assets/icons8-scissor-100.png',
];

let userScore = 0;
let opponentScore = 0;
let round = 0;
let userChoice = null;
let roundTimer = null;
let nextRoundTimer = null;
let acceptingChoice = false;
let roundEndsAt = null;

function resetGame() {
  if (roundTimer !== null) window.clearInterval(roundTimer);
  if (nextRoundTimer !== null) window.clearTimeout(nextRoundTimer);
  roundTimer = null;
  nextRoundTimer = null;
  roundEndsAt = null;
  userScore = 0;
  opponentScore = 0;
  round = 0;
  userChoice = null;
  acceptingChoice = false;
  choiceButtons.forEach((button) => {
    button.setAttribute('aria-disabled', 'true');
    button.setAttribute('aria-pressed', 'false');
    button.classList.remove('selected');
  });
  userScoreDisplay.textContent = '0';
  opponentScoreDisplay.textContent = '0';
  timerDisplay.textContent = '5';
  resultTitle.textContent = '';
  resultScore.textContent = '';
  resultTitle.style.backgroundColor = '';
  userChoicePanel.classList.remove('hide');
  userChoicePanel.classList.add('show');
  revealedChoicePanel.classList.add('hide');
  revealedChoicePanel.classList.remove('show');
  userImage.classList.add('hide');
  userImage.classList.remove('show');
  opponentImage.classList.add('hide');
  opponentImage.classList.remove('show');
}

function startGame() {
  resetGame();
  first.classList.replace('show', 'hide');
  resultScreen.classList.replace('show', 'hide');
  gameScreen.classList.replace('hide', 'show');
  playRound();
}

function selectChoice(index) {
  if (!acceptingChoice) return;

  userChoice = index;
  acceptingChoice = false;
  choiceButtons.forEach((button, buttonIndex) => {
    button.setAttribute('aria-disabled', 'true');
    button.setAttribute('aria-pressed', String(buttonIndex === index));
    button.classList.toggle('selected', buttonIndex === index);
  });
}

function playRound() {
  if (getRoundCount(round, 5) >= 5) {
    finishGame();
    return;
  }

  const opponentChoice = Math.floor(Math.random() * choices.length);
  userChoice = null;
  acceptingChoice = true;
  roundEndsAt = Date.now() + 5000;
  timerDisplay.textContent = '5';

  choiceButtons.forEach((button) => {
    button.setAttribute('aria-disabled', 'false');
    button.setAttribute('aria-pressed', 'false');
    button.classList.remove('selected');
  });

  userChoicePanel.classList.replace('hide', 'show');
  revealedChoicePanel.classList.replace('show', 'hide');
  userImage.classList.replace('show', 'hide');
  opponentImage.classList.replace('show', 'hide');

  roundTimer = window.setInterval(() => {
    const secondsLeft = Math.max(0, Math.ceil((roundEndsAt - Date.now()) / 1000));
    timerDisplay.textContent = String(secondsLeft);

    if (secondsLeft === 0) {
      window.clearInterval(roundTimer);
      roundTimer = null;
      roundEndsAt = null;
      acceptingChoice = false;
      choiceButtons.forEach((button) => button.setAttribute('aria-disabled', 'true'));
      showRoundResult(userChoice, opponentChoice);
      round += 1;
      nextRoundTimer = window.setTimeout(() => {
        nextRoundTimer = null;
        playRound();
      }, 1800);
    }
  }, 100);
}

function showRoundResult(player, opponent) {
  userChoicePanel.classList.replace('show', 'hide');
  revealedChoicePanel.classList.replace('hide', 'show');
  userImage.classList.replace('hide', 'show');
  opponentImage.classList.replace('hide', 'show');

  opponentImage.src = imagePaths[opponent];
  userImage.src = player === null
    ? './assets/icons8-no-entry-96.png'
    : imagePaths[player];

  const outcome = getRoundOutcome(player, opponent);
  const updatedScores = applyRoundScore(
    { userScore, opponentScore },
    outcome
  );
  userScore = updatedScores.userScore;
  opponentScore = updatedScores.opponentScore;

  userScoreDisplay.textContent = String(userScore);
  opponentScoreDisplay.textContent = String(opponentScore);
}

function finishGame() {
  gameScreen.classList.replace('show', 'hide');
  resultScreen.classList.replace('hide', 'show');

  const outcome = getMatchOutcome({ userScore, opponentScore });
  if (outcome === "player") resultTitle.textContent = "You Won";
  else if (outcome === "opponent") resultTitle.textContent = "You Lost";
  else resultTitle.textContent = "It's a Draw";

  resultScore.textContent = `${userScore} - ${opponentScore}`;
}

choiceButtons.forEach((button, index) => {
  button.setAttribute('role', 'button');
  button.setAttribute('tabindex', '0');
  button.setAttribute('aria-disabled', 'true');
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => selectChoice(index));
  button.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectChoice(index);
    }
  });
});

playButton.addEventListener('click', startGame);
rematchButton.addEventListener('click', () => {
  resultScreen.classList.replace('show', 'hide');
  first.classList.replace('hide', 'show');
  resetGame();
});
