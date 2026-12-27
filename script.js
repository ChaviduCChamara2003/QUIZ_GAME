const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "what is the capital of France?",
    answers: [
      { text: "london", correct: false },
      { text: "berlin", correct: false },
      { text: "paris", correct: true },
      { text: "marid", correct: false },
    ],
  },
  {
    question: "what is the capital of France?",
    answers: [
      { text: "london", correct: false },
      { text: "berlin", correct: false },
      { text: "paris", correct: true },
      { text: "marid", correct: false },
    ],
  },
  {
    question: "what is the capital of France?",
    answers: [
      { text: "london", correct: false },
      { text: "berlin", correct: false },
      { text: "paris", correct: true },
      { text: "marid", correct: false },
    ],
  },
  {
    question: "what is the capital of France?",
    answers: [
      { text: "london", correct: false },
      { text: "berlin", correct: false },
      { text: "paris", correct: true },
      { text: "marid", correct: false },
    ],
  },
];

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  scoreSpan.textContent = 0;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    button.dataset.correct = answer.correct;
  });
}

function restartQuiz() {
  console.log("quiz restarted");
}
