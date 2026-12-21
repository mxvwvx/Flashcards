const allWords = [
  { en: "waiter", uz: "ofitsiant", ex: "The waiter brought us the menu quickly.", hint: "wait (kutmoq) + er: buyurtmangizni kutib turadigan odam." },
  { en: "issue", uz: "muammo", ex: "We have a small issue with the car engine today.", hint: "IT'da \"issue\" — hal qilinishi kerak bo'lgan muammo." },
  { en: "respectful", uz: "odobli", ex: "Always be respectful to your teachers and parents.", hint: "respect (hurmat) + ful (to'la): hurmatga to'la." },
  { en: "accommodation", uz: "turar joy", ex: "We booked accommodation for the weekend.", hint: "Booking saytidagi \"accommodation\": mehmonxona, hostel, kvartira." },
  { en: "courage", uz: "jasorat", ex: "She showed great courage during the fire.", hint: "Cour- \"yurak\" degan ildizdan: yurakli bo'lish." },
  { en: "subscribe", uz: "obuna bo'lmoq", ex: "I subscribe to a weekly magazine.", hint: "YouTube'dagi \"Subscribe\" tugmasi: obuna bo'lish." },
  { en: "brave", uz: "jasur", ex: "She was brave enough to speak up.", hint: "\"Bravo!\" — jasur odamga aytiladigan olqish." },
  { en: "entitled", uz: "haqli", ex: "She is entitled to a refund.", hint: "title (huquq, unvon): qo'lida huquqi bor." },
  { en: "certain", uz: "aniq", ex: "She is certain that she will win.", hint: "Sertifikat: aniq tasdiqlangan narsa." },
  { en: "process", uz: "jarayon", ex: "Learning a new language is a very long process.", hint: "Protsess — o'zbekchada ham tanish: bosqichma-bosqich jarayon." },
  { en: "response", uz: "javob", ex: "I sent an email and waited for a response.", hint: "API \"response\": so'rovga qaytgan javob." },
  { en: "assure", uz: "ishontirmoq", ex: "She assured him that the train would arrive on time.", hint: "sure (aniq) so'zi ichida: birovni aniq ishontirish." },
  { en: "recent", uz: "yaqindagi", ex: "I saw a recent news report on TV.", hint: "\"Recent\" papkasi: yaqinda ochilgan fayllar." },
  { en: "complaining", uz: "shikoyat qilish", ex: "He is always complaining about the bad weather in winter.", hint: "Kitobdagi \"shikoyat va takliflar\" — complaints." },
  { en: "guts", uz: "jur'at", ex: "It took a lot of guts to speak in front of the crowd.", hint: "Guts — ichak; o'zbekchadagi \"yurak yutish\" kabi jur'at." },
  { en: "dream girl", uz: "orzudagi qiz", ex: "He finally met his dream girl at the party.", hint: "dream (orzu) + girl (qiz): so'zma-so'z orzudagi qiz." },
  { en: "me club room", uz: "klub xonasi", ex: "We will meet in the me club room after class.", hint: "my club room: o'z klubingizning xonasi." },
  { en: "just after me", uz: "mendan sal keyin", ex: "She arrived at the station just after me.", hint: "just (sal) + after (keyin) + me (men)." },
  { en: "crawl along", uz: "sekin siljimoq", ex: "The old car had to crawl along the busy street.", hint: "crawl (emaklamoq): mashina emaklagandek siljiydi." },
  { en: "point", uz: "ko'rsatmoq", ex: "She pointed at the map on the wall.", hint: "Ko'rsatkich barmoq bilan bitta nuqtaga (point) ishora." },
  { en: "count", uz: "sanash", ex: "Count the apples on the table.", hint: "Countdown: 10, 9, 8... — orqaga sanash." },
  { en: "awkward", uz: "noqulay", ex: "It was an awkward silence after the joke failed.", hint: "Ikki kishi ham qo'l berishni, ham quchoqlashishni boshlagan payt." },
  { en: "wondering", uz: "qiziqib o'ylash", ex: "She was wondering what to say next.", hint: "\"I wonder...\" — \"Qiziq...\" deb o'ylanish." },
  { en: "chit", uz: "qisqa suhbat", ex: "We had a quick chit before the meeting.", hint: "chit-chat: chat kabi qisqa gaplashuv." },
  { en: "hanging", uz: "birga vaqt o'tkazish", ex: "We often hang out at the park after school.", hint: "hang out: do'stlar bilan bemaqsad vaqt o'tkazish." },
  { en: "decent", uz: "munosib", ex: "She got a decent job after graduation.", hint: "Decent maosh: zo'r emas, lekin munosib." },
  { en: "philosophy", uz: "falsafa", ex: "She is studying philosophy at university.", hint: "philo (sevgi) + sophia (donolik): donolikni sevish." },
  { en: "stuffy", uz: "dim", ex: "The room was stuffy after the crowd left.", hint: "stuff (tiqmoq): havo tiqilib qolgandek dim." },
  { en: "unfortunately", uz: "afsuski", ex: "Unfortunately, we missed the bus.", hint: "un (emas) + fortune (omad): omad kelmadi." },
  { en: "crawl", uz: "emaklamoq", ex: "The baby began to crawl across the floor.", hint: "Suzishdagi \"krol\": qo'l-oyoq navbat bilan, emaklagandek." },
  { en: "breathe", uz: "nafas olmoq", ex: "He sat down quietly and began to breathe slowly.", hint: "breath (nafas, ot) + e: breathe (nafas olmoq, fe'l)." },
  { en: "blind", uz: "ko'rmas", ex: "The blind man uses a cane.", hint: "Blind test: ko'rmasdan sinab ko'rish." },
  { en: "surrounding", uz: "atrofdagi", ex: "The surrounding trees were very tall.", hint: "round (dumaloq): atrofni aylanib o'rab turgan." },
  { en: "approximately", uz: "taxminan", ex: "The meeting will last approximately two hours.", hint: "Matematikadagi approksimatsiya: taxminiy hisoblash." },
  { en: "freshman", uz: "1-kurs talabasi", ex: "The freshman attended orientation on Monday.", hint: "fresh (yangi) + man (odam): universitetga yangi kelgan." },
  { en: "rude", uz: "qo'pol, adabsiz", ex: "He was rude to the new student.", hint: "Hurmatni unutib keskin gapirish." },
  { en: "respond", uz: "javob bermoq", ex: "She responded that she would come later.", hint: "response — javob (ot), respond — javob bermoq (fe'l)." },
  { en: "responsible", uz: "mas'uliyatli", ex: "She is responsible for managing the team and their daily tasks.", hint: "response (javob) + ible: javob beradigan odam." },
  { en: "afterwards", uz: "keyin", ex: "We finished the meeting, and afterwards we went for coffee.", hint: "after (keyin) so'zi ichida turibdi." },
  { en: "embarrassed", uz: "xijolat", ex: "I felt so embarrassed when I dropped my books.", hint: "Yuzingiz qizarib, yerga kirib ketgudek bo'lgan payt." },
  { en: "properly", uz: "to'g'ri", ex: "You must do the job properly.", hint: "proper (to'g'ri, o'rinli) + ly: to'g'ri tarzda." },
  { en: "part", uz: "ajralmoq", ex: "We will part after the meeting.", hint: "part — qism: ajralganda har kim alohida qism bo'ladi." },
  { en: "hurry", uz: "shoshilmoq", ex: "We must hurry to catch the bus.", hint: "Hurry up! — kinolarda eng ko'p eshitiladigan \"Tez bo'l!\"." },
  { en: "cafeteria", uz: "universitet oshxonasi", ex: "Students line up for coffee in the cafeteria.", hint: "cafe so'zi ichida: o'zingiz olib yeydigan kafe." },
  { en: "hurry out", uz: "shoshib chiqmoq", ex: "He hurried out after the meeting ended.", hint: "hurry (shoshilmoq) + out (tashqariga)." },
  { en: "fair", uz: "adolatli, to'g'ri", ex: "The judge gave a fair decision.", hint: "Qoidaga mos, tarafkashliksiz." },
  { en: "jump the queue", uz: "navbatsiz o'tmoq", ex: "It is rude to jump the queue at the store.", hint: "Navbatni buzib oldinga o'tish." },
  { en: "polite", uz: "odobli, xushmuomala", ex: "Always be polite to strangers.", hint: "Iltimos va rahmat bilan muomala." },
  { en: "steal", uz: "o'g'irlamoq", ex: "Someone tried to steal his bike.", hint: "Ruxsatsiz birovning mulkini olish." },
  { en: "illegal", uz: "noqonuniy", ex: "Parking here is illegal.", hint: "Qonunga zid ish." },
  { en: "wrong", uz: "noto'g'ri, xato", ex: "You gave the wrong answer.", hint: "To'g'ri javobning aksi." },
  { en: "drop litter", uz: "axlat tashlamoq", ex: "Do not drop litter in the park.", hint: "Ko'chaga chiqindi tashlash." },
  { en: "speed", uz: "tezlikni oshirmoq", ex: "He got a ticket for speeding.", hint: "Ruxsat etilgan tezlikdan o'tish." },
  { en: "be against the law", uz: "qonunga zid bo'lmoq", ex: "Driving without a license is against the law.", hint: "Qonun taqiqlagan holat." },
  { en: "lie", uz: "yolg'on gapirmoq", ex: "It is easy to tell when he lies.", hint: "Haqiqatni yashirib aytilgan gap." },
  { en: "dishonest", uz: "insofsiz, yolg'onchi", ex: "The dishonest seller hid the defect.", hint: "Halol emas, aldaydigan." },
  { en: "criminal", uz: "jinoyatchi", ex: "The police caught the criminal.", hint: "Jinoyat sodir etgan shaxs." },
  { en: "judge", uz: "sudya, hakam", ex: "The judge listened to both sides.", hint: "Sudda qaror chiqaruvchi." },
  { en: "motive", uz: "sabab, maqsad", ex: "Police are looking for a motive.", hint: "Jinoyatni undagan ichki sabab." },
  { en: "prison", uz: "qamoqxona", ex: "He was sent to prison for five years.", hint: "Ozodlikdan mahrum qilish joyi." },
  { en: "suspect", uz: "gumonlanuvchi", ex: "The police questioned a suspect.", hint: "Hali isbotlanmagan ayblanuvchi." },
  { en: "thief", uz: "o'g'ri", ex: "A thief stole her bag at the station.", hint: "Yashirincha narsa oluvchi." },
  { en: "victim", uz: "jabrlanuvchi", ex: "The victim called the police.", hint: "Zarar ko'rgan odam." },
  { en: "witness", uz: "guvoh", ex: "A witness saw the accident.", hint: "Voqeani o'z ko'zi bilan ko'rgan odam." }
];



