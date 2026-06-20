// ---------START SCREEN------------//

let start_screen_btn = document.querySelector(".start-screen-btn");
start_screen_btn.addEventListener("click", () => {
  document.querySelector("#start-screen").classList.add("hidden");
});

// --------------QUESTION SCREEN--------------//

let questions = [
  { question: "what is 2+2?", options: ["1", "2", "5", "4"], answer: "4" },
  {
    question: "what is capital of india?",
    options: ["Mumbai", "Delhi", "Kolkata", "Goa"],
    answer: "Delhi",
  },
  {
    question: "India is in which continent?",
    options: ["Africa", "Europe", "Asia", "Antartica"],
    answer: "Asia",
  },
  {
    question: "who invented Zero?",
    options: [
      "Subhash Chandra Bose",
      "Pt.Jawahar Lal Nehru",
      "Rabindra Nath Tagore",
      "Arya Bhatt",
    ],
    answer: "Arya Bhatt",
  },
  {
    question: "Last state to be formed in india?",
    options: ["Telangana", "Odisha", "Jammu and Kashmir", "Ladakh"],
    answer: "Telangana",
  },
];

let timer = document.querySelector(".timer");
timer.innerHTML = "05:00";

let x = 60;
let y = 4;
function clock() {
  let t = setInterval(() => {
    x--;
    if (x == 0) {
      x = 60;
      y--;
      if(y<0){
        timer.innerHTML="00:"+"00"
      }
      else{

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
      return
    }
  }, 1000);
}

let current_index=0
function displayquestions() {
    let q=questions[current_index]

    document.querySelector(".question").innerHTML ="";
    document.querySelector(".question").innerHTML = q.question;
    let options = document.querySelector(".options");
    options.innerHTML=""
    q.options.forEach((o)=>{
      let li= document.createElement("li");
      li.innerHTML=o
      options.appendChild(li)
    })
    
}
