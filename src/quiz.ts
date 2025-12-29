// Define the Question type
type Question = {
  id: number;
  prompt: string;
  choices: string[];
  answerIndex: number; // The index (0-based) of the correct answer in the choices array
};

// Array of quiz questions
const questions: Question[] = [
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

/**
 * Checks if the user's answer is correct
 * @param question - The question object
 * @param userIndex - The index (0-based) that the user selected
 * @returns true if the answer is correct, false otherwise
 */
function gradeAnswer(question: Question, userIndex: number): boolean {
  // Compare the user's selected index with the correct answer index
  return question.answerIndex === userIndex;
}

/**
 * Formats a question for display
 * @param question - The question object to format
 * @returns A formatted string with the prompt and numbered choices
 */
function formatQuestion(question: Question): string {
  // Start with the prompt
  let formatted = question.prompt + "\n";
  
  // Add each choice with a number (1-based for user-friendly display)
  question.choices.forEach((choice, index) => {
    formatted += `${index + 1}. ${choice}\n`;
  });
  
  return formatted;
}

// Export the types and functions so they can be used in other files
export type { Question };
export { questions, gradeAnswer, formatQuestion };

