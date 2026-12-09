const allWords = [
    { en: "consumer", uz: "isteʼmolchi", ex: "Every consumer wants high quality at a fair price." },
    { en: "awful", uz: "dahshatli, yomon", ex: "The weather was awful yesterday, so we stayed home." },
    { en: "either", uz: "yoki", ex: "You can choose either tea or coffee." },
    { en: "nowadays", uz: "hozirgi kunda, hozirda, bugungi kunda", ex: "Nowadays, almost everyone uses a smartphone." },
    { en: "range", uz: "turli-tumanlik, xilma-xillik, tanlov (doira)", ex: "The shop offers a wide range of fresh fruits." },
    { en: "series over films", uz: "film oʻrniga serial tomosha qilish", ex: "Many young people prefer watching series over films." },
    { en: "improve", uz: "yaxshilanmoq, yaxshilamoq", ex: "Reading books every day will improve your English." },
    { en: "entertainment", uz: "koʻngil ochish, hordiq (sanoati)", ex: "Cinema is a popular form of entertainment." },
    { en: "opportunity", uz: "imkoniyat", ex: "Studying abroad is a great opportunity to learn." },
    { en: "loved ones", uz: "yaqinlar, joni dilidan yaxshi koʻradigan kishilar", ex: "I always spend holidays with my loved ones." },
    { en: "catch up", uz: "koʻrishib gaplashib olmoq, hol-ahvol soʻramoq", ex: "Let's meet for coffee and catch up on old times." },
    { en: "abroad", uz: "xorijda", ex: "My brother plans to study abroad next year." },
    { en: "manage", uz: "uddalamoq, eplay olmoq", ex: "How do you manage to work and study at the same time?" },
    { en: "exist", uz: "mavjud boʻlmoq, bor boʻlmoq", ex: "Do you believe that life exists on other planets?" },
    { en: "grocery", uz: "oziq-ovqat mahsulotlari", ex: "I need to go to the grocery store to buy milk and bread." },
    { en: "con", uz: "kamchilik, salbiy tomoni", ex: "We should discuss every pro and con before deciding." },
    { en: "pro", uz: "ijobiy tomoni, foydali jihati", ex: "Living in a big city has many pros and cons." },
    { en: "in addition", uz: "bundan tashqari, qoʻshimcha ravishda", ex: "The hotel is cheap. In addition, it is very clean." },
    { en: "marking", uz: "baholash, tekshirish", ex: "The teacher spent the evening marking student essays." },
    { en: "policy", uz: "qoidalar, tartib-qoida", ex: "The school has a strict policy against using phones." },
    { en: "mostly", uz: "asosan", ex: "The audience consisted mostly of young students." },
    { en: "whisper", uz: "pichirlamoq, pichir-pichir qilmoq", ex: "She had to whisper so she wouldn't wake the baby." },
    { en: "throughout", uz: "davomida, boʻyi, mobaynida", ex: "It rained heavily throughout the entire night." },
    { en: "annoying", uz: "bezovta qiluvchi", ex: "That loud noise outside is really annoying." },
    { en: "involved", uz: "berilib ketmoq (shoʻngʻimoq), jalb qilingan", ex: "He got deeply involved in the new project." },
    { en: "distraction", uz: "chalgʻituvchi narsa, diqqatni jamlashga xalaqit beruvchi", ex: "Turn off notifications to avoid any distraction." },
    { en: "occasions", uz: "bayram, tantana, maxsus tadbir", ex: "She only wears that dress on special occasions." },
    { en: "tiny", uz: "juda kichik", ex: "A tiny bird landed on my window." },
    { en: "upright", uz: "tik, qaddini tik tutgan holda", ex: "Try to sit upright when working at your computer." },
    { en: "lie down", uz: "yonboshlab yotmoq, choʻzilmoq", ex: "I feel tired, I need to lie down for a bit." },
    { en: "downside", uz: "kamchilik, yomon tomon", ex: "The only downside of this phone is its battery life." },
    { en: "make sense", uz: "mantiqqa toʻgʻri kelmoq, tushunarli boʻlmoq", ex: "Your explanation doesn't make sense to me." },
    { en: "tend", uz: "moyil boʻlmoq, odatlanmoq", ex: "People tend to eat more when they are stressed." },
    { en: "excited", uz: "xursand, hayajonlangan, zavqlangan", ex: "The kids are very excited about the upcoming trip." },
    { en: "spectacular", uz: "ajoyib, hayratlanarli", ex: "The view from the top of the mountain was spectacular." },
    { en: "housemate", uz: "uydoshi", ex: "My housemate and I share the rent equally." },
    { en: "biopic", uz: "biografik film (mashhur shaxs hayoti haqidagi kino)", ex: "We watched an inspiring biopic about a famous scientist." },
    { en: "action", uz: "harakat, jangari (janr)", ex: "He loves movies full of fast cars and exciting action." },
    { en: "documentary", uz: "hujjatli film", ex: "I watched a fascinating documentary about wildlife in Africa." },
    { en: "science fiction film", uz: "ilmiy-fantastik film", ex: "Interstellar is my favorite science fiction film." },
    { en: "historical drama", uz: "tarixiy drama", ex: "The actors wore traditional clothes in the historical drama." },
    { en: "tiredness", uz: "charchoq, holsizlik", ex: "After working all day, she felt a deep sense of tiredness." },
    { en: "convenience", uz: "qulaylik, osonlik", ex: "Online shopping offers great convenience for busy people." },
    { en: "environmental", uz: "ekologik, atrof-muhitga oid", ex: "Air pollution is a serious environmental problem." },
    { en: "excellence", uz: "mukammallik, aʼlo daraja", ex: "The university is known for its academic excellence." },
    { en: "romance", uz: "romantika, ishqiy film yoki hikoya", ex: "She enjoys reading novels about love and romance." },
    { en: "responsibility", uz: "masʼuliyat, javobgarlik", ex: "Taking care of a pet is a big responsibility." },
    { en: "excitement", uz: "hayajon, zavq-shavq, quvonch", ex: "The children jumped with excitement when they saw the snow." },
    { en: "action film", uz: "jangari film", ex: "They went to the cinema to see a new action film." },
    { en: "entertainment", uz: "koʻngil ochish, hordiq", ex: "Television is a common source of home entertainment." },
    { en: "importance", uz: "ahamiyat, muhimlik", ex: "Teachers always emphasize the importance of reading." },
    { en: "appearance", uz: "tashqi koʻrinish, paydo boʻlish", ex: "You shouldn't judge people only by their appearance." }
];
let savedData = JSON.parse(localStorage.getItem('flashcardProgress'));
let mistakeStats = JSON.parse(localStorage.getItem('flashcardMistakes')) || {};
let sessionHistory = JSON.parse(localStorage.getItem('flashcardHistory')) || [];
let words = savedData ? savedData.words : [...allWords];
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

function saveProgress() {
    localStorage.setItem('flashcardProgress', JSON.stringify({ words, unknownWords, index, known, unknown }));
}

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
function speakWord() { if (index < words.length) { speechSynthesis.cancel(); const m = new SpeechSynthesisUtterance(words[index].en); m.lang = 'en-US'; speechSynthesis.speak(m); } }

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

function speakQuizWord() { if (quizIndex < quizQuestions.length) { speechSynthesis.cancel(); const m = new SpeechSynthesisUtterance(quizQuestions[quizIndex].en); m.lang = 'en-US'; speechSynthesis.speak(m); } }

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
function speakWord() {
    if (index >= words.length) return;
    const msg = new SpeechSynthesisUtterance(words[index].en);
    msg.lang = 'en-US';
    window.speechSynthesis.speak(msg);
}

function speakQuizWord() {
    if (quizIndex >= quizQuestions.length) return;
    const msg = new SpeechSynthesisUtterance(quizQuestions[quizIndex].en);
    msg.lang = 'en-US';
    window.speechSynthesis.speak(msg);
}
