document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");

  const questions = [
    {
      question: "Which team has won the most IPL titles as of 2025?",
      choices: ["Mumbai Indians", "Chennai Super Kings", "KKR", "RCB"],
      answer: "Mumbai Indians",
    },
    {
      question: "Who is the highest run-scorer in IPL history?",
      choices: ["Virat Kohli", "David Warner", "Rohit Sharma", "Suresh Raina"],
      answer: "Virat Kohli",
    },
    {
      question: "Which bowler has taken the most wickets in IPL?",
      choices: ["Lasith Malinga", "Dwayne Bravo", "Yuzvendra Chahal", "Ashwin"],
      answer: "Yuzvendra Chahal",
    },
    {
      question: "Who won the IPL 2024 season?",
      choices: ["CSK", "RR", "KKR", "GT"],
      answer: "KKR",
    },
    {
      question: "Which player hit six sixes in an over in IPL?",
      choices: [
        "Yuvraj Singh",
        "Rahul Tewatia",
        "Kieron Pollard",
        "Rinku Singh",
      ],
      answer: "Rinku Singh",
    },
    {
      question: "Who is known as 'Mr. IPL'?",
      choices: ["MS Dhoni", "Virat Kohli", "Suresh Raina", "Rohit Sharma"],
      answer: "Suresh Raina",
    },
    {
      question: "Which team is called 'Men in Yellow'?",
      choices: ["SRH", "CSK", "MI", "RCB"],
      answer: "CSK",
    },
    {
      question: "Who is the captain of RCB in IPL 2025?",
      choices: ["Faf du Plessis", "Virat Kohli", "Maxwell", "DK"],
      answer: "Faf du Plessis",
    },
    {
      question: "What is the full form of IPL?",
      choices: [
        "Indian Premier League",
        "International Premier League",
        "Indian Players League",
        "India Pro League",
      ],
      answer: "Indian Premier League",
    },
    {
      question: "Which team was introduced as a new franchise in IPL 2022?",
      choices: ["Gujarat Titans", "Lucknow Super Giants", "Both", "None"],
      answer: "Both",
    },
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  startBtn.addEventListener("click", startQuiz);

  nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });

  restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add("hidden");
    startQuiz();
  });

  function startQuiz() {
    startBtn.classList.add("hidden");
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    showQuestion();
  }

  function showQuestion() {
    nextBtn.classList.add("hidden");
    questionText.textContent = questions[currentQuestionIndex].question;
    choicesList.innerHTML = ""; //clear previous choices
    questions[currentQuestionIndex].choices.forEach((choice) => {
      const li = document.createElement("li");
      li.textContent = choice;
      li.addEventListener("click", () => selectAnswer(choice));
      choicesList.appendChild(li);
    });
  }

  function selectAnswer(choice) {
    const correctAnswer = questions[currentQuestionIndex].answer;
    if (choice === correctAnswer) {
      score++;
    }
    nextBtn.classList.remove("hidden");
  }

  function showResult() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.textContent = `${score} out of ${questions.length}`;
  }
});
