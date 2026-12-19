// База резолюций (MOTIONS, CATEGORY_KEYS) подключается из motions.js, главный язык — английский.
// Переводы резолюций — файлы lang/<код>.js, грузятся по требованию (русский тоже).

// ==== ЯЗЫК ====
// Поддерживаемые языки. en встроен в motions.js, остальные — в lang/*.js
const SUPPORTED_LANGS = ["ru", "en", "de", "es", "pt", "fr", "hi", "ar", "id"];
const RTL_LANGS = ["ar"];
const APP_VERSION = 9; // то же число, что ?v=… в index.html
// Названия языков на них самих (для списка в настройках)
const LANG_NAMES = {
  ru: "Русский", en: "English", de: "Deutsch", es: "Español", pt: "Português",
  fr: "Français", hi: "हिन्दी", ar: "العربية", id: "Bahasa Indonesia"
};

// Множественное число по правилам языка (Intl.PluralRules): forms = { one, few, many, other, ... }
const pluralRules = {};
function pluralForm(code, n, forms) {
  const rules = pluralRules[code] || (pluralRules[code] = new Intl.PluralRules(code));
  const cat = rules.select(n);
  return forms[cat] !== undefined ? forms[cat] : forms.other;
}

// Все надписи интерфейса
const i18n = {
  ru: {
    settingsTitle: "Настройки",
    languageTitle: "Язык",
    formatsTitle: "Форматы",
    randomCatsTitle: "Рандом из категорий",
    selectAll: "Все",
    fmt: { parl: "Парламентские", wsdc: "Школьные", kp: "Карл Поппер", pf: "Публичный форум", ld: "Линкольн — Дуглас" },
    close: "Закрыть",
    greetings: ["Этот раунд будет о...", "Тема этой игры...", "Сегодняшняя резолюция:"],
    categoriesTitle: "Категории:",
    allTitle: "Все резолюции:",
    likedTitle: "Мои резолюции:",
    allCard: "Все",
    resolutions: n => `${n} ${plural(n, "резолюция", "резолюции", "резолюций")}`,
    categories: n => `${n} ${plural(n, "категория", "категории", "категорий")}`,
    showMore: n => `Показать ещё ${n}`,
    likedCount: (n, total) => `лайкнуто: ${n} из ${total}`,
    likedNone: "пока пусто",
    emptyTitle: "Пока ничего не лайкнуто",
    emptyHint: "Нажми на сердечко у резолюции, и она появится здесь",
    infoslide: "Инфослайд",
    like: "Лайк",
    unlike: "Убрать лайк"
  },
  en: {
    settingsTitle: "Settings",
    languageTitle: "Language",
    formatsTitle: "Formats",
    randomCatsTitle: "Random from categories",
    selectAll: "All",
    fmt: { parl: "Parliamentary", wsdc: "World Schools", kp: "Karl Popper", pf: "Public Forum", ld: "Lincoln–Douglas" },
    close: "Close",
    greetings: ["This round will be about...", "The topic is...", "Today's motion:"],
    categoriesTitle: "Categories:",
    allTitle: "All motions:",
    likedTitle: "My motions:",
    allCard: "All",
    resolutions: n => `${n} ${n === 1 ? "motion" : "motions"}`,
    categories: n => `${n} ${n === 1 ? "category" : "categories"}`,
    showMore: n => `Show ${n} more`,
    likedCount: (n, total) => `liked: ${n} of ${total}`,
    likedNone: "nothing here yet",
    emptyTitle: "No liked motions yet",
    emptyHint: "Tap the heart on a motion and it will appear here",
    infoslide: "Infoslide",
    like: "Like",
    unlike: "Remove like"
  },
  de: {
    settingsTitle: "Einstellungen",
    languageTitle: "Sprache",
    formatsTitle: "Formate",
    randomCatsTitle: "Zufall aus Kategorien",
    selectAll: "Alle",
    fmt: { parl: "Parlamentarisch", wsdc: "Schuldebatten", kp: "Karl Popper", pf: "Public Forum", ld: "Lincoln–Douglas" },
    close: "Schließen",
    greetings: ["In dieser Runde geht es um...", "Das Thema lautet...", "Der Antrag des Tages:"],
    categoriesTitle: "Kategorien:",
    allTitle: "Alle Anträge:",
    likedTitle: "Meine Anträge:",
    allCard: "Alle",
    resolutions: n => `${n} ${n === 1 ? "Antrag" : "Anträge"}`,
    categories: n => `${n} ${n === 1 ? "Kategorie" : "Kategorien"}`,
    showMore: n => `${n} weitere anzeigen`,
    likedCount: (n, total) => `gemerkt: ${n} von ${total}`,
    likedNone: "noch leer",
    emptyTitle: "Noch keine Anträge gemerkt",
    emptyHint: "Tippe auf das Herz bei einem Antrag, dann erscheint er hier",
    infoslide: "Infoslide",
    like: "Merken",
    unlike: "Nicht mehr merken"
  },
  es: {
    settingsTitle: "Ajustes",
    languageTitle: "Idioma",
    formatsTitle: "Formatos",
    randomCatsTitle: "Aleatorio entre categorías",
    selectAll: "Todas",
    fmt: { parl: "Parlamentario", wsdc: "Escolar", kp: "Karl Popper", pf: "Foro Público", ld: "Lincoln–Douglas" },
    close: "Cerrar",
    greetings: ["Esta ronda tratará sobre...", "El tema es...", "La moción de hoy:"],
    categoriesTitle: "Categorías:",
    allTitle: "Todas las mociones:",
    likedTitle: "Mis mociones:",
    allCard: "Todas",
    resolutions: n => `${n} ${n === 1 ? "moción" : "mociones"}`,
    categories: n => `${n} ${n === 1 ? "categoría" : "categorías"}`,
    showMore: n => `Mostrar ${n} más`,
    likedCount: (n, total) => `me gusta: ${n} de ${total}`,
    likedNone: "aún está vacío",
    emptyTitle: "Aún no te gusta ninguna moción",
    emptyHint: "Toca el corazón de una moción y aparecerá aquí",
    infoslide: "Infoslide",
    like: "Me gusta",
    unlike: "Quitar me gusta"
  },
  pt: {
    settingsTitle: "Configurações",
    languageTitle: "Idioma",
    formatsTitle: "Formatos",
    randomCatsTitle: "Sorteio entre categorias",
    selectAll: "Todas",
    fmt: { parl: "Parlamentar", wsdc: "Escolar", kp: "Karl Popper", pf: "Fórum Público", ld: "Lincoln–Douglas" },
    close: "Fechar",
    greetings: ["Esta rodada será sobre...", "O tema é...", "A moção de hoje:"],
    categoriesTitle: "Categorias:",
    allTitle: "Todas as moções:",
    likedTitle: "Minhas moções:",
    allCard: "Todas",
    resolutions: n => `${n} ${n === 1 ? "moção" : "moções"}`,
    categories: n => `${n} ${n === 1 ? "categoria" : "categorias"}`,
    showMore: n => `Mostrar mais ${n}`,
    likedCount: (n, total) => `curtidas: ${n} de ${total}`,
    likedNone: "ainda está vazio",
    emptyTitle: "Nenhuma moção curtida ainda",
    emptyHint: "Toque no coração de uma moção e ela aparecerá aqui",
    infoslide: "Infoslide",
    like: "Curtir",
    unlike: "Descurtir"
  },
  fr: {
    settingsTitle: "Réglages",
    languageTitle: "Langue",
    formatsTitle: "Formats",
    randomCatsTitle: "Tirage parmi les catégories",
    selectAll: "Toutes",
    fmt: { parl: "Parlementaire", wsdc: "Scolaire", kp: "Karl Popper", pf: "Forum public", ld: "Lincoln–Douglas" },
    close: "Fermer",
    greetings: ["Ce tour portera sur...", "Le sujet est...", "La motion du jour :"],
    categoriesTitle: "Catégories :",
    allTitle: "Toutes les motions :",
    likedTitle: "Mes motions :",
    allCard: "Toutes",
    resolutions: n => `${n} ${n < 2 ? "motion" : "motions"}`,
    categories: n => `${n} ${n < 2 ? "catégorie" : "catégories"}`,
    showMore: n => `Afficher ${n} de plus`,
    likedCount: (n, total) => `aimées : ${n} sur ${total}`,
    likedNone: "c'est encore vide",
    emptyTitle: "Aucune motion aimée pour l'instant",
    emptyHint: "Touchez le cœur d'une motion et elle apparaîtra ici",
    infoslide: "Infoslide",
    like: "J'aime",
    unlike: "Retirer le j'aime"
  },
  hi: {
    settingsTitle: "सेटिंग्स",
    languageTitle: "भाषा",
    formatsTitle: "फ़ॉर्मैट",
    randomCatsTitle: "इन श्रेणियों से रैंडम",
    selectAll: "सभी",
    fmt: { parl: "संसदीय", wsdc: "स्कूल", kp: "कार्ल पॉपर", pf: "पब्लिक फ़ोरम", ld: "लिंकन–डगलस" },
    close: "बंद करें",
    greetings: ["यह राउंड इस बारे में होगा...", "विषय है...", "आज का प्रस्ताव:"],
    categoriesTitle: "श्रेणियाँ:",
    allTitle: "सभी प्रस्ताव:",
    likedTitle: "मेरे प्रस्ताव:",
    allCard: "सभी",
    resolutions: n => `${n} प्रस्ताव`,
    categories: n => `${n} ${n === 1 ? "श्रेणी" : "श्रेणियाँ"}`,
    showMore: n => `${n} और दिखाएँ`,
    likedCount: (n, total) => `पसंद किए गए: ${total} में से ${n}`,
    likedNone: "अभी कुछ नहीं",
    emptyTitle: "अभी तक कोई प्रस्ताव पसंद नहीं किया गया",
    emptyHint: "किसी प्रस्ताव पर दिल को टैप करें, वह यहाँ दिखाई देगा",
    infoslide: "इन्फ़ोस्लाइड",
    like: "पसंद करें",
    unlike: "पसंद हटाएँ"
  },
  ar: {
    settingsTitle: "الإعدادات",
    languageTitle: "اللغة",
    formatsTitle: "صيغ المناظرة",
    randomCatsTitle: "اختيار عشوائي من الفئات",
    selectAll: "الكل",
    fmt: { parl: "برلمانية", wsdc: "المدارس", kp: "كارل بوبر", pf: "المنتدى العام", ld: "لينكولن–دوغلاس" },
    close: "إغلاق",
    greetings: ["ستكون هذه الجولة عن...", "الموضوع هو...", "مذكرة اليوم:"],
    categoriesTitle: "الفئات:",
    allTitle: "جميع المذكرات:",
    likedTitle: "مذكراتي:",
    allCard: "الكل",
    resolutions: n => pluralForm("ar", n, { one: "مذكرة واحدة", two: "مذكرتان", few: `${n} مذكرات`, other: `${n} مذكرة` }),
    categories: n => pluralForm("ar", n, { one: "فئة واحدة", two: "فئتان", few: `${n} فئات`, other: `${n} فئة` }),
    showMore: n => `عرض ${n} أخرى`,
    likedCount: (n, total) => `المفضلة: ${n} من ${total}`,
    likedNone: "لا شيء بعد",
    emptyTitle: "لم تُعجبك أي مذكرة بعد",
    emptyHint: "اضغط على القلب بجانب أي مذكرة لتظهر هنا",
    infoslide: "الإنفوسلايد",
    like: "إعجاب",
    unlike: "إزالة الإعجاب"
  },
  id: {
    settingsTitle: "Pengaturan",
    languageTitle: "Bahasa",
    formatsTitle: "Format",
    randomCatsTitle: "Acak dari kategori",
    selectAll: "Semua",
    fmt: { parl: "Parlementer", wsdc: "Sekolah", kp: "Karl Popper", pf: "Public Forum", ld: "Lincoln–Douglas" },
    close: "Tutup",
    greetings: ["Ronde ini akan membahas...", "Topiknya adalah...", "Mosi hari ini:"],
    categoriesTitle: "Kategori:",
    allTitle: "Semua mosi:",
    likedTitle: "Mosi saya:",
    allCard: "Semua",
    resolutions: n => `${n} mosi`,
    categories: n => `${n} kategori`,
    showMore: n => `Tampilkan ${n} lagi`,
    likedCount: (n, total) => `disukai: ${n} dari ${total}`,
    likedNone: "masih kosong",
    emptyTitle: "Belum ada mosi yang disukai",
    emptyHint: "Ketuk ikon hati pada sebuah mosi dan mosi itu akan muncul di sini",
    infoslide: "Infoslide",
    like: "Suka",
    unlike: "Batal suka"
  }
};