let savedData = JSON.parse(localStorage.getItem('flashcardProgress'));
let mistakeStats = JSON.parse(localStorage.getItem('flashcardMistakes')) || {};
let sessionHistory = JSON.parse(localStorage.getItem('flashcardHistory')) || [];
let words = (savedData && savedData.words.length === allWords.length) ? savedData.words : [...allWords];
let unknownWords = savedData ? savedData.unknownWords : [];
let index = savedData ? savedData.index : 0;
let known = savedData ? savedData.known : 0;
let unknown = savedData ? savedData.unknown : 0;
const card = document.getElementById('card');
const front = document.getElementById('word-front');
const back = document.getElementById('word-back');
const exampleText = document.getElementById('word-example');
const badgeYes = document.getElementById('badge-yes');
const badgeNo = document.getElementById('badge-no');

function saveProgress() { localStorage.setItem('flashcardProgress', JSON.stringify({ words, unknownWords, index, known, unknown })); }

function loadCard() {
    document.getElementById('known-count').innerText = known;
    document.getElementById('unknown-count').innerText = unknown;
    if (index >= words.length) {
        document.getElementById('card-area').style.display = 'none';
        document.getElementById('controls').style.display = 'none';
        document.getElementById('finish-box').style.display = 'block';
        document.getElementById('summary').innerText = `Bilaman: ${known} ta | Bilmayman: ${unknown} ta`;
        document.getElementById('retry-btn').style.display = unknownWords.length > 0 ? 'block' : 'none';
        return;
    }
    document.getElementById('card-area').style.display = 'block';
    document.getElementById('controls').style.display = 'flex';
    document.getElementById('finish-box').style.display = 'none';
    card.style.transition = 'none';
    card.style.transform = 'translateX(0) rotate(0deg)';
    card.classList.remove('flipped');
    badgeYes.style.opacity = 0;
    badgeNo.style.opacity = 0;
    front.innerText = words[index].en;
    back.innerText = words[index].uz;
    exampleText.innerText = `"${words[index].ex}"`;
    document.getElementById('progress').innerText = `${index + 1} / ${words.length}`;
    setTimeout(() => card.style.transition = 'transform 0.4s ease', 30);
    document.getElementById('ai-box').style.display = 'none';
    document.getElementById('ai-btn').style.display = 'inline-block';
}

