const poems = [
{
title: "أراك عصي الدمع",
poet: "أبو فراس الحمداني",
era: "العباسي",
category: "فخر",
text: "أراكَ عَصِيَّ الدَمعِ شيمَتُكَ الصَبرُ\n أَما لِلَهوى نَهيٌ عَلَيكَ وَلا أَمرُ",
bio: "شاعر أموي وفارس من بني حمدان، اشتهر بشجاعته وعزة نفسه رغم أسره.",
expl: "قصيدة فخرية يعاتب فيها نفسه على الحب معتزاً بشجاعته وصبره."
},
{
title: "اصفيح ماء",
poet: "صفي الدين الحلي  ",
era: "المملوكي",
category: "غزل",
text: " ما كُنتُ أَعلَمُ قَبلَ مَوتِكَ موقِناً َ\nانَّ البُدورَ غُروبُها في الماءِ   ",
bio: "شاعر حديث من اشهر شعراء عصره, اشتهر بلغته الصعبة وثراءه اللغوي",
expl: "  قصيدة مثلت شوقه بكل حب ",
},{
title: " امعاوية ان",
poet: "الوليد بن عقبة",
era: "الاموي",
category: "مدح",
text: " أَيُّ العُيونِ تُجانِبُ الأَقذاءَ  \n أَم أَيُّ قَلبٍ يَقطَعُ البُرَحاءَ",
bio: "شاعر صحابي من فتيان قريش وشعرائهم وأجوادهم" ,
expl: " قصيدة يشجع بها قومه على القتال بلغة سلسة مفهومة المعاني  "
},
{
title: " اي العيون",
poet: "الشريف الرضي ",
era: "العباسي",
category: "غزل",
text: " أَيُّ العُيونِ تُجانِبُ الأَقذاءَ  \n أَم أَيُّ قَلبٍ يَقطَعُ البُرَحاءَ  ",
bio: "شاعر عباسي من اشهر شعراء عصره, اشتهر بالتنوع فقد قال الشعر بالموضوعات المختلفة",
expl: " قصيدة تصف الحكمة والتزهد والغزل بـ 65 بيت شعري  "
},

{
title: " اشكو الى الله ",
poet: "الشريف الرضي ",
era: "العباسي",
category: "حماسة",
text: " أَيُّ العُيونِ تُجانِبُ الأَقذاءَ \n  أَم أَيُّ قَلبٍ يَقطَعُ البُرَحاءَ  ",
bio: "شاعر عباسي من اشهر شعراء عصره, اشتهر بالتنوع فقد قال الشعر بالموضوعات المختلفة",
expl: " قصيدة تصف الحكمة والتزهد والغزل بـ 65 بيت شعري  "
},

{
title: "وقل خيل الكريهة",
poet: "عنترة بن شداد",
era: "الجاهلي",
category: "حماسة",
text: "وَلَقَد ذَكَرتُكِ وَالرِماحُ نَواهِلاً\nمِنّي وَبيضُ الهِندِ تَقطُرُ مِن دَمي",
bio: "فارس وشاعر جاهلي، عُرِف بشجاعته الفائقة وعشقه لعبلة.",
expl: "قصيدة حماسية يصف فيها بطولته في المعارك وذكرى محبوبته وسط السيوف."
},
{
title: "واني لتعروني",
poet: "عروة بن حزام",
era: "الاسلامي",
category: "غزل",
text: "اليك اشكو عرق دهري ذي خبل",
bio: "شاعر اسلامي من بني عذرة اشتهر ببحبه لابنة عمه عفراءوقال فيها الشعر حتى وافاه الاجل.",
expl: "قصيدة عتب يعاتب فيها قلبه وزمانه على الحب ويحادثها من خلف الحروف "
},
{
title: "حيوا امامة",
poet: "جرير",
era: "اموي",
category: "هجاء",
text: " إِنّي وَجَدِّكِ لَو أَرَدتِ زِيادَةً   في الحُبِّ عِندِيَ ما وَجَدتِ مَزيدا   ",
bio: "شاعر اموي من اشهر شعراء عصره, اشتهر بنقائضه مع الفرزدق والاخطل.",
expl: " قصيدة شوقه لمحبوبته, بلغة سهلة بعيدة عن التكلف  "
},
{
title: "ارق على ارق ",
poet: " ابو الطيب المتنبي",
era: "العباسي",
category: "مدح",
text: "أَرَقٌ عَلى أَرَقٍ وَمِثلِيَ يَأرَقُ   وَجَوىً يَزيدُ وَعَبرَةٌ تَتَرَقرَقُ  ",
bio: "احمد بن الحسين بن الحسن الكوفي الكندي اشهر شعراء العصر العباسي واحد مفاخر الادب  العربي قال الشعر في غرض المدح والحكمة واغراض شتى",
expl: "قصيدة من البحر الكامل يصف بها الشار شوقه ثم ينتقل للتزهد بالدنيا ووصفها بالزال والفناء"
},
{
title: " لعينيك", 
poet: "ابو الطيب المتنبي  ",
era: "العباسي",
category: "غزل",
text: "  وَما كُنتُ مِمَّن يَدخُلُ العِشقُ قَلبَهُ   وَلَكِنَّ مَن يُبصِر جُفونَكِ يَعشَقِ   ",
bio: "احمد بن الحسين بن الحسن الكوفي الكندي اشهر شعراء العصر العباسي واحد مفاخر الادب  العربي قال الشعر في غرض المدح والحكمة واغراض شتى",
expl: "قصيدة من البحر الكامل يصف بها الشار شوقه ثم ينتقل للتزهد بالدنيا ووصفها بالزال والفناء"

},
{
title: " يا نسمة الريح", 
poet: "محمد مهدي الجواهري ",
era: "حديث",
category: "طبيعة",
text: " يا نسمة الريح مِن بين الرياحينِ   حيي الرُصافة عني ثم حَيّيني ",
bio: "شاعر حديث من اشهر شعراء عصره, اشتهر بلغته الصعبة وثراءه اللغوي",
expl: " قصيدة مثلت شوقه لبغداد,حيث يحيي جانب الرصافة بكل نسمة تهب على ارض العراق.",
},
 { 
        title: "أراك عصي الدمع", 
        poet: "أبو فراس الحمداني", 
        era: "العباسي", 
        category: "فخر", 
        text: "أراكَ عَصِيَّ الدَمعِ شيمَتُكَ الصَبرُ\nأَما لِلَهوى نَهيٌ عَلَيكَ وَلا أَمرُ",
        bio: "شاعر أموي وفارس من بني حمدان، اشتهر بشجاعته وعزة نفسه رغم أسره.",
        expl: "قصيدة فخرية يعاتب فيها نفسه على الحب معتزاً بشجاعته وصبره."
    },
    { 
        title: "أقول وقد ناحت بقربي حمامة", 
        poet: "أبو فراس الحمداني", 
        era: "العباسي", 
        category: "غزل", 
        text: "أقولُ وَقَد نَاحَت بِقُربِيَ حَمَامَةٌ\nأَيَا جَارَتَا هَل تَشعُرِينَ بِحَالِي",
        bio: "شاعر أموي وفارس من بني حمدان، اشتهر بشجاعته وعزة نفسه رغم أسره.",
        expl: "قصيدة وجدانية يشارك فيها الطير أحزانه وهموم الغربة."
    },
    { 
        title: "وقل خيل الكريهة", 
        poet: "عنترة بن شداد", 
        era: "الجاهلي", 
        category: "حماسة", 
        text: "وَلَقَد ذَكَرتُكِ وَالرِماحُ نَواهِلاً\nمِنّي وَبيضُ الهِندِ تَقطُرُ مِن دَمي",
        bio: "فارس وشاعر جاهلي، عُرِف بشجاعته الفائقة وعشقه لعبلة.",
        expl: "قصيدة حماسية يصف فيها بطولته في المعارك وذكرى محبوبته وسط السيوف."
    },
    { 
        title: "سكتُّ فغرَّ أعدائي السكوتُ", 
        poet: "عنترة بن شداد", 
        era: "الجاهلي", 
        category: "فخر", 
        text: "سَكَتُّ فَغَرَّ أعدائي السُكوتُ\nوَظَنّوني لأَهلي قَد نَسيتُ",
        bio: "فارس وشاعر جاهلي، عُرِف بشجاعته الفائقة وعشقه لعبلة.",
        expl: "يعتز بشجاعته ويهدد أعداءه بأن صمته يسبق العاصفة."
    },
    { 
        title: "أغار عليها", 
        poet: "العباس بن الأحنف", 
        era: "العباسي", 
        category: "غزل", 
        text: "أُحِبُّكِ حُبّاً لَو يَفُضُّ يَسيرُهُ\nعَلى الخَلقِ ماتَ الخَلقُ مِن شِدَّةِ الحُبِّ",
        bio: "شاعر عباسي عُرف بعفة غزله ورقة مشاعره في العصر العباسي.",
        expl: "تعبير مبالغ فيه عن شدة الحب وعجز القلوب عن تحمله."
    },
    { 
        title: "الخيل والليل", 
        poet: "المتنبي", 
        era: "العباسي", 
        category: "فخر", 
        text: "الخَيلُ وَاللَيلُ وَالبَيداءُ تَعرِفُني\nوَالسَيفُ وَالرُمحُ وَالقِرطاسُ وَالقَلَمُ",
        bio: "أبو الطيب المتنبي، شاعر حكيم وأحد أعظم مفاخر اللغة العربية.",
        expl: "أشهر بيت فخر في العربية يؤكد فيه مكانته كفارس وأديب."
    },
    { 
        title: "بأبي وأمي أنت", 
        poet: "المتنبي", 
        era: "العباسي", 
        category: "غزل", 
        text: "نَضَرُ الإِلهُ وَجهَ مَن أَهواهُما\nوَمَنِ استَحَلَّ دَمِي وَمَن لَم يَفعَلا",
        bio: "أبو الطيب المتنبي، شاعر حكيم وأحد أعظم مفاخر اللغة العربية.",
        expl: "غزل رفيع يجمع بين المحبة والتسليم لسلطان الجمال."
    },
    { 
        title: "قف نبكِ من ذكرى حبيبٍ ومنزلِ", 
        poet: "امرؤ القيس", 
        era: "الجاهلي", 
        category: "غزل", 
        text: "قِفَا نَبكِ مِن ذِكرَى حَبِيبٍ وَمَنزِلِ\nبِسِقطِ اللِّوَى بَينَ الدَّخُولِ فَحَومَلِ",
        bio: "الملك الضليل، وأول من وقف واستوقف وبكى الديار في الشعر الجاهلي.",
        expl: "مستهل المعلقة الشهيرة التي أسست للوقوف على الأطلال."
    },
    { 
        title: "ألا هُبّي بِصَحنِكِ فَاِصبَحينا", 
        poet: "عمرو بن كلثوم", 
        era: "الجاهلي", 
        category: "حماسة", 
        text: "أَلا هُبِّي بِصَحنِكِ فَاِصبَحِينا\nوَلا تُبقِي خُمورَ الأَندَرِينا",
        bio: "شاعر جاهلي فحل، صاحب واحدة من أشهر المعلقات التي تنبض بالفخر.",
        expl: "قصيدة حماسية تفيض بالسيادة القبلية والاعتزاز بالذات."
    },
{
title: "ذوي شبابي", 
poet: "محمد مهدي الجواهري ",
era: "حديث",
category: "فخر",
text: " ذوي شبابي لم بنعم بسراء كما ذوي الغصن ممنوعا عن الماء",
bio: "شاعر حديث من اشهر شعراء عصره, اشتهر بلغته الصعبة وثراءه اللغوي",
expl: " قصيدة مثلت ببلاغة عالية حسه الادراكي في تذق حالات الانسان فقد اجاز وافسر كيف الانسان لاه عن دنياه .",

},
];

