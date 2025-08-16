
const quizData = [
    {
        question: "¿Cuál es el sinónimo de la palabra 'efímero'?",
        options: ["Duradero", "Pasajero", "Eterno", "Perdurable"],
        answer: 1
    },
    {
        question: "Elija la opción que completa correctamente: 'El éxito no depende de la suerte, sino de la _____'.",
        options: ["casualidad", "disciplina", "pereza", "improvisación"],
        answer: 1
    },
    {
        question: "¿Cuál es el antónimo de 'benevolente'?",
        options: ["Bondadoso", "Cruel", "Generoso", "Afable"],
        answer: 1
    },
    {
        question: "¿Qué palabra está correctamente escrita?",
        options: ["Inrradiar", "Irradiar", "Iradiar", "Inradiar"],
        answer: 1
    },
    {
        question: "Complete la analogía: 'Pájaro es a volar como pez es a ____'.",
        options: ["Caminar", "Saltar", "Nadar", "Volar"],
        answer: 2
    }
];

let currentQuestion = 0;
let selectedOption = null;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');

function loadQuestion() {
    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = currentQuiz.question;
    optionsEl.innerHTML = "";
    currentQuiz.options.forEach((opt, index) => {
        const li = document.createElement('li');
        li.textContent = opt;
        li.onclick = () => selectOption(index, li);
        optionsEl.appendChild(li);
    });
    nextBtn.disabled = true;
}

function selectOption(index, element) {
    selectedOption = index;
    const options = optionsEl.querySelectorAll('li');
    options.forEach(li => li.style.background = '#f1f1f1');
    element.style.background = '#c8e6c9';
    nextBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
    if (selectedOption === quizData[currentQuestion].answer) {
        alert('¡Correcto!');
    } else {
        alert('Incorrecto. La respuesta era: ' + quizData[currentQuestion].options[quizData[currentQuestion].answer]);
    }
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        questionEl.textContent = "¡Has completado el quiz!";
        optionsEl.innerHTML = "";
        nextBtn.style.display = 'none';
    }
});

loadQuestion();