// Названия категорий (ключи — CATEGORY_KEYS из motions.js)
const categoryNames = {
  ru: {
    politics: "Политика", ir: "Международные отношения", economics: "Экономика", business: "Бизнес и работа", law: "Право и преступность", philosophy: "Мораль и философия", religion: "Религия", education: "Образование", science: "Наука и технологии", health: "Здоровье и медицина", environment: "Экология", media: "СМИ и культура", sport: "Спорт", gender: "Гендер и феминизм", lgbtq: "ЛГБТК+", family: "Семья и отношения", society: "Общество и меньшинства", hypothetical: "Гипотетические миры"
  },
  en: {
    politics: "Politics", ir: "International Relations", economics: "Economics", business: "Business & Work", law: "Law & Crime", philosophy: "Morality & Philosophy", religion: "Religion", education: "Education", science: "Science & Tech", health: "Health & Medicine", environment: "Environment", media: "Media & Culture", sport: "Sport", gender: "Gender & Feminism", lgbtq: "LGBTQ+", family: "Family & Relationships", society: "Society & Minorities", hypothetical: "Hypothetical Worlds"
  },
  de: {
    politics: "Politik", ir: "Internationale Beziehungen", economics: "Wirtschaft", business: "Arbeit & Unternehmen", law: "Recht & Kriminalität", philosophy: "Moral & Philosophie", religion: "Religion", education: "Bildung", science: "Wissenschaft & Technik", health: "Gesundheit & Medizin", environment: "Umwelt", media: "Medien & Kultur", sport: "Sport", gender: "Gender & Feminismus", lgbtq: "LGBTQ+", family: "Familie & Beziehungen", society: "Gesellschaft & Minderheiten", hypothetical: "Hypothetische Welten"
  },
  es: {
    politics: "Política", ir: "Relaciones internacionales", economics: "Economía", business: "Empresa y trabajo", law: "Derecho y crimen", philosophy: "Moral y filosofía", religion: "Religión", education: "Educación", science: "Ciencia y tecnología", health: "Salud y medicina", environment: "Medio ambiente", media: "Medios y cultura", sport: "Deporte", gender: "Género y feminismo", lgbtq: "LGBTQ+", family: "Familia y relaciones", society: "Sociedad y minorías", hypothetical: "Mundos hipotéticos"
  },
  pt: {
    politics: "Política", ir: "Relações internacionais", economics: "Economia", business: "Negócios e trabalho", law: "Direito e crime", philosophy: "Moral e filosofia", religion: "Religião", education: "Educação", science: "Ciência e tecnologia", health: "Saúde e medicina", environment: "Meio ambiente", media: "Mídia e cultura", sport: "Esporte", gender: "Gênero e feminismo", lgbtq: "LGBTQ+", family: "Família e relacionamentos", society: "Sociedade e minorias", hypothetical: "Mundos hipotéticos"
  },
  fr: {
    politics: "Politique", ir: "Relations internationales", economics: "Économie", business: "Entreprise et travail", law: "Droit et crime", philosophy: "Morale et philosophie", religion: "Religion", education: "Éducation", science: "Sciences et tech", health: "Santé et médecine", environment: "Environnement", media: "Médias et culture", sport: "Sport", gender: "Genre et féminisme", lgbtq: "LGBTQ+", family: "Famille et relations", society: "Société et minorités", hypothetical: "Mondes hypothétiques"
  },
  hi: {
    politics: "राजनीति", ir: "अंतरराष्ट्रीय संबंध", economics: "अर्थशास्त्र", business: "व्यापार और काम", law: "कानून और अपराध", philosophy: "नैतिकता और दर्शन", religion: "धर्म", education: "शिक्षा", science: "विज्ञान और तकनीक", health: "स्वास्थ्य और चिकित्सा", environment: "पर्यावरण", media: "मीडिया और संस्कृति", sport: "खेल", gender: "जेंडर और नारीवाद", lgbtq: "LGBTQ+", family: "परिवार और रिश्ते", society: "समाज और अल्पसंख्यक", hypothetical: "काल्पनिक दुनिया"
  },
  ar: {
    politics: "السياسة", ir: "العلاقات الدولية", economics: "الاقتصاد", business: "الأعمال والعمل", law: "القانون والجريمة", philosophy: "الأخلاق والفلسفة", religion: "الدين", education: "التعليم", science: "العلوم والتكنولوجيا", health: "الصحة والطب", environment: "البيئة", media: "الإعلام والثقافة", sport: "الرياضة", gender: "النوع الاجتماعي والنسوية", lgbtq: "مجتمع الميم", family: "الأسرة والعلاقات", society: "المجتمع والأقليات", hypothetical: "عوالم افتراضية"
  },
  id: {
    politics: "Politik", ir: "Hubungan Internasional", economics: "Ekonomi", business: "Bisnis & Pekerjaan", law: "Hukum & Kejahatan", philosophy: "Moral & Filsafat", religion: "Agama", education: "Pendidikan", science: "Sains & Teknologi", health: "Kesehatan & Kedokteran", environment: "Lingkungan", media: "Media & Budaya", sport: "Olahraga", gender: "Gender & Feminisme", lgbtq: "LGBTQ+", family: "Keluarga & Hubungan", society: "Masyarakat & Minoritas", hypothetical: "Dunia Hipotetis"
  }
};

const LANG_KEY = "randomizer-lang";

// Язык системы: первый из navigator.languages, который мы поддерживаем; иначе английский
function systemLang() {
  const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
  for (const l of list) {
    const code = String(l).toLowerCase().split("-")[0];
    if (SUPPORTED_LANGS.includes(code)) return code;
  }
  return "en";
}

// Порядок выбора: ?lang=xx в адресе → сохранённый выбор → язык системы
function initialLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;
  const saved = localStorage.getItem(LANG_KEY);
  if (SUPPORTED_LANGS.includes(saved)) return saved;
  return systemLang();
}
let lang = initialLang();

// Подгрузка файла с переводами lang/<код>.js (для en не нужна)
window.TRANSLATIONS = window.TRANSLATIONS || {};
const langLoading = {};
function loadLang(code) {
  if (code === "en" || window.TRANSLATIONS[code]) return Promise.resolve();
  if (!langLoading[code]) {
    langLoading[code] = new Promise(resolve => {
      const s = document.createElement("script");
      s.src = `lang/${code}.js?v=${APP_VERSION}`;
      s.onload = resolve;
      s.onerror = () => { delete langLoading[code]; resolve(); }; // без файла покажем английский
      document.head.appendChild(s);
    });
  }
  return langLoading[code];
}

const t = () => i18n[lang];
const catName = key => (categoryNames[lang] || {})[key] || categoryNames.en[key] || key;
function textOf(r) {
  const tr = lang === "en" ? null : window.TRANSLATIONS[lang];
  return (tr && tr.m[r.id]) || r.en;
}
function infoOf(r) {
  const tr = lang === "en" ? null : window.TRANSLATIONS[lang];
  return (tr && tr.i[r.id]) || r.info || "";
}

// Резолюции по категориям (в порядке CATEGORY_KEYS) и по id
const allCategories = {};
CATEGORY_KEYS.forEach(k => (allCategories[k] = []));
const resolutionById = new Map();
MOTIONS.forEach(r => {
  (allCategories[r.cat] = allCategories[r.cat] || []).push(r);
  resolutionById.set(r.id, r);
});

// ==== ФОРМАТЫ И КАТЕГОРИИ ДЛЯ РАНДОМА (настройки) ====
// Формат резолюции — поле f в motions.js; если его нет, резолюция парламентская
const FORMATS = ["parl", "wsdc", "kp", "pf", "ld"];
const formatsOf = r => r.f || ["parl"];
// Короткие пометки формата (на карточке и в настройках)
const formatTag = code => ({ parl: lang === "ru" ? "BP · АПФ" : "BP · AP", wsdc: "WSDC", kp: "KP", pf: "PF", ld: "LD" })[code];
const FMT_KEY = "randomizer-formats";
const EXCL_CATS_KEY = "randomizer-excluded-cats"; // храним выключенные, чтобы новые категории были включены сами

function readList(key) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return Array.isArray(v) ? v : null;
  } catch (e) { return null; }
}
function writeList(key, set) {
  try { localStorage.setItem(key, JSON.stringify([...set])); } catch (e) {}
}
let selFormats = new Set((readList(FMT_KEY) || FORMATS).filter(f => FORMATS.includes(f)));
if (selFormats.size === 0) selFormats = new Set(FORMATS);
let excludedCats = new Set(readList(EXCL_CATS_KEY) || []);

// Категории, в которых остались только резолюции выбранных форматов
let catsCache = null, catsCacheKey = "";
function cats() {
  const base = allCategories;
  const cacheKey = [...selFormats].sort().join(",");
  if (cacheKey !== catsCacheKey) {
    catsCache = {};
    for (const key in base) {
      const list = base[key].filter(r => formatsOf(r).some(f => selFormats.has(f)));
      if (list.length) catsCache[key] = list;
    }
    catsCacheKey = cacheKey;
  }
  return catsCache;
}

