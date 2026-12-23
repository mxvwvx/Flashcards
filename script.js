const allWords = [
  { en: "wrapper", uz: "qog'oz, o'rov", ex: "Please throw that empty chocolate wrapper into the bin.", hint: "wrap (o'ramoq) + er: narsani o'rab turadigan qog'oz yoki qadoq." },
  { en: "clang", uz: "jarang, jaranglash, taqillash", ex: "The heavy metal door closed with a loud clang.", hint: "Temir eshik qattiq yopilganda chiqadigan 'klang!' ovozi." },
  { en: "step back", uz: "orqaga chekinmoq, ortga qadam tashlamoq", ex: "Please step back so everyone can see the painting clearly.", hint: "step (qadam) + back (orqaga): bitta qadam ortga tashlash." },
  { en: "deep voice", uz: "past ovoz, yo'g'on ovoz", ex: "He spoke to the little boy with a deep voice.", hint: "deep (chuqur) + voice (ovoz): yo'g'on, past ohangli ovoz." },
  { en: "immediately", uz: "darhol, zudlik bilan, shu zahoti", ex: "Please call the doctor immediately because he feels very sick.", hint: "in (ichida) + media (o'rta/vaqt): hech qanday tanaffussiz, shu zahoti." },
  { en: "abuse", uz: "yomon muomala, zo'ravonlik", ex: "The charity helps victims of abuse.", hint: "'Ebyuz' — 'use' (ishlatish) so'zining yomon turi: birovni ezib, yomon muomala qilish." },
  { en: "generosity", uz: "saxiylik, oliyjanoblik", ex: "Thank you for your generosity.", hint: "'Jenerositi' — general kabi kengqalb, hamma bilan bo'lishadigan saxiy odam." },
  { en: "cause", uz: "sabab, omil", ex: "Speeding is a major cause of accidents.", hint: "'Koz' — ko'z oldingda turgan asosiy sabab." },
  { en: "thrill of", uz: "...ning zavqi, hayajoni", ex: "He loves the thrill of fast driving.", hint: "'Tril' — triller kino ko'rgandek yurakni tez urdiradigan zavq." },
  { en: "addictive", uz: "qaramlikka olib keluvchi", ex: "Video games can be very addictive.", hint: "'Ediktiv' — telefon o'yiniga o'rgatib, qo'ldan qo'ymaydigan kuch." },
  { en: "trouble", uz: "muammo, ko'ngilsizlik", ex: "He got into trouble for being late.", hint: "'Trabl' — o'zingga o'zing orttirib olgan balo, tashvish." },
  { en: "sooner", uz: "ertaroq, tezroq", ex: "The sooner we leave, the better.", hint: "'Suner' — 'soon' (tezda)dan ham tezroq, soatni oldinga surish." },
  { en: "lend", uz: "qarzga bermoq", ex: "Can you lend me your charger for a minute?", hint: "'Lend' — qo'lingdagi narsani vaqtincha boshqaga berib turish (L = Leave/berish)." },
  { en: "don't mind", uz: "qarshi emasman", ex: "I don't mind waiting for you.", hint: "'Maynd' (aql) — 'aqlim/fikrim qarshi emas, bemalol'." },
  { en: "air pollution", uz: "havo ifloslanishi", ex: "Air pollution can cause breathing problems for some people.", hint: "Zavod va mashina tutuni — nafasni og'irlashtiradi." },
  { en: "endangered animal", uz: "yo'qolib ketish xavfi ostidagi hayvon", ex: "The lizards are classed as endangered animals.", hint: "Qizil kitobdagi jonivor — soni juda kamaygan." },
  { en: "extreme weather", uz: "ekstremal ob-havo", ex: "The search had to be abandoned because of the extreme weather.", hint: "Bo'ron, jazirama yoki qattiq sovuq — me'yordan tashqari." },
  { en: "global warming", uz: "global isish", ex: "The recent floods have been linked to global warming.", hint: "Yer sharining isishi — muzliklar erishi." },
  { en: "plastic waste", uz: "plastik chiqindilar", ex: "The device will be used to clear plastic waste from the world's oceans.", hint: "Ishlatilgan baklashka va paketlar." },
  { en: "reduce", uz: "kamaytirmoq", ex: "We need to reduce the amount of salt in our diet.", hint: "Hajm yoki miqdorni tushirish." },
  { en: "destroy", uz: "vayron qilmoq", ex: "Some of these companies are polluting and destroying the environment.", hint: "Tuzatib bo'lmaydigan darajada buzish." },
  { en: "waste", uz: "isrof qilmoq / chiqindi", ex: "Leaving the heating on all the time wastes electricity.", hint: "Bekorga sarflash yoki ortiqcha qoldiq." },
  { en: "save", uz: "saqlamoq", ex: "We'll save a lot of time if we go by car.", hint: "Vaqt, pul yoki tabiatni asrash." },
  { en: "throw away", uz: "tashlab yubormoq", ex: "I never throw clothes away.", hint: "Keraksiz narsani axlatga uloqtirish." },
  { en: "recycle", uz: "qayta ishlamoq", ex: "We send all our clothes to be recycled.", hint: "Eski narsadan yangi mahsulot chiqarish." },
  { en: "reuse", uz: "qayta ishlatmoq", ex: "The bottles are designed to be reused up to 20 times.", hint: "O'sha narsani yana bir marta ishga solish." },
  { en: "damage", uz: "zarar yetkazmoq / zarar", ex: "Several buildings were damaged by the earthquake.", hint: "Zilzila qoldirgan yoriq yoki shikast." },
  { en: "support", uz: "qo'llab-quvvatlamoq", ex: "There are a handful of charities which I support regularly.", hint: "Moddiy yoki ma'naviy yelkadosh bo'lish." },
  { en: "injure", uz: "jarohatlamoq", ex: "Angus injured his leg playing rugby.", hint: "O'yinda yoki avariyada tana shikastlanishi." },
  { en: "attack", uz: "hujum qilmoq", ex: "Police dogs are trained to attack.", hint: "Kutilmagan zarba bilan bostirib kelish." },
  { en: "protect", uz: "himoya qilmoq", ex: "The cover protects the machine from dust.", hint: "Qalqon kabi to'sib turish." },
  { en: "kill", uz: "o'ldirmoq", ex: "The driver and his passenger were killed in the crash.", hint: "Hayotga nuqta qo'yish." },
  { en: "destruction", uz: "vayronagarchilik", ex: "The rains caused widespread destruction to crops.", hint: "Ofatdan keyingi xaroba manzara." },
  { en: "protection", uz: "himoya", ex: "This law provides protection for threatened animals and plants.", hint: "Xavfdan saqlovchi qalqon." },
  { en: "pollute", uz: "ifloslantirmoq", ex: "The island has been seriously polluted by a copper mine.", hint: "Suv yoki havoga zahar aralashtirish." },
  { en: "pollution", uz: "ifloslanish", ex: "Oil spills are a major cause of marine pollution.", hint: "Neft dog'i — dengizning bulg'anishi." },
  { en: "lose", uz: "yo'qotmoq", ex: "I've lost the tickets to tonight's show.", hint: "Chiptani topolmay qolish." },
  { en: "miss", uz: "o'tkazib yubormoq", ex: "I overslept and missed my train.", hint: "Poyezd ketib qolgan payt." },
  { en: "take", uz: "olib ketmoq", ex: "Don't forget to take your keys.", hint: "Kalitni cho'ntakka solib chiqish." },
  { en: "bring", uz: "olib kelmoq", ex: "He asked his friend if he could bring a friend.", hint: "O'zingiz bilan bu yoqqa yetaklab kelish." },
  { en: "lend", uz: "qarz bermoq", ex: "Did you lend your car to Mike?", hint: "Vaqtincha boshqaga tutqazish." },
  { en: "borrow", uz: "qarz olmoq", ex: "Can I borrow your pen for a minute?", hint: "Keyin qaytarish sharti bilan so'rab olish." },
  { en: "journey", uz: "sayohat", ex: "We stopped for lunch and then continued our journey.", hint: "A nuqtadan B nuqtagacha bosib o'tilgan yo'l." },
  { en: "travel", uz: "sayohat qilish", ex: "My new job involves a lot of travel.", hint: "Uzoq safarlar oqimi." },
  { en: "at the moment", uz: "hozirgi paytda", ex: "I am busy at the moment.", hint: "Ayni shu sekunddagi holat." },
  { en: "actually", uz: "aslida", ex: "Actually, I didn't mean that.", hint: "Gap orasidagi kutilmagan haqiqat." },
  { en: "borrowing", uz: "qarz olish", ex: "I don't like borrowing money from friends.", hint: "'Borrou' — birovdan 'ber!' deb vaqtincha so'rab olish." },
  { en: "incident", uz: "voqea, hodisa", ex: "The police investigated the incident.", hint: "'Insident' — tinch kunni buzgan noxush hodisa." },
  { en: "shoplift", uz: "do'kondan o'g'irlik qilmoq", ex: "She was caught trying to shoplift a jacket.", hint: "Shop (do'kon) + lift (ko'tarib ketish) — to'lamay cho'ntakka solish." },
  { en: "in fact", uz: "aslida, haqiqatan ham", ex: "In fact, I have never been there.", hint: "'Fakt' — gap orasida haqiqatni ochib beruvchi fakt." },
  { en: "recognise", uz: "tanimoq, tanib olmoq", ex: "I didn't recognise him with his new haircut.", hint: "'Rekognayz' — yuzni skaner qilib 'ha, bu o'sha!' deb tanish." },
  { en: "cruel", uz: "shafqatsiz, mehrsiz", ex: "His words were cruel and really upset her.", hint: "'Kruel' — qalbi toshdek qattiq, rahmi yo'q odam." },
  { en: "unwanted", uz: "keraksiz, ortiqcha", ex: "I threw away all the unwanted papers.", hint: "Un (emas) + wanted (kerakli) — hech kim xohlamaydigan ortiqcha narsa." },
  { en: "convenient", uz: "qulay", ex: "This bus stop is very convenient for me.", hint: "'Konvinient' — qo'l ostidagi eng qulay, mos variant." },
  { en: "sheet", uz: "yupqa qatlam, varaq", ex: "Take a sheet of paper and write your name.", hint: "'Shit' (uzunchoq i) — daftar varag'i yoki yupqa choyshab." },
  { en: "cling film", uz: "oziq-ovqat plyonkasi", ex: "Cover the bowl with cling film.", hint: "'Kling' — idishga yopishib qoladigan shaffof plyonka." },
  { en: "further", uz: "yanada ko'proq, qo'shimcha", ex: "Call us if you need further information.", hint: "'Fyozer' — 'far' (uzoq)dan kelgan: yana bir qadam uzoqroq/ko'proq." },
  { en: "using up", uz: "ishlatib tugatmoq", ex: "We are using up too much electricity.", hint: "Use (ishlatish) + up (oxirigacha) — hammasini sarflab tugatish." },
  { en: "guilty", uz: "aybdor", ex: "I feel guilty for forgetting your birthday.", hint: "'Gilti' — sudda aybi isbotlanib, boshi egilgan odam." },
  { en: "avoid", uz: "chetlab o'tmoq, saqlanmoq", ex: "I try to avoid eating too much sugar.", hint: "'Evoyd' — ko'lmakni aylanib o'tgandek, muammodan qochish." },
  { en: "carry", uz: "olib yurmoq, ko'tarib yurmoq", ex: "I always carry a reusable bag with me.", hint: "'Kerri' — sumka yoki yukni yelka/qo'lda ko'tarib yurish." },
  { en: "rely on", uz: "tayanmoq, ishonmoq", ex: "You can always rely on me for help.", hint: "'Rilay' — yiqilmaydigan devorga suyanishdek ishonish." },
  { en: "covered", uz: "o'ralgan, qoplangan", ex: "The table was covered with dust.", hint: "'Kaver' (muqova/qoplama) — usti yopilgan, o'ralgan." },
  { en: "courgette", uz: "qovoqcha (kabachki)", ex: "She added sliced courgette to the salad.", hint: "'Kurjet' — yashil bodringga o'xshash qovoqcha (kabachki)." },
  { en: "wrap", uz: "o'ramoq", ex: "Please wrap the gift in nice paper.", hint: "'Rep' — lavash (wrap)ni qog'oz yoki plyonkaga o'rash." },
  { en: "separate", uz: "alohida", ex: "Keep plastic and paper in separate bins.", hint: "'Separeyt' — ikki narsani bir-biridan ajratib, alohida qo'yish." },
  { en: "be supposed to", uz: "...qilishi kerak", ex: "You are supposed to be here at 9 AM.", hint: "'Suppouzd' — qoida bo'yicha sendan kutilayotgan ish." },
  { en: "dealing with", uz: "boshqarish, uddalash", ex: "She is good at dealing with angry customers.", hint: "'Dil' (kelishuv/ish) — qiyin vaziyatni hal qilib, uddalash." },
  { en: "crisps", uz: "kartoshka chipslari", ex: "He bought a packet of crisps.", hint: "'Krisps' — yeganda 'qirs-qirs' etadigan chips." },
  { en: "rubbish", uz: "axlat, chiqindi", ex: "Put the rubbish in the bin.", hint: "'Rabish' — keraksiz chiqindi, chelakka tushadigan axlat." },
  { en: "single", uz: "ajratib olmoq, tanlab olmoq", ex: "I single out the red apple.", hint: "'Singl' (bitta/alohida) — ko'pchilik ichidan bittasini ajratib tanlash." },
  { en: "individual", uz: "alohida, yakka", ex: "She chose an individual style.", hint: "'Individual' — o'zbekchadagi 'individual yondashuv': har kimning o'ziga xos, yakka shakli." },
  { en: "separate bin", uz: "maxsus turdagi chiqindilar uchun alohida quti", ex: "We put plastic in a separate bin.", hint: "'Separeyt' (ajratmoq) + bin (quti) — plastik va axlat uchun alohida chelak." },
  { en: "deal", uz: "shug'ullanmoq, hal qilmoq", ex: "I deal with the problem quickly.", hint: "'Dil' — kelishuv/ish; 'deal with' = muammoni o'z bo'yniga olib hal qilish." },
  { en: "reaction", uz: "reaksiya, javobiy ta'sir, munosabat", ex: "She smiled as a reaction to the joke.", hint: "Kimyodagi 'reaksiya' kabi: zarbaga darhol qaytgan javob." },
  { en: "unfair", uz: "adolatsiz, nohaq", ex: "It is unfair to cheat.", hint: "un (emas) + fair (adolatli) — hakam ko'z yumgan nohaq o'yin." },
  { en: "openly", uz: "ochiqchasiga, yashirmay", ex: "He leaves his books openly on the table.", hint: "'Open' (ochiq) + ly — pardasiz, stol ustida yashirmay qo'yish." },
  { en: "ASAP", uz: "imkon qadar tez", ex: "Can you call me ASAP?", hint: "As Soon As Possible bosh harflari — 'hoziroq, kechiktirmay'." },
  { en: "resolve", uz: "hal qilmoq, yechim topmoq", ex: "We resolve the problem quickly.", hint: "'Rezolyutsiya' — bahsni yopib, muammoga aniq nuqta qo'yish." },
  { en: "psychological", uz: "psixologik, ruhiy", ex: "He has a psychological fear of spiders.", hint: "'Psixologiya' — tana emas, miya va qo'rquv bilan bog'liq." },
  { en: "the sooner the better", uz: "erta bo'lsa, yaxshiroq, tezroq bo'lsa, yaxshiroq", ex: "Finish the work now, the sooner the better.", hint: "'Soon' (tez) + 'better' (yaxshiroq) — qanchalik erta bitirsang, shunchalik tinch." },
  { en: "perfectly", uz: "mukammal, benuqson", ex: "She solved the puzzle perfectly.", hint: "'Perfekt' (a'lo) — birorta ham dog'siz, 100% to'g'ri." },
  { en: "proof", uz: "isbot, dalil", ex: "The fingerprint is proof of his visit.", hint: "Barmoq izi yoki kamera videosi — 'mana isbot!' degan dalil." },
  { en: "mind", uz: "fikr", ex: "My mind says we should wait.", hint: "'Maynd' — 'Never mind' (parvo qilma)dagi aql/fikr markazi." },
  { en: "latest", uz: "eng so'nggi, yangi", ex: "This is the latest book.", hint: "'Late' (kech)dan — eng kech chiqqan, ya'ni eng yangi versiya." },
  { en: "joke", uz: "hazil qilmoq, mazah qilmoq", ex: "She jokes with her brother at dinner.", hint: "'Jok' — davrani kuldiradigan qisqa hazil." },
  { en: "shelf", uz: "polka, tokcha", ex: "The books are on the shelf.", hint: "'Shelf' — devorga qoqilgan kitob va o'yinchoq tokchasi." },
  { en: "bully", uz: "bezori, zulm qiluvchi", ex: "The bully pushes the smaller kids.", hint: "'Bulli' — maktabda kichik bolalarni turtib yuradigan bezori." },

```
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

