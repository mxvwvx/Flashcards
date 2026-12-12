const allWords = [

{ en: "property", uz: "mol-mulk", ex: "She left all her property to her children." },
{ en: "housemate", uz: "xonadosh", ex: "My housemate cooks dinner every night." },
{ en: "landlord", uz: "uy egasi, kvartira egasi", ex: "Our landlord fixed the broken window in the kitchen yesterday." },
{ en: "clue", uz: "ishorat, tavsiya", ex: "She gave me a clue about the test." },
{ en: "upset", uz: "xafa, ranjigan, tushkun", ex: "She was very upset when she heard the bad news." },
{ en: "mention", uz: "eslatib o'tmoq, tilga olmoq, aytib o'tmoq", ex: "He mentioned that he was looking for a new job." },
{ en: "tidy", uz: "ozoda, tartibli, sarishta", ex: "Please keep your bedroom tidy and put your books away." },
{ en: "separate", uz: "alohida", ex: "Each student has a separate desk in the lab." },
{ en: "flatmate", uz: "birga kvartirada yashovchi odam", ex: "My flatmate always cleans the kitchen." },
{ en: "primarily", uz: "asosatan, asosan", ex: "This book is primarily written for young students learning English." },
{ en: "glossary", uz: "maxsus so'zlar va ularning ma'nolari ro'yxati", ex: "The medical glossary defines many complex terms." },
{ en: "label", uz: "ma'lumot beruvchi qog'oz yoki stiker", ex: "The bottle has a label that shows the ingredients." },
{ en: "cause", uz: "sabab", ex: "The heavy rain was the cause of the flood." },
{ en: "falls", uz: "to'g'ri kelmoq, kirmoq", ex: "His test score falls between average and very good." },
{ en: "produce", uz: "vujudga keltirmoq, hosil qilmoq", ex: "The new medicine can produce good results quickly." },
{ en: "high-tech", uz: "eng zamonaviy texnologiyali", ex: "High-tech machines can detect very small amounts of radiation." },
{ en: "harmful", uz: "zararli, zarar keltiruvchi", ex: "The harmful chemicals in the river killed many fish." },
{ en: "neither", uz: "na u, na bu", ex: "Neither of the two books is very interesting." },
{ en: "publicity", uz: "jamoatchilik e'tibori, ommaviy axborot", ex: "The company tried to get more publicity for its new phone." },
{ en: "employer", uz: "ish beruvchi", ex: "She has a good relationship with her employer at the bank." },
{ en: "suffer", uz: "azob ko'rmoq, kasallik ko'rmoq", ex: "Many people suffer from headaches every day." },
{ en: "concern", uz: "tashvishga solmoq, xavotirga qo'ymoq", ex: "Your bad health results concern your parents very much." },
{ en: "explosion", uz: "keskin o'sish, shiddatli ko'payish", ex: "There has been an explosion in the city's population." },
{ en: "landline", uz: "stasionar telefon", ex: "I can't find my landline, so I'll call you on my mobile." },
{ en: "cell", uz: "mobil telefon", ex: "She answered the call on her cell." },
{ en: "hang up", uz: "telefon qo'ng'irog'ini yakunlamoq, qo'ng'iroqni uzib qo'ymoq", ex: "I need to hang up now, I'm late for work." },
{ en: "air conditioning", uz: "havo isitish, sovutish tizimi", ex: "We turned on the air conditioning because it was very hot." },
{ en: "balcony", uz: "balkon", ex: "We had morning coffee on the balcony." },
{ en: "block of flats", uz: "ko'p qavatli uy, dom", ex: "She lives in a modern block of flats near the center." },
{ en: "ceiling", uz: "ship", ex: "There is a bright light in the middle of the ceiling." },
{ en: "central heating", uz: "markaziy isitish tizimi", ex: "Central heating keeps the whole house warm in winter." },
{ en: "cottage", uz: "hovli uy, kichik uy", ex: "They spent the weekend in a small cottage outside town." },
{ en: "detached house", uz: "ajratilgan uy", ex: "A detached house gives more privacy than a shared building." },
{ en: "entrance", uz: "kirish joyi", ex: "Meet me near the main entrance of the building." },
{ en: "floor", uz: "pol, qavat", ex: "His office is on the third floor." },
{ en: "patio", uz: "ayvon, hovli", ex: "We placed a table and chairs on the patio." },
{ en: "roof", uz: "tom", ex: "Workers repaired the roof after the heavy rain." },
{ en: "staircase", uz: "zina", ex: "Walk up the staircase to reach the upper rooms." },
{ en: "studio", uz: "ijodiy xona, studiya", ex: "The designer works in a quiet studio every day." },
{ en: "terraced house", uz: "ketma-ket ulangan uy", ex: "They bought a terraced house in a quiet street." },   
{ en: "prove", uz: "dalil bilan isbotlamoq", ex: "Scientists try to prove that the drug works." },
{ en: "according", uz: "ga ko'ra, aytishicha", ex: "According to the news, it will rain tomorrow." },
{ en: "convince", uz: "ishontirmoq", ex: "She tried to convince him to stay home." },
{ en: "holding", uz: "qo'lda ushlab turmoq", ex: "He was holding a cup of coffee." },
{ en: "earbuds", uz: "quloqchin, kichik quloqchinlar", ex: "I wear earbuds while listening to music." },
{ en: "debate", uz: "munozara", ex: "They had a long debate about the new rules." },
{ en: "microwave", uz: "mikroto'lqinli pech", ex: "Heat the soup in the microwave for two minutes." },
{ en: "amount", uz: "miqdor", ex: "A large amount of money was spent on the project." },
{ en: "detect", uz: "aniqlamoq, topmoq", ex: "Sensors can detect smoke in the room." },
{ en: "heat", uz: "issiqlik", ex: "We felt the heat from the sun right away." },
{ en: "radiation", uz: "nurlanish", ex: "Too much radiation can be dangerous to health." },
{ en: "still", uz: "hanuz, hali ham", ex: "He is still working on his assignment." },
{ en: "proof", uz: "dalil, isbot", ex: "Do you have any proof of what you said?" },
{ en: "salesman", uz: "savdogar, sotuvchi", ex: "The salesman showed us the newest model." },
{ en: "claim", uz: "da'vo qilmoq, ta'kidlamoq", ex: "They claim the product is completely safe." },
{ en: "means", uz: "vosita, usul", ex: "Email is a fast means of communication." },
{ en: "keep talking", uz: "gapirishni davom ettir", ex: "Please keep talking, I am listening carefully." },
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
