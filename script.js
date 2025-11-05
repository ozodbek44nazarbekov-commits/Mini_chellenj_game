// === MINI CHALLENGE LAR RO‘YXATI ===
const challenges = [
  "10 daqiqa yugurish 🏃‍♂️",
  "Kitobdan 2 sahifa o‘qish 📖",
  "5 daqiqa meditatsiya 🧘‍♀️",
  "Telefonni 30 daqiqa ishlatmaslik 📵",
  "Uyda 15 ta push-up qilish 💪",
  "1 litr suv ichish 💧",
  "Bugun minnatdor bo‘lgan 3 narsani yozing ✍️",
  "Yangi musiqa tinglang 🎵",
  "Tabiatga chiqib 5 daqiqa sayr qiling 🌳",
  "Oila a’zolaringizdan biriga iliq so‘z ayting ❤️",
  "Biror yangi narsa o‘rganing 🧠",
  "Kunlik maqsadingizni yozing 🎯",
  "1 daqiqa chuqur nafas oling 🌬️",
  "Ijobiy fikr bilan kunni boshlang ☀️",
  "5 daqiqa yoga mashqi qiling 🧘‍♂️",
  "Bugun kimnidir kuldiring 😄",
  "Yangi retsept sinab ko‘ring 🍳",
  "Ko‘zingizni 5 daqiqa dam oldiring 👀",
  "Motivatsion video ko‘ring 🎬",
  "10 ta squats yoki star jump qiling 🏋️",
  "5 daqiqa chizish bilan shug‘ullaning 🎨",
  "Bugun biror kishiga yordam bering 🤝",
  "Telefonni 1 soat ishlatmaslikka harakat qiling ⏳",
  "Kunlik rejani yozing 🗓️",
  "1 ta yangi inglizcha so‘z o‘rganing 🇬🇧",
  "Tabiatda rasmga tushiring 📸",
  "5 daqiqa sukut saqlang va tinchlaning 😌",
  "Biror narsani tartibga keltiring 🧺",
  "Ijobiy kundalik yozing 📔",
  "Sog‘lom nonushta tayyorlang 🥣",
  "Yangi malaka haqida video ko‘ring 📺",
  "5 daqiqa cho‘zilish mashqi 🧍‍♀️",
  "Biror kishiga minnatdorchilik bildiring 🙏",
  "10 daqiqa o‘zingiz uchun vaqt ajrating ⏰",
  "Yangi musiqa janrini tinglang 🎶",
  "Yangi retsept sinab ko‘ring 🍝",
  "Do‘stingizga xabar yozing 💌",
  "5 daqiqa tabiatni kuzating 🌿",
  "Biror narsani chizing 🖌️",
  "Yangi fakt o‘rganing 📚",
  "Biror narsani biling: tarix, texnologiya yoki tabiat 🧩",
  "Yangi ilova o‘rganing 📱",
  "1 daqiqa ichida 10 ta chuqur nafas oling 🌬️",
  "10 daqiqa meditatsiya 🧘",
  "Yangi film tomosha qiling 🎥",
  "Bugun ijobiy fikrda bo‘ling 🌞",
  "1 daqiqa kuling 😂",
  "10 daqiqa shunchaki dam oling 😴",
  "Kunlik affirmatsiya yozing ✨",
  "Yangi sport mashqi sinab ko‘ring 🤸‍♀️",
  "Kichik ijobiy odat yarating 💡",
  "Biror kishiga yordam bering 💕",
  "10 daqiqa offline bo‘ling 🌐❌",
  "Sizni ilhomlantirgan odam haqida o‘ylang 🧡",
  "Yangi motivatsion so‘z toping 🔥",
  "O‘zingizga sovg‘a qiling 🎁",
  "Bugungi kun uchun rahmat ayting 🙌",
  "10 daqiqa o‘zingizni tahlil qiling 🪞",
  "5 daqiqa vizualizatsiya mashqi qiling 🎯",
  "10 daqiqa yangi bilim o‘rganing 🧑‍💻",
  "Biror kichik yaxshi ish bajaring 💫",
  "5 daqiqa sevimli musiqa bilan raqs tushing 💃",
  "Bugun yangi odam bilan gaplashing 👋",
  "Yangi podcast tinglang 🎧",
  "1 ta yangi narsani o‘ylab toping 💭",
  "O‘zingizni maqtang 💬",
  "Bugungi eng yaxshi ongingizni yozing 🪶",
  "Sevimli ovqatingizni tayyorlang 🍲",
  "10 daqiqa sport bilan shug‘ullaning 🏃‍♀️",
  "O‘zingizga ijobiy gap ayting 🩵",
  "Yangi plan tuzing 📘",
  "Kun davomida kamida 5 daqiqa jim turing 🕊️",
  "Yangi o‘yin o‘ynang 🎮",
  "Biror rasm chizing yoki bo‘yab chiqing 🖍️",
  "Do‘stingiz bilan kichik challenge qiling ⚡",
  "Yangi film yoki serial boshlang 🍿",
  "Motivatsion so‘z yozib devorga iling 🧾",
  "1 ta yangi odatni boshlab ko‘ring 📅",
  "O‘zingizni rag‘batlantiring 🍫",
  "Bugungi muvaffaqiyatingizni yozing 🏆",
  "1 ta foydali video tomosha qiling 📺",
  "10 daqiqa dam olishni unutmang 😌",
  "Biror kishiga yaxshi so‘z yozing 💌",
  "Kichik maqsadni qo‘ying 🎯",
  "Yangi joyni Google Earth’da ko‘ring 🌍",
  "Do‘stingiz bilan yaxshi xotirani eslang 💬",
  "O‘zingizga 3 ta maqtov yozing 🥰",
  "Bugun tabassum qiling va energiya bering 😊",
  "Yangi texnika yoki dastur o‘rganing 💻",
  "Ijobiy fikrlar yozing 💭",
  "O‘zingizni yaxshi his qiladigan narsa qiling 🌈",
  "Bugun kimnidir ilhomlantiring 🌟"
];

// === ELEMENTLAR ===
const challengeText = document.getElementById("challenge-text");
const newChallengeBtn = document.getElementById("new-challenge");
const scoreDisplay = document.getElementById("score");

let completed = 0;

// === TASODIFIY CHALLENGE ===
newChallengeBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * challenges.length);
  const randomChallenge = challenges[randomIndex];

  challengeText.textContent = randomChallenge;
  challengeText.classList.remove("show");
  void challengeText.offsetWidth; // animatsiyani qayta ishga tushirish uchun
  challengeText.classList.add("show");

  completed++;
  scoreDisplay.textContent = `Tugatganlar: ${completed}`;

  createConfetti();
});

// === KONFETTI EFFEKTI ===
function createConfetti() {
  for (let i = 0; i < 25; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
    confetti.style.width = `${Math.random() * 8 + 4}px`;
    confetti.style.height = confetti.style.width;
    confetti.style.animationDuration = `${Math.random() * 1 + 1.5}s`;
    document.querySelector(".container").appendChild(confetti);
    setTimeout(() => confetti.remove(), 2000);
  }
}

// === SAQLAB QO‘YISH (ixtiyoriy) ===
// LocalStorage yordamida foydalanuvchi qancha challenge tugatganini saqlash
window.addEventListener("load", () => {
  const saved = localStorage.getItem("completedCount");
  if (saved) {
    completed = parseInt(saved);
    scoreDisplay.textContent = `Tugatganlar: ${completed}`;
  }
});

window.addEventListener("beforeunload", () => {
  localStorage.setItem("completedCount", completed);
});
