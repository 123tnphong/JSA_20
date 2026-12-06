const cardGrid = document.querySelector('#card-grid');
const scoreElement = document.querySelector('#score');
const movesElement = document.querySelector('#moves');
const messageElement = document.querySelector('#message');
const modal = document.querySelector('#help-modal');

const pictures = [
  { name: 'dâu tây', emoji: '🍓' },
  { name: 'chanh', emoji: '🍋' },
  { name: 'nho', emoji: '🍇' },
  { name: 'dưa hấu', emoji: '🍉' },
  { name: 'cam', emoji: '🍊' },
  { name: 'kiwi', emoji: '🥝' }
];

let firstCard = null;
let secondCard = null;
let locked = false;
let score = 0;
let moves = 0;
let matchedPairs = 0;
let mismatchTimer;

function shuffle(cards) {
  const shuffled = [...cards];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function createCard(picture, index) {
  const card = document.createElement('button');
  card.className = 'memory-card';
  card.type = 'button';
  card.dataset.name = picture.name;
  card.setAttribute('aria-label', `Thẻ ${index + 1}, chưa lật`);
  card.innerHTML = `<span class="card-inner"><span class="card-back"></span><span class="card-front"><span class="card-emoji" aria-hidden="true">${picture.emoji}</span></span></span>`;
  card.addEventListener('click', () => flipCard(card, picture, index));
  return card;
}

function startGame() {
  clearTimeout(mismatchTimer);
  firstCard = null;
  secondCard = null;
  locked = false;
  score = 0;
  moves = 0;
  matchedPairs = 0;
  scoreElement.textContent = score;
  movesElement.textContent = moves;
  messageElement.textContent = 'Tìm đủ 6 cặp hình giống nhau!';
  cardGrid.replaceChildren(...shuffle([...pictures, ...pictures]).map(createCard));
}

function flipCard(card, picture, index) {
  if (locked || card === firstCard || card.classList.contains('is-open') || card.classList.contains('is-matched')) return;

  card.classList.add('is-open');
  card.setAttribute('aria-label', `${picture.name}, đã lật`);

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moves += 1;
  movesElement.textContent = moves;

  if (firstCard.dataset.name === secondCard.dataset.name) {
    firstCard.classList.add('is-matched');
    secondCard.classList.add('is-matched');
    firstCard.setAttribute('aria-label', `${picture.name}, đã tìm thấy cặp`);
    secondCard.setAttribute('aria-label', `${picture.name}, đã tìm thấy cặp`);
    score += 10;
    matchedPairs += 1;
    scoreElement.textContent = score;
    messageElement.textContent = matchedPairs === pictures.length ? 'Tuyệt vời! Bạn đã tìm đủ tất cả các cặp!' : 'Chính xác! Bạn tìm được một cặp rồi.';
    firstCard = null;
    secondCard = null;
    if (matchedPairs === pictures.length) messageElement.textContent = `Bạn đã thắng với ${score} điểm trong ${moves} lượt!`;
    return;
  }

  locked = true;
  messageElement.textContent = 'Chưa trùng khớp, hãy thử ghi nhớ nhé!';
  mismatchTimer = setTimeout(() => {
    firstCard.classList.remove('is-open');
    secondCard.classList.remove('is-open');
    firstCard.setAttribute('aria-label', 'Thẻ úp, chưa lật');
    secondCard.setAttribute('aria-label', 'Thẻ úp, chưa lật');
    firstCard = null;
    secondCard = null;
    locked = false;
    messageElement.textContent = 'Tìm đủ 6 cặp hình giống nhau!';
  }, 850);
}

function openHelp() {
  modal.classList.add('is-visible');
  modal.setAttribute('aria-hidden', 'false');
  document.querySelector('#close-help').focus();
}

function closeHelp() {
  modal.classList.remove('is-visible');
  modal.setAttribute('aria-hidden', 'true');
  document.querySelector('#help-button').focus();
}

document.querySelector('#new-game').addEventListener('click', startGame);
document.querySelector('#help-button').addEventListener('click', openHelp);
document.querySelector('#close-help').addEventListener('click', closeHelp);
document.querySelector('#start-game').addEventListener('click', closeHelp);
modal.querySelector('[data-close-modal]').addEventListener('click', closeHelp);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('is-visible')) closeHelp();
});

startGame();
