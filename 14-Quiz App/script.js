const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Text Machine Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false },
            { text: "Home Text Markup Language", correct: false }
        ]
    },
    {
        question: "Which language is used for styling websites?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "JavaScript", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: [
            { text: "<!-- -->", correct: false },
            { text: "#", correct: false },
            { text: "//", correct: true },
            { text: "**", correct: false }
        ]
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: [
            { text: "var", correct: true },
            { text: "style", correct: false },
            { text: "print", correct: false },
            { text: "design", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

let currentQuestion = 0;
let score = 0;

function showQuestion() {

    let question = questions[currentQuestion];

    questionElement.innerText = question.question;

    answerButtons.innerHTML = "";

    question.answers.forEach(function(answer) {

        const button = document.createElement("button");

        button.innerText = answer.text;
        button.classList.add("answer");

        button.addEventListener("click", function() {
            selectAnswer(button, answer.correct);
        });

        answerButtons.appendChild(button);

    });

    nextButton.style.display = "none";
}

function selectAnswer(button, correct) {

    if (correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach(function(button) {
        button.disabled = true;
    });

    scoreElement.innerText = "Score: " + score;

    nextButton.style.display = "inline-block";
}

nextButton.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }

});

function showResult() {

    questionElement.innerText = "Quiz Completed! ☕";

    answerButtons.innerHTML = "";

    scoreElement.innerText = "Your Score: " + score + " / " + questions.length;

    nextButton.innerText = "Restart Quiz";
    nextButton.style.display = "inline-block";

    nextButton.onclick = function() {
        currentQuestion = 0;
        score = 0;
        scoreElement.innerText = "";
        nextButton.innerText = "Next";
        nextButton.onclick = null;
        showQuestion();
    };

}

showQuestion();