let currentCat = "الكل";
let activePoem = poems[0];

const populateFilters = () => {
const poets = [...new Set(poems.map(p => p.poet))];
const eras = [...new Set(poems.map(p => p.era))];
const poetSelect = document.getElementById("poetFilter");
const eraSelect = document.getElementById("eraFilter");

poets.forEach(p => {
poetSelect.innerHTML += `<option value="${p}">${p}</option>`;
});

eras.forEach(e => {
eraSelect.innerHTML += `<option value="${e}">${e}</option>`;
});
};

const render = () => {
const query = document.getElementById("searchInput").value.toLowerCase();
const poet = document.getElementById("poetFilter").value;
const era = document.getElementById("eraFilter").value;

const filtered = poems.filter(p => {
   return (currentCat === "الكل" || p.category === currentCat) &&
       (poet === "الكل" || p.poet === poet) &&
       (era === "الكل" || p.era === era) &&
       (p.title.toLowerCase().includes(query) || p.poet.toLowerCase().includes(query));
    });

document.getElementById("poemsContainer").innerHTML = filtered.length ? filtered.map(p => `
    <div class="poem-card">
        <h3>${p.title}</h3>
        <span class="meta">${p.poet} • ${p.era}</span>
        <div class="poem-text">${p.text}</div>
        <button class="copy-btn" onclick="copyText(this, \`${p.text}\`)">نسخ الأبيات</button>
    </div>
`).join("") : '<p style="text-align:center; grid-column: 1/-1;">لا توجد قصائد تطابق بحثك.</p>';

activePoem = filtered[0] || poems[0];
document.getElementById("sugTitle").innerText = activePoem.title;
document.getElementById("sugPoet").innerText = `${activePoem.poet} (${activePoem.era})`;
document.getElementById("sugText").innerText = activePoem.text;
};

window.openModal = (type) => {
document.getElementById("modalTitle").innerText = type === 'poet'
?` عن الشاعر: ${activePoem.poet}`
:` تفسير: ${activePoem.title}` ;
document.getElementById("modalBody").innerText = type === 'poet' ? activePoem.bio : activePoem.expl;
document.getElementById("modal").style.display = 'flex';
};

window.closeModal = () => document.getElementById("modal").style.display = 'none';

window.copyText = (btn, text) => {
navigator.clipboard.writeText(text);
btn.innerText = "تم النسخ ✓";
setTimeout(() => btn.innerText = "نسخ الأبيات", 1500);
};

document.querySelectorAll(".filter-btns button").forEach(btn => {
btn.onclick = () => {
document.querySelector(".filter-btns .active").classList.remove("active");
btn.classList.add("active");
currentCat = btn.dataset.cat;
render();
};
});

document.getElementById("searchInput").oninput = render;
document.getElementById("poetFilter").onchange = render;
document.getElementById("eraFilter").onchange = render;

populateFilters();
render();
console.log("JavaScript is working!");
console.log("Number of poems:", poems.length);