function swipeRight() { if (index < words.length) { known++; moveCard(1); } }
function swipeLeft() {
    if (index >= words.length) return;
    unknown++;
    unknownWords.push(words[index]);
    mistakeStats[words[index].en] = (mistakeStats[words[index].en] || 0) + 1;
    localStorage.setItem('flashcardMistakes', JSON.stringify(mistakeStats));
    moveCard(-1);
}

function moveCard(dir) {
    card.style.transition = 'transform 0.3s ease';
    card.style.transform = `translateX(${dir * 400}px) rotate(${dir * 20}deg)`;
    setTimeout(() => {
        index++;
        if (index === words.length) {
            const now = new Date();
            const timeStr = `${now.getDate()}.${now.getMonth()+1} ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
            sessionHistory.unshift({ date: timeStr, known, total: words.length });
            if (sessionHistory.length > 10) sessionHistory.pop();
            localStorage.setItem('flashcardHistory', JSON.stringify(sessionHistory));
        }
        saveProgress();
        loadCard();
    }, 250);
}

function retryUnknown() { words = [...unknownWords]; reset(); }
function restartAll() { words = [...allWords]; reset(); }
function shuffleWords() { isQuizMode ? startQuiz() : (words.sort(() => Math.random() - 0.5), reset()); }
function reset() { unknownWords = []; index = 0; known = 0; unknown = 0; saveProgress(); loadCard(); }
function speakWord() { if (index < words.length) { const m = new SpeechSynthesisUtterance(words[index].en); m.lang = 'en-US'; window.speechSynthesis.speak(m); } }
let isQuizMode = false, quizQuestions = [], quizIndex = 0, quizScore = 0, canAnswer = true;

function toggleQuizMode() {
    isQuizMode = !isQuizMode;
    document.getElementById('flashcard-section').style.display = isQuizMode ? 'none' : 'flex';
    document.getElementById('quiz-section').style.display = isQuizMode ? 'flex' : 'none';
    document.getElementById('mode-btn').innerText = isQuizMode ? '🃏 Kartochka' : '📝 Test';
    isQuizMode ? startQuiz() : loadCard();
}

function startQuiz() {
    quizQuestions = [...allWords].sort(() => Math.random() - 0.5).slice(0, 10);
    quizIndex = 0; quizScore = 0;
    document.getElementById('quiz-box').style.display = 'block';
    document.getElementById('quiz-finish').style.display = 'none';
    loadQuizQuestion();
}

function loadQuizQuestion() {
    canAnswer = true;
    if (quizIndex >= quizQuestions.length) {
        document.getElementById('quiz-box').style.display = 'none';
        document.getElementById('quiz-finish').style.display = 'block';
        document.getElementById('quiz-result-text').innerText = `Siz 10 ta savoldan ${quizScore} tasiga to'g'ri javob berdingiz!`;
        return;
    }
    const q = quizQuestions[quizIndex];
    document.getElementById('quiz-progress').innerText = `Savol: ${quizIndex + 1} / ${quizQuestions.length}`;
    document.getElementById('quiz-score').innerText = quizScore;
    document.getElementById('quiz-question').innerText = q.en;
    const wrong = allWords.filter(w => w.en !== q.en).sort(() => Math.random() - 0.5).slice(0, 3).map(w => w.uz);
    const opts = [...wrong, q.uz].sort(() => Math.random() - 0.5);
    const div = document.getElementById('quiz-options');
    div.innerHTML = '';
    opts.forEach(opt => {
        const b = document.createElement('button');
        b.className = 'option-btn';
        b.innerText = opt;
        b.onclick = () => checkAnswer(b, opt === q.uz, q.uz);
        div.appendChild(b);
    });
}

function checkAnswer(btn, ok, ans) {
    if (!canAnswer) return;
    canAnswer = false;
    if (ok) { btn.classList.add('correct'); quizScore++; document.getElementById('quiz-score').innerText = quizScore; }
    else { btn.classList.add('wrong'); Array.from(document.getElementById('quiz-options').children).forEach(b => { if (b.innerText === ans) b.classList.add('correct'); }); }
    setTimeout(() => { quizIndex++; loadQuizQuestion(); }, 1000);
}

function speakQuizWord() { if (quizIndex < quizQuestions.length) { const m = new SpeechSynthesisUtterance(quizQuestions[quizIndex].en); m.lang = 'en-US'; window.speechSynthesis.speak(m); } }

function openStats() {
    const mDiv = document.getElementById('mistakes-list'), hDiv = document.getElementById('history-list');
    const sorted = Object.entries(mistakeStats).sort((a, b) => b[1] - a[1]);
    mDiv.innerHTML = sorted.length === 0 ? `<div class="empty-msg">Hali birorta ham xato qilmadingiz 👏</div>` : sorted.slice(0, 10).map(([w, c]) => `<div class="stat-row"><span><b>${w}</b></span><span class="mistake-count">${c} marta xato</span></div>`).join('');
    hDiv.innerHTML = sessionHistory.length === 0 ? `<div class="empty-msg">Hali tugallangan mashqlar yo'q</div>` : sessionHistory.map(i => `<div class="stat-row"><span>📅 ${i.date}</span><span style="color:#34d399;font-weight:bold;">✅ ${i.known} / ${i.total}</span></div>`).join('');
    document.getElementById('stats-modal').style.display = 'flex';
}

function closeStats() { document.getElementById('stats-modal').style.display = 'none'; }
function clearAllStats() { mistakeStats = {}; sessionHistory = []; localStorage.removeItem('flashcardMistakes'); localStorage.removeItem('flashcardHistory'); openStats(); }

let startX = 0, currentX = 0, dragging = false;
card.addEventListener('pointerdown', e => { if (index < words.length) { startX = e.clientX; dragging = true; card.style.transition = 'none'; } });
window.addEventListener('pointermove', e => {
    if (!dragging) return;
    currentX = e.clientX - startX;
    card.style.transform = `translateX(${currentX}px) rotate(${currentX * 0.05}deg)`;
    badgeYes.style.opacity = currentX > 30 ? Math.min(currentX / 100, 1) : 0;
    badgeNo.style.opacity = currentX < -30 ? Math.min(Math.abs(currentX) / 100, 1) : 0;
});
window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    if (Math.abs(currentX) < 10) { card.style.transition = 'transform 0.4s ease'; card.style.transform = ''; card.classList.toggle('flipped'); }
    else if (currentX > 90) swipeRight();
    else if (currentX < -90) swipeLeft();
    else { card.style.transition = 'transform 0.3s ease'; card.style.transform = 'translateX(0) rotate(0deg)'; badgeYes.style.opacity = 0; badgeNo.style.opacity = 0; }
    currentX = 0;
});
loadCard();

function getMnemonic(e) {
    if (e) e.stopPropagation();
    const box = document.getElementById('ai-box');
    const btn = document.getElementById('ai-btn');
    const found = allWords.find(item => item.en === words[index].en);
    box.style.display = 'block';
    box.innerText = "💡 " + (found && found.hint ? found.hint : "Assotsiatsiya topilmadi.");
    btn.style.display = 'none';
}

