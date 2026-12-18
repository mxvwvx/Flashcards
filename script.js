const allWords = [
  { en: "waxy", uz: "mum bosgan, yog‘li", ex: "My hair felt waxy after I used that cheap hair conditioner.", hint: "Talaffuzi 'veksi' — xuddi VAKS (mum)ga o'xshaydi. Sochga vaks surtsa MUM BOSGAN, YOG'LI bo'ladi." },
  { en: "condition", uz: "konditsioner qo‘llash", ex: "You should condition your hair after washing.", hint: "O'zimizning KONDITSIONER so'zidan: sochni yuvgandan keyin KONDITSIONER QO'LLASH." },
  { en: "decent", uz: "qabul qilinadigan, munosib", ex: "The dress looks very decent today.", hint: "Talaffuzi 'disent' — DOTSENT ustozga o'xshaydi. Dotsent faqat MUNOSIB va QABUL QILINADIGAN ishni baholaydi." },
  { en: "moisture", uz: "namlik, nam", ex: "The plants need plenty of moisture to grow well in summer.", hint: "Talaffuzi 'moyscher' — MOY surtilgandek qurib qolmay, NAMLIK saqlab turishi." },
  { en: "handle", uz: "chidamoq, bardosh bermoq, eplamoq", ex: "My skin handles the cold weather very well.", hint: "Hand (qo'l) so'zidan — har qanday qiyin ishni qo'lga olib EPLAMOQ, CHIDAMOQ." },
  { en: "frizzy", uz: "sochlari jingalak va tarqoq", ex: "Her hair looks a little frizzy today.", hint: "Talaffuzi 'frizzi' — xuddi FRIZ (sovuq) urgandek SOCHLARI JINGALAK VA TARQOQ bo'lib hurpayishi." },
  { en: "humidity", uz: "namlik, havo namligi", ex: "The high humidity in the summer makes me feel very tired.", hint: "Talaffuzi 'hyumiditi' — XUM ichidagi suv bug'idek HAVO NAMLIGI." },
  { en: "itchy", uz: "qichishadigan, qichishayotgan", ex: "My mosquito bites are very itchy and I cannot stop scratching.", hint: "Talaffuzi 'ichi' — pashsha chaqsa terining ICHI QICHISHADIGAN bo'lib qoladi." },
  { en: "unless", uz: "magar, ...masa", ex: "You will be late unless you run now.", hint: "Talaffuzi 'anles' — 'AGAR ...MASA' degan ma'noni beradi: tez yugurMASANGIZ kech qolasiz." },
  { en: "conditioned", uz: "o‘rganib moslashgan", ex: "My skin is conditioned to the heat.", hint: "Issiq-sovuq sharoitga ko'nikib, O'RGANIB MOSLASHGAN." },
  { en: "frighten", uz: "qo‘rqitmoq, cho‘chitmoq", ex: "Loud noises always frighten the little baby at night.", hint: "Talaffuzi 'frayten' — to'satdan FARYOD solib birovni CHO'CHITMOQ, QO'RQITMOQ." },
  { en: "assumed", uz: "faraz qilmoq, taxmin qilmoq", ex: "I assumed he would be late.", hint: "Talaffuzi 'asyumd' — aniq bilmay turib, o'zicha TAXMIN QILMOQ, FARAZ QILMOQ." },
  { en: "odd", uz: "g‘aroyib, noodatiy", ex: "That's odd, I didn't expect it.", hint: "Talaffuzi 'od' — ODDIY emas, aksincha G'AROYIB va NOODATIY." },
  { en: "absurd", uz: "bekorchi, mantiqsiz, ahmoqona", ex: "It is absurd to think that we can finish this today.", hint: "O'zbek tilidagi ABSURD (mantiqsiz, aqlga sig'maydigan) so'zining aynan o'zi." },
  { en: "come up", uz: "chiqib kelmoq, yuzaga kelmoq", ex: "A problem came up during the meeting.", hint: "Come (kelmoq) + Up (tepaga) — kutilmaganda YUZAGA KELMOQ, CHIQIB KELMOQ." },
  { en: "sort of", uz: "shunaqa narsa, o‘sha turdagi narsa", ex: "I like reading books and that sort of thing.", hint: "Sort (nav, tur) so'zidan — SHUNAQA TURDAGI NARSA." },
  { en: "huge", uz: "judayam katta, ulkan", ex: "The elephant is huge and heavy.", hint: "Talaffuzi 'hyuj' — xuddi XUJAYINNING saroyiday JUDAYAM KATTA, ULKAN." },
  { en: "would", uz: "doir, odat bo‘lgan", ex: "When we were young, we would walk to school every day.", hint: "O'tmishda takrorlanib turgan ODAT BO'LGAN ish-harakatni bildiradi." },
  { en: "used to", uz: "o‘tmishda odat bo‘lgan, hozirda yo‘q", ex: "She used to play the piano when she was a child.", hint: "Talaffuzi 'yuz tu' — oldin YUZ MARTA qilgan, lekin hozir tashlagan ODAT." },
  { en: "brunch", uz: "ertalabki nonushta va tushlik o‘rtasidagi ovqat", ex: "We had brunch at the café on Sunday.", hint: "BReakfast (nonushta) + lUNCH (tushlik) = ikkalasining o'rtasidagi BRUNCH." },
  { en: "regular", uz: "oddiy, odatiy", ex: "I just want a regular coffee, nothing special.", hint: "REGULYAR (doimiy, har kungi) — hech qanday qo'shimchasiz ODDIY, ODATIY." },
  { en: "hangry", uz: "ochlikdan asabiylashgan", ex: "He became hangry after skipping lunch.", hint: "Hungry (och) + Angry (jahldor) = OCHLIKDAN ASABIYLASHGAN." },
  { en: "slightly", uz: "biroz, sal, ozgina", ex: "I felt slightly tired after the long walk yesterday.", hint: "Talaffuzi 'slaytli' — xuddi SLAYDni BIROZ, SAL surib qo'yishga o'xshaydi." },
  { en: "most days", uz: "ko‘p kunlari, aksariyat kunlari", ex: "I go to the gym and eat a banana most days.", hint: "Most (ko'p) + Days (kunlar) = haftaning KO'P KUNLARI, AKSARIYAT KUNLARI." },
  { en: "up-to-date", uz: "eng zamonaviy", ex: "The company uses up-to-date computers for its work.", hint: "Bugungi sanaga (date) moslangan = ENG ZAMONAVIY." },
  { en: "reaching", uz: "erishish, yetishish", ex: "Hard work is the only way of reaching your goals.", hint: "Talaffuzi 'riching' — RICH (boy) bo'lish maqsadiga ERISHISH, YETISHISH." },
  { en: "introduce", uz: "joriy qilmoq, tanishtirmoq", ex: "The company will introduce a new phone next week.", hint: "Intro (kirish) so'zidan — yangi narsani ilk bor TANISHTIRMOQ, JORIY QILMOQ." },
  { en: "criticize", uz: "tanqid qilmoq", ex: "The teacher criticized his homework for many mistakes.", hint: "KRITIKA (tanqid) so'zidan olingan: kamchiliklarni aytib TANQID QILMOQ." },
  { en: "ovation", uz: "qarsaklar, olqishlar", ex: "The audience gave the singer a standing ovation at the end.", hint: "Talaffuzi 'oveyshn' — tomoshabinlarning 'O-O!' deb gulduros QARSAKLAR, OLQISHLAR chalishi." },
  { en: "perform", uz: "ijro etmoq", ex: "The band will perform at the festival tonight.", hint: "Sahnada maxsus FORMAda chiqib qo'shiq yoki rol IJRO ETMOQ." },
  { en: "music chart", uz: "xit-parad, musiqa reytingi", ex: "Their new song went straight to the top of the music charts.", hint: "Chart (jadval) — eng mashhur qo'shiqlar jadvali, XIT-PARAD." },
  { en: "fusion", uz: "turli uslublarni aralashtirgan musiqa", ex: "She enjoys listening to jazz fusion and rock fusion songs.", hint: "FUZIYA (qo'shilish) — ikki xil musiqa uslubini ARALASHTIRGAN MUSIQA." },
  { en: "acoustic", uz: "akustik, tovushga oid", ex: "The large room has very good acoustic properties for music.", hint: "O'zimizning AKUSTIK gitara so'zidan: tabiiy TOVUSHGA OID." },
  { en: "combine", uz: "birlashtirmoq, qo‘shmoq", ex: "You should combine the flour and eggs in a large bowl.", hint: "KOMBAJN barcha hosilni bitta joyga yig'ib BIRLASHTIRADI, QO'SHADI." },
  { en: "release", uz: "chiqarmoq", ex: "The band will release a new album next week.", hint: "Yangi kino yoki albom RELIZini ommaga CHIQARMOQ." },
  { en: "soloist", uz: "solo ijro etuvchi, solo chaluvchi", ex: "The violinist was a brilliant soloist in the concert.", hint: "SOLO (yakka) kuylaydigan yoki cholg'u chaladigan IJROCHI." },
  { en: "accomplishment", uz: "yutuq, erishilgan muvaffaqiyat", ex: "Winning the award was a great accomplishment.", hint: "Complete (tugatmoq) so'zidan — ishni oxiriga yetkazib ERISHILGAN MUVAFFAQIYAT, YUTUQ." },
  { en: "accompany", uz: "jo‘r bo‘lmoq", ex: "The piano was accompanied by a violin.", hint: "KOMPANIYA (hamroh) bo'lib musiqada yoki yo'lda JO'R BO'LMOQ." },
  { en: "appearance", uz: "ko‘rinish", ex: "Her appearance surprised everyone at the party.", hint: "Appear (paydo bo'lmoq) — odamning tashqi KO'RINISHI." },
  { en: "performance", uz: "chiqish, tomosha", ex: "The children gave a wonderful performance at the school show.", hint: "Sahnadagi san'atkorning badiiy CHIQUVI, TOMOSHASI." },
  { en: "audience", uz: "tomoshabinlar", ex: "The audience clapped loudly after the great show.", hint: "AUDIO (ovoz)ni zalda tinglab o'tirgan TOMOSHABINLAR." },
  { en: "recital", uz: "yakka musiqa ijrosi", ex: "She gave a piano recital last night.", hint: "Recite (yoddan aytish) — sahnada YAKKA MUSIQA IJROSI." },
  { en: "advanced", uz: "zamonaviy, ilg‘or", ex: "The phone has advanced features.", hint: "Advance (oldinga siljish) — boshqalardan o'tib ketgan ILG'OR, ZAMONAVIY." },
  { en: "concentrate", uz: "diqqatini jamlamoq", ex: "She tried to concentrate while studying.", hint: "SENTR (markaz) so'zidan — fikrni bir markazga yig'ib DIQQATINI JAMLAMOQ." },
  { en: "equally", uz: "bir xil darajada", ex: "She likes tea and coffee equally.", hint: "EKVATOR yerni ikki teng qismga bo'lgandek BIR XIL DARAJADA." },
  { en: "decision", uz: "qaror", ex: "He finally made a decision to move abroad.", hint: "Talaffuzi 'disijn' — uzil-kesil qabul qilingan QAROR." },
  { en: "prodigy", uz: "daho bola", ex: "He was a music prodigy who played piano at age three.", hint: "Talaffuzi 'prodiji' — yoshligidan noyob iste'dod ko'rsatadigan DAHO BOLA." },
  { en: "developing", uz: "rivojlanayotgan", ex: "Developing countries often have fast-growing populations.", hint: "Developer (yaratuvchi) so'zidan — o'sib, RIVOJLANAYOTGAN." },
  { en: "as a", uz: "sifatida", ex: "As a teacher, she explains clearly.", hint: "Talaffuzi 'ez e' — biror kasb yoki maqom SIFATIDA." },
  { en: "gifted", uz: "talantli, iqtidorli", ex: "She is a gifted musician.", hint: "Gift (sovg'a) — tug'ma iste'dod sovg'a qilingan TALANTLI, IQTIDORLI." },
  { en: "cheering", uz: "qichqiriqlar, olqishlar, hayqiriqlar", ex: "The sound of cheering could be heard from the stadium.", hint: "Stadionda muxlislarning qo'llab-quvvatlovchi HAYQIRIQLARI, OLQISHLARI." },
  { en: "contemporary", uz: "zamonaviy, hozirgi zamonga oid", ex: "She prefers contemporary music over classical.", hint: "Temp (vaqt) so'zidan — hozirgi zamon tempiga mos ZAMONAVIY." },
  { en: "instantly", uz: "darhol, zudlik bilan", ex: "The medicine worked instantly and my headache went away.", hint: "INSTAGRAMga rasm yuklangandek bir soniyada — DARHOL, ZUDLIK BILAN." },
  { en: "soon", uz: "ko‘p o‘tmay", ex: "Soon after the rain stopped, the sun came out again.", hint: "Talaffuzi 'sun' — vaqt o'tishi bilan tez orada, KO'P O'TMAY." },
  { en: "recording", uz: "yozuv, audio yozuv", ex: "She listens to old music recordings every single evening.", hint: "REC (record) tugmasini bosib yozib olingan AUDIO YOZUV." },
  { en: "solo", uz: "mustaqil, yakka", ex: "He went on a long solo trip to the mountains.", hint: "SOLO qo'shiq — hech kimsiz, MUSTAQIL, YAKKA o'zi." },
  { en: "concerto", uz: "konsert", ex: "The orchestra played a famous piano concerto by Mozart last night.", hint: "O'zimizning KONSERT so'zining italyancha ko'rinishi." },
  { en: "accepted", uz: "qabul qilmoq", ex: "She accepted the gift.", hint: "Telefonda qo'ng'iroqni 'Accept' (QABUL QILMOQ) tugmasi orqali olish." },
  { en: "mention", uz: "eslatib o‘tish, tilga olish", ex: "He was pleased by the mention of his name.", hint: "Talaffuzi 'menshn' — MEN SHUNi yana bir bor TILGA OLISHni istayman." },
  { en: "porridge", uz: "kasha", ex: "She eats porridge for breakfast every day.", hint: "Talaffuzi 'porij' — xuddi PARIJliklarning ertalabki KASHAsiga o'xshaydi." },
  { en: "charge", uz: "quvvatlamoq, zaryadlamoq", ex: "I need to charge my phone before we leave.", hint: "CHARGER (zaryadka) ulab telefonni QUVVATLAMOQ." },
  { en: "empty", uz: "bo‘shatmoq, bo‘sh", ex: "Please empty the trash bin in the kitchen.", hint: "Talaffuzi 'empti' — ichida hech narsa qolmagan BO'SH idish." },
  { en: "fill something with", uz: "biror narsani ... bilan to‘ldirmoq", ex: "She filled the glass with cold water.", hint: "Fill (to'ldirmoq) + With (bilan) = BIROR NARSANI ... BILAN TO'LDIRMOQ." },
  { en: "load", uz: "yuklamoq, joylamoq", ex: "We helped him load the heavy boxes into the truck.", hint: "Download (yuklab olish) so'zidan — yukni mashinaga YUKLAMOQ." },
  { en: "unload", uz: "tushirmoq, bo‘shatmoq (yukni)", ex: "The workers are unloading the goods from the ship.", hint: "Un (teskari ma'no) + Load (yuklamoq) = yukni TUSHIRMOQ, BO'SHATMOQ." },
  { en: "switch on", uz: "yoqmoq (elektr jihozni)", ex: "Could you switch on the light, please?", hint: "Switch (tugma) + On (yoqilgan) = elektr jihozni YOQMOQ." },
  { en: "switch off", uz: "o‘chirmoq (elektr jihozni)", ex: "Don't forget to switch off the TV before going to bed.", hint: "Switch (tugma) + Off (o'chirilgan) = elektr jihozni O'CHIRMOQ." },
  { en: "turn up", uz: "balandlatmoq, ko‘tarmoq (ovozni, haroratni)", ex: "Can you turn up the volume? I can't hear the music.", hint: "Turn (buramoq) + Up (tepaga) = murvatni tepaga burab BALANDLATMOQ." },
  { en: "turn down", uz: "pasaytirmoq (ovozni, haroratni)", ex: "Please turn down the radio, it is too loud.", hint: "Turn (buramoq) + Down (pastga) = murvatni pastga burab PASAYTIRMOQ." }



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

