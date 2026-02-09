const questions = [
    {
        question: "Quel est le résultat de l'expression suivante ?",
        code: "x = [1, 2, 3]\ny = x\ny.append(4)\nprint(len(x))",
        options: ["3", "4", "Erreur", "None"],
        correct: 1,
        explanation: "En Python, les listes sont mutables et passées par référence. Quand on fait y = x, y et x pointent vers le même objet en mémoire. Donc modifier y modifie aussi x.",
        difficulty: "moyen"
    },
    {
        question: "Quelle est la différence entre '==' et 'is' en Python ?",
        options: [
            "'==' compare les valeurs, 'is' compare l'identité des objets",
            "'==' compare l'identité, 'is' compare les valeurs",
            "Il n'y a aucune différence",
            "'is' est plus rapide que '=='"
        ],
        correct: 0,
        explanation: "'==' vérifie l'égalité des valeurs tandis que 'is' vérifie si deux variables pointent vers le même objet en mémoire (même identité).",
        difficulty: "facile"
    },
    {
        question: "Que retourne cette fonction ?",
        code: "def mystere(n):\n    if n <= 1:\n        return n\n    return mystere(n-1) + mystere(n-2)\n\nmystere(5)",
        options: ["3", "5", "8", "13"],
        correct: 1,
        explanation: "C'est la suite de Fibonacci ! mystere(5) = mystere(4) + mystere(3) = 3 + 2 = 5. Cette fonction calcule le n-ième nombre de Fibonacci de manière récursive.",
        difficulty: "moyen"
    },
    {
        question: "Quelle méthode permet de supprimer et retourner le dernier élément d'une liste ?",
        options: ["remove()", "pop()", "delete()", "del[]"],
        correct: 1,
        explanation: "pop() supprime et retourne le dernier élément (ou l'élément à l'index spécifié). remove() supprime la première occurrence d'une valeur mais ne retourne rien.",
        difficulty: "facile"
    },
    {
        question: "Quel sera le résultat ?",
        code: "print(type(5 / 2))",
        options: ["<class 'int'>", "<class 'float'>", "<class 'number'>", "2.5"],
        correct: 1,
        explanation: "En Python 3, l'opérateur / retourne toujours un float, même si les deux opérandes sont des entiers. Pour une division entière, utilisez //.",
        difficulty: "facile"
    },
    {
        question: "Qu'affiche ce code ?",
        code: "d = {'a': 1, 'b': 2}\nprint(d.get('c', 0))",
        options: ["None", "Erreur KeyError", "0", "''"],
        correct: 2,
        explanation: "La méthode get() retourne la valeur associée à la clé si elle existe, sinon elle retourne la valeur par défaut (ici 0). C'est plus sûr que d['c'] qui lèverait une KeyError.",
        difficulty: "moyen"
    },
    {
        question: "Quelle est la complexité temporelle de l'opération 'x in list' pour une liste de n éléments ?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correct: 2,
        explanation: "Pour vérifier si un élément est dans une liste, Python doit parcourir la liste dans le pire cas, d'où O(n). Pour un set, ce serait O(1) en moyenne.",
        difficulty: "difficile"
    },
    {
        question: "Que produit ce code ?",
        code: "x = [1, 2, 3]\ny = [i * 2 for i in x if i > 1]\nprint(y)",
        options: ["[2, 4, 6]", "[4, 6]", "[2, 3]", "[1, 4, 6]"],
        correct: 1,
        explanation: "C'est une list comprehension avec condition. Elle double uniquement les éléments > 1 : 2*2=4 et 3*2=6.",
        difficulty: "moyen"
    },
    {
        question: "Quel est le résultat ?",
        code: "def func(x=[]):\n    x.append(1)\n    return x\n\nprint(func())\nprint(func())",
        options: ["[1] puis [1]", "[1] puis [1, 1]", "Erreur", "[1, 1] puis [1, 1, 1]"],
        correct: 1,
        explanation: "Piège classique ! La liste par défaut [] est créée UNE SEULE FOIS à la définition de la fonction. Les appels successifs modifient la même liste.",
        difficulty: "difficile"
    },
    {
        question: "Quelle assertion est vraie concernant les tuples ?",
        options: [
            "Les tuples sont mutables",
            "On ne peut pas itérer sur un tuple",
            "Les tuples sont plus rapides que les listes",
            "Un tuple ne peut contenir qu'un seul type de données"
        ],
        correct: 2,
        explanation: "Les tuples sont immuables et plus rapides que les listes car Python peut optimiser leur stockage. Ils sont souvent utilisés pour des données qui ne doivent pas changer.",
        difficulty: "moyen"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let selectedOption = null;

function renderQuestion() {
    const question = questions[currentQuestionIndex];
    const container = document.getElementById('quiz-container');
    
    let html = `
        <div class="question-header">
            <div class="question-number">Question ${currentQuestionIndex + 1}/${questions.length}</div>
            <div class="difficulty ${question.difficulty}">${question.difficulty}</div>
        </div>
        <div class="question-text">${question.question}</div>
    `;

    if (question.code) {
        html += `
            <div class="code-block"><code>${question.code}</code></div>
        `;
    }

    html += '<div class="options">';
    question.options.forEach((option, index) => {
        const letter = String.fromCharCode(65 + index);
        html += `
            <div class="option" onclick="selectOption(${index})">
                <div class="option-letter">${letter}</div>
                <div class="option-text">${option}</div>
            </div>
        `;
    });
    html += '</div>';

    html += `
        <div class="buttons">
            <button class="btn-primary" id="validate-btn" onclick="validateAnswer()" disabled>Valider</button>
            <button class="btn-secondary" id="next-btn" onclick="nextQuestion()" style="display: none;">Question suivante</button>
        </div>
    `;

    container.innerHTML = html;
}

function selectOption(index) {
    if (answered) return;
    
    selectedOption = index;
    
    // Remove previous selection
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selection to clicked option
    document.querySelectorAll('.option')[index].classList.add('selected');
    
    // Enable validate button
    document.getElementById('validate-btn').disabled = false;
}

function validateAnswer() {
    if (selectedOption === null || answered) return;
    
    answered = true;
    const question = questions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    const isCorrect = selectedOption === question.correct;
    
    // Show correct/incorrect
    options[selectedOption].classList.add(isCorrect ? 'correct' : 'incorrect');
    if (!isCorrect) {
        options[question.correct].classList.add('correct');
    }
    
    // Update score
    if (isCorrect) {
        score++;
    }
    
    // Show feedback
    const feedbackHtml = `
        <div class="feedback ${isCorrect ? 'correct' : 'incorrect'}">
            <div class="feedback-title">${isCorrect ? '✓ Correct !' : '✗ Incorrect'}</div>
            <div>${question.explanation}</div>
        </div>
    `;
    
    document.querySelector('.buttons').insertAdjacentHTML('beforebegin', feedbackHtml);
    
    // Hide validate button, show next button
    document.getElementById('validate-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'block';
    
    updateStats();
}

function nextQuestion() {
    answered = false;
    selectedOption = null;
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        renderQuestion();
    } else {
        showFinalScreen();
    }
}

function updateStats() {
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    document.getElementById('total-questions').textContent = questions.length;
    document.getElementById('score').textContent = score;
    
    // const rate = currentQuestionIndex > 0 ? Math.round((score / currentQuestionIndex) * 100) : 0;
    const rate = Math.round((score / (currentQuestionIndex+1)) * 100)
    document.getElementById('success-rate').textContent = rate;
}

function showFinalScreen() {
    const container = document.getElementById('quiz-container');
    const percentage = Math.round((score / questions.length) * 100);
    
    let message = '';
    if (percentage >= 80) {
        message = '🎉 Excellent ! Vous maîtrisez bien Python !';
    } else if (percentage >= 60) {
        message = '👍 Bon travail ! Continuez à vous entraîner.';
    } else if (percentage >= 40) {
        message = '💪 Pas mal, mais il y a de la marge de progression.';
    } else {
        message = '📚 Continuez à apprendre, vous progresserez !';
    }
    
    const html = `
        <div class="final-screen">
            <div class="score-circle">
                <div class="score-text">${percentage}%</div>
            </div>
            <div class="final-message">${message}</div>
            <div class="final-details">
                Vous avez obtenu <strong>${score}/${questions.length}</strong> bonnes réponses
            </div>
            <div class="buttons">
                <button class="btn-primary" onclick="restartQuiz()">Recommencer</button>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answered = false;
    selectedOption = null;
    renderQuestion();
    updateStats();
}

// Initialize
renderQuestion();