// ==== ИКОНКИ ====
const heartOutline = `<svg viewBox="0 0 27 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.5 3.8387C11.0008 0.818298 6.82469 -0.115138 3.69338 2.65065C0.562054 5.41643 0.121207 10.0406 2.58025 13.3118C4.62478 16.0314 10.8122 21.7676 12.8401 23.6241C13.067 23.8318 13.1804 23.9357 13.3128 23.9764C13.4282 24.012 13.5546 24.012 13.6702 23.9764C13.8025 23.9357 13.9158 23.8318 14.1428 23.6241C16.1707 21.7676 22.3581 16.0314 24.4027 13.3118C26.8617 10.0406 26.4746 5.38734 23.2895 2.65065C20.1043 -0.0860429 15.9992 0.818298 13.5 3.8387Z" stroke="#FFCB6B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const heartFilled = `<svg viewBox="0 0 21 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.5 3.09865C8.60064 0.866179 5.42676 0.176248 3.04697 2.22052C0.667161 4.2648 0.332117 7.6827 2.20099 10.1005C3.75483 12.1107 8.4573 16.3504 9.99851 17.7227C10.1709 17.8762 10.2571 17.9529 10.3577 17.9831C10.4454 18.0094 10.5415 18.0094 10.6293 17.9831C10.7299 17.9529 10.816 17.8762 10.9885 17.7227C12.5297 16.3504 17.2321 12.1107 18.786 10.1005C20.6549 7.6827 20.3607 4.24329 17.94 2.22052C15.5193 0.197753 12.3994 0.866179 10.5 3.09865Z" fill="#FFCB6B" stroke="#FFCB6B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const heartRed = `<svg viewBox="0 0 21 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.5 3.09865C8.60064 0.866179 5.42676 0.176248 3.04697 2.22052C0.667161 4.2648 0.332117 7.6827 2.20099 10.1005C3.75483 12.1107 8.4573 16.3504 9.99851 17.7227C10.1709 17.8762 10.2571 17.9529 10.3577 17.9831C10.4454 18.0094 10.5415 18.0094 10.6293 17.9831C10.7299 17.9529 10.816 17.8762 10.9885 17.7227C12.5297 16.3504 17.2321 12.1107 18.786 10.1005C20.6549 7.6827 20.3607 4.24329 17.94 2.22052C15.5193 0.197753 12.3994 0.866179 10.5 3.09865Z" fill="#FF6B6B" stroke="#FF6B6B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const copyIconSvg = `<svg viewBox="0 0 25 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M8.65385 5.90217e-07H13.8544C16.2105 -2.54563e-05 18.0767 -3.856e-05 19.5372 0.199439C21.0403 0.404711 22.2569 0.83724 23.2164 1.81185C24.1758 2.78647 24.6016 4.02231 24.8037 5.54918C25 7.03281 25 8.92851 25 11.3219V19.2093C25 21.6475 23.241 23.6685 20.9417 24.034C20.7648 25.029 20.4262 25.8783 19.7457 26.5697C18.974 27.3535 18.0024 27.6907 16.8484 27.8483C15.7369 28 14.3237 28 12.5704 28H8.58346C6.83013 28 5.41692 28 4.30538 27.8483C3.15141 27.6907 2.17987 27.3535 1.40808 26.5697C0.636411 25.7857 0.304487 24.7988 0.149359 23.6265C2.64018e-07 22.4974 -8.34465e-07 21.0619 -8.34465e-07 19.2808V12.6262C-8.34465e-07 10.8452 2.64018e-07 9.40959 0.149359 8.28051C0.304487 7.10828 0.636411 6.12128 1.40808 5.33739C2.08872 4.64609 2.92474 4.30221 3.90423 4.12253C4.2641 1.78686 6.25359 5.90217e-07 8.65385 5.90217e-07ZM5.92397 3.93455C6.31218 2.78207 7.38769 1.95349 8.65385 1.95349H13.7821C16.2267 1.95349 17.9634 1.95556 19.281 2.1355C20.5708 2.31165 21.314 2.64202 21.8565 3.19317C22.3991 3.74433 22.7243 4.49922 22.8977 5.80948C23.0749 7.14783 23.0769 8.91205 23.0769 11.3953V19.2093C23.0769 20.4955 22.2612 21.588 21.1267 21.9823C21.1539 21.1881 21.1539 20.2898 21.1538 19.2808V12.6262C21.1539 10.8452 21.1539 9.40959 21.0045 8.28051C20.8493 7.10828 20.5174 6.12128 19.7457 5.33739C18.974 4.55349 18.0024 4.21633 16.8484 4.05872C15.7369 3.90693 14.3237 3.90695 12.5704 3.90698H8.58346C7.59013 3.90696 6.7059 3.90695 5.92397 3.93455ZM18.3859 6.71871C18.0311 6.35828 17.5329 6.12328 16.5922 5.9948C15.6238 5.86254 14.3403 5.86047 12.5 5.86047H8.65385C6.81359 5.86047 5.53013 5.86254 4.56167 5.9948C3.6209 6.12328 3.12282 6.35828 2.76795 6.71871C2.41308 7.07914 2.18179 7.5852 2.05526 8.54081C1.92513 9.52452 1.92308 10.8283 1.92308 12.6977V19.2093C1.92308 21.0787 1.92513 22.3824 2.05526 23.3662C2.18179 24.3218 2.41308 24.8278 2.76795 25.1883C3.12282 25.5488 3.6209 25.7837 4.56167 25.9122C5.53013 26.0444 6.81359 26.0465 8.65385 26.0465H12.5C14.3403 26.0465 15.6238 26.0444 16.5922 25.9122C17.5329 25.7837 18.0311 25.5488 18.3859 25.1883C18.7407 24.8278 18.9721 24.3218 19.0985 23.3662C19.2287 22.3824 19.2308 21.0787 19.2308 19.2093V12.6977C19.2308 10.8283 19.2287 9.52452 19.0985 8.54081C18.9721 7.5852 18.7407 7.07914 18.3859 6.71871Z" fill="#FFCB6B"/></svg>`;

const copyDoneSvg = `<svg viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 13L10 19L21 6" stroke="#FFCB6B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const refreshIconSvg = `<svg viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M25 12.5022C25 14.974 24.2669 17.3903 22.8934 19.4456C21.5199 21.5008 19.5676 23.1027 17.2835 24.0487C14.9995 24.9946 12.4861 25.2421 10.0614 24.7599C7.63661 24.2776 5.40933 23.0873 3.66117 21.3395C1.91301 19.5916 0.722505 17.3647 0.24019 14.9404C-0.242126 12.516 0.00541606 10.0031 0.951511 7.71944C1.89761 5.43575 3.49976 3.48386 5.55538 2.11058C7.61099 0.737296 10.0277 0.00431072 12.5 0.00431072C14.8668 -0.00359044 17.1864 0.666685 19.1841 1.9358L20.7875 0.332663C20.9467 0.17354 21.1496 0.0652742 21.3704 0.0215986C21.5912 -0.0220769 21.8201 0.000805551 22.0279 0.0873435C22.2357 0.173882 22.4131 0.320176 22.5376 0.507671C22.6621 0.695166 22.7281 0.915414 22.7273 1.14048V5.68515C22.7273 5.98648 22.6076 6.27547 22.3944 6.48854C22.1813 6.70161 21.8923 6.82132 21.5909 6.82132H17.0455C16.8207 6.82127 16.6011 6.75461 16.4143 6.62976C16.2274 6.50491 16.0818 6.32749 15.9958 6.11991C15.9098 5.91233 15.8873 5.68392 15.9312 5.46356C15.975 5.2432 16.0832 5.04077 16.242 4.88188L17.5227 3.60142C15.9924 2.73014 14.261 2.27349 12.5 2.27665C10.4772 2.27665 8.4999 2.87636 6.81804 3.99996C5.13617 5.12355 3.82531 6.72055 3.05124 8.58902C2.27716 10.4575 2.07462 12.5135 2.46925 14.4971C2.86387 16.4806 3.83792 18.3026 5.26823 19.7327C6.69854 21.1627 8.52086 22.1366 10.5048 22.5312C12.4887 22.9257 14.545 22.7232 16.4138 21.9493C18.2826 21.1753 19.8799 19.8647 21.0037 18.1831C22.1275 16.5016 22.7273 14.5246 22.7273 12.5022C22.7273 12.2008 22.847 11.9118 23.0601 11.6988C23.2732 11.4857 23.5623 11.366 23.8636 11.366C24.165 11.366 24.4541 11.4857 24.6672 11.6988C24.8803 11.9118 25 12.2008 25 12.5022Z" fill="#FFCB6B"/></svg>`;

const gridIconSvg = `<svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 16.456C5.5 7.43373 7.43373 5.5 16.456 5.5H27.544C36.5662 5.5 38.5 7.43373 38.5 16.456V27.544C38.5 36.5662 36.5662 38.5 27.544 38.5H16.456C7.43373 38.5 5.5 36.5662 5.5 27.544V16.456Z" stroke="currentColor" stroke-width="2"/><path d="M22 5.5V38.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M38.5 22H5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const diceIconSvg = `<svg viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.85 21.6219C14.85 23.4451 13.3716 24.9219 11.55 24.9219C9.7284 24.9219 8.25 23.4451 8.25 21.6219C8.25 19.7986 9.7284 18.3219 11.55 18.3219C13.3716 18.3219 14.85 19.7986 14.85 21.6219ZM24.75 11.7219C24.75 13.5451 23.2716 15.0219 21.45 15.0219C19.6284 15.0219 18.15 13.5451 18.15 11.7219C18.15 9.89863 19.6284 8.42188 21.45 8.42188C23.2716 8.42188 24.75 9.89863 24.75 11.7219ZM29.7 28.0487C29.7 28.9611 28.9608 29.6987 28.05 29.6987H4.95C4.0392 29.6987 3.3 28.9611 3.3 28.0487V4.94866C3.3 4.03786 4.0392 3.29866 4.95 3.29866H28.05C28.9608 3.29866 29.7 4.03786 29.7 4.94866V28.0487ZM29.7 -0.00134277H3.3C1.4784 -0.00134277 0 1.47706 0 3.29866V29.6987C0 31.5219 1.4784 32.9987 3.3 32.9987H29.7C31.5232 32.9987 33 31.5219 33 29.6987V3.29866C33 1.47706 31.5232 -0.00134277 29.7 -0.00134277Z" fill="currentColor"/></svg>`;

const navHeartIconSvg = `<svg viewBox="0 0 27 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.5 3.8387C11.0008 0.818298 6.82469 -0.115138 3.69338 2.65065C0.562054 5.41643 0.121207 10.0406 2.58025 13.3118C4.62478 16.0314 10.8122 21.7676 12.8401 23.6241C13.067 23.8318 13.1804 23.9357 13.3128 23.9764C13.4282 24.012 13.5546 24.012 13.6702 23.9764C13.8025 23.9357 13.9158 23.8318 14.1428 23.6241C16.1707 21.7676 22.3581 16.0314 24.4027 13.3118C26.8617 10.0406 26.4746 5.38734 23.2895 2.65065C20.1043 -0.0860429 15.9992 0.818298 13.5 3.8387Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const arrowIconSvg = `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.292893 13.7279C-0.0976311 14.1184 -0.0976311 14.7516 0.292893 15.1421C0.683418 15.5327 1.31658 15.5327 1.70711 15.1421L1 14.435L0.292893 13.7279ZM15.435 0.999999C15.435 0.447714 14.9873 -7.97241e-07 14.435 -1.05012e-06L5.43503 -2.49332e-07C4.88274 -5.86507e-07 4.43503 0.447715 4.43503 0.999999C4.43503 1.55228 4.88274 2 5.43503 2L13.435 2L13.435 10C13.435 10.5523 13.8827 11 14.435 11C14.9873 11 15.435 10.5523 15.435 10L15.435 0.999999ZM1 14.435L1.70711 15.1421L15.1421 1.70711L14.435 0.999999L13.7279 0.292893L0.292893 13.7279L1 14.435Z" fill="#FFCB6B"/></svg>`;

