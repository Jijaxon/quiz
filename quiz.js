const questions = [
  {
    question: 'Which is the lastest animal in the world?',
    answers: [
      {text: 'Shark', correct: false},
      {text: 'Blue whale', correct: true},
      {text: 'Elephant', correct: false},
      {text: 'Giraffe', correct: false},
    ],
  },
  {
    question:
      'Which animal is known for changing its color to blend with the environment?',
    answers: [
      {text: 'Chameleon', correct: true},
      {text: 'Gecko', correct: false},
      {text: 'Iguana', correct: false},
      {text: 'Iguana', correct: false},
    ],
  },
  {
    question: 'What is the fastest land animal?',
    answers: [
      {text: 'Cheetah', correct: true},
      {text: 'wofl', correct: false},
      {text: 'Eagle', correct: false},
      {text: 'rabbit', correct: false},
    ],
  },
  {
    question: 'How many hearts does an octopus have?',
    answers: [
      {text: '1', correct: false},
      {text: '2', correct: false},
      {text: '3', correct: true},
      {text: '5', correct: false},
    ],
  },
  {
    question: 'Which animal is known as the “Ship of the Desert”?',
    answers: [
      {text: 'fish', correct: false},
      {text: 'Horse', correct: false},
      {text: 'Horse', correct: false},
      {text: 'Camel', correct: true},
    ],
  },

  {
    question: 'Which city is the capital of France?',
    answers: [
      {text: 'Paris', correct: true},
      {text: 'London', correct: false},
      {text: 'Berlin', correct: false},
      {text: 'Rome', correct: false},
    ],
  },
  {
    question: "Which city is known as the 'Big Apple'?",
    answers: [
      {text: 'Los Angeles', correct: false},
      {text: 'New York City', correct: true},
      {text: 'Chicago', correct: false},
      {text: 'Miami', correct: false},
    ],
  },
  {
    question: 'Which city is the capital of Japan?',
    answers: [
      {text: 'Osaka', correct: false},
      {text: 'Kyoto', correct: false},
      {text: 'Tokyo', correct: true},
      {text: 'Hiroshima', correct: false},
    ],
  },
  {
    question: 'Which city is famous for the Eiffel Tower?',
    answers: [
      {text: 'Paris', correct: true},
      {text: 'Madrid', correct: false},
      {text: 'Vienna', correct: false},
      {text: 'Lisbon', correct: false},
    ],
  },
  {
    question: 'Which city is the capital of Australia?',
    answers: [
      {text: 'Sydney', correct: false},
      {text: 'Melbourne', correct: false},
      {text: 'Canberra', correct: true},
      {text: 'Perth', correct: false},
    ],
  },
  {
    question: 'Which city is known as the City of Canals?',
    answers: [
      {text: 'Venice', correct: true},
      {text: 'Amsterdam', correct: false},
      {text: 'Copenhagen', correct: false},
      {text: 'Bruges', correct: false},
    ],
  },
  {
    question: 'Which city is the capital of Canada?',
    answers: [
      {text: 'Toronto', correct: false},
      {text: 'Ottawa', correct: true},
      {text: 'Montreal', correct: false},
      {text: 'Vancouver', correct: false},
    ],
  },
  {
    question: 'Which city is famous for the Taj Mahal?',
    answers: [
      {text: 'New Delhi', correct: false},
      {text: 'Mumbai', correct: false},
      {text: 'Agra', correct: true},
      {text: 'Jaipur', correct: false},
    ],
  },
  {
    question: 'Which city is the capital of Turkey?',
    answers: [
      {text: 'Istanbul', correct: false},
      {text: 'Ankara', correct: true},
      {text: 'Izmir', correct: false},
      {text: 'Bursa', correct: false},
    ],
  },
  {
    question: "Which city is known as the 'City of Love'?",
    answers: [
      {text: 'Rome', correct: false},
      {text: 'Paris', correct: true},
      {text: 'Budapest', correct: false},
      {text: 'Barcelona', correct: false},
    ],
  },
]

const questionElement = document.getElementById('question')
const answerButtons = document.getElementById('answer-buttons')
const nextButton = document.getElementById('next-button')
const timerElement = document.getElementById('timer')

let currentQuestionIndex = 0
let score = 0
let timeLeft = 30
let timerInterval
let currentQuestion
let askedQuestions = [];

//

function startTimer() {
  timeLeft = 30
  timerElement.innerHTML = `Time: ${timeLeft}s`

  timerInterval = setInterval(() => {
    timeLeft--
    timerElement.innerHTML = `Time: ${timeLeft}s`

    if (timeLeft <= 0) {
      clearInterval(timerInterval)
      lockAnswers()
      handNextButton()
    }
  }, 1000)
}

function handNextButton() {
  // Savol indeksini oshiramiz
  currentQuestionIndex++

  // Agar hali savollar qolgan bo‘lsa
  if (currentQuestionIndex < questions.length) {
    showQuestion() // Keyingi savolni ko‘rsatamiz
  } else {
    showScore() // Savollar tugasa ballarni ko‘rsatamiz
  }
}

function getRandomQuestionIndex() {
  if (askedQuestions.length === questions.length) {
    return -1
  }

  let index;
  do {
    index = Math.floor(Math.random() * questions.length);
  } while (askedQuestions.includes(index));

  askedQuestions.push(index);
  return index;
}

function startQuiz() {
  currentQuestionIndex = 0
  score = 0
  nextButton.innerHTML = 'Next'
  showQuestion()
}

function showQuestion() {
  resetState()
  startTimer()

  const index = getRandomQuestionIndex(); // random index
  if (index === -1) {
    showScore();
    return;
  }

  currentQuestion = questions[index];
  currentQuestionIndex = index;

  console.log("index", questions[index])

  // let currentQuestionIndex = questions[getRandomQuestionIndex()]
  let questionNo = currentQuestionIndex + 1
  questionElement.innerHTML = currentQuestion.question

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement('button')
    button.innerHTML = answer.text
    button.classList.add('btn')
    answerButtons.appendChild(button)

    if (answer.correct) {
      button.dataset.correct = answer.correct
    }

    button.addEventListener('click', selectAnswer)
  })
}

function resetState() {
  nextButton.style.display = 'none'
  clearInterval(timerInterval)
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild)
  }
}

function lockAnswers() {
  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === 'true') {
      button.classList.add('correct')
    }
    button.disabled = true
  })
}

function selectAnswer(e) {
  clearInterval(timerInterval) // Stop timer
  const selectedBtn = e.target
  const IsCorrect = selectedBtn.dataset.correct === 'true'

  if (IsCorrect) {
    selectedBtn.classList.add('correct')
    score++
  } else {
    selectedBtn.classList.add('incorrect')
  }

  lockAnswers()
  nextButton.style.display = 'block'
}

function showScore() {
  resetState()
  timerElement.innerHTML = ''
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`
  nextButton.innerHTML = 'Play Again'
  nextButton.style.display = 'block'
}

function handleNextButton() {
  currentQuestionIndex++
  if (currentQuestionIndex < questions.length) {
    showQuestion()
  } else {
    showScore()
  }
}

nextButton.addEventListener('click', () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton()
  } else {
    startQuiz()
  }
})

startQuiz()
