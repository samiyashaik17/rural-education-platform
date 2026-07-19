// game.js - simple DOM quiz
window.startQuickQuiz = function(saveProgress) {
  const container = document.getElementById('game-container');
  container.innerHTML = ''; // clear

  const question = { text: "7 + 6 = ?", choices: [11, 12, 13, 14], answer: 13 };

  const qEl = document.createElement('div');
  qEl.innerHTML = `<h3>${question.text}</h3>`;
  container.appendChild(qEl);

  question.choices.forEach((c) => {
    const btn = document.createElement('button');
    btn.textContent = c;
    btn.style.marginRight = '8px';
    btn.addEventListener('click', async () => {
      const correct = (c === question.answer);
      const xp = correct ? 10 : 0;
      // show feedback
      alert(correct ? 'Correct! +10 XP' : 'Not correct. Try again.');
      // save to local DB
      if (typeof saveProgress === 'function') {
        await saveProgress({ xp, correct, choice: c });
      }
    });
    container.appendChild(btn);
  });
};