// --- иконки для экрана «Все резолюции» ---
const listIconSvg = `<svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="5" cy="7" r="1.5" fill="currentColor"/><circle cx="5" cy="15" r="1.5" fill="currentColor"/><circle cx="5" cy="23" r="1.5" fill="currentColor"/><path d="M12 7H26M12 15H26M12 23H26" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

const gearIconSvg = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" stroke="currentColor" stroke-width="1.8"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const closeIconSvg = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const checkIconSvg = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12.5L10 17.5L19 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const chevronSvg = `<svg viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L7 7L13 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const categoryIcons = {
  politics: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 10H17V18H3V10Z" stroke="black" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 10V3.5H13V10" stroke="black" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 6.6L9.7 7.8L11.7 5.6" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M1.5 10H18.5" stroke="black" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  ir: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_46_955)"><path d="M10 0C4.4775 0 0 4.4775 0 10C0 15.5225 4.4775 20 10 20C15.5225 20 20 15.5225 20 10C20 4.4775 15.5225 0 10 0ZM17.3878 8.75H14.9378C14.7291 6.66375 13.9991 4.735 12.8906 3.07875C15.2272 4.05625 16.9556 6.18281 17.3878 8.75ZM10 16.5759C8.71219 15.1134 7.83687 13.2825 7.58187 11.25H12.4184C12.1631 13.2825 11.2878 15.1134 10 16.5759ZM7.58187 8.75C7.83687 6.7175 8.71219 4.88656 10 3.42406C11.2878 4.88656 12.1631 6.7175 12.4181 8.75H7.58187ZM7.10938 3.07875C6.00094 4.735 5.27094 6.66375 5.06219 8.75H2.61219C3.04438 6.18281 4.77281 4.05625 7.10938 3.07875ZM2.61219 11.25H5.06219C5.27094 13.3363 6.00094 15.265 7.10938 16.9212C4.77281 15.9437 3.04438 13.8172 2.61219 11.25ZM12.8906 16.9212C13.9991 15.2647 14.7291 13.3359 14.9378 11.25H17.3878C16.9556 13.8172 15.2272 15.9437 12.8906 16.9212Z" fill="#394240"/><path d="M17.3878 8.74998C16.9556 6.1828 15.2272 4.05624 12.8906 3.07874C13.9991 4.7353 14.7291 6.66405 14.9378 8.74998H17.3878Z" fill="#2AB714"/><path d="M10.0002 16.5759C11.288 15.1134 12.1633 13.2825 12.4183 11.25H7.58203C7.83703 13.2825 8.71234 15.1134 10.0002 16.5759Z" fill="#2AB714"/><path d="M7.58203 8.74998H12.4186C12.1633 6.71748 11.288 4.88654 10.0002 3.42404C8.71234 4.88654 7.83703 6.71748 7.58203 8.74998Z" fill="#2AB714"/><path d="M2.6123 8.74998H5.0623C5.27105 6.66373 6.00105 4.73499 7.10949 3.07874C4.77293 4.05624 3.04449 6.1828 2.6123 8.74998Z" fill="#2AB714"/><path d="M2.6123 11.25C3.04449 13.8172 4.77293 15.9437 7.10949 16.9212C6.00105 15.265 5.27105 13.3363 5.0623 11.25H2.6123Z" fill="#2AB714"/><path d="M12.8906 16.9212C15.2272 15.9437 16.9556 13.8172 17.3878 11.25H14.9378C14.7291 13.3363 13.9991 15.265 12.8906 16.9212Z" fill="#2AB714"/></g><defs><clipPath id="clip0_46_955"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>`,
  economics: `<svg viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.5 0C6.10749 0 6.6 0.497467 6.6 1.11111V1.58034C8.99125 2.01284 11 3.82757 11 6.2963C11 6.90994 10.5075 7.40741 9.9 7.40741C9.29251 7.40741 8.8 6.90994 8.8 6.2963C8.8 5.04553 7.51887 3.7037 5.5 3.7037C3.48113 3.7037 2.2 5.04553 2.2 6.2963C2.2 7.54711 3.48113 8.88889 5.5 8.88889C8.34123 8.88889 11 10.8634 11 13.7037C11 16.1724 8.99125 17.9871 6.6 18.4197V18.8889C6.6 19.5025 6.10749 20 5.5 20C4.89251 20 4.4 19.5025 4.4 18.8889V18.4197C2.0087 17.9871 0 16.1724 0 13.7037C0 13.0901 0.492492 12.5926 1.1 12.5926C1.70751 12.5926 2.2 13.0901 2.2 13.7037C2.2 14.9545 3.48113 16.2963 5.5 16.2963C7.51887 16.2963 8.8 14.9545 8.8 13.7037C8.8 12.4529 7.51887 11.1111 5.5 11.1111C2.65877 11.1111 0 9.13659 0 6.2963C0 3.82757 2.0087 2.01284 4.4 1.58034V1.11111C4.4 0.497467 4.89251 0 5.5 0Z" fill="#2AB714"/></svg>`,
  business: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="6" width="16" height="11" rx="2.5" stroke="black" stroke-width="1.8"/><path d="M7 6V4.5C7 3.67 7.67 3 8.5 3H11.5C12.33 3 13 3.67 13 4.5V6" stroke="black" stroke-width="1.8"/><path d="M2 11H18" stroke="black" stroke-width="1.8"/></svg>`,
  law: `<svg viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.1932 0.795293C18.6754 0.286014 17.9739 0 17.2425 0C16.5111 0 15.8095 0.286014 15.2918 0.795293C15.2887 0.798198 15.2858 0.801186 15.2828 0.804091L0.294155 15.9446C0.16592 16.0742 0.0749626 16.235 0.0306222 16.4106C-0.0137182 16.5863 -0.00984445 16.7704 0.0418459 16.9441C0.0935362 17.1177 0.191181 17.2747 0.324754 17.3989C0.458328 17.5231 0.623018 17.61 0.801917 17.6507C1.81632 17.8824 2.85418 17.9996 3.89546 18C6.84453 17.9999 9.79378 17.0564 12.5638 15.2065C15.3478 13.3473 16.9679 11.2383 17.0355 11.1495C17.185 10.9531 17.2575 10.7102 17.2399 10.4653C17.2222 10.2204 17.1156 9.99002 16.9395 9.81642L15.5603 8.45681L19.2062 4.62884C19.7171 4.11722 20.0024 3.42738 20 2.70944C19.9976 1.99149 19.7076 1.30354 19.1932 0.795293ZM11.351 13.5526C8.68472 15.3193 5.94596 16.1192 3.1869 15.943L11.6037 7.44091L13.3605 9.17277C13.3766 9.19003 13.3936 9.20685 13.4113 9.22323L13.4156 9.22721L14.8043 10.5962C13.7771 11.7141 12.6177 12.7066 11.351 13.5526ZM17.7302 3.19935C17.7225 3.2069 17.715 3.21454 17.7076 3.22234L14.0966 7.0138L13.049 5.98105L16.7581 2.23432C16.8881 2.10817 17.0635 2.03791 17.246 2.03894C17.4284 2.03996 17.6029 2.11217 17.7315 2.23978C17.86 2.36738 17.9321 2.53999 17.9318 2.71982C17.9316 2.89966 17.8591 3.07207 17.7302 3.19935Z" fill="#F71E24"/></svg>`,
  philosophy: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_46_977)"><path d="M16.3195 1.96325C16.491 1.964 16.6587 2.01483 16.8022 2.10962C16.9464 2.20841 17.0592 2.34707 17.1272 2.50895L19.9288 9.09236C19.9782 9.2078 20.0024 9.33258 19.9998 9.45828V9.46623C19.9998 10.4506 19.6121 11.3947 18.9219 12.0908C18.2317 12.7869 17.2956 13.1779 16.3195 13.1779C15.3434 13.1779 14.4073 12.7869 13.7171 12.0908C13.0269 11.3947 12.6392 10.4506 12.6392 9.46623V9.45828C12.6366 9.33258 12.6608 9.2078 12.7102 9.09236L14.9928 3.72763H10.9118V15.7203L17.0925 18.304C17.2794 18.382 17.4338 18.5229 17.5293 18.7028C17.6247 18.8827 17.6553 19.0904 17.6158 19.2905C17.5764 19.4906 17.4693 19.6707 17.3129 19.8001C17.1564 19.9295 16.9603 20.0002 16.758 20H3.37763C3.17532 20.0002 2.97923 19.9295 2.8228 19.8001C2.66637 19.6707 2.5593 19.4906 2.51983 19.2905C2.48037 19.0904 2.51097 18.8827 2.60642 18.7028C2.70186 18.5229 2.85623 18.382 3.0432 18.304L9.16392 15.7458V3.72763H5.00719L7.28984 9.09236C7.3392 9.2078 7.36341 9.33258 7.36083 9.45828V9.46623C7.36083 10.4506 6.97308 11.3947 6.28289 12.0908C5.5927 12.7869 4.65659 13.1779 3.68051 13.1779C2.70443 13.1779 1.76832 12.7869 1.07813 12.0908C0.387934 11.3947 0.000186563 10.4506 0.000186563 9.46623V9.45828C-0.00239357 9.33258 0.0218146 9.2078 0.0711744 9.09236L2.87283 2.50895C2.93993 2.34698 3.05298 2.20861 3.19779 2.11121C3.34078 2.0151 3.50868 1.96364 3.68051 1.96325H9.16392V0.881394C9.16392 0.647634 9.256 0.423448 9.41989 0.258154C9.58379 0.092861 9.80608 0 10.0379 0C10.2696 0 10.4919 0.092861 10.6558 0.258154C10.8197 0.423448 10.9118 0.647634 10.9118 0.881394V1.96325H16.3195ZM5.5467 9.46782L3.68051 5.08154L1.8159 9.46623L5.5467 9.46782ZM18.1857 9.46782L16.3195 5.08313L14.4533 9.46782H18.1857Z" fill="black"/></g><defs><clipPath id="clip0_46_977"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>`,
  religion: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_46_953)"><path d="M11.2199 2.23999C11.2199 0.959991 12.2599 -0.0400085 13.4999 -0.0400085C14.7799 -0.0400085 15.7799 0.999991 15.7799 2.23999C15.7799 3.51999 14.7399 4.51999 13.4999 4.51999C12.2599 4.51999 11.2199 3.47999 11.2199 2.23999ZM14.7399 4.97999C14.1599 4.65999 13.4199 4.87999 13.0999 5.45999L12.4599 6.61999C12.3799 6.01999 12.2199 5.45999 12.0799 5.21999C11.7599 4.55999 11.3399 4.29999 11.3399 4.29999C9.09992 3.01999 7.89992 5.37999 7.87992 5.45999C7.65992 5.97999 7.35992 6.83999 7.37992 8.51999C7.45992 12.36 9.67992 17.54 9.67992 17.54H5.37992C4.59992 17.54 3.91992 18 3.91992 18.84C3.91992 19.58 4.55992 20.04 5.31992 20.04H11.2999C12.1999 20.04 12.8799 19.54 12.9199 17.84L12.9799 10.74L15.2599 6.57999C15.5399 5.99999 15.3199 5.27999 14.7399 4.97999Z" fill="black"/></g><defs><clipPath id="clip0_46_953"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>`,
  education: `<svg viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.1651 18.3351C19.3265 18.3351 19.4791 18.2618 19.5807 18.1353C19.6823 18.0089 19.7219 17.843 19.6886 17.6838L19.3517 16.0756C19.5435 15.8883 19.6642 15.6269 19.6642 15.3363C19.6642 15.0303 19.5291 14.7589 19.3194 14.5704V8.9854L17.9688 9.82846V14.5704C17.7591 14.7589 17.624 15.0303 17.624 15.3363C17.624 15.627 17.7446 15.8884 17.9365 16.0756L17.5995 17.6838C17.5662 17.8431 17.6059 18.0089 17.7074 18.1353C17.809 18.2617 17.9617 18.3351 18.123 18.3351H19.1651ZM19.6229 5.72638L10.8368 0.240142C10.5795 0.0802602 10.2895 0 9.99938 0C9.70931 0 9.41904 0.0801929 9.16329 0.240142L0.3771 5.72638C0.14249 5.87281 0 6.13144 0 6.4098C0 6.68821 0.14249 6.94692 0.3771 7.09359L9.16325 12.5799C9.419 12.7399 9.70927 12.82 9.99934 12.82C10.2894 12.82 10.5795 12.7398 10.8368 12.5799L19.6229 7.09359C19.8575 6.94699 20 6.68821 20 6.4098C20 6.13144 19.8575 5.87273 19.6229 5.72638ZM9.99934 14.1823C9.45204 14.1823 8.91788 14.0289 8.45227 13.7382L3.32727 10.5378V16.0487C3.32727 17.6797 6.31587 19 9.99934 19C13.6841 19 16.6725 17.6797 16.6725 16.0487V10.5378L11.5477 13.7382C11.0821 14.0289 10.5466 14.1823 9.99934 14.1823Z" fill="black"/></svg>`,
  science: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 10.0001V12.0953C11.1572 12.0953 12.0952 11.1571 12.0952 10.0001H10ZM10 10.0001H7.9048C7.9048 11.1571 8.84282 12.0953 10 12.0953V10.0001ZM10 10.0001V7.90481C8.84282 7.90481 7.9048 8.84289 7.9048 10.0001H10ZM10 10.0001H12.0952C12.0952 8.84289 11.1572 7.90481 10 7.90481V10.0001ZM10 11.0477H10.0105V8.95247H10V11.0477ZM12.963 12.9631C10.7938 15.1324 8.46453 16.6593 6.48935 17.3999C4.41687 18.1771 3.14601 17.9613 2.59234 17.4077L1.11082 18.8892C2.6027 20.3811 5.00785 20.1931 7.22503 19.3618C9.53947 18.4938 12.1136 16.7756 14.4446 14.4446L12.963 12.9631ZM2.59234 17.4077C2.03866 16.854 1.82291 15.5832 2.6001 13.5107C3.3408 11.5354 4.86766 9.20619 7.03693 7.03694L5.55541 5.55541C3.22443 7.88639 1.50621 10.4605 0.638295 12.775C-0.193154 14.9922 -0.381083 17.3973 1.11082 18.8892L2.59234 17.4077ZM7.03693 7.03694C9.20623 4.86767 11.5354 3.3408 13.5106 2.60009C15.5831 1.82291 16.8539 2.03867 17.4077 2.59234L18.8892 1.11081C17.3973 -0.38109 14.9921 -0.193149 12.775 0.638291C10.4605 1.50621 7.88638 3.22443 5.55541 5.55541L7.03693 7.03694ZM17.4077 2.59234C17.9613 3.14602 18.177 4.41688 17.3999 6.48937C16.6592 8.4646 15.1323 10.7938 12.963 12.9631L14.4446 14.4446C16.7756 12.1136 18.4937 9.53954 19.3617 7.22505C20.1932 5.00786 20.3811 2.60271 18.8892 1.11081L17.4077 2.59234ZM12.963 7.03694C15.1323 9.20619 16.6592 11.5354 17.3999 13.5107C18.177 15.5832 17.9613 16.854 17.4077 17.4077L18.8892 18.8892C20.3811 17.3973 20.1932 14.9922 19.3617 12.775C18.4937 10.4605 16.7756 7.88639 14.4446 5.55541L12.963 7.03694ZM17.4077 17.4077C16.8539 17.9613 15.5831 18.1771 13.5106 17.3999C11.5354 16.6593 9.20623 15.1324 7.03693 12.9631L5.55541 14.4446C7.88638 16.7756 10.4605 18.4938 12.775 19.3618C14.9921 20.1931 17.3973 20.3811 18.8892 18.8892L17.4077 17.4077ZM7.03693 12.9631C4.86766 10.7938 3.3408 8.4646 2.6001 6.48937C1.82291 4.41688 2.03866 3.14602 2.59234 2.59234L1.1108 1.11081C-0.381083 2.60271 -0.193154 5.00786 0.638295 7.22505C1.50621 9.53954 3.22443 12.1136 5.55541 14.4446L7.03693 12.9631ZM2.59234 2.59234C3.14601 2.03867 4.41687 1.82291 6.48935 2.60009C8.46453 3.3408 10.7938 4.86767 12.963 7.03694L14.4446 5.55541C12.1136 3.22443 9.53947 1.50621 7.22503 0.638291C5.00785 -0.193149 2.6027 -0.38109 1.1108 1.11081L2.59234 2.59234Z" fill="#2CA9BC"/></svg>`,
  health: `<svg viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.69983 7.05506L10.6623 13.9196L15.9623 9.34324L8.01233 2.4679C7.89612 2.36674 7.75787 2.28644 7.60555 2.23164C7.45322 2.17685 7.28984 2.14864 7.12483 2.14864C6.95981 2.14864 6.79643 2.17685 6.64411 2.23164C6.49178 2.28644 6.35353 2.36674 6.23733 2.4679L2.69983 5.52241C2.58267 5.62275 2.48967 5.74212 2.42621 5.87365C2.36275 6.00518 2.33008 6.14625 2.33008 6.28873C2.33008 6.43122 2.36275 6.57229 2.42621 6.70382C2.48967 6.83535 2.58267 6.95472 2.69983 7.05506Z" fill="#2CA9BC"/><path d="M15.8623 9.2461L8.01233 2.4679C7.89612 2.36674 7.75787 2.28644 7.60555 2.23164C7.45322 2.17685 7.28984 2.14864 7.12483 2.14864C6.95981 2.14864 6.79643 2.17685 6.64411 2.23164C6.49178 2.28644 6.35353 2.36674 6.23733 2.4679L2.69983 5.52241C2.58267 5.62275 2.48967 5.74212 2.42621 5.87365C2.36275 6.00517 2.33008 6.14625 2.33008 6.28873C2.33008 6.43122 2.36275 6.57229 2.42621 6.70382C2.48967 6.83535 2.58267 6.95472 2.69983 7.05506L10.5373 13.8117" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.5 13.5203L15 16.1107M16.85 14.6859L13.3125 11.6314M16.85 8.57692L9.775 14.6859M1 1.00002L4.4 3.9358" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  environment: `<svg viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3913 8.9513C10.3913 10.9078 9.21739 13.647 9.21739 13.647M9.6087 9.73391C9.6087 9.73391 10.7826 6.60348 8.04348 4.25565C5.30435 1.90783 1 2.69043 1 2.69043C1 2.69043 1 5.82087 3.34783 8.16869C5.69565 10.5165 9.6087 9.73391 9.6087 9.73391ZM10.3913 8.16869C10.3913 8.16869 9.21739 5.03826 11.9565 2.69043C14.6957 0.342609 19 1.12522 19 1.12522C19 1.12522 19 4.25565 16.6522 6.60348C14.3043 8.9513 10.3913 8.16869 10.3913 8.16869Z" stroke="#2AB714" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.13063 13.647H14.3045C14.3045 13.647 15.0872 20.6904 9.21759 20.6904C3.34802 20.6904 4.13063 13.647 4.13063 13.647Z" stroke="#2AB714" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  media: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="4" width="16" height="12" rx="3" stroke="black" stroke-width="1.8"/><path d="M8.5 7.5V12.5L12.5 10L8.5 7.5Z" stroke="black" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  sport: `<svg viewBox="0 0 22 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.89998 11.5667C4.16665 11.5667 3.56665 10.9667 3.56665 10.2333V2.23333C3.56665 1.49999 4.16665 0.899994 4.89998 0.899994C5.63332 0.899994 6.23332 1.49999 6.23332 2.23333V10.2333C6.23332 10.9667 5.63332 11.5667 4.89998 11.5667Z" stroke="black" stroke-width="1.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.23324 9.56666C1.4999 9.56666 0.899902 8.96666 0.899902 8.23333V4.23333C0.899902 3.49999 1.4999 2.89999 2.23324 2.89999C2.96657 2.89999 3.56657 3.49999 3.56657 4.23333V8.23333C3.56657 8.96666 2.96657 9.56666 2.23324 9.56666Z" stroke="black" stroke-width="1.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 0.899994C17.6333 0.899994 18.2333 1.49999 18.2333 2.23333V10.2333C18.2333 10.9667 17.6333 11.5667 16.9 11.5667C16.1667 11.5667 15.5667 10.9667 15.5667 10.2333V2.23333C15.5667 1.49999 16.1667 0.899994 16.9 0.899994Z" stroke="black" stroke-width="1.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.5665 2.89999C20.2998 2.89999 20.8998 3.49999 20.8998 4.23333V8.23333C20.8998 8.96666 20.2998 9.56666 19.5665 9.56666C18.8332 9.56666 18.2332 8.96666 18.2332 8.23333V4.23333C18.2332 3.49999 18.8332 2.89999 19.5665 2.89999Z" stroke="black" stroke-width="1.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.23315 6.23332H15.5665" stroke="black" stroke-width="1.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  gender: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.0835 7.08333C14.0835 8.1663 13.653 9.20525 12.8872 9.97102C12.1214 10.7367 11.0824 11.1663 9.99951 11.1663C8.91681 11.1663 7.87847 10.7365 7.11279 9.97102C6.34702 9.20525 5.9165 8.1663 5.9165 7.08333C5.9165 6.00036 6.34702 4.96141 7.11279 4.19563C7.87847 3.43014 8.91681 3.0004 9.99951 3.00032C11.0824 3.00032 12.1214 3.42995 12.8872 4.19563C13.653 4.96141 14.0835 6.00036 14.0835 7.08333ZM9.6665 12.8411L9.23389 12.7825C7.78951 12.5867 6.47304 11.8501 5.55127 10.721C4.62949 9.59179 4.17068 8.15397 4.26807 6.69954C4.36554 5.24528 5.01171 3.88223 6.07568 2.88606C7.13979 1.88981 8.5428 1.33482 10.0005 1.33333C11.4598 1.33197 12.8648 1.88585 13.9312 2.88216C14.9975 3.87856 15.6452 5.24335 15.7427 6.69954C15.8401 8.15561 15.3805 9.59436 14.4565 10.724C13.5326 11.8535 12.2136 12.5893 10.7671 12.7825L10.3335 12.8411V15.5003H14.1665C14.3506 15.5003 14.4995 15.6492 14.4995 15.8333C14.4995 16.0174 14.3506 16.1663 14.1665 16.1663H10.3335V19.1663C10.3335 19.3504 10.1836 19.5003 9.99951 19.5003C9.81555 19.5002 9.6665 19.3503 9.6665 19.1663V16.1663H5.8335C5.6494 16.1663 5.49951 16.0174 5.49951 15.8333C5.49951 15.6492 5.6494 15.5003 5.8335 15.5003H9.6665V12.8411ZM15.0835 7.08333C15.0835 5.73515 14.5475 4.44191 13.5942 3.4886C12.6409 2.53538 11.3476 2.00032 9.99951 2.00032C8.65159 2.0004 7.35897 2.53558 6.40576 3.4886C5.45245 4.44191 4.9165 5.73515 4.9165 7.08333C4.9165 8.43151 5.45245 9.72474 6.40576 10.6781C7.35897 11.6311 8.65159 12.1663 9.99951 12.1663C11.3476 12.1663 12.6409 11.6313 13.5942 10.6781C14.5475 9.72474 15.0835 8.43151 15.0835 7.08333Z" stroke="#DF2B6A"/></svg>`,
  lgbtq: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="0" width="20" height="4" fill="#F71E24"/><rect y="4" width="20" height="4" fill="#FC6420"/><rect y="8" width="20" height="4" fill="#FFFD38"/><rect y="12" width="20" height="4" fill="#1C7E2C"/><rect y="16" width="20" height="4" fill="#0059FC"/></svg>`,
  family: heartRed,
  society: `<svg viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.4358 17.6848L14.8338 12.8688C14.6574 11.4577 13.4579 10.3989 12.0359 10.3989H11.0004H9.96495C8.54297 10.3989 7.34347 11.4577 7.16709 12.8688L6.56509 17.6848C6.42484 18.8067 7.29967 19.7977 8.43035 19.7977H11.0004H13.5705C14.7012 19.7977 15.576 18.8067 15.4358 17.6848Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.0003 6.63932C12.5576 6.63932 13.82 5.37692 13.82 3.81966C13.82 2.26241 12.5576 1 11.0003 1C9.44308 1 8.18066 2.26241 8.18066 3.81966C8.18066 5.37692 9.44308 6.63932 11.0003 6.63932Z" stroke="black" stroke-width="2"/><path d="M3.4811 9.45897C4.51928 9.45897 5.36089 8.61736 5.36089 7.57919C5.36089 6.54102 4.51928 5.69942 3.4811 5.69942C2.44293 5.69942 1.60132 6.54102 1.60132 7.57919C1.60132 8.61736 2.44293 9.45897 3.4811 9.45897Z" stroke="black" stroke-width="2"/><path d="M18.5192 9.45897C19.5574 9.45897 20.399 8.61736 20.399 7.57919C20.399 6.54102 19.5574 5.69942 18.5192 5.69942C17.481 5.69942 16.6394 6.54102 16.6394 7.57919C16.6394 8.61736 17.481 9.45897 18.5192 9.45897Z" stroke="black" stroke-width="2"/><path d="M3.48116 12.2787H3.19379C2.27488 12.2787 1.49066 12.943 1.33959 13.8494L1.02628 15.7292C0.835326 16.875 1.7189 17.918 2.88049 17.918H6.30084" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.5194 12.2787H18.8067C19.7256 12.2787 20.5099 12.943 20.6609 13.8494L20.9743 15.7292C21.1652 16.875 20.2818 17.918 19.1202 17.918C18.0283 17.918 16.7291 17.918 15.6997 17.918" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  hypothetical: `<svg viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.4379 2.6153C15.5782 0.953226 12.8668 0 9.99963 0C7.13308 0 4.42172 0.953226 2.56267 2.61477C0.824961 4.16817 -0.0828571 6.24508 0.00594987 8.46433L0.276173 11.4255C0.522764 14.4176 2.53454 14.7408 3.38744 14.7408C3.69667 14.7408 4.02246 14.7022 4.3534 14.6283C4.39813 14.9085 4.39429 15.4 4.3911 15.7823L4.38791 16.3141C4.38215 16.7003 4.37323 17.285 4.84724 17.6992C5.04337 17.8714 5.40179 18.076 5.99208 18.076H14.0079C14.5982 18.076 14.956 17.8714 15.1527 17.6998C15.6261 17.285 15.6178 16.7008 15.6121 16.3141L15.6082 15.7834C15.6056 15.4006 15.6012 14.9086 15.6466 14.6283C15.9807 14.7028 16.3046 14.7409 16.6125 14.7409C17.4654 14.7409 19.4765 14.4176 19.7238 11.431L19.9921 8.49525L19.9941 8.46436C20.0828 6.24508 19.175 4.16817 17.4379 2.6153ZM18.3394 8.39919L18.0729 11.324C17.9637 12.6424 17.4718 13.311 16.6125 13.311C16.4144 13.311 16.1927 13.2795 15.9461 13.2161C15.3571 13.0693 14.8466 13.1675 14.4863 13.4808C13.9382 13.9574 13.9439 14.7275 13.9529 15.7933L13.9561 16.3328C13.9573 16.421 13.9593 16.5512 13.9503 16.6461H12.2024V14.8803H10.8774V16.6461H9.12179V14.8803H7.79741V16.6461H6.04883C6.04053 16.5512 6.04245 16.4211 6.04372 16.3317L6.04691 15.7917C6.05586 14.727 6.06159 13.9575 5.51345 13.4809C5.15504 13.1686 4.65674 13.066 4.04663 13.2177C3.80707 13.2795 3.58538 13.311 3.38732 13.311C2.52742 13.311 2.03678 12.6424 1.92687 11.3185L1.65984 8.39919C1.59213 6.57715 2.33447 4.87646 3.75338 3.60877C5.30272 2.22419 7.57965 1.42984 9.99963 1.42984C12.4203 1.42984 14.6972 2.22419 16.2464 3.60881C17.6654 4.87646 18.4083 6.57715 18.3394 8.39919Z" fill="black"/><path d="M10.0003 10.9323C9.60289 10.9323 8.72766 12.5806 8.56795 12.8553C8.40952 13.13 8.72766 13.5427 9.20489 13.4048C9.68213 13.268 10.0003 12.9243 10.0003 12.9243C10.0003 12.9243 10.3184 13.268 10.7957 13.4048C11.2722 13.5427 11.591 13.1301 11.432 12.8553C11.2722 12.5806 10.3983 10.9323 10.0003 10.9323Z" fill="black"/><path d="M6.54892 6.47067C5.28587 6.35593 4.15383 7.1481 4.02094 8.23922L3.84971 9.27796C3.71682 10.3696 4.63425 11.346 5.89726 11.4608C7.16157 11.5755 8.29361 10.7839 8.42588 9.69222L8.59712 8.65349C8.72935 7.56183 7.81323 6.58541 6.54892 6.47067Z" fill="black"/><path d="M15.9795 8.23922C15.8473 7.1481 14.7145 6.35593 13.4515 6.47067C12.1872 6.58541 11.2711 7.5618 11.4033 8.65349L11.5739 9.69222C11.7068 10.7839 12.8389 11.5755 14.1025 11.4608C15.3662 11.346 16.2836 10.3696 16.1507 9.27796L15.9795 8.23922Z" fill="black"/></svg>`
};

