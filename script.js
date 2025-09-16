// script.js - Enhanced Capital Cities Quiz with Flags

const questions = [
  { country: "France", flag: "https://flagcdn.com/w320/fr.png", options: ["Paris", "Rome", "Berlin", "Madrid"], answer: "Paris" },
  { country: "Japan", flag: "https://flagcdn.com/w320/jp.png", options: ["Tokyo", "Seoul", "Beijing", "Kyoto"], answer: "Tokyo" },
  { country: "Brazil", flag: "https://flagcdn.com/w320/br.png", options: ["Brasília", "Rio de Janeiro", "São Paulo", "Lima"], answer: "Brasília" },
  { country: "Canada", flag: "https://flagcdn.com/w320/ca.png", options: ["Ottawa", "Toronto", "Vancouver", "Montreal"], answer: "Ottawa" },
  { country: "Australia", flag: "https://flagcdn.com/w320/au.png", options: ["Canberra", "Sydney", "Melbourne", "Perth"], answer: "Canberra" }
];

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  document.getElementById('intro-section').classList.add('hidden');
  document.getElementById('quiz-section').classList.remove('hidden');
  currentQuestionIndex = 0;
  score = 0;
  loadQuestion();
}

function loadQuestion() {
  const questionData = questions[currentQuestionIndex];
  document.getElementById('question').textContent = `What is the capital of ${questionData.country}?`;

  // Set flag image
  const flagImg = document.getElementById('flag-img');
  flagImg.src = questionData.flag;
  flagImg.alt = `${questionData.country} Flag`;

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';

  questionData.options.forEach(option => {
    const btn = document.createElement('button');
    // Add a globe emoji for fun next to each option
    btn.innerHTML = `🌍 ${option}`;
    btn.className = "block w-full bg-gray-200 hover:bg-blue-300 text-gray-800 font-medium px-4 py-2 rounded-xl transition flex items-center justify-center space-x-2";
    btn.onclick = () => selectAnswer(option, btn);
    optionsDiv.appendChild(btn);
  });

  document.getElementById('next-btn').classList.add('hidden');
}

function selectAnswer(selected, button) {
  const questionData = questions[currentQuestionIndex];
  const allButtons = document.querySelectorAll('#options button');

  allButtons.forEach(btn => btn.disabled = true);

  if (selected === questionData.answer) {
    button.classList.add('bg-green-400');
    score++;
  } else {
    button.classList.add('bg-red-400');
    allButtons.forEach(btn => {
      if (btn.textContent.includes(questionData.answer)) {
        btn.classList.add('bg-green-400');
      }
    });
  }

  document.getElementById('next-btn').classList.remove('hidden');
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  document.getElementById('quiz-section').classList.add('hidden');
  document.getElementById('result-section').classList.remove('hidden');

  let resultMsg = '';
  if (score === questions.length) resultMsg = 'Excellent! 🌟';
  else if (score >= Math.floor(questions.length / 2)) resultMsg = 'Good Job! 👍';
  else resultMsg = 'Keep Practicing! 💪';

  document.getElementById('score-text').textContent = `You got ${score} out of ${questions.length} correct! ${resultMsg}`;
}

function restartQuiz() {
  document.getElementById('result-section').classList.add('hidden');
  document.getElementById('intro-section').classList.remove('hidden');
}
