
const startButton = document.getElementById("startButton");
const cakeScreen = document.getElementById("cakeScreen");
const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const quizEndScreen = document.getElementById("quizEndScreen");
const memoriesScreen = document.getElementById("memoriesScreen");
const memoriesButton = document.getElementById("memoriesButton");
const questionProgress = document.getElementById("questionProgress");
const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const nextButton = document.getElementById("nextButton");
const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.getElementById("envelope");
const openLetterButton = document.getElementById("openLetterButton");
const finalLetter = document.getElementById("finalLetter");
const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicVolume = document.getElementById("musicVolume");

const questions = [
    {
        title: "Question 1 – Our First Meeting",
        question: "Where did we first meet, and what was the exact date we officially met in person?",
        answers: [
            "Tinder – 29 June 2026; in person – 17 July 2026",
            "Tinder – 19 June 2026; in person – 7 July 2026",
            "Tinder – 19 June 2026; in person – 27 July 2026",
            "Tinder – 19 June 2026; in person – 17 July 2026"
        ],
        correct: 0
    },
    {
        title: "Question 2 – The Beginning of Love",
        question: "Had you already fallen for me that day?",
        answers: [
            "Yes",
            "No",
            "Big yes",
            "Big no?"
        ],
        correct: 2
    },
    {
        title: "Question 3 – Why Me?",
        question: "Why did you choose me?",
        answers: [
            "Because I don't rush to meet in person",
            "Because I am handsome",
            "Because I am rich",
            "Because we have great chemistry"
        ],
        correct: 0
    },
    {
        title: "Question 4 – A Little Teasing",
        question: "When will we share another special moment together?",
        answers: [
            "Tomorrow",
            "The next day",
            "The next time we meet in person",
            "In a couple of days"
        ],
        correct: 2
    },
    {
        title: "Question 5 – Our Future",
        question: "After these six months, do you think we can stay together for a long, long time?",
        answers: [
            "Yes",
            "No",
            "Big yes",
            "Big no"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
startButton.addEventListener("click", function () {
    backgroundMusic.play()
        .then(function () {
            musicToggle.textContent = "♫ Music: ON";
        })
        .catch(function (error) {
            console.log("Music playback failed:", error);
        });

    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
});



function showQuestion() {
    const question = questions[currentQuestion];

    selectedAnswer = null;

    questionProgress.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    questionTitle.textContent = question.title;
    questionText.textContent = question.question;

    answerOptions.innerHTML = "";

    nextButton.disabled = true;

    question.answers.forEach(function (answer, index) {
        const button = document.createElement("button");

        button.textContent =
            String.fromCharCode(65 + index) + ". " + answer;

        button.classList.add("answer-option");

        button.addEventListener("click", function () {
            selectAnswer(index);
        });

        answerOptions.appendChild(button);
    });

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Finish ♡"
            : "Next ♡";
}

function selectAnswer(index) {
    selectedAnswer = index;

    const buttons = answerOptions.querySelectorAll("button");

    buttons.forEach(function (button, buttonIndex) {
        button.classList.toggle(
            "selected",
            buttonIndex === index
        );
    });

    nextButton.disabled = false;
}

nextButton.addEventListener("click", function () {
    if (selectedAnswer === null) return;

    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
  } else {
    quizScreen.classList.add("hidden");
    quizEndScreen.classList.add("hidden");
    cakeScreen.classList.remove("hidden");

    startCakeReveal();
}
function startCakeReveal() {
    const countdown = document.getElementById("countdown");
    const cakeContent = document.getElementById("cakeRevealContent");

    let number = 3;

    countdown.textContent = number;

    const timer = setInterval(function () {
        number--;

        if (number > 0) {
            countdown.textContent = number;
        } else {
            clearInterval(timer);

            countdown.classList.add("hidden");
            cakeContent.classList.remove("hidden");
        }
    }, 1000);
}
memoriesButton.addEventListener("click", function () {
    cakeScreen.classList.add("hidden");
    memoriesScreen.classList.remove("hidden");
});
});
memoriesScreen.addEventListener("click", function (event) {
    if (event.target.id === "goToEnvelopeButton") {
        memoriesScreen.classList.add("hidden");
        envelopeScreen.classList.remove("hidden");
    }
});

openLetterButton.addEventListener("click", function () {
    envelope.classList.add("open");

    setTimeout(function () {
        finalLetter.classList.remove("hidden");
        openLetterButton.classList.add("hidden");
    }, 900);
});
// Set initial volume
backgroundMusic.volume = 0.5;

// Toggle music
musicToggle.addEventListener("click", function () {
    if (backgroundMusic.paused) {
        backgroundMusic.play()
            .then(function () {
                musicToggle.textContent = "♫ Music: ON";
            })
            .catch(function (error) {
                console.log("Music playback failed:", error);
            });
    } else {
        backgroundMusic.pause();
        musicToggle.textContent = "♫ Music: OFF";
    }
});

// Volume control
musicVolume.addEventListener("input", function () {
    backgroundMusic.volume = Number(musicVolume.value);
});