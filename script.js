const allWords = [
{ en: "waiter", uz: "ofitsiant, restoran xizmatkori", ex: "The waiter brought us the menu quickly.", hint: "Talaffuzi 'veyter' — WAIT (kutmoq): buyurtma kutib turadigan OFITSIANT." },
  { en: "issue", uz: "muammo, masala", ex: "We have a small issue with the car engine today.", hint: "Talaffuzi 'ishu' — ISHda chiqqan MUAMMO, MASALA." },
  { en: "respectful", uz: "hurmatli, odobli", ex: "Always be respectful to your teachers and parents.", hint: "RESPEKT (hurmat) so'zidan — HURMATLI, ODOBLI." },
  { en: "accommodation", uz: "turar joy, kelishuv", ex: "We booked accommodation for the weekend.", hint: "Talaffuzi 'akomodeyshn' — KOMFORTli joylashish: TURAR JOY yoki KELISHUV." },
  { en: "courage", uz: "jasorat, botirlik", ex: "She showed great courage during the fire.", hint: "Talaffuzi 'karij' — QORIi emas, QO'RQMAS bo'lib ko'rsatadigan JASORAT." },
  { en: "subscribe", uz: "obuna bo'lmoq", ex: "I subscribe to a weekly magazine.", hint: "Talaffuzi 'sabsKRAYB' — kanalga OBUNA BO'LMOQ (YouTube'dagi 'Subscribe')." },
  { en: "brave", uz: "jasur, qo'rqmas", ex: "She was brave enough to speak up.", hint: "Talaffuzi 'breyv' — BRAVO deyishga arziydigan JASUR, QO'RQMAS." },
  { en: "entitled", uz: "huquqi bor, haqli", ex: "She is entitled to a refund.", hint: "Talaffuzi 'entaytld' — TITLE (unvon/huquq) berilgani uchun HAQLI." },
  { en: "certain", uz: "ishonchli, aniq", ex: "She is certain that she will win.", hint: "Talaffuzi 'sertn' — SERTIFIKAT kabi ANIQ, ISHONCHLI." },
  { en: "process", uz: "jarayon", ex: "Learning a new language is a very long process.", hint: "O'zbekchadagi PROTSESS — ketma-ket JARAYON." },
  { en: "response", uz: "javob", ex: "I sent an email and waited for a response.", hint: "Talaffuzi 'rispons' — SPONSO'rdek tez keladigan JAVOB." },
  { en: "assure", uz: "ishonch berish, ishontirmoq", ex: "She assured him that the train would arrive on time.", hint: "Talaffuzi 'eshur' — ESHIT, men seni ISHONTIRAMAN." },
  { en: "recent", uz: "yaqinda sodir bo'lgan", ex: "I saw a recent news report on TV.", hint: "Talaffuzi 'risnt' — 'RIS' (guruch)dek yangi, YAQINDA BO'LGAN." },
  { en: "complaining", uz: "nolish, shikoyat qilish", ex: "He is always complaining about the bad weather in winter.", hint: "Talaffuzi 'kopleyning' — KOMPLEKS qilib doim SHIKOYAT QILISH." },
  { en: "guts", uz: "jasorat, botirlik", ex: "It took a lot of guts to speak in front of the crowd.", hint: "Talaffuzi 'gats' — GAZni bosib qo'rqmay yuradigan JASORAT, JUR'AT." },
  { en: "dream girl", uz: "orzu qizi", ex: "He finally met his dream girl at the party.", hint: "DREAM (tush/orzu) + GIRL (qiz) = tushdagi ORZU QIZI." },
  { en: "me club room", uz: "klub a'zolari darsdan tashqari uchrashadigan xona", ex: "We will meet in the me club room after class.", hint: "PDFdagi yozuv bo'yicha klub xonasi (aslida 'my club room'ga o'xshash)." },
  { en: "just after me", uz: "mendan keyin bir oz vaqt o'tgach", ex: "She arrived at the station just after me.", hint: "JUST (hozirgina) + AFTER ME = MENDAN SAL KEYIN." },
  { en: "crawl along", uz: "sekin siljib yurmoq", ex: "The old car had to crawl along the busy street.", hint: "KRAL (qirol) emas, probkada emaklab SEKIN SILJIB YURISH." },
  { en: "point", uz: "ko'rsatmoq", ex: "She pointed at the map on the wall.", hint: "Talaffuzi 'poynt' — barmoq bilan nuqta (POINT)ni KO'RSATMOQ." },
  { en: "count", uz: "sanash", ex: "Count the apples on the table.", hint: "Talaffuzi 'kaunt' — ACCOUNT (hisob)ni SANASH." },
  { en: "awkward", uz: "noqulay", ex: "It was an awkward silence after the joke failed.", hint: "Talaffuzi 'okvard' — OK (yaxshi) emas, juda NOQULAY holat." },
  { en: "wondering", uz: "o'ylab ko'rmoq, qiziqmoq", ex: "She was wondering what to say next.", hint: "Talaffuzi 'vandaring' — VANDAL nega shunday qildi deb QIZIQIB O'YLASH." },
  { en: "chit", uz: "qisqa norasmiy suhbat", ex: "We had a quick chit before the meeting.", hint: "Talaffuzi 'chit' — CHIT-CHAT (g'iybat/suhbat)ning qisqa QISMI." },
  { en: "hanging", uz: "vaqtni birga o'tkazmoq", ex: "We often hang out at the park after school.", hint: "Talaffuzi 'henging' — HANGOUT: do'stlar bilan birga VAQT O'TKAZISH." },
  { en: "decent", uz: "munosib, yaxshi", ex: "She got a decent job after graduation.", hint: "Talaffuzi 'disent' — DOTSENT baholaydigan MUNOSIB ish." },
  { en: "philosophy", uz: "falsafa", ex: "She is studying philosophy at university.", hint: "Talaffuzi 'filosofi' — FIL (fil) ham o'ylaydigan FALSAFA." },
  { en: "stuffy", uz: "dim, havo yetishmaydigan", ex: "The room was stuffy after the crowd left.", hint: "Talaffuzi 'stafi' — STUFF (narsa) tiqilib, HAVO QOLMAGAN DIM xona." },
  { en: "unfortunately", uz: "afsuski", ex: "Unfortunately, we missed the bus.", hint: "Talaffuzi 'anforchunatli' — FORTUNA (omad) yuz o'girganda: AFSUSKI." },
  { en: "crawl", uz: "tizzalab, qo'llar bilan harakat qilmoq", ex: "The baby began to crawl across the floor.", hint: "Talaffuzi 'krol' — chaqaloqning pol bo'ylab TIZZALAB EMAKLAB yurishi." },
  { en: "breathe", uz: "nafas olmoq", ex: "He sat down quietly and began to breathe slowly.", hint: "Talaffuzi 'briz' — BRIZ (shamol)ni yutib NAFAS OLMOQ." },
  { en: "blind", uz: "ko'rmas", ex: "The blind man uses a cane.", hint: "Talaffuzi 'blaynd' — BLIND (jaluzi) yopiqdek KO'RMAS." },
  { en: "surrounding", uz: "atrofdagi, yaqin", ex: "The surrounding trees were very tall.", hint: "Talaffuzi 'saraunding' — ROUND (aylana) qilib o'rab turgan ATROFDAGI." },
  { en: "approximately", uz: "taxminan, deyarli", ex: "The meeting will last approximately two hours.", hint: "Talaffuzi 'aproksimatli' — APPROX (taxminiy hisob) = TAXMINAN." },
  { en: "freshman", uz: "birinchi kurs talaba", ex: "The freshman attended orientation on Monday.", hint: "FRESH (yangi, pishmagan) + MAN = BIRINCHI KURS TALABA." },
  { en: "rude", uz: "adabsiz, hurmatsiz", ex: "He was rude to the new student.", hint: "Talaffuzi 'rud' — RUDApoyadek qo'pol, ADABSIZ." },
  { en: "respond", uz: "javob berish", ex: "She responded that she would come later.", hint: "Talaffuzi 'rispond' — gapga darhol JAVOB BERISH." },
  { en: "responsible", uz: "mas'ul, javobgar", ex: "She is responsible for managing the team and their daily tasks.", hint: "Talaffuzi 'risponsibl' — javob (response) beradigan MAS'UL, JAVOBGAR." },
  { en: "afterwards", uz: "keyin, so'ngra", ex: "We finished the meeting, and afterwards we went for coffee.", hint: "AFTER (keyin) + WARDS = SHUNDAN KEYIN, SO'NGRA." },
  { en: "embarrassed", uz: "uyalgan, xijolat bo'lgan", ex: "I felt so embarrassed when I dropped my books.", hint: "Talaffuzi 'imberast' — BARAKALLA emas, odam oldida XIJOLAT BO'LGAN." },
  { en: "properly", uz: "lozim darajada, to'g'ri", ex: "You must do the job properly.", hint: "Talaffuzi 'properli' — PRO (professional)dek TO'G'RI, LOZIM DARAJADA." },
  { en: "part", uz: "ajralmoq", ex: "We will part after the meeting.", hint: "Talaffuzi 'part' — yo'llar ikki PARTaga bo'linib AJRALMOQ." },
  { en: "hurry", uz: "tezlashmoq, shoshilmoq", ex: "We must hurry to catch the bus.", hint: "Talaffuzi 'hari' — HARAKATni tezlatib SHOSHILMOQ." },
  { en: "cafeteria", uz: "taom sotib yeyish joyi", ex: "Students line up for coffee in the cafeteria.", hint: "KAFEga o'xshash — ovqatlanish joyi (KAFETERIY)." },
  { en: "hurry out", uz: "tezda chiqib ketmoq", ex: "He hurried out after the meeting ended.", hint: "HURRY (shoshilmoq) + OUT (tashqariga) = TEZDA CHIQIB KETMOQ." },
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

