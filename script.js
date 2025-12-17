let current = 0;
let time = 60;
let timer;

const questions = [
  {
    question: "هل التعريف التالي صحيح؟",
    definition: "البركان هو اهتزاز مفاجئ يحدث في القشرة الأرضية.",
    image: "images/volcano.jpg",
    options: ["صح", "خطأ"],
    correct: "خطأ"
  },
  {
    question: "هل التعريف التالي صحيح؟",
    definition: "الزلزال هو اهتزاز مفاجئ يحدث في القشرة الأرضية.",
    image: "images/earthquake.jpg",
    options: ["صح", "خطأ"],
    correct: "صح"
  },
  {
    question: "أحمد شعر بهزة أرضية وتشققت الطرق، ما التصرف الصحيح؟",
    definition: "",
    image: "images/safety.jpg",
    options: ["الاختباء في مكان آمن", "الوقوف والتفرج"],
    correct: "الاختباء في مكان آمن"
  },
  {
    question: "حدث بركان وظهرت غازات، ما التصرف الصحيح؟",
    definition: "",
    image: "images/safety2.jpg",
    options: ["الابتعاد واتباع التعليمات", "الاقتراب للتصوير"],
    correct: "الابتعاد واتباع التعليمات"
  },
  {
    question: "ما الأثر الذي سبّبه هذا البركان؟",
    definition: "بعد ثوران أحد البراكين، غطّى الرماد البركاني الطرق والمنازل، وأصبحت الرؤية ضعيفة.",
    image: "images/volcan.jpg",
    options: ["تلوث الهواء بالرماد البركاني", "حدوث هزة أرضية مفاجئة"],
    correct: "تلوث الهواء بالرماد البركاني"
  }
];

function loadQuestion() {
  clearInterval(timer);
  time = 60;
  document.getElementById("timer").innerText = time;
  document.getElementById("nextBtn").disabled = true;

  timer = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = time;
    if (time === 0) {
      clearInterval(timer);
      alert("⏰ انتهى الوقت، حاول مرة أخرى");
      loadQuestion();
    }
  }, 1000);

  const q = questions[current];
  document.getElementById("question").innerText = q.question;
  document.getElementById("definition").innerText = q.definition;
  document.getElementById("image").src = q.image;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.onclick = () => checkAnswer(option);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(answer) {
  if (answer === questions[current].correct) {
    const clap = document.getElementById("clap");
    clap.currentTime = 0;
    clap.play();

    setTimeout(() => {
      clap.pause();
      clap.currentTime = 0;
    }, 3000);

    alert("👏 أحسنت");
    clearInterval(timer);
    document.getElementById("nextBtn").disabled = false;
  } else {
    alert("❌ حاول مرة أخرى");
  }
}

function nextQuestion() {
  if (current < questions.length - 1) {
    current++;
    loadQuestion();
  } else {
    alert("🎉 انتهى النشاط، أحسنت!");
  }
}

loadQuestion();