// ==== ЦВЕТА КАТЕГОРИЙ (для экрана «Все резолюции») ====
// Хочешь поменять цвет — меняй только hex здесь
const categoryColors = {
  politics: "#5BB5FF",
  ir: "#4D7CFF",
  economics: "#2FD08B",
  business: "#9DB4FF",
  law: "#FF6A4D",
  philosophy: "#E8EEF9",
  religion: "#E6C27A",
  education: "#8F7CFF",
  science: "#2CC4D6",
  health: "#A66BFF",
  environment: "#6FD44A",
  media: "#FFD84D",
  sport: "#FF8A3D",
  gender: "#D94FA6",
  lgbtq: "#FFCB6B",
  family: "#FF6B8A",
  society: "#FF9E7A",
  hypothetical: "#9CFF4D"
};

// Порядок категорий на экране «Все резолюции»: похожие цвета не стоят рядом
const allOrder = [
  "politics", "sport", "environment", "gender", "religion", "science",
  "law", "education", "hypothetical", "lgbtq", "economics", "health",
  "society", "philosophy", "ir", "family", "media", "business"
];

// Чёрные иконки красим в цвет категории, цветные не трогаем
function tintedIcon(key) {
  const svg = categoryIcons[key] || "";
  const color = categoryColors[key] || "#FFCB6B";
  return svg.replaceAll('"black"', `"${color}"`);
}

