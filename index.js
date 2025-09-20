const questions = [
  {
    question: "What is the full form of DOM?",
    answer: [
      { text: "Data Object Model", correct: false },
      { text: "Document Object Model", correct: true },
      { text: "Data Oriented Model", correct: false },
      { text: "Document Oriented Model", correct: false },
    ],
  },
  {
    question: "DOM is a part of which?",
    answer: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: false },
      { text: "JavaScript", correct: false },
      { text: "Browser API", correct: true },
    ],
  },
  {
    question: "What is the purpose of innerHTML property?",
    answer: [
      { text: "To apply CSS", correct: false },
      { text: "To change only text", correct: false },
      { text: "TO change HTML + text inside an element", correct: true },
      { text: "TO remove DOM", correct: false },
    ],
  },
  {
    question: "getAttribute('src') is mostly used for which element?",
    answer: [
      { text: "Paragraph", correct: false },
      { text: "Heading", correct: false },
      { text: "Image", correct: true },
      { text: "Button", correct: false },
    ],
  },

  {
    question: "What is the purpose of removeChild() method?",
    answer: [
      { text: "To remove CSS property", correct: false },
      { text: "TO remove a child node", correct: true },
      { text: "To delete parent node", correct: false },
      { text: "To delete entire DOM tree", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("ans-btn");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetstate();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answer.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetstate() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetstate();
  questionElement.innerHTML = `Your score ${score} out of ${questions.length}! `;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}
function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
