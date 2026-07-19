document.addEventListener("DOMContentLoaded", () => {
  const startQuizBtn = document.getElementById("startQuiz");
  const viewProgressBtn = document.getElementById("viewProgress");
  const quizContainer = document.getElementById("quizContainer");

  // Quiz Questions
  const quizData = [
    { question: "5 × 3 = ?", options: [15, 10, 20], answer: 15 },
    { question: "12 ÷ 3 = ?", options: [4, 5, 6], answer: 4 },
    { question: "7 + 8 = ?", options: [12, 15, 14], answer: 15 },
    { question: "9 - 5 = ?", options: [2, 3, 4], answer: 4 }
  ];
  // Function to save progress locally
  function saveProgress(score) {
    localStorage.setItem("quizScore", score);
  }

  // Function to load progress
  function loadProgress() {
    return localStorage.getItem("quizScore");
  }

  // When the quiz ends or user answers correctly
  function updateScore() {
    let score = parseInt(localStorage.getItem("quizScore")) || 0;
    score += 1; // increment for each correct answer
    saveProgress(score);
    document.getElementById("progress").innerText = `Your total score: ${score}`;
  }

  // Example usage in your quiz logic
  function checkAnswer(selected, correct) {
    const resultDiv = document.getElementById("result");
    if (selected === correct) {
      resultDiv.innerHTML = "✅ Correct!";
      updateScore();
    } else {
      resultDiv.innerHTML = "❌ Try Again!";
    }
  }

  let currentQuestion = 0;
  let score = 0;

  startQuizBtn.addEventListener("click", startQuiz);
  viewProgressBtn.addEventListener("click", viewProgress);

  function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
  }

  function showQuestion() {
    const q = quizData[currentQuestion];
    quizContainer.innerHTML = `
      <h3>Question ${currentQuestion + 1}/${quizData.length}</h3>
      <p>${q.question}</p>
      ${q.options
        .map(
          (opt) => `<button class="answer-btn" data-answer="${opt}">${opt}</button>`
        )
        .join("")}
      <p id="result"></p>
    `;

    document.querySelectorAll(".answer-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        checkAnswer(parseInt(e.target.dataset.answer));
      });
    });
  }

  function checkAnswer(answer) {
    const q = quizData[currentQuestion];
    const result = document.getElementById("result");

    if (answer === q.answer) {
      result.textContent = "✅ Correct!";
      result.style.color = "green";
      score++;
    } else {
      result.textContent = "❌ Wrong!";
      result.style.color = "red";
    }
    // --- Gamification System ---

    let coins = parseInt(localStorage.getItem("coins")) || 0;
    let correctAnswers = parseInt(localStorage.getItem("correctAnswers")) || 0;

    const coinsEl = document.getElementById("coins");
    const progressBar = document.getElementById("progress-bar");
    const badgesEl = document.getElementById("badges");

    coinsEl.textContent = coins;

    // Function to update visual progress
    function updateProgress() {
      const percent = Math.min((correctAnswers / 10) * 100, 100); // 10 correct answers = 100%
      progressBar.style.width = percent + "%";
    }

    // Function to add a badge
    function addBadge(name) {
      if (!document.getElementById(name)) {
        const badge = document.createElement("div");
        badge.classList.add("badge");
        badge.id = name;
        badge.textContent = name;
        badgesEl.appendChild(badge);
      }
    }

    // When the user gets an answer right
    function rewardPlayer() {
      coins += 10; // 10 coins per correct answer
      correctAnswers++;

      // Save data locally
      localStorage.setItem("coins", coins);
      localStorage.setItem("correctAnswers", correctAnswers);

      coinsEl.textContent = coins;
      updateProgress();

      // Award badges
      if (correctAnswers === 5) addBadge("🌟 Quick Learner");
      if (correctAnswers === 10) addBadge("🏅 STEM Champion");
      if (correctAnswers === 20) addBadge("💎 Master of Knowledge");
    }

    // Example integration inside your checkAnswer() function:
    function checkAnswer(selected, correct) {
      const resultDiv = document.getElementById("result");
      if (selected === correct) {
        resultDiv.innerHTML = "✅ Correct!";
        rewardPlayer(); // give coins + progress
      } else {
        resultDiv.innerHTML = "❌ Try Again!";
      }
    }

    // Call this on page load to restore progress
    updateProgress();

    // Move to next question after 1 second
    setTimeout(() => {
      currentQuestion++;
      if (currentQuestion < quizData.length) {
        showQuestion();
      } else {
        endQuiz();
      }
    }, 800);
  }

  function endQuiz() {
    quizContainer.innerHTML = `
      <h3>Quiz Completed!</h3>
      <p>Your Score: ${score} / ${quizData.length}</p>
      <button id="restartQuiz">Restart Quiz</button>
    `;

    // Save progress locally (for offline)
    localStorage.setItem("quizScore", score);

    document.getElementById("restartQuiz").addEventListener("click", startQuiz);
  }

  function viewProgress() {
    const savedScore = localStorage.getItem("quizScore");
    if (savedScore) {
      alert(`Your last saved score: ${savedScore}/${quizData.length}`);
    } else {
      alert("No quiz progress found yet!");
    }
  }
});
// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(reg => console.log('✅ Service Worker registered:', reg.scope))
      .catch(err => console.log('❌ Service Worker registration failed:', err));
  });
}
document.getElementById("viewProgress").addEventListener("click", () => {
  const score = loadProgress();
  if (score) {
    alert(`Your saved score: ${score}`);
  } else {
    alert("No saved progress yet.");
  }
});
