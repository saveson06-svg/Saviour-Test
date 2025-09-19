// === Civic Education Questions (30) ===
let questions = [
  {
    question: "Who is the current president of Nigeria?",
    options: ["Goodluck Jonathan", "Muhammadu Buhari", "Bola Tinubu", "Olusegun Obasanjo"],
    answer: "C"
  },
  {
    question: "What does the rule of law mean?",
    options: ["Government is above the law", "Law applies equally to everyone", "Leaders can ignore the law", "Judges make laws themselves"],
    answer: "B"
  },
  {
    question: "Which organ of government makes laws?",
    options: ["Executive", "Judiciary", "Legislature", "Police"],
    answer: "C"
  },
  {
    question: "The 1999 Constitution of Nigeria is a ____.",
    options: ["Unitary Constitution", "Confederal Constitution", "Federal Constitution", "Colonial Constitution"],
    answer: "C"
  },
  {
    question: "Which is NOT a civic responsibility of citizens?",
    options: ["Payment of taxes", "Obeying laws", "Voting", "Joining secret cults"],
    answer: "D"
  },
  {
    question: "What is democracy?",
    options: ["Government by one person", "Government by few people", "Government by the people", "Government by soldiers"],
    answer: "C"
  },
  {
    question: "The rights of citizens are found in which chapter of the 1999 Constitution?",
    options: ["Chapter 1", "Chapter 2", "Chapter 4", "Chapter 7"],
    answer: "C"
  },
  {
    question: "INEC is responsible for?",
    options: ["Making laws", "Conducting elections", "Maintaining roads", "Arresting criminals"],
    answer: "B"
  },
  {
    question: "The symbol of justice is?",
    options: ["A crown", "A sword", "A blindfolded woman with scale", "A book"],
    answer: "C"
  },
  {
    question: "Nigeria became independent in?",
    options: ["1957", "1960", "1963", "1970"],
    answer: "B"
  },
  {
    question: "What is the duty of the judiciary?",
    options: ["To interpret laws", "To enforce laws", "To make laws", "To punish politicians"],
    answer: "A"
  },
  {
    question: "What does FRSC stand for?",
    options: ["Federal Road Safety Corps", "Federal Railway Safety Commission", "Free Road Safety Campaign", "Federal Revenue Safety Commission"],
    answer: "A"
  },
  {
    question: "Which of these is NOT a fundamental human right?",
    options: ["Right to life", "Right to vote", "Right to own property", "Right to break laws"],
    answer: "D"
  },
  {
    question: "The Nigerian national pledge is usually recited after the ____.",
    options: ["National anthem", "Court proceedings", "Military parade", "Senate meeting"],
    answer: "A"
  },
  {
    question: "Who is the head of the local government?",
    options: ["Governor", "Chairman", "Minister", "President"],
    answer: "B"
  },
  {
    question: "What is corruption?",
    options: ["Faithfulness to duty", "Dishonest or fraudulent conduct", "Working hard for pay", "Serving the nation honestly"],
    answer: "B"
  },
  {
    question: "Which arm of government implements laws?",
    options: ["Legislature", "Judiciary", "Executive", "Civil service"],
    answer: "C"
  },
  {
    question: "Which of these is an example of pressure groups?",
    options: ["INEC", "NLC", "Senate", "Court"],
    answer: "B"
  },
  {
    question: "The highest court in Nigeria is?",
    options: ["Court of Appeal", "High Court", "Supreme Court", "Sharia Court"],
    answer: "C"
  },
  {
    question: "Public opinion means?",
    options: ["The views of the people", "Government propaganda", "Rumors from the media", "Judicial decisions"],
    answer: "A"
  },
  {
    question: "The green color in Nigeria’s flag stands for?",
    options: ["Wealth", "Peace", "Agriculture", "Oil"],
    answer: "C"
  },
  {
    question: "What is the tenure of an elected president in Nigeria?",
    options: ["3 years", "4 years", "5 years", "6 years"],
    answer: "B"
  },
  {
    question: "Who was Nigeria’s first executive president?",
    options: ["Nnamdi Azikiwe", "Olusegun Obasanjo", "Shehu Shagari", "Tafawa Balewa"],
    answer: "C"
  },
  {
    question: "Which agency fights corruption in Nigeria?",
    options: ["NDLEA", "FRSC", "EFCC", "NLC"],
    answer: "C"
  },
  {
    question: "What is the full meaning of NYSC?",
    options: ["National Youth Service Corps", "National Young Students Council", "Nigerian Youth Sports Club", "National Yearly Safety Corps"],
    answer: "A"
  },
  {
    question: "Citizenship can be acquired by?",
    options: ["Birth, Registration, Naturalization", "Buying land", "Renting house", "Paying tax"],
    answer: "A"
  },
  {
    question: "Which of these promotes national unity?",
    options: ["Tribalism", "Religious intolerance", "Corruption", "Federal character"],
    answer: "D"
  },
  {
    question: "The main duty of the police is?",
    options: ["Make laws", "Maintain law and order", "Interpret the constitution", "Conduct elections"],
    answer: "B"
  },
  {
    question: "The capital of Nigeria is?",
    options: ["Lagos", "Abuja", "Kano", "Ibadan"],
    answer: "B"
  },
  {
    question: "Which body makes bye-laws in local governments?",
    options: ["State assembly", "Councilors", "National Assembly", "Judges"],
    answer: "B"
  }
];