// Стрелка на карточке категории — в цвет категории
function tintedArrow(key) {
  const color = categoryColors[key] || "#FFCB6B";
  return arrowIconSvg.replaceAll('"#FFCB6B"', `"${color}"`);
}

// Склонение: 1 резолюция, 2 резолюции, 5 резолюций
function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
}

// Маленькая «пружинка» для сердечка
function pop(el) {
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
}

// Категория резолюции по её id (для пометки на карточках)
function categoryOf(id) {
  const r = resolutionById.get(id);
  return r ? r.cat : null;
}

// ==== СОСТОЯНИЕ ====
// Лайки — список id. Раньше хранился текст резолюции (ключ "liked"): переводим один раз через legacy-likes.js
const LIKES_KEY = "liked-ids";
let likedResolutions = (readList(LIKES_KEY) || []).filter(id => resolutionById.has(id));
function migrateOldLikes() {
  let old;
  try { old = JSON.parse(localStorage.getItem("liked")); } catch (e) { old = null; }
  if (!Array.isArray(old) || old.length === 0) return Promise.resolve();
  return new Promise(resolve => {
    const s = document.createElement("script");
    s.src = `legacy-likes.js?v=${APP_VERSION}`;
    s.onload = () => {
      const map = window.LEGACY_LIKES || {};
      old.forEach(text => { const id = map[text]; if (id && !likedResolutions.includes(id)) likedResolutions.push(id); });
      saveLikes();
      try { localStorage.removeItem("liked"); } catch (e) {}
      resolve();
    };
    s.onerror = resolve; // не вышло — попробуем при следующем запуске
    document.head.appendChild(s);
  });
}
let currentResolution = null;
let currentCategory = null; // null = вся база, иначе — ключ конкретной категории
let greetingIndex = 0;

function getAllResolutions() {
  let all = [];
  for (const key in cats()) all = all.concat(cats()[key]);
  return all;
}

function saveLikes() {
  writeList(LIKES_KEY, likedResolutions);
}

// ==== ЭЛЕМЕНТЫ ====
const splashScreen = document.getElementById("splash-screen");
const screens = document.querySelectorAll(".screen");
const greetingEl = document.getElementById("greeting");
const mainResolutionEl = document.getElementById("main-resolution");
const mainInfoslideEl = document.getElementById("main-infoslide");
const likeBtn = document.getElementById("like-btn");
const likeIcon = document.getElementById("like-icon");
const copyIcon = document.getElementById("copy-icon");
const anotherIcon = document.getElementById("another-icon");
const scrollThumb = document.getElementById("scroll-thumb");
const textWrap = document.querySelector(".resolution-text-wrap");
const resCard = document.querySelector(".resolution-card");
const cardCat = document.getElementById("card-cat");
const categoryGrid = document.getElementById("category-grid");
const likedList = document.getElementById("liked-list");
const allList = document.getElementById("all-list");
const navHighlight = document.getElementById("nav-highlight");
const navBtns = document.querySelectorAll(".nav-btn");

