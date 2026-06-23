let storage = [];
// ---------START SCREEN------------//

document.querySelector("#start-screen").classList.remove("hidden");
document.querySelector("#question-screen").classList.add("hidden");
document.querySelector("#result-screen").classList.add("hidden");
document.querySelector("#preview-screen").classList.add("hidden");

let start_screen_btn = document.querySelector(".start-screen-btn");
start_screen_btn.addEventListener("click", () => {
  document.querySelector("#start-screen").classList.add("hidden");
  document.querySelector("#question-screen").classList.remove("hidden");
  start_timer();
});

// --------------QUESTION SCREEN--------------//

let questions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars",
  },
  {
    question: "what is standard chemical formula for water?",
    options: ["CO2", "H2O", "O2", "NaCl"],
    answer: "H2O",
  },
  {
    question: "Who painted the Mona Lisa?",
    options: [
      "Vincent van Gogh",
      "Pablo Picasso",
      "Leonardo da Vinci",
      "Claude Monet",
    ],
    answer: "Leonardo da Vinci",
  },
  {
    question: "Last state to be formed in india?",
    options: ["Telangana", "Odisha", "Jammu and Kashmir", "Ladakh"],
    answer: "Telangana",
  },
  {
    question: "which country gifted Statue of Libert to the United States?",
    options: ["United Kingdom", "Canada", "France", "Germany"],
    answer: "France",
  },
  {
    question: "Which is the largest Ocean on Earth?",
    options: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Arctic Ocean",
      "Pacific Ocean",
    ],
    answer: "Pacific Ocean",
  },
  {
    question: "Which is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Quartz", "Diamond"],
    answer: "Diamond",
  },
  {
    question: "In which year did World War II end?",
    options: ["1918", "1945", "1950", "1939"],
    answer: "1945",
  },
  {
    question: "What does the acronym 'CPU' stand for in computing?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Performance Unit",
      "Control Processing Unit",
    ],
    answer: "Central Processing Unit",
  },
  {
    question: "Which is longest river in the world?",
    options: [
      "Amazon River",
      "Nile River",
      "Yangtze River",
      "Mississippi River",
    ],
    answer: "Nile River",
  },
];

let current_index = 0;
let score = 0;
let wrong = 0;
function displayquestions() {
  if (current_index < questions.length) {
    let q = questions[current_index];

    document.querySelector(".question").innerHTML = q.question;
    let options = document.querySelector(".options");
    options.innerHTML = "";
    q.options.forEach((o, i) => {
      let li = document.createElement("li");
      li.textContent = o;
      options.appendChild(li);

      li.addEventListener("click", () => {
        storage.push({ ques: q.question, my_ans: q.options[i], ans: q.answer });
        if (q.options[i] == q.answer) {
          score++;
        }
        updatestorage();
        current_index++;
        displayquestions();
      });
    });
  } else {
    document.querySelector("#question-screen").classList.add("hidden");
    document.querySelector("#result-screen").classList.remove("hidden");
    Result();

    return;
  }
}

let timer = document.querySelector(".timer");
timer.innerHTML = "05:00";
let x = 60;
let y = 4;
displayquestions();

function start_timer() {
  let t = setInterval(() => {
    x--;
    if (x == 0) {
      x = 60;
      y--;
      if (y < 0) {
        timer.innerHTML = "00:" + "00";
      } else {
        timer.innerHTML = "0" + y + ":00";
      }
    } else {
      if (x < 10) {
        timer.innerHTML = "0" + y + ":0" + x;
      } else {
        timer.innerHTML = "0" + y + ":" + x;
      }
    }

    if (y < 0) {
      clearInterval(t);
      document.querySelector("#question-screen").classList.add("hidden");
      document.querySelector("#result-screen").classList.remove("hidden");
      Result();
      return;
    }
  }, 1000);
}

function updatestorage() {
  localStorage.setItem("storage", JSON.stringify(storage));
}

// ---------RESULT SCREEN-----------//

function Result() {
  let correct_ans = document.querySelector(".correct-answer");
  let total_ans = document.querySelector(".total-question");
  let wrong_ans = document.querySelector(".wrong-answer");

  correct_ans.textContent = score;
  total_ans.textContent = questions.length;
  wrong_ans.textContent = questions.length - score;
  document.querySelector(".result-screen-btn").addEventListener("click", () => {
    document.querySelector("#result-screen").classList.add("hidden");
    document.querySelector("#preview-screen").classList.remove("hidden");
    show_preview();
  });
}

// ----------PREVIEW SCREEN----------//

let preview_box = document.querySelector(".preview-screen-ul");
function show_preview() {
  preview_box.innerHTML = "";
  let k = 0;
  storage.forEach((q, i) => {
    k = i + 1;
    let li = document.createElement("li");
    let h2 = document.createElement("h2");
    h2.innerHTML = "Q" + k + " " + q.ques;
    li.appendChild(h2);
    let div = document.createElement("div");
    let h21 = document.createElement("div");
    h21.innerHTML = "Your Ans : " + q.my_ans;
    if (q.my_ans === q.ans) {
      h21.style.color = "green";
    } else {
      h21.style.color = "red";
    }
    li.appendChild(h21);
    let h22 = document.createElement("div");
    h22.innerHTML = "Correct Ans : " + q.ans;
    li.appendChild(h22);
    preview_box.appendChild(li);
  });

  document
    .querySelector(".preview-screen-btn")
    .addEventListener("click", () => {
      location.reload();
    });
}
