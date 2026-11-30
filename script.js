
const questions = [
    {
        question: "Which language creates the structure of a web page?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: 1
    },
    {
        question: "Which language is used to style a web page?",
        options: ["HTML", "Java", "CSS", "SQL"],
        answer: 2
    },
    {
        question: "Which language adds interactivity to a website?",
        options: ["JavaScript", "CSS", "HTML", "XML"],
        answer: 0
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<img>", "<p>", "<a>", "<h1>"],
        answer: 2
    },
    {
        question: "Which CSS property changes text color?",
        options: ["font-size", "color", "background", "margin"],
        answer: 1
    },
    {
        question: "Which symbol starts a single-line comment in JavaScript?",
        options: ["<!--", "//", "**", "##"],
        answer: 1
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["define", "variable", "let", "create"],
        answer: 2
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        options: ["<h6>", "<head>", "<heading>", "<h1>"],
        answer: 3
    },
    {
        question: "Which method selects an element by its ID?",
        options: [
            "document.getElementById()",
            "document.getClass()",
            "document.getName()",
            "document.getTag()"
        ],
        answer: 0
    },
    {
        question: "Which operator checks strict equality in JavaScript?",
        options: ["=", "==", "===", "!="],
        answer: 2
    }
];

// Get HTML elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score-display");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedback = document.getElementById("feedback");
const progress = document.getElementById("progress");

const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

// Quiz state
let currentQuestion = 0;
let score = 0;
let userAnswers = Array(questions.length).fill(null);

// Start the quiz
startBtn.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = Array(questions.length).fill(null);

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

// Display the current question
function showQuestion() {
    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;
    questionElement.textContent = q.question;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.replaceChildren();
    feedback.textContent = "";
    feedback.className = "";

    // Create an option button for every answer
    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");
        button.type = "button";

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsElement.appendChild(button);
    });

    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next";

    // Restore the answer if the user returns to this question
    if (userAnswers[currentQuestion] !== null) {
        selectAnswer(userAnswers[currentQuestion]);
    }
}

// Check and record an answer
function selectAnswer(selectedIndex) {
    const q = questions[currentQuestion];

    // Prevent the same question from being answered repeatedly
    if (userAnswers[currentQuestion] !== null) {
        return;
    }

    userAnswers[currentQuestion] = selectedIndex;

    const buttons = optionsElement.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === q.answer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== q.answer) {
            button.classList.add("incorrect");
        }
    });

    if (selectedIndex === q.answer) {
        score++;
        feedback.textContent = "Correct answer!";
        feedback.className = "feedback-correct";
    } else {
        feedback.textContent =
            `Incorrect. Correct answer: ${q.options[q.answer]}`;
        feedback.className = "feedback-incorrect";
    }

    scoreDisplay.textContent = `Score: ${score}`;
}

// Move to the previous question
prevBtn.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
});

// Move forward or finish the quiz
nextBtn.addEventListener("click", () => {
    if (userAnswers[currentQuestion] === null) {
        feedback.textContent = "Please select an answer first.";
        feedback.className = "feedback-incorrect";
        return;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResults();
    }
});

// Display final results
function showResults() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    document.getElementById("final-score").textContent =
        `Your score: ${score} / ${questions.length}`;

    const percentage = (score / questions.length) * 100;
    let message;

    if (percentage >= 80) {
        message = "Excellent work!";
    } else if (percentage >= 50) {
        message = "Good effort! Keep practising.";
    } else {
        message = "Keep learning and try again!";
    }

    document.getElementById("result-message").textContent = message;
}

// Restart the quiz
restartBtn.addEventListener("click", startQuiz);
