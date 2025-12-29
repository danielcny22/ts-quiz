// Array of quiz questions
const questions = [
    {
        id: 1,
        prompt: "What is 2 + 2?",
        choices: ["3", "4", "5", "6"],
        answerIndex: 1, // "4" is at index 1
    },
    {
        id: 2,
        prompt: "What color is the sky on a clear day?",
        choices: ["Red", "Blue", "Green", "Yellow"],
        answerIndex: 1, // "Blue" is at index 1
    },
    {
        id: 3,
        prompt: "How many days are in a week?",
        choices: ["5", "6", "7", "8"],
        answerIndex: 2, // "7" is at index 2
    },
    {
        id: 4,
        prompt: "What is the capital of France?",
        choices: ["London", "Berlin", "Paris", "Madrid"],
        answerIndex: 2, // "Paris" is at index 2
    },
    {
        id: 5,
        prompt: "What is 5 × 3?",
        choices: ["12", "15", "18", "20"],
        answerIndex: 1, // "15" is at index 1
    },
    {
        id: 6,
        prompt: "Which planet is closest to the Sun?",
        choices: ["Venus", "Earth", "Mercury", "Mars"],
        answerIndex: 2, // "Mercury" is at index 2
    },
    {
        id: 7,
        prompt: "How many legs does a cat have?",
        choices: ["2", "3", "4", "5"],
        answerIndex: 2, // "4" is at index 2
    },
    {
        id: 8,
        prompt: "What is the largest ocean?",
        choices: ["Atlantic", "Indian", "Arctic", "Pacific"],
        answerIndex: 3, // "Pacific" is at index 3
    },
    {
        id: 9,
        prompt: "What is 10 - 4?",
        choices: ["5", "6", "7", "8"],
        answerIndex: 1, // "6" is at index 1
    },
    {
        id: 10,
        prompt: "Which season comes after winter?",
        choices: ["Spring", "Summer", "Fall", "Winter"],
        answerIndex: 0, // "Spring" is at index 0
    },
];
// State variables
let currentIndex = 0;
let score = 0;
let selectedChoiceIndex = null;
let isAnswered = false;
// Get DOM elements - throw error if any are missing
function getElementByIdOrThrow(id) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Required element with id "${id}" is missing from the DOM`);
    }
    return element;
}
// Get all required DOM elements
const progressText = getElementByIdOrThrow("progressText");
const questionText = getElementByIdOrThrow("questionText");
const choicesContainer = getElementByIdOrThrow("choicesContainer");
const feedbackText = getElementByIdOrThrow("feedbackText");
const scoreText = getElementByIdOrThrow("scoreText");
const nextBtn = getElementByIdOrThrow("nextBtn");
const restartBtn = getElementByIdOrThrow("restartBtn");
/**
 * Renders the current question and choices
 */
function renderQuestion() {
    const question = questions[currentIndex];
    // Update progress text
    progressText.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    // Update question text
    questionText.textContent = question.prompt;
    // Clear previous choices
    choicesContainer.innerHTML = "";
    // Create choice buttons
    question.choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.className = "choice-btn";
        button.textContent = `${index + 1}. ${choice}`;
        button.disabled = isAnswered; // Disable if already answered
        // Add click handler
        button.addEventListener("click", () => handleChoiceClick(index));
        choicesContainer.appendChild(button);
    });
    // Clear feedback
    feedbackText.textContent = "";
    feedbackText.className = "";
    // Update next button state
    nextBtn.disabled = !isAnswered;
    // Hide/show elements based on state
    if (currentIndex === questions.length - 1 && isAnswered) {
        nextBtn.textContent = "Show Results";
    }
    else {
        nextBtn.textContent = "Next";
    }
}
/**
 * Handles when a choice button is clicked
 */
function handleChoiceClick(choiceIndex) {
    // Prevent changing answer if already answered
    if (isAnswered) {
        return;
    }
    const question = questions[currentIndex];
    selectedChoiceIndex = choiceIndex;
    isAnswered = true;
    // Get all choice buttons
    const buttons = choicesContainer.querySelectorAll(".choice-btn");
    // Disable all buttons
    buttons.forEach(btn => {
        btn.disabled = true;
    });
    // Check if answer is correct
    const isCorrect = choiceIndex === question.answerIndex;
    // Update score if correct
    if (isCorrect) {
        score++;
    }
    // Show visual feedback on buttons
    buttons[choiceIndex].classList.add(isCorrect ? "correct" : "incorrect");
    // Highlight correct answer if user was wrong
    if (!isCorrect) {
        buttons[question.answerIndex].classList.add("correct");
    }
    // Show feedback text
    if (isCorrect) {
        feedbackText.textContent = "✓ Correct!";
        feedbackText.className = "feedback-correct";
    }
    else {
        feedbackText.textContent = "✗ Incorrect";
        feedbackText.className = "feedback-incorrect";
    }
    // Update score display
    updateScoreDisplay();
    // Enable next button
    nextBtn.disabled = false;
}
/**
 * Updates the score display
 */
function updateScoreDisplay() {
    const answeredCount = currentIndex + 1;
    scoreText.textContent = `Score: ${score}/${answeredCount}`;
}
/**
 * Moves to the next question or shows results
 */
function handleNext() {
    if (!isAnswered) {
        return; // Can't proceed without answering
    }
    // If not at the last question, move forward
    if (currentIndex < questions.length - 1) {
        currentIndex++;
        selectedChoiceIndex = null;
        isAnswered = false;
        renderQuestion();
    }
    else {
        // Show results screen
        showResults();
    }
}
/**
 * Shows the final results screen
 */
function showResults() {
    const percentage = Math.round((score / questions.length) * 100);
    // Hide question elements
    progressText.style.display = "none";
    questionText.style.display = "none";
    choicesContainer.style.display = "none";
    feedbackText.style.display = "none";
    nextBtn.style.display = "none";
    // Show results
    scoreText.innerHTML = `
    <div class="results-screen">
      <h2>Quiz Complete!</h2>
      <p>Final Score: ${score}/${questions.length}</p>
      <p>Percentage: ${percentage}%</p>
      <p>${getPerformanceMessage(percentage)}</p>
    </div>
  `;
}
/**
 * Gets a performance message based on percentage score
 */
function getPerformanceMessage(percentage) {
    if (percentage >= 90) {
        return "Excellent work! 🌟";
    }
    else if (percentage >= 70) {
        return "Good job! 👍";
    }
    else if (percentage >= 50) {
        return "Not bad! Keep practicing. 💪";
    }
    else {
        return "Keep studying! You'll get better. 📚";
    }
}
/**
 * Resets the quiz to the beginning
 */
function resetQuiz() {
    currentIndex = 0;
    score = 0;
    selectedChoiceIndex = null;
    isAnswered = false;
    // Show all elements again
    progressText.style.display = "";
    questionText.style.display = "";
    choicesContainer.style.display = "";
    feedbackText.style.display = "";
    nextBtn.style.display = "";
    // Render the first question
    renderQuestion();
}
// Wire up event listeners when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    // Initial render
    renderQuestion();
    // Next button handler
    nextBtn.addEventListener("click", handleNext);
    // Restart button handler
    restartBtn.addEventListener("click", resetQuiz);
});
