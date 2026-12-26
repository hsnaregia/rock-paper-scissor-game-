const first = document.querySelector('.container1');
const playButton = document.getElementById('play');
const gameScreen = document.querySelector('.container2');
const rematchButton = document.getElementById('rematch');
const resultScreen = document.querySelector('.container3');
const timerDisplay = document.getElementById('timing');
const rockButton = document.getElementById('rck');
const paperButton = document.getElementById('ppr');
const scissorsButton = document.getElementById('scss');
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

function resetGame() {
  clearInterval(roundTimer);
  clearTimeout(nextRoundTimer);
  userScore = 0;
  opponentScore = 0;
  round = 0;
  userChoice = null;
  acceptingChoice = false;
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

function playRound() {
  if (round >= 5) {
    finishGame();
    return;
  }

  let secondsLeft = 5;
  const opponentChoice = Math.floor(Math.random() * choices.length);
  userChoice = null;
  acceptingChoice = true;
  timerDisplay.textContent = String(secondsLeft);

  [rockButton, paperButton, scissorsButton].forEach((button, index) => {
    button.onclick = () => {
      if (!acceptingChoice) return;
      userChoice = index;
      acceptingChoice = false;
    };
  });

  userChoicePanel.classList.replace('hide', 'show');
  revealedChoicePanel.classList.replace('show', 'hide');
  userImage.classList.replace('show', 'hide');
  opponentImage.classList.replace('show', 'hide');

  roundTimer = setInterval(() => {
    secondsLeft -= 1;
    timerDisplay.textContent = String(secondsLeft);

    if (secondsLeft <= 0) {
      clearInterval(roundTimer);
      acceptingChoice = false;
      showRoundResult(userChoice, opponentChoice);
      round += 1;
      nextRoundTimer = setTimeout(playRound, 1800);
    }
  }, 1000);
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

  if (player === null) {
    opponentScore += 1;
  } else if (player !== opponent) {
    const playerWins =
      (player === 0 && opponent === 2) ||
      (player === 1 && opponent === 0) ||
      (player === 2 && opponent === 1);

    if (playerWins) userScore += 1;
    else opponentScore += 1;
  }

  userScoreDisplay.textContent = String(userScore);
  opponentScoreDisplay.textContent = String(opponentScore);
}

function finishGame() {
  gameScreen.classList.replace('show', 'hide');
  resultScreen.classList.replace('hide', 'show');

  if (userScore > opponentScore) resultTitle.textContent = 'You Won';
  else if (opponentScore > userScore) resultTitle.textContent = 'You Lost';
  else resultTitle.textContent = "It's a Draw";

  resultScore.textContent = `${userScore} - ${opponentScore}`;
}

playButton.addEventListener('click', startGame);
rematchButton.addEventListener('click', () => {
  resultScreen.classList.replace('show', 'hide');
  first.classList.replace('hide', 'show');
  resetGame();
});
