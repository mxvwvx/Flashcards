const allWords = [
  { en: "waxy", uz: "mum bosgan, yog‘li", ex: "My hair felt waxy after I used that cheap hair conditioner." },
  { en: "condition", uz: "konditsioner qo‘llash", ex: "You should condition your hair after washing." },
  { en: "decent", uz: "qabul qilinadigan", ex: "The dress looks very decent today." },
  { en: "moisture", uz: "namlik, nam", ex: "The plants need plenty of moisture to grow well in summer." },
  { en: "handle", uz: "chidamoq, bardosh bermoq, moslashmoq", ex: "My skin handles the cold weather very well." },
  { en: "frizzy", uz: "sochlari jingalak va tarqoq", ex: "Her hair looks a little frizzy today." },
  { en: "humidity", uz: "namlik, havo namligi", ex: "The high humidity in the summer makes me feel very tired." },
  { en: "itchy", uz: "qichishadigan, qichishayotgan", ex: "My mosquito bites are very itchy and I cannot stop scratching." },
  { en: "unless", uz: "magar, ...masa", ex: "You will be late unless you run now." },
  { en: "conditioned", uz: "o‘rganib moslashgan", ex: "My skin is conditioned to the heat." },
  { en: "frighten", uz: "qo‘rqitmoq, cho‘chitmoq", ex: "Loud noises always frighten the little baby at night." },
  { en: "assumed", uz: "faraz qilmoq, taxmin qilmoq", ex: "I assumed he would be late." },
  { en: "odd", uz: "g‘aroyib, noodatiy", ex: "That's odd, I didn't expect it." },
  { en: "absurd", uz: "bekorchi, mantiqsiz, ahmoqona", ex: "It is absurd to think that we can finish this today." },
  { en: "come up", uz: "chiqib kelmoq, yuzaga kelmoq", ex: "A problem came up during the meeting." },
  { en: "sort of", uz: "shunaqa narsa, o‘sha turdagi narsa", ex: "I like reading books and that sort of thing." },
  { en: "huge", uz: "judayam katta, ulkan", ex: "The elephant is huge and heavy." },
  { en: "would", uz: "doir, odat bo‘lgan", ex: "When we were young, we would walk to school every day." },
  { en: "used to", uz: "o‘tmishda odat bo‘lgan, hozirda yo‘q", ex: "She used to play the piano when she was a child." },
  { en: "brunch", uz: "ertalabki nonushta va tushlik o‘rtasidagi ovqat", ex: "We had brunch at the café on Sunday." },
  { en: "regular", uz: "oddiy, odatiy", ex: "I just want a regular coffee, nothing special." },
  { en: "hangry", uz: "ochlikdan asabiylashgan", ex: "He became hangry after skipping lunch." },
  { en: "slightly", uz: "biroz, sal, ozgina", ex: "I felt slightly tired after the long walk yesterday." },
  { en: "most days", uz: "ko‘p kunlari, aksariyat kunlari", ex: "I go to the gym and eat a banana most days." },
  { en: "up-to-date", uz: "eng zamonaviy", ex: "The company uses up-to-date computers for its work." },
  { en: "reaching", uz: "erishish, yetishish", ex: "Hard work is the only way of reaching your goals." },
  { en: "introduce", uz: "joriy qilmoq, kiritmoq", ex: "The company will introduce a new phone next week." },
  { en: "criticize", uz: "tanqid qilmoq", ex: "The teacher criticized his homework for many mistakes." },
  { en: "ovation", uz: "qarsaklar, olqishlar", ex: "The audience gave the singer a standing ovation at the end." },
  { en: "perform", uz: "ijro etish", ex: "The band will perform at the festival tonight." },
  { en: "music chart", uz: "xit-parad, musiqa reytingi", ex: "Their new song went straight to the top of the music charts." },
  { en: "fusion", uz: "turli uslublarni aralashtirgan musiqa", ex: "She enjoys listening to jazz fusion and rock fusion songs." },
  { en: "acoustic", uz: "akustik, tovushga oid", ex: "The large room has very good acoustic properties for music." },
  { en: "combine", uz: "birlashtirmoq, qo‘shmoq", ex: "You should combine the flour and eggs in a large bowl." },
  { en: "release", uz: "chiqarmoq", ex: "The band will release a new album next week." },
  { en: "soloist", uz: "solo ijro etuvchi, solo chaluvchi", ex: "The violinist was a brilliant soloist in the concert." },
  { en: "accomplishment", uz: "yutuq, erishilgan muvaffaqiyat", ex: "Winning the award was a great accomplishment." },
  { en: "accompany", uz: "biror narsaga qo‘shilib bo‘lish", ex: "The piano was accompanied by a violin." },
  { en: "appearance", uz: "ko‘rinish", ex: "Her appearance surprised everyone at the party." },
  { en: "performance", uz: "chiqish, tomosha", ex: "The children gave a wonderful performance at the school show." },
  { en: "audience", uz: "tomoshabinlar", ex: "The audience clapped loudly after the great show." },
  { en: "recital", uz: "musika ijrosi, yakka", ex: "She gave a piano recital last night." },
  { en: "advanced", uz: "zamonaviy, ilg‘or", ex: "The phone has advanced features." },
  { en: "concentrate", uz: "diqqatini jamlamoq", ex: "She tried to concentrate while studying." },
  { en: "equally", uz: "bir xil darajada", ex: "She likes tea and coffee equally." },
  { en: "decision", uz: "qaror", ex: "He finally made a decision to move abroad." },
  { en: "prodigy", uz: "dahobo bola", ex: "He was a music prodigy who played piano at age three." },
  { en: "developing", uz: "rivojlanayotgan", ex: "Developing countries often have fast-growing populations." },
  { en: "as a", uz: "sifatida", ex: "As a teacher, she explains clearly." },
  { en: "gifted", uz: "talantli, iqtidorli", ex: "She is a gifted musician." },
  { en: "cheering", uz: "qichqiriqlar, olqishlar, hayqiriqlar", ex: "The sound of cheering could be heard from the stadium." },
  { en: "contemporary", uz: "zamonaviy, hozirgi zamonga oid", ex: "She prefers contemporary music over classical." },
  { en: "instantly", uz: "darhol, zudlik bilan", ex: "The medicine worked instantly and my headache went away." },
  { en: "soon", uz: "ko‘p o‘tmay", ex: "Soon after the rain stopped, the sun came out again." },
  { en: "recording", uz: "yozuv, audio yozuv", ex: "She listens to old music recordings every single evening." },
  { en: "solo", uz: "mustaqil, yakka", ex: "He went on a long solo trip to the mountains." },
  { en: "concerto", uz: "konsert", ex: "The orchestra played a famous piano concerto by Mozart last night." },
  { en: "accepted", uz: "qabul qilmoq", ex: "She accepted the gift." },
  { en: "mention", uz: "eslatib o‘tish, tilga olish", ex: "He was pleased by the mention of his name." },
  { en: "porridge", uz: "bo‘rik, jo‘xori bo‘risi", ex: "She eats porridge for breakfast every day." },
  { en: "charge", uz: "quvvatlamoq, zaryadlamoq", ex: "I need to charge my phone before we leave." },
  { en: "empty", uz: "bo‘shatmoq, bo‘sh", ex: "Please empty the trash bin in the kitchen." },
  { en: "fill something with", uz: "biror narsani ... bilan to‘ldirmoq", ex: "She filled the glass with cold water." },
  { en: "load", uz: "yuklamoq, joylamoq", ex: "We helped him load the heavy boxes into the truck." },
  { en: "unload", uz: "tushirmoq, bo‘shatmoq (yukni)", ex: "The workers are unloading the goods from the ship." },
  { en: "switch on", uz: "yoqmoq (elektr jihozni)", ex: "Could you switch on the light, please?" },
  { en: "switch off", uz: "o‘chirmoq (elektr jihozni)", ex: "Don't forget to switch off the TV before going to bed." },
  { en: "turn up", uz: "balandlatmoq, ko‘tarmoq (ovozni, haroratni)", ex: "Can you turn up the volume? I can't hear the music." },
  { en: "turn down", uz: "pasaytirmoq (ovozni, haroratni)", ex: "Please turn down the radio, it is too loud." }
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