// === Exam Logic ===
let current = 0;
let score = 0;
let timer;
let timeLeft = 1200; // 20 minutes
let userAnswers = Array(questions.length).fill(null);

function startExam() {
  const name = document.getElementById("studentName").value;
  if (!name) return alert("Enter your name!");

  document.getElementById("welcome").innerText = "Welcome " + name + " to Saviour Test";
  document.querySelector("input").style.display = "none";
  document.querySelector("button").style.display = "none";
  document.getElementById("examArea").style.display = "block";

  showQuestion();
  startTimer();
}

function showQuestion() {
  const q = questions[current];
  let html = `<h3>${current + 1}. ${q.question}</h3>`;
  html += `
    <label><input type="radio" name="answer" value="A" ${userAnswers[current]==="A"?"checked":""}> ${q.options[0]}</label><br>
    <label><input type="radio" name="answer" value="B" ${userAnswers[current]==="B"?"checked":""}> ${q.options[1]}</label><br>
    <label><input type="radio" name="answer" value="C" ${userAnswers[current]==="C"?"checked":""}> ${q.options[2]}</label><br>
    <label><input type="radio" name="answer" value="D" ${userAnswers[current]==="D"?"checked":""}> ${q.options[3]}</label><br>
  `;
  document.getElementById("questionBox").innerHTML = html;
}

function saveAnswer() {
  const ans = document.querySelector("input[name='answer']:checked");
  if (ans) userAnswers[current] = ans.value;
}

function nextQuestion() {
  saveAnswer();
  if (current < questions.length - 1) {
    current++;
    showQuestion();
  } else {
    alert("This is the last question. Click Submit to finish.");
  }
}

function prevQuestion() {
  saveAnswer();
  if (current > 0) {
    current--;
    showQuestion();
  } else {
    alert("This is the first question.");
  }
}

function endExam() {
  saveAnswer();
  score = 0;
  for (let i = 0; i < questions.length; i++) {
    if (userAnswers[i] === questions[i].answer) score++;
  }
  document.getElementById("examArea").style.display = "none";
  document.getElementById("result").style.display = "block";
  document.getElementById("result").innerHTML = `
    <h2>Saviour Test Completed!</h2>
    <p>Your Score: ${score}/${questions.length}</p>
  `;
  clearInterval(timer);
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("time").innerText = formatTime(timeLeft);
    if (timeLeft <= 0) endExam();
  }, 1000);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? "0" + s : s}`;
}