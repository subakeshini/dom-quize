// Quiz Questions Array
const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Paris", "Madrid", "Rome"],
    correct: 1
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    correct: 3
  },
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Colorful Style Sheets", "Cascading Style Sheets", "Creative Style System"],
    correct: 2
  }
];

// Select Elements
const quizContainer = document.getElementById('quiz-container');
const submitBtn = document.getElementById('submit-btn');
const resultDiv = document.getElementById('result');

// Load session progress or start from 0
let currentIndex = parseInt(sessionStorage.getItem('quizIndex')) || 0;
let score = 0;
let selectedOption = null;

// Load initial question
loadQuestion();

// Handle answer submission
submitBtn.addEventListener('click', () => {
  if (selectedOption === null) {
    alert("Please select an option!");
    return;
  }

  // Check answer
  if (selectedOption === questions[currentIndex].correct) {
    score++;
  }

  currentIndex++;
  sessionStorage.setItem('quizIndex', currentIndex);

  // End of quiz
  if (currentIndex >= questions.length) {
    showResult();
    saveScore(score);
    sessionStorage.removeItem('quizIndex');
    return;
  }

  selectedOption = null;
  loadQuestion();
});

// Load a question dynamically
function loadQuestion() {
  quizContainer.innerHTML = "";

  const q = questions[currentIndex];

  const questionEl = document.createElement('h2');
  questionEl.textContent = q.question;
  quizContainer.appendChild(questionEl);

  q.options.forEach((opt, index) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.textContent = opt;
    div.onclick = () => selectOption(div, index);
    quizContainer.appendChild(div);
  });

  resultDiv.textContent = '';
}

// Highlight selected option
function selectOption(element, index) {
  const options = document.querySelectorAll('.option');
  options.forEach(opt => opt.classList.remove('selected'));

  element.classList.add('selected');
  selectedOption = index;
}

// Show final result
function showResult() {
  quizContainer.innerHTML = '';
  submitBtn.style.display = 'none';
  resultDiv.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>Your Score: ${score} / ${questions.length}</p>
  `;
}

// Save score in localStorage
function saveScore(score) {
  let scores = JSON.parse(localStorage.getItem('quizScores')) || [];
  const timestamp = new Date().toLocaleString();
  scores.push({ score, timestamp });
  localStorage.setItem('quizScores', JSON.stringify(scores));
}
