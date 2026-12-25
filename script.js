const allWords = [
{ en: "particular", uz: "tafsilot, detal", ex: "Show me the particulars of the story.", hint: "'Partikulyar' — umumiy emas, aynan bitta mayda detal." },
  { en: "registry", uz: "reyestr, qayd etish idorasi", ex: "The school keeps a registry of students.", hint: "'Registratsiya' — hujjat va ismlar rasman yozib qo'yiladigan joy." },
  { en: "low-key", uz: "soddaroq, kam e'tiborli", ex: "The party was low-key and quiet.", hint: "Low (past) + key (kalit) — dabdabasiz, sokin va kamtarin." },
  { en: "groom", uz: "kuyov", ex: "The groom smiles at his family.", hint: "To'ydagi kuyov (bride — kelin, groom — kuyov)." },
  { en: "appealing", uz: "jozibali, qiziqarli", ex: "The bright colors are appealing.", hint: "'Apellyatsiya' / o'ziga tortish — ko'zni o'ziga jalb qiladigan." },
  { en: "stag party", uz: "kuyov navkarlar ziyofati", ex: "They planned a stag party.", hint: "Stag (erkak bug'u) — uylanishdan oldingi erkaklar bazmi." },
  { en: "hen party", uz: "kelinlik oqshomi", ex: "She will have a hen party.", hint: "Hen (tovuq/makiyon) — turmushga chiqish oldidagi qizlar bazmi." },
  { en: "maid", uz: "xizmatkor ayol, farrosh", ex: "The maid cleans the house daily.", hint: "'Meyd' — xonani tartibga keltirib, tozalaydigan xodim." },
  { en: "honor", uz: "sharaf, obro'", ex: "She has great honor in the school.", hint: "'Onor' — hurmat va yuksak obro'." },
  { en: "bridesmaid", uz: "kelinning dugonasi, yordamchisi", ex: "The bridesmaid helped the bride today.", hint: "Bride (kelin) + maid (hamroh) — to'yda kelin yonida yuradigan dugona." },
  { en: "exhausting", uz: "charchatadigan, holdan toydiradigan", ex: "The long walk was exhausting.", hint: "'Ekzost' (gaz chiqish) — kuch-quvvatni butunlay tugatadigan." },
  { en: "reveal", uz: "oshkor qilmoq, sirini ochmoq", ex: "She will reveal the surprise soon.", hint: "Pardani tortib, yashirin sirni ko'rsatish." },
  { en: "seem", uz: "tuyulmoq, ko'rinmoq", ex: "He seems very happy today.", hint: "'Sim' — aniq fakt emas, tashqaridan shunday ko'rinish." },
  { en: "feature", uz: "xususiyat, belgi", ex: "The big window is a feature of the house.", hint: "Telefondagi 'feature' — qurilmaning o'ziga xos funksiyasi." },
  { en: "impressive", uz: "ta'sirli, ajoyib, qoyilmaqom", ex: "The tall building is impressive.", hint: "'Impressiya' — ko'rganda 'voy!' deydigan kuchli taassurot." },
  { en: "pagoda", uz: "pagoda (sharqiy ibodatxona)", ex: "We visited a pagoda near the park.", hint: "Osiyodagi qavat-qavat egri tomli minora/ibodatxona." },
  { en: "massive skyscraper", uz: "ulkan osmono'par bino", ex: "The massive skyscraper stands near the park.", hint: "Massive (bahaybat) + skyscraper (osmonni tiragan bino)." },
  { en: "scuba", uz: "akvalang", ex: "He checked his scuba gear before the dive.", hint: "Suv ostida nafas olish balloni va anjomlari." },
  { en: "reef", uz: "rif, marjon qoyasi", ex: "We saw a colorful reef while swimming.", hint: "Dengiz tubidagi marjon va tosh tizmasi." },
  { en: "coral", uz: "marjon, marjon rang", ex: "She wore a coral dress.", hint: "Dengiz marjoni va uning pushti-to'q sariq rangi." },
  { en: "nowhere", uz: "hech qayerda, hech qayerga", ex: "I looked everywhere, but found it nowhere.", hint: "No (yo'q) + where (qayer) — butunlay bo'sh joy." },
  { en: "species", uz: "tur, xil, toifa", ex: "She likes a new species of tea.", hint: "Biologiyadagi 'tur' — o'xshash organizmlar guruhi." },
  { en: "arrange", uz: "rejalashtirmoq, tashkil qilmoq", ex: "We arranged a picnic for Sunday.", hint: "'Aranjerovka' — tartibga solib, joy-joyiga qo'yish." },
  { en: "man-made", uz: "inson qo'li bilan yaratilgan", ex: "We visited a man-made bridge.", hint: "Tabiiy emas, odamlar qurgan narsa." },
  { en: "gorge", uz: "dara, qoyali dara", ex: "The river runs through a deep gorge.", hint: "Tik qoyalar orasidan oqib o'tadigan tor jarlik." },
  { en: "sight", uz: "diqqatga sazovor joy, manzara", ex: "The garden is a beautiful sight.", hint: "Ko'z bilan ko'riladigan chiroyli manzara." },
  { en: "edition", uz: "nashr", ex: "I bought the new edition of the story.", hint: "Kitob yoki o'yinning yangi chiqarilgan nusxasi." },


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

