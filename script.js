import { quizData } from './data.js';

// State
let currentQuestionIndex = 0;
let userAnswers = {}; // Store answers by question ID
let score = 0;
let studentName = '';
let studentClass = '';

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const questionContainer = document.getElementById('question-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const finishBtn = document.getElementById('finish-btn');
const restartBtn = document.getElementById('restart-btn');
const progressFill = document.getElementById('progress-fill');
const questionCountEl = document.getElementById('question-count');

// Input Elements
const nameInput = document.getElementById('student-name');
const classInput = document.getElementById('student-class');
const inputError = document.getElementById('input-error');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
prevBtn.addEventListener('click', () => navigate(-1));
nextBtn.addEventListener('click', () => navigate(1));
finishBtn.addEventListener('click', finishQuiz);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    const name = nameInput.value.trim();
    const className = classInput.value.trim();

    if (!name || !className) {
        inputError.classList.remove('hidden');
        return;
    }

    // Save info
    studentName = name;
    studentClass = className;
    inputError.classList.add('hidden');

    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    userAnswers = {};
    loadQuestion();
}

function loadQuestion() {
    const question = quizData[currentQuestionIndex];
    questionCountEl.textContent = `${currentQuestionIndex + 1}/${quizData.length}`;

    // Update Progress
    const progress = ((currentQuestionIndex) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;

    // Render Question
    questionContainer.innerHTML = '';

    const questionText = document.createElement('div');
    questionText.className = 'question-text';
    questionText.textContent = `${currentQuestionIndex + 1}. ${question.question}`;
    questionContainer.appendChild(questionText);

    if (question.type === 'MCQ') {
        renderMCQ(question);
    } else if (question.type === 'TF') {
        renderTF(question);
    }

    updateButtons();
}

function renderMCQ(question) {
    const optionsGrid = document.createElement('div');
    optionsGrid.className = 'options-grid';

    question.options.forEach((opt, index) => {
        const btn = document.createElement('div');
        btn.className = 'option-card';
        if (userAnswers[question.id] === index) {
            btn.classList.add('selected');
        }

        // Create label
        const label = document.createElement('div');
        label.className = 'label';
        label.textContent = String.fromCharCode(65 + index);

        // Create content safely
        const content = document.createElement('div');
        content.className = 'content';
        content.textContent = opt;

        btn.appendChild(label);
        btn.appendChild(content);

        btn.addEventListener('click', () => {
            userAnswers[question.id] = index;
            loadQuestion(); // Re-render to show selection
        });

        optionsGrid.appendChild(btn);
    });

    questionContainer.appendChild(optionsGrid);
}

function renderTF(question) {
    const tfContainer = document.createElement('div');
    tfContainer.className = 'tf-container';

    // Initialize user answer for this question if not exists
    if (!userAnswers[question.id]) {
        userAnswers[question.id] = {}; // { 0: true/false/null, 1: ... }
    }

    question.statements.forEach((stmt, index) => {
        const item = document.createElement('div');
        item.className = 'tf-item';

        const text = document.createElement('div');
        text.className = 'tf-text';
        text.textContent = stmt.text;

        const controls = document.createElement('div');
        controls.className = 'tf-controls';

        const trueBtn = document.createElement('button');
        trueBtn.className = `tf-btn true-btn ${userAnswers[question.id][index] === true ? 'selected' : ''}`;
        trueBtn.textContent = 'Đúng';
        trueBtn.addEventListener('click', () => setTFAnswer(question.id, index, true));

        const falseBtn = document.createElement('button');
        falseBtn.className = `tf-btn false-btn ${userAnswers[question.id][index] === false ? 'selected' : ''}`;
        falseBtn.textContent = 'Sai';
        falseBtn.addEventListener('click', () => setTFAnswer(question.id, index, false));

        controls.append(trueBtn, falseBtn);
        item.append(text, controls);
        tfContainer.appendChild(item);
    });

    questionContainer.appendChild(tfContainer);
}

function setTFAnswer(questionId, statementIndex, value) {
    if (!userAnswers[questionId]) userAnswers[questionId] = {};
    userAnswers[questionId][statementIndex] = value;
    loadQuestion(); // Re-render
}

function navigate(direction) {
    currentQuestionIndex += direction;
    loadQuestion();
}

function updateButtons() {
    prevBtn.classList.toggle('hidden', currentQuestionIndex === 0);
    // Hide Next button if it's the last question
    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.classList.add('hidden');
        finishBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        finishBtn.classList.add('hidden');
    }
}

function finishQuiz() {
    score = calculateScore();
    showResults();
}

function calculateScore() {
    let total = 0;
    quizData.forEach(q => {
        if (q.type === 'MCQ') {
            if (userAnswers[q.id] === q.correctIndex) {
                total += 1;
            }
        } else if (q.type === 'TF') {
            const userAns = userAnswers[q.id] || {};
            q.statements.forEach((stmt, idx) => {
                if (userAns[idx] === stmt.correct) {
                    total += 1;
                }
            });
        }
    });
    return total;
}

function calculateMaxScore() {
    let max = 0;
    quizData.forEach(q => {
        if (q.type === 'MCQ') max += 1;
        else if (q.type === 'TF') max += q.statements.length;
    });
    return max;
}

function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    const maxScore = calculateMaxScore();
    const finalScoreEl = document.getElementById('final-score');
    const totalScoreEl = document.getElementById('total-score');
    const scoreMessage = document.getElementById('score-message');
    const scoreCircle = document.getElementById('score-circle');

    finalScoreEl.textContent = score;
    totalScoreEl.textContent = `/ ${maxScore}`;

    const percentage = (score / maxScore) * 100;
    scoreCircle.style.background = `conic-gradient(var(--primary-color) ${percentage}%, rgba(0,0,0,0.05) ${percentage}%)`;

    if (percentage >= 80) scoreMessage.textContent = `Xuất sắc! Làm tốt lắm ${studentName} (${studentClass})!`;
    else if (percentage >= 50) scoreMessage.textContent = `Tạm ổn! Cố gắng hơn ${studentName} nhé!`;
    else scoreMessage.textContent = `Hãy ôn tập kỹ hơn ${studentName} nhé!`;
}

function restartQuiz() {
    resultScreen.classList.add('hidden');
    startQuiz();
}