document.querySelector(".nav-icon-grid").innerHTML = gridIconSvg;
document.querySelector(".nav-icon-list").innerHTML = listIconSvg;
document.querySelector(".nav-icon-dice").innerHTML = diceIconSvg;
document.querySelector(".nav-icon-heart").innerHTML = navHeartIconSvg;
anotherIcon.innerHTML = refreshIconSvg;

// ==== ПОКАЗ ЭКРАНА ====
function showScreen(id) {
  screens.forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  document.getElementById(id).scrollTop = 0;

  navBtns.forEach((btn) => {
    if (btn.dataset.screen === id) {
      btn.classList.add("active");
      moveHighlight(btn);
    } else {
      btn.classList.remove("active");
    }
  });

  if (id === "categories-screen") renderCategories();
  if (id === "liked-screen") renderLiked();
  if (id === "all-screen") renderAll();
}

function moveHighlight(btn) {
  navHighlight.style.width = `${btn.offsetWidth}px`;
  navHighlight.style.transform = `translateX(${btn.offsetLeft}px)`;
}

navBtns.forEach(btn => {
  btn.addEventListener("click", () => showScreen(btn.dataset.screen));
});
window.addEventListener("resize", () => {
  const activeBtn = document.querySelector(".nav-btn.active");
  if (activeBtn) moveHighlight(activeBtn);
});

// ==== ГЛАВНЫЙ ЭКРАН ====
function toggleLike(id) {
  const idx = likedResolutions.indexOf(id);
  if (idx === -1) likedResolutions.push(id);
  else likedResolutions.splice(idx, 1);
  saveLikes();
  if (currentResolution && currentResolution.id === id) updateLikeIcon();
  return idx === -1; // true = теперь лайкнуто
}

function updateLikeIcon() {
  likeIcon.innerHTML = likedResolutions.includes(currentResolution.id) ? heartFilled : heartOutline;
}

function displayPick(pick) {
  currentResolution = pick;

  // карточка окрашивается в цвет категории + пометка категории внизу
  const key = categoryOf(pick.id);
  resCard.style.setProperty("--c", (key && categoryColors[key]) || "#FFCB6B");
  if (key) {
    cardCat.innerHTML = `<span class="liked-cat-icon">${tintedIcon(key)}</span><span class="card-cat-name"></span>`;
    cardCat.querySelector(".card-cat-name").textContent = catName(key);
  } else {
    cardCat.innerHTML = "";
  }
  // пометка формата — только у непарламентских резолюций, чтобы не мельтешила
  const fmt = formatsOf(pick).find(f => f !== "parl");
  if (fmt) {
    const tag = document.createElement("span");
    tag.className = "card-fmt";
    tag.textContent = formatTag(fmt);
    tag.title = t().fmt[fmt];
    cardCat.appendChild(tag);
  }
  resCard.classList.remove("swap");
  void resCard.offsetWidth;          // перезапуск анимации
  resCard.classList.add("swap");
  mainResolutionEl.textContent = textOf(pick);
  mainInfoslideEl.textContent = infoOf(pick);
  copyIcon.innerHTML = copyIconSvg;
  textWrap.scrollTop = 0;   
  updateLikeIcon();
  setTimeout(checkScrollIndicator, 50);
}

// Пул для кубика «Все»: выбранные форматы × категории, включённые в настройках
function mixPool() {
  let pool = [];
  for (const key in cats()) if (!excludedCats.has(key)) pool = pool.concat(cats()[key]);
  return pool.length ? pool : getAllResolutions();
}

function showMainResolution() {
  const pool = cats()[currentCategory] || mixPool();
  if (!pool.length) return;
  let pick = pool[Math.floor(Math.random() * pool.length)];
  // не показываем ту же резолюцию два раза подряд
  if (pool.length > 1 && currentResolution && pick.id === currentResolution.id) {
    pick = pool[(pool.indexOf(pick) + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length];
  }
  displayPick(pick);
}

function checkScrollIndicator() {
  const needsScroll = textWrap.scrollHeight > textWrap.clientHeight;
  if (!needsScroll) {
    scrollThumb.classList.remove("visible");
    return;
  }
  updateScrollThumb();
}

function updateScrollThumb() {
  const track = document.querySelector(".scroll-track"); 
  const trackHeight = track.clientHeight;
  const ratio = textWrap.clientHeight / textWrap.scrollHeight;
  scrollThumb.style.height = (ratio * trackHeight) + "px";
  scrollThumb.style.top = (textWrap.scrollTop / textWrap.scrollHeight * trackHeight) + "px";
  scrollThumb.classList.add("visible");

  clearTimeout(window._scrollTimer);
  window._scrollTimer = setTimeout(() => {
    scrollThumb.classList.remove("visible");
  }, 500);
}

textWrap.addEventListener("scroll", updateScrollThumb);

document.getElementById("copy-btn").addEventListener("click", () => {
  navigator.clipboard.writeText(textOf(currentResolution));
  copyIcon.innerHTML = copyDoneSvg;
});

document.getElementById("another-btn").addEventListener("click", showMainResolution);

likeBtn.addEventListener("click", () => {
  if (toggleLike(currentResolution.id)) pop(likeIcon);
});

// ==== ЭКРАН КАТЕГОРИЙ ====
function renderCategories() {
  categoryGrid.innerHTML = "";

  const allCard = document.createElement("button");
  allCard.className = "category-card";
  allCard.innerHTML = `
    <div class="cat-badge">${diceIconSvg}</div>
    <div class="cat-name">${t().allCard}</div>
    <div class="cat-bottom-row"><span class="cat-count">${t().resolutions(mixPool().length)}</span><div class="cat-badge">${arrowIconSvg}</div></div>
  `;
  allCard.addEventListener("click", () => {
    currentCategory = null;
    showMainResolution();
    showScreen("main-screen");
  });
  categoryGrid.appendChild(allCard);

  for (const key in cats()) {
    const card = document.createElement("button");
    card.className = "category-card";
    card.innerHTML = `
      <div class="cat-badge">${tintedIcon(key)}</div>
      <div class="cat-name">${catName(key)}</div>
      <div class="cat-bottom-row"><span class="cat-count">${t().resolutions(cats()[key].length)}</span><div class="cat-badge">${tintedArrow(key)}</div></div>
    `;
    card.style.setProperty("--c", categoryColors[key] || "#FFCB6B");
    if (key === "lgbtq") card.classList.add("rainbow");
    card.addEventListener("click", () => {
      currentCategory = key;
      showMainResolution();
      showScreen("main-screen");
    });
    categoryGrid.appendChild(card);
  }
}

// Кнопка «Инфослайд» с раскрывающимся текстом (для списков)
function addInfoslide(parent, r) {
  const text = infoOf(r);
  if (!text) return;
  const btn = document.createElement("button");
  btn.className = "info-toggle";
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = `<span>${t().infoslide}</span>${chevronSvg}`;
  const info = document.createElement("div");
  info.className = "info-text hidden";
  info.textContent = text;
  btn.addEventListener("click", () => {
    const hidden = info.classList.toggle("hidden");
    btn.setAttribute("aria-expanded", String(!hidden));
  });
  parent.append(btn, info);
}

// ==== ЭКРАН «ВСЕ РЕЗОЛЮЦИИ» ====
const PAGE_SIZE = 10; // сколько резолюций показывать за один раз

function renderAll() {
  allList.innerHTML = "";
  const catCount = Object.keys(cats()).length;
  document.getElementById("all-sub").textContent =
    `${t().resolutions(getAllResolutions().length)} · ${t().categories(catCount)}`;

  // сначала категории в нашем порядке, потом любые новые, которых нет в allOrder
  const keys = [
    ...allOrder.filter(k => k in cats()),
    ...Object.keys(cats()).filter(k => !allOrder.includes(k))
  ];

  for (const key of keys) {
    const list = cats()[key];
    let shown = 0; // сколько резолюций уже выведено в этой категории

    const card = document.createElement("div");
    card.className = "acc-card" + (key === "lgbtq" ? " rainbow" : "");
    card.style.setProperty("--c", categoryColors[key] || "#FFCB6B");
    card.innerHTML = `
      <button class="acc-head" aria-expanded="false">
        <span class="acc-badge">${tintedIcon(key)}</span>
        <span class="acc-title"></span>
        <span class="acc-badge acc-chevron">${chevronSvg}</span>
      </button>
      <div class="acc-body">
        <div class="acc-inner">
          <div class="acc-pad">
            <div class="acc-items"></div>
            <button class="acc-more hidden"></button>
          </div>
        </div>
      </div>
    `;
    card.querySelector(".acc-title").textContent = catName(key);

    const head = card.querySelector(".acc-head");
    const items = card.querySelector(".acc-items");
    const more = card.querySelector(".acc-more");

    function showMore() {
      const next = list.slice(shown, shown + PAGE_SIZE);
      next.forEach((r, i) => {
        const div = document.createElement("div");
        div.className = "acc-item";
        div.style.setProperty("--i", i); // задержка анимации появления
        const num = document.createElement("span");
        num.className = "acc-num";
        num.textContent = String(shown + i + 1).padStart(2, "0");
        const txt = document.createElement("div");
        txt.className = "acc-text";
        txt.textContent = textOf(r);
        addInfoslide(txt, r);
        const like = document.createElement("button");
        like.className = "acc-like";
        like.setAttribute("aria-label", t().like);
        like.innerHTML = likedResolutions.includes(r.id) ? heartFilled : heartOutline;
        like.addEventListener("click", () => {
          const liked = toggleLike(r.id);
          like.innerHTML = liked ? heartFilled : heartOutline;
          if (liked) pop(like);
        });
        div.append(num, txt, like);
        items.appendChild(div);
      });
      shown += next.length;

      const left = list.length - shown;
      if (left > 0) {
        more.innerHTML = `<span>${t().showMore(Math.min(PAGE_SIZE, left))}</span>${chevronSvg}`;
        more.classList.remove("hidden");
      } else {
        more.classList.add("hidden");
      }
    }

    head.addEventListener("click", () => {
      const opening = !card.classList.contains("open");
      card.classList.toggle("open", opening);
      head.setAttribute("aria-expanded", opening);
      if (opening && shown === 0) showMore(); // резолюции рисуются при первом открытии
    });
    more.addEventListener("click", showMore);

    allList.appendChild(card);
  }
}

// ==== ЭКРАН ЛАЙКНУТЫХ ====
function renderLiked() {
  likedList.innerHTML = "";
  document.getElementById("liked-sub").textContent = likedResolutions.length === 0
    ? t().likedNone
    : t().likedCount(likedResolutions.length, getAllResolutions().length);
  if (likedResolutions.length === 0) {
    likedList.innerHTML = `
      <div class="empty-state">
        ${diceIconSvg}
        <p class="empty-liked">${t().emptyTitle}</p>
        <p class="hint">${t().emptyHint}</p>
      </div>`;
    return;
  }
  likedResolutions.forEach((id, i) => {
    const key = categoryOf(id);
    const item = document.createElement("div");
    item.className = "liked-item";
    item.style.setProperty("--c", (key && categoryColors[key]) || "#FFCB6B");

    const num = document.createElement("span");
    num.className = "acc-num";
    num.textContent = String(i + 1).padStart(2, "0");

    const body = document.createElement("div");
    body.className = "liked-body";
    const p = document.createElement("p");
    const found = resolutionById.get(id);
    p.textContent = textOf(found);
    body.appendChild(p);
    addInfoslide(body, found);

    if (key) {
      const cat = document.createElement("div");
      cat.className = "liked-cat";
      cat.innerHTML = `<span class="liked-cat-icon">${tintedIcon(key)}</span><span class="liked-cat-name"></span>`;
      cat.querySelector(".liked-cat-name").textContent = catName(key);
      body.appendChild(cat);
    }

    const btn = document.createElement("button");
    btn.className = "unlike-btn";
    btn.setAttribute("aria-label", t().unlike);
    btn.innerHTML = heartFilled;
    btn.addEventListener("click", () => {
      toggleLike(id);
      renderLiked();
    });

    item.append(num, body, btn);
    likedList.appendChild(item);
  });
}

// ==== НАСТРОЙКИ (шестерёнка) ====
// Панель снизу: форматы, категории для рандома и язык.
// Любой язык можно открыть и через адрес: ?lang=es
const settingsBtn = document.getElementById("settings-btn");
const settingsOverlay = document.getElementById("settings-overlay");
const settingsClose = document.getElementById("settings-close");
const langList = document.getElementById("lang-list");
document.getElementById("settings-icon").innerHTML = gearIconSvg;
settingsClose.innerHTML = closeIconSvg;

// Название языка на текущем языке интерфейса («испанский», «Spanish»...), если браузер умеет
function langNameIn(code, uiLang) {
  try {
    const name = new Intl.DisplayNames([uiLang], { type: "language" }).of(code);
    return name && name !== code ? name.charAt(0).toLocaleUpperCase(uiLang) + name.slice(1) : "";
  } catch (e) { return ""; }
}

function renderLangList() {
  langList.innerHTML = "";
  SUPPORTED_LANGS.forEach(code => {
    const btn = document.createElement("button");
    btn.className = "lang-option" + (code === lang ? " active" : "");
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(code === lang));
    const names = document.createElement("span");
    names.className = "lang-names";
    const native = document.createElement("span");
    native.className = "lang-native";
    native.lang = code;
    native.dir = RTL_LANGS.includes(code) ? "rtl" : "ltr";
    native.textContent = LANG_NAMES[code];
    names.appendChild(native);
    const local = langNameIn(code, lang);
    if (local && local !== LANG_NAMES[code]) {
      const sub = document.createElement("span");
      sub.className = "lang-local";
      sub.textContent = local;
      names.appendChild(sub);
    }
    const mark = document.createElement("span");
    mark.className = "lang-check";
    mark.innerHTML = checkIconSvg;
    btn.append(names, mark);
    btn.addEventListener("click", () => setLang(code));
    langList.appendChild(btn);
  });
}

