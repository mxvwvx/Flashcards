const allWords = [

{ en: "painful", uz: "ogʻriqli", ex: "My leg was very painful after the long walk." },
{ en: "sweat", uz: "terlamoq", ex: "He was running in the park and starting to sweat." },
{ en: "horrible", uz: "juda yomon", ex: "The food was horrible and made me sick." },
{ en: "tongue", uz: "til", ex: "My tongue hurts after eating the hot sauce." },
{ en: "mild", uz: "achchiq emas, yengil", ex: "The sauce is mild, so it is not spicy." },
{ en: "had a kick", uz: "kuchli, achchiq taʼmga ega", ex: "The sauce really had a kick." },
{ en: "flavor", uz: "taʼm", ex: "The soup has a rich, spicy flavor." },
{ en: "hurry", uz: "shoshilinch", ex: "I am in a hurry so I cannot talk now." },
{ en: "customs", uz: "anʼanaviy odatlar, madaniy urf‑odatlar", ex: "Every country has its own customs and traditions." },
{ en: "habit", uz: "odatiy amal", ex: "She has a habit of reading before bed." },
{ en: "routine", uz: "kundalik tartib, odatiy ishlar", ex: "I try to follow a healthy morning routine every day." },
{ en: "remain", uz: "davom etib qolmoq", ex: "The problem remains unsolved." },
{ en: "raw", uz: "pishmagan, xom", ex: "She likes to eat a raw egg." },
{ en: "consist", uz: "iborat boʻlmoq, tashkil topmoq", ex: "The meal consists of soup, salad, and fresh bread." },
{ en: "treat", uz: "mehmon qilmoq", ex: "Let me treat you to a cup of hot coffee." },
{ en: "oat", uz: "sulali don", ex: "She eats a bowl of warm oats for breakfast." },
{ en: "boiled", uz: "qaynatilgan", ex: "The boiled carrots are soft." },
{ en: "seaweed", uz: "suv oʻti, dengiz oʻti", ex: "We saw a lot of seaweed washed up on the beach." },
{ en: "as well", uz: "ham, shuningdek", ex: "She likes tea, and she likes coffee as well." },
{ en: "ham", uz: "choʻchqa jamboni", ex: "I like ham on my sandwich." },
{ en: "pan con tomate", uz: "pomidor va zaytun moyi surtilgan qovurilgan non", ex: "We ordered some fresh pan con tomate for breakfast." },
{ en: "affair", uz: "voqea", ex: "The meeting was a formal affair." },
{ en: "option", uz: "tanlov", ex: "You have many options for dinner." },
{ en: "stuffed", uz: "toʻldirilgan, ichiga biror narsa solingan", ex: "The chef served stuffed peppers for dinner." },
{ en: "dip", uz: "tezda suyuqlikka botirmoq", ex: "She dipped the biscuit in tea." },
{ en: "serve", uz: "tortmoq, dasturxonga tortmoq", ex: "They served dinner at seven o'clock in the evening." },
{ en: "itself", uz: "oʻzi", ex: "The problem itself is simple." },
{ en: "typical", uz: "odatiy, xarakterli", ex: "This is a typical day in our busy office." },
{ en: "vary", uz: "turlicha boʻlmoq, farq qilmoq", ex: "The prices of these books vary from shop to shop." },
{ en: "cuisine", uz: "mamlakatga xos taomlar", ex: "Indian cuisine is known for its spices." },
{ en: "below", uz: "quyi, pastda", ex: "Below you will find the list of items." },
{ en: "according to", uz: "…ga koʻra, …ga binoan", ex: "According to the teacher, the test is tomorrow." },

// Yangi so'zlar
{ en: "attack", uz: "kimnidir zarar yetkazmoq, oʻldirmoq", ex: "The police arrested the man who tried to attack the officer." },
{ en: "sausage", uz: "sosiska, kolbasa", ex: "He likes to eat a hot sausage for breakfast." },
{ en: "cultural", uz: "madaniy", ex: "We learned about the cultural traditions of this country." },
{ en: "savoury", uz: "shoʻr, achchiq, shirin boʻlmagan taom", ex: "I prefer to eat a savoury snack instead of sweet cake." },
{ en: "collected", uz: "yigʻilgan, toʻplangan; vazmin, xotirjam", ex: "The seaweed is collected from the sea and then boiled." },
{ en: "ingredient", uz: "tarkibiy qism", ex: "Flour is a basic ingredient in bread." },
{ en: "addition", uz: "qoʻshish", ex: "The addition of the two numbers gives ten." },
{ en: "laverbread", uz: "suvsiz dengiz oʻtidan tayyorlanadigan taom", ex: "People in Wales like to eat laverbread for breakfast." },
{ en: "pastry", uz: "xamirli shirinlik, pishiriq", ex: "I bought a chocolate pastry for breakfast." },
{ en: "roll", uz: "rol, oʻram", ex: "He cut a piece of tape from the roll." },
{ en: "chutney", uz: "achchiq mevali sous", ex: "She served mango chutney with the grilled chicken." },
{ en: "pick", uz: "tanlamoq, tanlab olish", ex: "She will pick a dress for the party." },
{ en: "region", uz: "hudud, mintaqa", ex: "The climate varies from one region to another." },
{ en: "change", uz: "oʻzgarmoq, oʻzgartirmoq", ex: "The weather can change very quickly in the mountains." },
{ en: "instead", uz: "boshqasining oʻrniga", ex: "She took the bus instead of driving." },
{ en: "leche", uz: "sut", ex: "She poured leche into the cup." },
{ en: "adult", uz: "katta yoshdagi odam, voyaga yetgan shaxs", ex: "Tickets are ten dollars for an adult." },
{ en: "include", uz: "ichiga olmoq, oʻz ichiga olmoq", ex: "Does the price include breakfast?" },
{ en: "roti", uz: "yassi non", ex: "We ate warm roti with curry for dinner." },
{ en: "completely", uz: "butunlay, toʻliq", ex: "I completely forgot about the meeting." },
{ en: "kind of", uz: "biroz", ex: "I am kind of tired after working all day." },
{ en: "alive", uz: "tirik", ex: "The plant is still alive even without water." },
// Yangi qo'shilgan oshxona va taomga oid so'zlar:
{ en: "seafood", uz: "dengiz mahsulotlari", ex: "This restaurant is famous for its fresh seafood." },
{ en: "grilled", uz: "grilda pishirilgan", ex: "We had grilled chicken and vegetables for dinner." },
{ en: "bitter", uz: "achchiq, taxir", ex: "Black coffee without sugar tastes very bitter." },
{ en: "light", uz: "yengil (hazm boʻlishi oson)", ex: "I usually eat a light salad for lunch." },
{ en: "grate", uz: "qirgʻichdan oʻtkazmoq", ex: "Please grate some cheese on top of the pasta." },
{ en: "boil", uz: "qaynatmoq", ex: "Boil the water before adding the potatoes." },
{ en: "chop", uz: "maydalab toʻgʻramoq", ex: "Chop the onions and carrots into small pieces." },
{ en: "grill", uz: "grilda pishirmoq", ex: "We are going to grill burgers in the backyard." },
{ en: "peel", uz: "poʻstini artmoq", ex: "You need to peel the apples before making the pie." },
{ en: "stir", uz: "aralashtirmoq", ex: "Stir the soup slowly so it does not burn." },
{ en: "pour", uz: "(suyuqlikni)quymoq", ex: "She poured hot tea into the cups." },
{ en: "dairy products", uz: "sut mahsulotlari", ex: "Milk, cheese, and yogurt are common dairy products." },
{ en: "roast", uz: "kuydirib qovurmoq", ex: "We always roast a turkey for the holiday dinner." },

    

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
