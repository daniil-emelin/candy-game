const field = document.querySelector('#field');
const scoreEl = document.querySelector('#score');
const timeEl = document.querySelector('#time');
const bestEl = document.querySelector('#best');

let score = 0;
let time = 10;
let timer;

bestEl.textContent = localStorage.getItem('best') || 0;

function showScreen(text, button) {
  field.innerHTML = `
    <div class="screen">
      <h2>${text}</h2>
      <button>${button}</button>
    </div>
  `;
  field.querySelector('button').onclick = start;
}

function start() {
  score = 0;
  time = 10;
  scoreEl.textContent = score;
  timeEl.textContent = time;
  field.innerHTML = '';
  showCandy();
  timer = setInterval(tick, 1000);
}

function showCandy() {
  const isPepper = Math.random() < 0.2;
  const candy = document.createElement('button');
  candy.className = 'candy';
  candy.textContent = isPepper ? '🌶️' : '🍬';

  const x = Math.random() * (field.clientWidth - 80);
  const y = Math.random() * (field.clientHeight - 80);
  candy.style.left = x + 'px';
  candy.style.top = y + 'px';

  candy.onclick = () => {
    candy.remove();
    score = isPepper ? Math.max(0, score - 3) : score + 1;
    scoreEl.textContent = score;
    showCandy();
  };

  field.append(candy);

  if (isPepper) {
    setTimeout(() => {
      if (!candy.isConnected) return;
      candy.remove();
      showCandy();
    }, 1000);
  }
}

function tick() {
  time--;
  timeEl.textContent = time;
  if (time === 0) finish();
}

function finish() {
  clearInterval(timer);

  const best = Math.max(score, localStorage.getItem('best'));
  localStorage.setItem('best', best);
  bestEl.textContent = best;

  showScreen(`Поймано: ${score}`, 'Ещё раз');
}

showScreen('Поймай конфету', 'Играть');
