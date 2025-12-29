import * as readline from "readline";
import { questions, gradeAnswer, formatQuestion } from "./quiz";
import type { Question } from "./quiz";

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

/**
 * Prompts the user with a question and returns their answer
 * @param question - The question to ask
 * @returns The user's answer as a string, or null if they quit
 */
function askQuestion(question: Question): Promise<string | null> {
  return new Promise((resolve) => {
    // Display the formatted question
    console.log("\n" + formatQuestion(question));
    
    // Prompt for input
    rl.question("Your answer (1-" + question.choices.length + ", 'q' to quit, 'skip' to skip): ", (answer: string) => {
      resolve(answer.trim().toLowerCase());
    });
  });
}

/**
 * Validates user input
 * @param input - The user's input
 * @param maxChoice - The maximum valid choice number
 * @returns true if input is valid, false otherwise
 */
function isValidInput(input: string, maxChoice: number): boolean {
  // Check if input is 'q' or 'skip' (valid commands)
  if (input === "q" || input === "skip") {
    return true;
  }
  
  // Check if input is a number between 1 and maxChoice
  const num = parseInt(input, 10);
  return !isNaN(num) && num >= 1 && num <= maxChoice;
}

/**
 * Gets a performance message based on percentage score
 * @param percentage - The percentage score (0-100)
 * @returns A message based on performance
 */
function getPerformanceMessage(percentage: number): string {
  if (percentage >= 90) {
    return "Excellent work! 🌟";
  } else if (percentage >= 70) {
    return "Good job! 👍";
  } else if (percentage >= 50) {
    return "Not bad! Keep practicing. 💪";
  } else {
    return "Keep studying! You'll get better. 📚";
  }
}

/**
 * Main function to run the quiz
 */
async function runQuiz() {
  console.log("Welcome to the Quiz!");
  console.log("Answer each question by entering the number of your choice.");
  console.log("You can type 'q' to quit anytime or 'skip' to skip a question.\n");

  let score = 0;
  let answeredCount = 0; // Track how many questions were actually answered (not skipped)

  // Loop through each question
  for (const question of questions) {
    let answer: string | null = null;
    let validAnswer = false;

    // Keep prompting until we get valid input
    while (!validAnswer) {
      answer = await askQuestion(question);

      if (answer === null) {
        break;
      }

      // Validate the input
      if (isValidInput(answer, question.choices.length)) {
        validAnswer = true;
      } else {
        console.log(`Invalid input. Please enter a number between 1 and ${question.choices.length}, 'q' to quit, or 'skip' to skip.`);
      }
    }

    // Handle quit command
    if (answer === "q") {
      console.log("\nQuiz cancelled. Thanks for playing!");
      rl.close();
      return;
    }

    // Handle skip command
    if (answer === "skip") {
      console.log("Question skipped.");
      continue; // Move to next question without affecting score
    }

    // Convert 1-based user input to 0-based index for grading
    const userIndex = parseInt(answer!, 10) - 1;
    answeredCount++;

    // Check if answer is correct
    if (gradeAnswer(question, userIndex)) {
      console.log("✓ Correct!");
      score++;
    } else {
      const correctAnswer = question.choices[question.answerIndex];
      console.log(`✗ Incorrect. The correct answer is: ${correctAnswer}`);
    }
  }

  // Close readline interface
  rl.close();

  // Display final results
  console.log("\n" + "=".repeat(40));
  console.log("Quiz Complete!");
  console.log("=".repeat(40));
  console.log(`Score: ${score}/${answeredCount}`);
  
  const percentage = Math.round((score / answeredCount) * 100);
  console.log(`Percentage: ${percentage}%`);
  console.log(getPerformanceMessage(percentage));
}

// Start the quiz
runQuiz().catch((error) => {
  console.error("An error occurred:", error);
  rl.close();
  process.exit(1);
});

