const wheel = document.getElementById("wheel");
const spinButton = document.getElementById("spin");
const againButton = document.getElementById("again");
const result = document.getElementById("result");

let rotation = 0;
let spinning = false;

function spin() {
  if (spinning) return;

  spinning = true;
  spinButton.disabled = true;
  againButton.hidden = true;

  result.innerHTML = `
    <strong>Колесо решает...</strong>
    <span>Узнаём твою судьбу 💔</span>
  `;

  // Случайно выбираем результат
  const returns = Math.random() < 0.5;

  // Стрелка сверху:
  // 90 градусов = розовая половина
  // 270 градусов = серая половина

  const target = returns ? 90 : 270;

  const current = ((rotation % 360) + 360) % 360;
  const delta = (target - current + 360) % 360;

  rotation += 360 * 6 + delta;

  wheel.style.transform = `rotate(${rotation}deg)`;

  setTimeout(() => {
    spinning = false;
    spinButton.disabled = false;
    againButton.hidden = false;

    if (returns) {
      result.innerHTML = `
        <strong>❤️ БЫВШАЯ К ТЕБЕ ВЕРНЁТСЯ</strong>
        <span>Колесо вынесло свой вердикт!</span>
      `;
    } else {
      result.innerHTML = `
        <strong>💀 БЫВШАЯ К ТЕБЕ НЕ ВЕРНЁТСЯ</strong>
        <span>Брат, пора двигаться дальше!</span>
      `;
    }
  }, 4400);
}

spinButton.addEventListener("click", spin);
againButton.addEventListener("click", spin);
