let burger=document.querySelector('.burger');
let navbar=document.querySelector('.navbar');
let rightNav=document.querySelector('.rightNav');
let navList=document.querySelector('.navList');

burger.addEventListener('click',()=>{
navList.classList.toggle('v-class-resp');
rightNav.classList.toggle('v-class-resp');
navbar.classList.toggle('h-nav-resp');
})

// Interactive Quiz System for Educational Website

class EducationalQuiz {
    constructor() {
        // Quiz questions
        this.questions = [
            {
                id: 1,
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Hyper Transfer Markup Language",
                    "Home Tool Markup Language"
                ],
                correctAnswer: 0,
                explanation: "HTML stands for Hyper Text Markup Language. It's the standard language for creating web pages and describes the structure of a webpage."
            },
            {
                id: 2,
                question: "Which CSS property controls text size?",
                options: [
                    "text-style",
                    "font-size",
                    "text-size",
                    "font-style"
                ],
                correctAnswer: 1,
                explanation: "The 'font-size' property is used in CSS to control the size of text. It can be set using pixels, ems, rems, or percentages."
            },
            {
                id: 3,
                question: "In JavaScript, which keyword is used to declare a variable?",
                options: [
                    "var",
                    "let",
                    "const",
                    "All of the above"
                ],
                correctAnswer: 3,
                explanation: "JavaScript provides three keywords for declaring variables: var (older), let (block-scoped), and const (constant, cannot be reassigned)."
            },
            {
                id: 4,
                question: "What does the 'C' in CSS stand for?",
                options: [
                    "Computer",
                    "Cascading",
                    "Creative",
                    "Coded"
                ],
                correctAnswer: 1,
                explanation: "CSS stands for Cascading Style Sheets. 'Cascading' refers to how styles are applied based on priority rules when multiple styles conflict."
            },
            {
                id: 5,
                question: "Which HTML tag is used to create a hyperlink?",
                options: [
                    "<link>",
                    "<a>",
                    "<href>",
                    "<hyperlink>"
                ],
                correctAnswer: 1,
                explanation: "The <a> tag (anchor tag) is used to create hyperlinks in HTML. The 'href' attribute specifies the destination URL."
            }
        ];

        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = new Array(this.questions.length).fill(null);
        this.quizCompleted = false;

        this.initializeElements();
        this.setupEventListeners();
        this.displayQuestion();
    }

    initializeElements() {
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.submitBtn = document.getElementById('submit-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.currentQSpan = document.getElementById('current-q');
        this.scoreSpan = document.getElementById('score');
        this.finalScoreSpan = document.getElementById('final-score');
        this.resultMessage = document.getElementById('result-message');
        this.explanationText = document.getElementById('explanation-text');
        this.feedbackArea = document.getElementById('feedback-area');
        this.resultsArea = document.getElementById('results-area');
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        
        this.questionText.textContent = question.question;
        this.currentQSpan.textContent = this.currentQuestionIndex + 1;
        
        this.optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            if (this.userAnswers[this.currentQuestionIndex] === index) {
                button.classList.add('selected');
            }
            
            button.innerHTML = `
                <span class="option-label">${String.fromCharCode(65 + index)}</span>
                <span class="option-text">${option}</span>
            `;
            
            button.addEventListener('click', () => this.selectOption(index));
            this.optionsContainer.appendChild(button);
        });
        
        this.updateNavigation();
        this.feedbackArea.style.display = 'none';
    }

    selectOption(optionIndex) {
        if (this.quizCompleted) return;
        
        this.userAnswers[this.currentQuestionIndex] = optionIndex;
        
        const buttons = this.optionsContainer.querySelectorAll('.option-btn');
        buttons.forEach(btn => btn.classList.remove('selected'));
        buttons[optionIndex].classList.add('selected');
        
        this.showExplanation();
    }

    showExplanation() {
        const question = this.questions[this.currentQuestionIndex];
        this.explanationText.textContent = question.explanation;
        this.feedbackArea.style.display = 'block';
    }

    updateNavigation() {
        this.prevBtn.disabled = this.currentQuestionIndex === 0;
        
        if (this.currentQuestionIndex === this.questions.length - 1) {
            this.nextBtn.style.display = 'none';
            this.submitBtn.style.display = 'block';
        } else {
            this.nextBtn.style.display = 'block';
            this.submitBtn.style.display = 'none';
        }
        
        this.scoreSpan.textContent = this.calculateCurrentScore();
    }

    calculateCurrentScore() {
        let tempScore = 0;
        this.userAnswers.forEach((answer, index) => {
            if (answer === this.questions[index].correctAnswer) {
                tempScore++;
            }
        });
        return tempScore;
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    submitQuiz() {
        this.quizCompleted = true;
        this.score = this.calculateCurrentScore();
        
        this.finalScoreSpan.textContent = this.score;
        
        if (this.score === this.questions.length) {
            this.resultMessage.textContent = "Perfect! You're a web development expert! 🎯";
        } else if (this.score >= this.questions.length * 0.7) {
            this.resultMessage.textContent = "Great job! You have a solid understanding of web basics! 👍";
        } else if (this.score >= this.questions.length * 0.5) {
            this.resultMessage.textContent = "Good effort! Review the explanations and try again! 📚";
        } else {
            this.resultMessage.textContent = "Keep learning! Every expert was once a beginner. 💪";
        }
        
        document.querySelector('.question-area').style.display = 'none';
        document.querySelector('.quiz-controls').style.display = 'none';
        this.feedbackArea.style.display = 'none';
        this.resultsArea.style.display = 'block';
    }

    restartQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers.fill(null);
        this.quizCompleted = false;
        
        document.querySelector('.question-area').style.display = 'block';
        document.querySelector('.quiz-controls').style.display = 'flex';
        this.resultsArea.style.display = 'none';
        
        this.displayQuestion();
    }

    setupEventListeners() {
        this.prevBtn.addEventListener('click', () => this.previousQuestion());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.submitBtn.addEventListener('click', () => this.submitQuiz());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
    }
}

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', () => {
    const quiz = new EducationalQuiz();
});