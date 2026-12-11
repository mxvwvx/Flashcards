const allWords = [
 { en: "notice", uz: "payqamoq, sezmoq, ko'rib qolmoq", ex: "I noticed that the front door was wide open." },
{ en: "bald", uz: "kal, sochsiz", ex: "My grandfather is getting old and his head is bald." },
{ en: "suit", uz: "yarashmoq, mos kelmoq", ex: "Does the time of the meeting suit you?" },
{ en: "temporary", uz: "vaqtinchalik", ex: "He found a temporary job for the summer months." },
{ en: "permanent", uz: "doimiy", ex: "The tattoo is permanent and will not fade." },
{ en: "treat", uz: "xursandchilik, o'ziga beriladigan rohat, sovg'a", ex: "We had a great meal as a special treat." },
{ en: "dye", uz: "bo'yamoq (sochni)", ex: "She decided to dye her hair bright red." },
{ en: "probably", uz: "katta ehtimol bilan, balki", ex: "I will probably be home by seven o'clock this evening." },
{ en: "depend", uz: "bog'liq bo'lmoq", ex: "The trip will depend on the good weather." },
{ en: "appointment", uz: "belgilangan uchrashuv, navbat", ex: "I have an appointment with the dentist at 3 pm." },
{ en: "neat", uz: "tartibli, sarishta, ozoda", ex: "Her desk is always very clean and neat." },
{ en: "fashionable", uz: "zamonaviy, modaga mos", ex: "She always wears fashionable clothes that match current trends." },
{ en: "stylish", uz: "chiroyli, didli, uslubli", ex: "My sister always dresses stylishly for work and events." },
{ en: "matching", uz: "bir-biriga mos, uyg'un", ex: "She always chooses a bag and shoes that match each other." },
{ en: "dress up", uz: "chiroyli kiyingan holda bezanmoq, rasmiy/tantanali kiyinmoq", ex: "I dress up for special events like weddings and holidays." },
{ en: "smart casual", uz: "rasmiy va kundalik uslub oralig'idagi ozoda kiyinish", ex: "Smart casual is a great choice for a relaxed meeting or dinner." },
{ en: "old fashioned", uz: "eski uslubdagi, urfdan qolgan", ex: "He likes old fashioned coats and classic leather shoes." },
{ en: "have got something on", uz: "ustida biror kiyim bo'lmoq, kiyingan bo'lmoq", ex: "He has got a black suit and a tie on today." },
{ en: "tight", uz: "tor, yopishib turadigan, qisib turadigan", ex: "Tight clothes can feel uncomfortable when you move around a lot." },
{ en: "loose", uz: "keng, erkin, osilib turadigan", ex: "On days off I usually wear a loose sweater and jeans." },
{ en: "earrings", uz: "sirg'alar", ex: "The woman next to him is wearing high heels and nice earrings." },
{ en: "scarf", uz: "sharf, ro'mol", ex: "He wrapped a warm scarf around his neck in cold weather." },
{ en: "trainers", uz: "krossovkalar, sport poyabzali", ex: "That boy is wearing a tracksuit and trainers because he is running." },
{ en: "belt", uz: "kamar, belbog'", ex: "He wore a leather belt that matched his dark shoes." },
{ en: "sandals", uz: "shippaklar, yozgi ochiq poyabzal", ex: "People often wear sandals when it is hot outside." },
{ en: "high heels", uz: "baland poshnali tufli", ex: "The woman next to him is wearing high heels and nice earrings." },
{ en: "bracelet", uz: "bilaguzuk", ex: "She wears a simple silver bracelet on her left wrist." },
{ en: "tie", uz: "galstuk", ex: "That man is wearing a black suit and a tie." },
{ en: "tracksuit", uz: "sport kostyumi", ex: "That boy is wearing a tracksuit and trainers." },
{ en: "sweatshirt", uz: "svitshot, qalin kofta", ex: "I put on a warm sweatshirt before going out in the morning." },
{ en: "hairdresser", uz: "sartarosh", ex: "The hairdresser on the high street is always busy." },
{ en: "put up", uz: "chidamoq, sabr qilmoq", ex: "I can't put up with his rudeness any longer." },
{ en: "messy", uz: "tartibsiz, patak-qutak", ex: "His desk is always messy and disorganized." },
{ en: "realize", uz: "anglamoq, tushunib yetmoq", ex: "When you read the note, you realize it's a mistake." },
{ en: "wise", uz: "dono, aqlli", ex: "She gave a wise answer to the question." },
{ en: "frustrated", uz: "hafsalasi pir bo'lgan, asabiylashgan, qiynalgan", ex: "She felt very frustrated about her slow progress." },
{ en: "wild", uz: "tartibsiz, tabiiy to'zg'igan, g'ayrioddiy", ex: "The crowd became wild after the concert." },
{ en: "wavy", uz: "to'lqinli", ex: "The road ahead is wavy and hard to drive on." },
{ en: "ginger", uz: "malla, qizg'ish-sabzirang", ex: "She has ginger hair and a bright smile." },
{ en: "bit", uz: "kichik bo'lak, qism, ozgina", ex: "I found a few bits of glass on the floor." },
{ en: "fairly", uz: "ancha, birmuncha", ex: "The test was fairly easy." },
{ en: "exact", uz: "aniq, to'g'ri", ex: "Please give me the exact time the train will arrive." },
{ en: "patient", uz: "bemor", ex: "The doctor examined each patient carefully." },
{ en: "examine", uz: "tekshirmoq, ko'rikdan o'tkazmoq", ex: "The doctor examined the patient's throat and ears." },
{ en: "speech", uz: "nutq, ma'ruza", ex: "He gave a very good speech at the wedding." },
{ en: "measurement", uz: "o'lchash, o'lchov", ex: "The measurement of the room took us about ten minutes." },
{ en: "decided", uz: "qaror qilgan", ex: "Scientists decided to collect many examples of brains." },
{ en: "however", uz: "biroq, ammo", ex: "I was tired, however I kept working." },
{ en: "instance", uz: "misol, holat", ex: "In this instance, the rule does not apply." },
{ en: "flow", uz: "oqmoq, doimiy oqimda harakatlanmoq", ex: "The river flows quickly after the rain." },
{ en: "while", uz: "davomida, -gan paytda, -ganda", ex: "I listened to music while I was cooking dinner." },
{ en: "functional", uz: "funksional, vazifaviy, ishlaydigan", ex: "They studied the functional changes in the brain." },
{ en: "link", uz: "bog'lanish, aloqa, bo'g'in", ex: "The chain has a weak link." },
{ en: "force", uz: "kuch, ta'sir kuchi", ex: "The wind had a strong force that knocked down the trees." },
{ en: "kind of", uz: "bir xil turdagi, bir oz, xuddi", ex: "This kind of fruit grows in hot weather." },
{ en: "appear", uz: "ko'rinmoq, tuyulmoq, paydo bo'lmoq", ex: "He appeared to be very tired after the long journey." },
{ en: "living", uz: "tirik, jonli", ex: "The scientists studied a living brain." },
{ en: "possible", uz: "mumkin", ex: "It is possible to finish early." },
{ en: "complex", uz: "murakkab", ex: "The instructions are very complex to understand." },
{ en: "cell", uz: "hujayra", ex: "Our bodies are made of many tiny cells." },
{ en: "wonder", uz: "qiziqmoq, o'ylab ko'rmoq, hayron bo'lmoq", ex: "They wondered if there was a link between the parts." },
{ en: "behavior", uz: "xulq-atvor, o'zini tutish", ex: "His behavior at the party was very polite." },
{ en: "expect", uz: "kutmoq, umid qilmoq", ex: "She is expecting a letter from her friend." },
{ en: "article", uz: "maqola", ex: "I read an interesting article about healthy food today." },
{ en: "preview", uz: "oldindan ko'rib chiqmoq, ko'zdan kechirmoq", ex: "We previewed the video before the class started." },
{ en: "brainless", uz: "aqlsiz, o'ylamay qilingan, aqldan yiroq", ex: "He made a brainless decision to quit." },
{ en: "expression", uz: "ifoda, ibora, so'z", ex: "She used a polite expression to ask for help." },
{ en: "discuss", uz: "muhokama qilmoq, ko'rib chiqmoq", ex: "The committee discussed the proposal last night." },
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
