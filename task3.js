// === QUIZ DATA ===
const questions = [
  {
    question: "Which language is used to style web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false },
      { text: "Java", correct: false }
    ]
  },
  {
    question: "Which language runs in a web browser?",
    answers: [
      { text: "Java", correct: false },
      { text: "C++", correct: false },
      { text: "JavaScript", correct: true },
      { text: "Python", correct: false }
    ]
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Mark Language", correct: false },
      { text: "Hot Mail", correct: false }
    ]
  }
];

// === QUIZ LOGIC ===
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");

let currentIndex = 0;
let score = 0;

function startQuiz() {
  currentIndex = 0;
  score = 0;
  nextBtn.innerText = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  const current = questions[currentIndex];
  questionEl.innerText = current.question;

  current.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.innerText = answer.text;
    btn.classList.add("btn");
    if (answer.correct) {
      btn.dataset.correct = "true";
    }
    btn.addEventListener("click", selectAnswer);
    answersEl.appendChild(btn);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  answersEl.innerHTML = "";
}

function selectAnswer(e) {
  const selected = e.target;
  const correct = selected.dataset.correct === "true";
  if (correct) {
    selected.classList.add("correct");
    score++;
  } else {
    selected.classList.add("wrong");
  }

  Array.from(answersEl.children).forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    }
  });

  nextBtn.style.display = "inline-block";
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  questionEl.innerText = `✅ You scored ${score} out of ${questions.length}!`;
  nextBtn.innerText = "Restart";
  nextBtn.style.display = "inline-block";

  // Replace the current event listener to restart the quiz
  nextBtn.onclick = () => {
    startQuiz();
    // Restore original click logic
    nextBtn.onclick = null;
  };
}

startQuiz();

// === JOKE API ===
async function getJoke() {
  const jokeEl = document.getElementById("joke");
  jokeEl.innerText = "Loading...";
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await res.json();
    jokeEl.innerText = `${data.setup} — ${data.punchline}`;
  } catch (err) {
    jokeEl.innerText = "Failed to load joke.";
  }
}
