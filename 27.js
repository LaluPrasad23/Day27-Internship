 // To run code, instll the ,  ' npm install readline-sync ' , type this in the terminal.

 const readline = require("readline-sync");

let questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
    answer: "Delhi"
  },
  {
    question: "Who is known as the Father of the Nation?",
    options: ["Jawaharlal Nehru", "Sardar Patel", "Mahatma Gandhi", "Subhas Chandra Bose"],
    answer: "Mahatma Gandhi"
  },
  {
    question: "Which is the national animal of India?",
    options: ["Elephant", "Lion", "Tiger", "Leopard"],
    answer: "Tiger"
  },
  {
    question: "How many states are there in India?",
    options: ["28", "29", "30", "31"],
    answer: "28"
  },
  {
    question: "Which river is considered the holiest in India?",
    options: ["Yamuna", "Ganga", "Godavari", "Krishna"],
    answer: "Ganga"
  }
];

let score = 0;

const askQuestion = (qObj, index) => {
  console.log(`\nQ${index + 1}: ${qObj.question}`);
  qObj.options.forEach((opt, i) => {
    console.log(`${i + 1}. ${opt}`);
  });

  let userAnswer = readline.question("Your answer (1-4): ");
  let selected = qObj.options[parseInt(userAnswer) - 1];

  if (selected === qObj.answer) {
    console.log("Correct!");
    score++;
  } else {
    console.log(` Wrong! Correct answer: ${qObj.answer}`);
  }
};

for (let i = 0; i < questions.length; i++) {
  askQuestion(questions[i], i);
}

console.log(`\n Quiz Complete! Your final score: ${score} / ${questions.length}`);