// Чипсы-переключатели: нельзя выключить последний — он просто вздрогнет
function makeChip(pressed, onToggle) {
  const chip = document.createElement("button");
  chip.className = "chip";
  chip.setAttribute("aria-pressed", String(pressed));
  chip.addEventListener("click", () => {
    if (onToggle() === false) {
      chip.classList.remove("shake");
      void chip.offsetWidth;
      chip.classList.add("shake");
    }
  });
  return chip;
}

const fmtList = document.getElementById("fmt-list");
const catsList = document.getElementById("cats-list");
const fmtAll = document.getElementById("fmt-all");
const catsAll = document.getElementById("cats-all");

function renderFormatList() {
  fmtList.innerHTML = "";
  FORMATS.forEach(code => {
    const on = selFormats.has(code);
    const chip = makeChip(on, () => {
      if (on && selFormats.size === 1) return false;
      on ? selFormats.delete(code) : selFormats.add(code);
      writeList(FMT_KEY, selFormats);
      filtersChanged();
    });
    const name = document.createElement("span");
    name.textContent = t().fmt[code];
    const sub = document.createElement("span");
    sub.className = "chip-sub";
    sub.textContent = formatTag(code);
    chip.append(name);
    if (sub.textContent !== name.textContent) chip.append(sub);
    fmtList.appendChild(chip);
  });
  fmtAll.disabled = selFormats.size === FORMATS.length;
}

function catKeysInOrder() {
  return [
    ...allOrder.filter(k => k in cats()),
    ...Object.keys(cats()).filter(k => !allOrder.includes(k))
  ];
}

function renderCatsList() {
  catsList.innerHTML = "";
  const keys = catKeysInOrder();
  const onCount = keys.filter(k => !excludedCats.has(k)).length;
  keys.forEach(key => {
    const on = !excludedCats.has(key);
    const chip = makeChip(on, () => {
      if (on && onCount === 1) return false;
      on ? excludedCats.add(key) : excludedCats.delete(key);
      writeList(EXCL_CATS_KEY, excludedCats);
      currentCategory = null; // кубик снова берёт из смеси категорий
      filtersChanged();
    });
    chip.style.setProperty("--c", categoryColors[key] || "#FFCB6B");
    chip.innerHTML = `<span class="chip-icon">${tintedIcon(key)}</span><span></span>`;
    chip.lastChild.textContent = catName(key);
    catsList.appendChild(chip);
  });
  catsAll.disabled = onCount === keys.length;
}

function renderFilterLists() {
  renderFormatList();
  renderCatsList();
}

fmtAll.addEventListener("click", () => {
  selFormats = new Set(FORMATS);
  writeList(FMT_KEY, selFormats);
  filtersChanged();
});
catsAll.addEventListener("click", () => {
  catKeysInOrder().forEach(k => excludedCats.delete(k));
  writeList(EXCL_CATS_KEY, excludedCats);
  currentCategory = null;
  filtersChanged();
});

// После смены фильтров: перерисовать панель и открытый экран, следующий бросок кубика — уже по новым правилам
function filtersChanged() {
  if (!(currentCategory in cats())) currentCategory = null;
  renderFilterLists();
  const active = document.querySelector(".nav-btn.active");
  if (active && active.dataset.screen !== "main-screen") showScreen(active.dataset.screen);
}

function openSettings() {
  renderFilterLists();
  renderLangList();
  settingsOverlay.classList.remove("hidden");
  void settingsOverlay.offsetWidth;          // чтобы сработала анимация появления
  settingsOverlay.classList.add("open");
  settingsBtn.setAttribute("aria-expanded", "true");
  settingsClose.focus({ preventScroll: true });
}

function closeSettings() {
  if (settingsOverlay.classList.contains("hidden")) return;
  settingsOverlay.classList.remove("open");
  settingsBtn.setAttribute("aria-expanded", "false");
  setTimeout(() => settingsOverlay.classList.add("hidden"), 250);
  settingsBtn.focus({ preventScroll: true });
}

settingsBtn.addEventListener("click", openSettings);
settingsClose.addEventListener("click", closeSettings);
settingsOverlay.addEventListener("click", e => { if (e.target === settingsOverlay) closeSettings(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSettings(); });

function applyStaticTexts() {
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle("rtl", RTL_LANGS.includes(lang));
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t()[el.dataset.i18n];
  });
  greetingEl.textContent = t().greetings[greetingIndex];
  settingsBtn.setAttribute("aria-label", t().settingsTitle);
  settingsClose.setAttribute("aria-label", t().close);
}

// Перерисовать всё на текущем языке
function rerenderLang() {
  if (!(currentCategory in cats())) currentCategory = null;
  applyStaticTexts();
  if (currentResolution) displayPick(currentResolution); // та же резолюция, но на другом языке
  const active = document.querySelector(".nav-btn.active");
  if (active && active.dataset.screen !== "main-screen") showScreen(active.dataset.screen);
  if (!settingsOverlay.classList.contains("hidden")) { renderFilterLists(); renderLangList(); }
}

async function setLang(code) {
  if (!SUPPORTED_LANGS.includes(code) || code === lang) return;
  await loadLang(code);
  lang = code;
  localStorage.setItem(LANG_KEY, lang);
  rerenderLang();
  const active = langList.querySelector(".lang-option.active");
  if (active) active.focus({ preventScroll: true });
}

// ==== СТАРТ ====
window.addEventListener("load", () => {
  const minSplash = new Promise(resolve => setTimeout(resolve, 1200));
  Promise.all([minSplash, loadLang(lang), migrateOldLikes()]).then(() => {
    splashScreen.classList.add("hidden");
    greetingIndex = Math.floor(Math.random() * t().greetings.length);
    applyStaticTexts();
    showMainResolution();
    showScreen("main-screen");
  });
});
const FX_ZONE = 130;         
const FX_INSET = 30;         
const FX_MIN_SCALE = 0.8;    
const FX_MIN_OPACITY = 0.25; 
const FX_LISTS = [
  { scroller: "#category-grid", items: ".category-card" },
  { scroller: "#all-list",      items: ".acc-card" },
  { scroller: "#liked-list",    items: ".liked-item" }
];

const fxClamp = v => Math.min(1, Math.max(0, v));

function updateScrollFx() {
  FX_LISTS.forEach(({ scroller, items }) => {
    const box = document.querySelector(scroller);
    if (!box || !box.offsetParent) return;      // экран сейчас скрыт
    const area = box.getBoundingClientRect();

    box.querySelectorAll(items).forEach(el => {
      const r = el.getBoundingClientRect();
      // считаем по центру и настоящей высоте, чтобы уменьшение не влияло на расчёт
      const mid = (r.top + r.bottom) / 2;
      const top = mid - el.offsetHeight / 2;
      const bottom = mid + el.offsetHeight / 2;

      const nearBottom = fxClamp((top - (area.bottom - FX_INSET - FX_ZONE)) / FX_ZONE);
      // пока список не прокручен, верхние карточки не трогаем
      const nearTop = Math.min(
        fxClamp(((area.top + FX_INSET + FX_ZONE) - bottom) / FX_ZONE),
        fxClamp(box.scrollTop / FX_ZONE)
      );
      const p = Math.max(nearBottom, nearTop);   // 0 = норма, 1 = у самого края

      el.style.scale = 1 - (1 - FX_MIN_SCALE) * p;
      el.style.opacity = 1 - (1 - FX_MIN_OPACITY) * p;
    });
  });
}

// пересчитываем каждый кадр, пока идёт скролл или анимация (раскрытие аккордеона и т.п.)
let fxUntil = 0, fxRunning = false;
function fxKick(ms = 500) {
  fxUntil = Math.max(fxUntil, performance.now() + ms);
  if (fxRunning) return;
  fxRunning = true;
  (function loop() {
    updateScrollFx();
    if (performance.now() < fxUntil) requestAnimationFrame(loop);
    else fxRunning = false;
  })();
}

FX_LISTS.forEach(({ scroller }) => {
  const box = document.querySelector(scroller);
  box.addEventListener("scroll", () => fxKick(100), { passive: true });
  box.addEventListener("click", () => fxKick(600));   // лайк, раскрытие, «показать ещё»
});
window.addEventListener("resize", () => fxKick(200));

// после каждого переключения экрана тоже пересчитываем
const _showScreen = showScreen;
showScreen = function (id) { _showScreen(id); fxKick(600); };
