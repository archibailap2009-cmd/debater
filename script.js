// База резолюций (MOTIONS, CATEGORY_KEYS) подключается из motions.js, главный язык — английский.
// Переводы резолюций — файлы lang/<код>.js, грузятся по требованию (русский тоже).

// ==== ЯЗЫК ====
// Поддерживаемые языки. en встроен в motions.js, остальные — в lang/*.js
const SUPPORTED_LANGS = ["ru", "en", "de", "es", "pt", "fr", "hi", "ar", "id"];
const RTL_LANGS = ["ar"];
const APP_VERSION = 21; // то же число, что ?v=… в index.html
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

// Язык резолюций можно выбрать отдельно от интерфейса (например, интерфейс русский, резолюции английские).
// Пустая строка — «как в приложении».
const MLANG_KEY = "randomizer-motion-lang";
let motionLangPref = (() => { try { const v = localStorage.getItem(MLANG_KEY); return SUPPORTED_LANGS.includes(v) ? v : ""; } catch (e) { return ""; } })();
const mlang = () => motionLangPref || lang;
const motionDir = () => (RTL_LANGS.includes(mlang()) ? "rtl" : "ltr");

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
  const tr = mlang() === "en" ? null : window.TRANSLATIONS[mlang()];
  return (tr && tr.m[r.id]) || r.en;
}
function infoOf(r) {
  const tr = mlang() === "en" ? null : window.TRANSLATIONS[mlang()];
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

// ==== НОВЫЕ НАДПИСИ (дизайн v2: ИИ-генерация, плашка категорий на главном, сплеш) ====
const i18nExtra = {
  ru: { aiFormat: "Формат", aiTitle: "ИИ-генерация", aiTopic: "Тема (необязательно)", aiSelected: n => `Тем выбрано: ${n}`, aiGenerate: "Сгенерировать", aiGenerating: "Генерирую…", aiHint: "Выбери темы или просто нажми «Сгенерировать», чтобы получить резолюцию на любую тему", copyLabel: "Копировать", copied: "Скопировано", likeLabel: "Нравится", newLabel: "Новая", refineAll: "Все категории", refineSome: (n, total) => `Категории: ${n} из ${total}`, refineReset: "Сбросить", done: "Готово", splashTag: "Резолюции для дебатов", aiLimit: "Лимит ИИ на сегодня исчерпан — вот резолюция из базы", aiOffline: "ИИ сейчас недоступен — вот резолюция из базы" },
  en: { aiFormat: "Format", aiTitle: "AI generation", aiTopic: "Topic (optional)", aiSelected: n => `Topics selected: ${n}`, aiGenerate: "Generate", aiGenerating: "Generating…", aiHint: "Pick topics or just tap Generate to get a motion on any topic", copyLabel: "Copy", copied: "Copied", likeLabel: "Like", newLabel: "New", refineAll: "All categories", refineSome: (n, total) => `Categories: ${n} of ${total}`, refineReset: "Reset", done: "Done", splashTag: "Debate motions", aiLimit: "Today's AI limit is used up — here is a motion from the library", aiOffline: "AI is unavailable right now — here is a motion from the library" },
  de: { aiFormat: "Format", aiTitle: "KI-Generierung", aiTopic: "Thema (optional)", aiSelected: n => `Themen gewählt: ${n}`, aiGenerate: "Generieren", aiGenerating: "Wird generiert…", aiHint: "Wähle Themen oder tippe einfach auf „Generieren“, um ein Thema aus allen Bereichen zu bekommen", copyLabel: "Kopieren", copied: "Kopiert", likeLabel: "Gefällt mir", newLabel: "Neu", refineAll: "Alle Kategorien", refineSome: (n, total) => `Kategorien: ${n} von ${total}`, refineReset: "Zurücksetzen", done: "Fertig", splashTag: "Debattenthemen", aiLimit: "Das KI-Limit für heute ist aufgebraucht – hier ein Thema aus der Sammlung", aiOffline: "Die KI ist gerade nicht erreichbar – hier ein Thema aus der Sammlung" },
  es: { aiFormat: "Formato", aiTitle: "Generación con IA", aiTopic: "Tema (opcional)", aiSelected: n => `Temas elegidos: ${n}`, aiGenerate: "Generar", aiGenerating: "Generando…", aiHint: "Elige temas o pulsa «Generar» para obtener una moción de cualquier tema", copyLabel: "Copiar", copied: "Copiado", likeLabel: "Me gusta", newLabel: "Nueva", refineAll: "Todas las categorías", refineSome: (n, total) => `Categorías: ${n} de ${total}`, refineReset: "Restablecer", done: "Listo", splashTag: "Mociones de debate", aiLimit: "Se agotó el límite de IA de hoy: aquí tienes una moción de la base", aiOffline: "La IA no está disponible ahora: aquí tienes una moción de la base" },
  pt: { aiFormat: "Formato", aiTitle: "Geração com IA", aiTopic: "Tema (opcional)", aiSelected: n => `Temas escolhidos: ${n}`, aiGenerate: "Gerar", aiGenerating: "Gerando…", aiHint: "Escolha temas ou toque em “Gerar” para receber uma moção de qualquer tema", copyLabel: "Copiar", copied: "Copiado", likeLabel: "Curtir", newLabel: "Nova", refineAll: "Todas as categorias", refineSome: (n, total) => `Categorias: ${n} de ${total}`, refineReset: "Redefinir", done: "Pronto", splashTag: "Moções de debate", aiLimit: "O limite de IA de hoje acabou — aqui está uma moção do banco", aiOffline: "A IA está indisponível agora — aqui está uma moção do banco" },
  fr: { aiFormat: "Format", aiTitle: "Génération par IA", aiTopic: "Thème (facultatif)", aiSelected: n => `Thèmes choisis : ${n}`, aiGenerate: "Générer", aiGenerating: "Génération…", aiHint: "Choisissez des thèmes ou appuyez sur « Générer » pour obtenir une motion sur n'importe quel thème", copyLabel: "Copier", copied: "Copié", likeLabel: "J'aime", newLabel: "Nouvelle", refineAll: "Toutes les catégories", refineSome: (n, total) => `Catégories : ${n} sur ${total}`, refineReset: "Réinitialiser", done: "Terminé", splashTag: "Motions de débat", aiLimit: "La limite d'IA du jour est atteinte — voici une motion de la base", aiOffline: "L'IA est indisponible pour le moment — voici une motion de la base" },
  hi: { aiFormat: "प्रारूप", aiTitle: "एआई जनरेशन", aiTopic: "विषय (वैकल्पिक)", aiSelected: n => `चुने गए विषय: ${n}`, aiGenerate: "जनरेट करें", aiGenerating: "जनरेट हो रहा है…", aiHint: "विषय चुनें या किसी भी विषय पर प्रस्ताव पाने के लिए “जनरेट करें” दबाएँ", copyLabel: "कॉपी करें", copied: "कॉपी हो गया", likeLabel: "पसंद", newLabel: "नया", refineAll: "सभी श्रेणियाँ", refineSome: (n, total) => `श्रेणियाँ: ${total} में से ${n}`, refineReset: "रीसेट करें", done: "हो गया", splashTag: "वाद-विवाद के प्रस्ताव", aiLimit: "आज की एआई सीमा पूरी हो गई — यह संग्रह से एक प्रस्ताव है", aiOffline: "एआई अभी उपलब्ध नहीं है — यह संग्रह से एक प्रस्ताव है" },
  ar: { aiFormat: "الصيغة", aiTitle: "التوليد بالذكاء الاصطناعي", aiTopic: "الموضوع (اختياري)", aiSelected: n => `المواضيع المختارة: ${n}`, aiGenerate: "توليد", aiGenerating: "جارٍ التوليد…", aiHint: "اختر مواضيع أو اضغط «توليد» للحصول على مذكرة في أي موضوع", copyLabel: "نسخ", copied: "تم النسخ", likeLabel: "إعجاب", newLabel: "جديدة", refineAll: "كل الفئات", refineSome: (n, total) => `الفئات: ${n} من ${total}`, refineReset: "إعادة ضبط", done: "تم", splashTag: "مذكرات المناظرة", aiLimit: "نفد حد الذكاء الاصطناعي لهذا اليوم — إليك مذكرة من المكتبة", aiOffline: "الذكاء الاصطناعي غير متاح الآن — إليك مذكرة من المكتبة" },
  id: { aiFormat: "Format", aiTitle: "Generasi AI", aiTopic: "Topik (opsional)", aiSelected: n => `Topik dipilih: ${n}`, aiGenerate: "Buat", aiGenerating: "Sedang membuat…", aiHint: "Pilih topik atau ketuk “Buat” untuk mendapatkan mosi dari topik apa pun", copyLabel: "Salin", copied: "Tersalin", likeLabel: "Suka", newLabel: "Baru", refineAll: "Semua kategori", refineSome: (n, total) => `Kategori: ${n} dari ${total}`, refineReset: "Atur ulang", done: "Selesai", splashTag: "Mosi debat", aiLimit: "Batas AI hari ini sudah habis — ini mosi dari koleksi", aiOffline: "AI sedang tidak tersedia — ini mosi dari koleksi" }
};
for (const code in i18nExtra) Object.assign(i18n[code], i18nExtra[code]);

// ==== НАДПИСИ: таймер, позиции, поиск, «поделиться», фильтры ====
const i18nExtra2 = {
  ru: { filtersTitle: "Фильтры", timerTitle: "Таймер", prep: "Подготовка", speech: "Речь", start: "Старт", pause: "Пауза", resume: "Продолжить", reset: "Сбросить", protectedTime: "Защищённое время", timeUp: "Время вышло", overtime: "Сверх времени", positions: "Позиции", positionsTitle: "Позиции команд", twoTeams: "2 команды", fourTeams: "4 команды (BP)", teamsLabel: "Команды", teamN: n => `Команда ${n}`, shuffle: "Распределить", posBP: ["Открывающее правительство", "Открывающая оппозиция", "Закрывающее правительство", "Закрывающая оппозиция"], posTwo: ["Правительство", "Оппозиция"], share: "Поделиться", prevMotion: "Предыдущая резолюция", searchPh: "Поиск по резолюциям", noResults: "Ничего не нашлось", found: n => `Найдено: ${n}`, modeTeams: "Команды", modePeople: "Участники", perTeam: n => `По ${n} в команде`, participantN: n => `Участник ${n}`, speakerN: n => `Спикер ${n}`, judges: "Судьи", needMore: n => `Нужно ещё участников: ${n}`, peopleCount: (h, n) => `${h} из ${n}`, motionLabel: "Резолюция", libraryTitle: "Библиотека", roundTitle: "Раунд", randomTitle: "Рандом", randomFromCat: "Рандом из этой категории", savePreset: x => `Сохранить ${x}`, removePreset: "Удалить" },
  en: { filtersTitle: "Filters", timerTitle: "Timer", prep: "Prep", speech: "Speech", start: "Start", pause: "Pause", resume: "Resume", reset: "Reset", protectedTime: "Protected time", timeUp: "Time's up", overtime: "Overtime", positions: "Positions", positionsTitle: "Team positions", twoTeams: "2 teams", fourTeams: "4 teams (BP)", teamsLabel: "Teams", teamN: n => `Team ${n}`, shuffle: "Assign", posBP: ["Opening Government", "Opening Opposition", "Closing Government", "Closing Opposition"], posTwo: ["Government", "Opposition"], share: "Share", prevMotion: "Previous motion", searchPh: "Search motions", noResults: "Nothing found", found: n => `Found: ${n}`, modeTeams: "Teams", modePeople: "Speakers", perTeam: n => `${n} per team`, participantN: n => `Participant ${n}`, speakerN: n => `Speaker ${n}`, judges: "Judges", needMore: n => `Add ${n} more participants`, peopleCount: (h, n) => `${h} of ${n}`, motionLabel: "Motion", libraryTitle: "Library", roundTitle: "Round", randomTitle: "Random", randomFromCat: "Random from this category", savePreset: x => `Save ${x}`, removePreset: "Remove" },
  de: { filtersTitle: "Filter", timerTitle: "Timer", prep: "Vorbereitung", speech: "Rede", start: "Start", pause: "Pause", resume: "Weiter", reset: "Zurücksetzen", protectedTime: "Geschützte Zeit", timeUp: "Zeit ist um", overtime: "Überzogen", positions: "Positionen", positionsTitle: "Teampositionen", twoTeams: "2 Teams", fourTeams: "4 Teams (BP)", teamsLabel: "Teams", teamN: n => `Team ${n}`, shuffle: "Verteilen", posBP: ["Eröffnende Regierung", "Eröffnende Opposition", "Schließende Regierung", "Schließende Opposition"], posTwo: ["Regierung", "Opposition"], share: "Teilen", prevMotion: "Vorheriges Thema", searchPh: "Themen durchsuchen", noResults: "Nichts gefunden", found: n => `Gefunden: ${n}`, modeTeams: "Teams", modePeople: "Teilnehmende", perTeam: n => `${n} pro Team`, participantN: n => `Person ${n}`, speakerN: n => `Redner·in ${n}`, judges: "Jury", needMore: n => `Noch ${n} Personen nötig`, peopleCount: (h, n) => `${h} von ${n}`, motionLabel: "Thema", libraryTitle: "Bibliothek", roundTitle: "Runde", randomTitle: "Zufall", randomFromCat: "Zufall aus dieser Kategorie", savePreset: x => `${x} speichern`, removePreset: "Entfernen" },
  es: { filtersTitle: "Filtros", timerTitle: "Temporizador", prep: "Preparación", speech: "Discurso", start: "Iniciar", pause: "Pausa", resume: "Reanudar", reset: "Reiniciar", protectedTime: "Tiempo protegido", timeUp: "Se acabó el tiempo", overtime: "Tiempo extra", positions: "Posiciones", positionsTitle: "Posiciones de los equipos", twoTeams: "2 equipos", fourTeams: "4 equipos (BP)", teamsLabel: "Equipos", teamN: n => `Equipo ${n}`, shuffle: "Repartir", posBP: ["Gobierno de apertura", "Oposición de apertura", "Gobierno de cierre", "Oposición de cierre"], posTwo: ["Gobierno", "Oposición"], share: "Compartir", prevMotion: "Moción anterior", searchPh: "Buscar mociones", noResults: "No se encontró nada", found: n => `Encontradas: ${n}`, modeTeams: "Equipos", modePeople: "Participantes", perTeam: n => `${n} por equipo`, participantN: n => `Participante ${n}`, speakerN: n => `Orador ${n}`, judges: "Jueces", needMore: n => `Faltan ${n} participantes`, peopleCount: (h, n) => `${h} de ${n}`, motionLabel: "Moción", libraryTitle: "Biblioteca", roundTitle: "Ronda", randomTitle: "Aleatorio", randomFromCat: "Aleatorio de esta categoría", savePreset: x => `Guardar ${x}`, removePreset: "Eliminar" },
  pt: { filtersTitle: "Filtros", timerTitle: "Cronômetro", prep: "Preparação", speech: "Discurso", start: "Iniciar", pause: "Pausar", resume: "Continuar", reset: "Zerar", protectedTime: "Tempo protegido", timeUp: "O tempo acabou", overtime: "Tempo excedido", positions: "Posições", positionsTitle: "Posições das equipes", twoTeams: "2 equipes", fourTeams: "4 equipes (BP)", teamsLabel: "Equipes", teamN: n => `Equipe ${n}`, shuffle: "Sortear", posBP: ["Primeiro Governo", "Primeira Oposição", "Segundo Governo", "Segunda Oposição"], posTwo: ["Governo", "Oposição"], share: "Compartilhar", prevMotion: "Moção anterior", searchPh: "Buscar moções", noResults: "Nada encontrado", found: n => `Encontradas: ${n}`, modeTeams: "Equipes", modePeople: "Participantes", perTeam: n => `${n} por equipe`, participantN: n => `Participante ${n}`, speakerN: n => `Orador ${n}`, judges: "Juízes", needMore: n => `Faltam ${n} participantes`, peopleCount: (h, n) => `${h} de ${n}`, motionLabel: "Moção", libraryTitle: "Biblioteca", roundTitle: "Rodada", randomTitle: "Aleatório", randomFromCat: "Aleatório desta categoria", savePreset: x => `Salvar ${x}`, removePreset: "Remover" },
  fr: { filtersTitle: "Filtres", timerTitle: "Minuteur", prep: "Préparation", speech: "Discours", start: "Démarrer", pause: "Pause", resume: "Reprendre", reset: "Réinitialiser", protectedTime: "Temps protégé", timeUp: "Temps écoulé", overtime: "Dépassement", positions: "Positions", positionsTitle: "Positions des équipes", twoTeams: "2 équipes", fourTeams: "4 équipes (BP)", teamsLabel: "Équipes", teamN: n => `Équipe ${n}`, shuffle: "Répartir", posBP: ["Gouvernement d'ouverture", "Opposition d'ouverture", "Gouvernement de clôture", "Opposition de clôture"], posTwo: ["Gouvernement", "Opposition"], share: "Partager", prevMotion: "Motion précédente", searchPh: "Rechercher des motions", noResults: "Aucun résultat", found: n => `Trouvées : ${n}`, modeTeams: "Équipes", modePeople: "Participants", perTeam: n => `${n} par équipe`, participantN: n => `Participant ${n}`, speakerN: n => `Orateur ${n}`, judges: "Juges", needMore: n => `Il manque ${n} participants`, peopleCount: (h, n) => `${h} sur ${n}`, motionLabel: "Motion", libraryTitle: "Bibliothèque", roundTitle: "Manche", randomTitle: "Aléatoire", randomFromCat: "Aléatoire dans cette catégorie", savePreset: x => `Enregistrer ${x}`, removePreset: "Supprimer" },
  hi: { filtersTitle: "फ़िल्टर", timerTitle: "टाइमर", prep: "तैयारी", speech: "भाषण", start: "शुरू करें", pause: "रोकें", resume: "जारी रखें", reset: "रीसेट करें", protectedTime: "संरक्षित समय", timeUp: "समय समाप्त", overtime: "अतिरिक्त समय", positions: "पोज़िशन", positionsTitle: "टीमों की पोज़िशन", twoTeams: "2 टीमें", fourTeams: "4 टीमें (BP)", teamsLabel: "टीमें", teamN: n => `टीम ${n}`, shuffle: "बाँटें", posBP: ["ओपनिंग गवर्नमेंट", "ओपनिंग ऑपोज़िशन", "क्लोज़िंग गवर्नमेंट", "क्लोज़िंग ऑपोज़िशन"], posTwo: ["पक्ष", "विपक्ष"], share: "शेयर करें", prevMotion: "पिछला प्रस्ताव", searchPh: "प्रस्ताव खोजें", noResults: "कुछ नहीं मिला", found: n => `मिले: ${n}`, modeTeams: "टीमें", modePeople: "प्रतिभागी", perTeam: n => `प्रति टीम ${n}`, participantN: n => `प्रतिभागी ${n}`, speakerN: n => `वक्ता ${n}`, judges: "निर्णायक", needMore: n => `${n} और प्रतिभागी चाहिए`, peopleCount: (h, n) => `${n} में से ${h}`, motionLabel: "प्रस्ताव", libraryTitle: "लाइब्रेरी", roundTitle: "राउंड", randomTitle: "रैंडम", randomFromCat: "इस श्रेणी से रैंडम", savePreset: x => `${x} सहेजें`, removePreset: "हटाएँ" },
  ar: { filtersTitle: "عوامل التصفية", timerTitle: "المؤقّت", prep: "التحضير", speech: "الخطاب", start: "ابدأ", pause: "إيقاف مؤقت", resume: "متابعة", reset: "إعادة ضبط", protectedTime: "الوقت المحمي", timeUp: "انتهى الوقت", overtime: "وقت إضافي", positions: "المواقع", positionsTitle: "مواقع الفرق", twoTeams: "فريقان", fourTeams: "4 فرق (BP)", teamsLabel: "الفرق", teamN: n => `الفريق ${n}`, shuffle: "وزّع", posBP: ["الحكومة الافتتاحية", "المعارضة الافتتاحية", "الحكومة الختامية", "المعارضة الختامية"], posTwo: ["الحكومة", "المعارضة"], share: "مشاركة", prevMotion: "المذكرة السابقة", searchPh: "ابحث في المذكرات", noResults: "لم يُعثر على شيء", found: n => `النتائج: ${n}`, modeTeams: "الفرق", modePeople: "المشاركون", perTeam: n => `${n} في كل فريق`, participantN: n => `المشارك ${n}`, speakerN: n => `المتحدث ${n}`, judges: "الحكّام", needMore: n => `يلزم ${n} مشاركين آخرين`, peopleCount: (h, n) => `${h} من ${n}`, motionLabel: "المذكرة", libraryTitle: "المكتبة", roundTitle: "الجولة", randomTitle: "عشوائي", randomFromCat: "عشوائي من هذه الفئة", savePreset: x => `حفظ ${x}`, removePreset: "حذف" },
  id: { filtersTitle: "Filter", timerTitle: "Timer", prep: "Persiapan", speech: "Pidato", start: "Mulai", pause: "Jeda", resume: "Lanjutkan", reset: "Atur ulang", protectedTime: "Waktu terlindungi", timeUp: "Waktu habis", overtime: "Lewat waktu", positions: "Posisi", positionsTitle: "Posisi tim", twoTeams: "2 tim", fourTeams: "4 tim (BP)", teamsLabel: "Tim", teamN: n => `Tim ${n}`, shuffle: "Bagi posisi", posBP: ["Pemerintah Pembuka", "Oposisi Pembuka", "Pemerintah Penutup", "Oposisi Penutup"], posTwo: ["Pemerintah", "Oposisi"], share: "Bagikan", prevMotion: "Mosi sebelumnya", searchPh: "Cari mosi", noResults: "Tidak ada hasil", found: n => `Ditemukan: ${n}`, modeTeams: "Tim", modePeople: "Peserta", perTeam: n => `${n} per tim`, participantN: n => `Peserta ${n}`, speakerN: n => `Pembicara ${n}`, judges: "Juri", needMore: n => `Butuh ${n} peserta lagi`, peopleCount: (h, n) => `${h} dari ${n}`, motionLabel: "Mosi", libraryTitle: "Perpustakaan", roundTitle: "Ronde", randomTitle: "Acak", randomFromCat: "Acak dari kategori ini", savePreset: x => `Simpan ${x}`, removePreset: "Hapus" }
};
for (const code in i18nExtra2) Object.assign(i18n[code], i18nExtra2[code]);

// ==== НАДПИСИ: язык резолюций, счётчик ИИ, жалобы, форматы позиций, гладиаторы ====
const i18nExtra3 = {
  ru: { manualLabel: "Вручную", clearNames: "Очистить", motionLangTitle: "Язык резолюций", motionLangSame: "Как в приложении", aiLeft: (n, total) => `Осталось сегодня: ${n} из ${total}`, aiLeftNone: "ИИ-генерации на сегодня закончились — база работает как обычно", reportLabel: "Сообщить о проблеме", reportTitle: "Что не так с резолюцией?", reportReasons: { translation: "Ошибка в переводе", unclear: "Непонятная формулировка", outdated: "Устарела", offensive: "Оскорбительная", other: "Другое" }, reportComment: "Комментарий (необязательно)", reportSend: "Отправить", reportThanks: "Спасибо! Посмотрим", reportFail: "Не получилось отправить — попробуй позже", fmtApf: "АПФ", fmtBp: "БП", fmtHalf: "Полубританка", fmtCustom: "Свой", gladiator: "Гладиатор", gladToggle: "Сделать гладиатором", gladNote: n => `гладиаторов: ${n}`, tooManyGlad: "Гладиаторов больше, чем команд", swapHint: "Нажми на двух людей, чтобы поменять их местами", swapHintTeams: "Нажми на две команды, чтобы поменять их местами", rolesApf: [["Премьер-министр", "Член правительства"], ["Лидер оппозиции", "Член оппозиции"]], rolesBp: [["Премьер-министр", "Заместитель премьер-министра"], ["Лидер оппозиции", "Заместитель лидера оппозиции"], ["Член правительства", "Секретарь правительства"], ["Член оппозиции", "Секретарь оппозиции"]] },
  en: { manualLabel: "Manually", clearNames: "Clear", motionLangTitle: "Motion language", motionLangSame: "Same as the app", aiLeft: (n, total) => `Left today: ${n} of ${total}`, aiLeftNone: "No AI generations left today — the library works as usual", reportLabel: "Report a problem", reportTitle: "What's wrong with this motion?", reportReasons: { translation: "Bad translation", unclear: "Unclear wording", outdated: "Outdated", offensive: "Offensive", other: "Something else" }, reportComment: "Comment (optional)", reportSend: "Send", reportThanks: "Thanks! We'll take a look", reportFail: "Couldn't send — try again later", fmtApf: "AP", fmtBp: "BP", fmtHalf: "Half BP", fmtCustom: "Custom", gladiator: "Ironman", gladToggle: "Make an ironman", gladNote: n => `ironmen: ${n}`, tooManyGlad: "More ironmen than teams", swapHint: "Tap two people to swap them", swapHintTeams: "Tap two teams to swap them", rolesApf: [["Prime Minister", "Member of Government"], ["Leader of Opposition", "Member of Opposition"]], rolesBp: [["Prime Minister", "Deputy Prime Minister"], ["Leader of Opposition", "Deputy Leader of Opposition"], ["Member of Government", "Government Whip"], ["Member of Opposition", "Opposition Whip"]] },
  de: { manualLabel: "Manuell", clearNames: "Leeren", motionLangTitle: "Sprache der Themen", motionLangSame: "Wie die App", aiLeft: (n, total) => `Heute übrig: ${n} von ${total}`, aiLeftNone: "Heute keine KI-Generierungen mehr – die Sammlung funktioniert wie gewohnt", reportLabel: "Problem melden", reportTitle: "Was stimmt mit diesem Thema nicht?", reportReasons: { translation: "Fehlerhafte Übersetzung", unclear: "Unklare Formulierung", outdated: "Veraltet", offensive: "Beleidigend", other: "Etwas anderes" }, reportComment: "Kommentar (optional)", reportSend: "Senden", reportThanks: "Danke! Wir schauen es uns an", reportFail: "Senden fehlgeschlagen – versuch es später noch einmal", fmtApf: "AP", fmtBp: "BP", fmtHalf: "Halbes BP", fmtCustom: "Eigenes", gladiator: "Ironman", gladToggle: "Als Ironman einsetzen", gladNote: n => `Ironman: ${n}`, tooManyGlad: "Mehr Ironmen als Teams", swapHint: "Tippe auf zwei Personen, um sie zu tauschen", swapHintTeams: "Tippe auf zwei Teams, um sie zu tauschen", rolesApf: [["Premierminister·in", "Regierungsmitglied"], ["Oppositionsführer·in", "Oppositionsmitglied"]], rolesBp: [["Premierminister·in", "Stellv. Premierminister·in"], ["Oppositionsführer·in", "Stellv. Oppositionsführer·in"], ["Regierungsmitglied", "Regierungs-Whip"], ["Oppositionsmitglied", "Oppositions-Whip"]] },
  es: { manualLabel: "A mano", clearNames: "Borrar", motionLangTitle: "Idioma de las mociones", motionLangSame: "Igual que la app", aiLeft: (n, total) => `Quedan hoy: ${n} de ${total}`, aiLeftNone: "Hoy ya no quedan generaciones con IA; la biblioteca funciona como siempre", reportLabel: "Reportar un problema", reportTitle: "¿Qué falla en esta moción?", reportReasons: { translation: "Mala traducción", unclear: "Redacción confusa", outdated: "Desactualizada", offensive: "Ofensiva", other: "Otra cosa" }, reportComment: "Comentario (opcional)", reportSend: "Enviar", reportThanks: "¡Gracias! Lo revisaremos", reportFail: "No se pudo enviar; inténtalo más tarde", fmtApf: "AP", fmtBp: "BP", fmtHalf: "Medio BP", fmtCustom: "Personalizado", gladiator: "Ironman", gladToggle: "Hacer ironman", gladNote: n => `ironman: ${n}`, tooManyGlad: "Hay más ironman que equipos", swapHint: "Toca dos personas para intercambiarlas", swapHintTeams: "Toca dos equipos para intercambiarlos", rolesApf: [["Primer ministro", "Miembro del gobierno"], ["Líder de la oposición", "Miembro de la oposición"]], rolesBp: [["Primer ministro", "Viceprimer ministro"], ["Líder de la oposición", "Vicelíder de la oposición"], ["Miembro del gobierno", "Látigo del gobierno"], ["Miembro de la oposición", "Látigo de la oposición"]] },
  pt: { manualLabel: "Manual", clearNames: "Limpar", motionLangTitle: "Idioma das moções", motionLangSame: "Igual ao app", aiLeft: (n, total) => `Restam hoje: ${n} de ${total}`, aiLeftNone: "Acabaram as gerações com IA de hoje — o banco funciona normalmente", reportLabel: "Relatar um problema", reportTitle: "O que há de errado com esta moção?", reportReasons: { translation: "Tradução ruim", unclear: "Redação confusa", outdated: "Desatualizada", offensive: "Ofensiva", other: "Outra coisa" }, reportComment: "Comentário (opcional)", reportSend: "Enviar", reportThanks: "Obrigado! Vamos verificar", reportFail: "Não foi possível enviar — tente mais tarde", fmtApf: "AP", fmtBp: "BP", fmtHalf: "Meio BP", fmtCustom: "Personalizado", gladiator: "Ironman", gladToggle: "Tornar ironman", gladNote: n => `ironman: ${n}`, tooManyGlad: "Há mais ironman do que equipes", swapHint: "Toque em duas pessoas para trocá-las", swapHintTeams: "Toque em duas equipes para trocá-las", rolesApf: [["Primeiro-ministro", "Membro do governo"], ["Líder da oposição", "Membro da oposição"]], rolesBp: [["Primeiro-ministro", "Vice-primeiro-ministro"], ["Líder da oposição", "Vice-líder da oposição"], ["Membro do governo", "Whip do governo"], ["Membro da oposição", "Whip da oposição"]] },
  fr: { manualLabel: "Manuellement", clearNames: "Effacer", motionLangTitle: "Langue des motions", motionLangSame: "Comme l'appli", aiLeft: (n, total) => `Restant aujourd'hui : ${n} sur ${total}`, aiLeftNone: "Plus de générations IA aujourd'hui — la bibliothèque fonctionne comme d'habitude", reportLabel: "Signaler un problème", reportTitle: "Qu'est-ce qui ne va pas avec cette motion ?", reportReasons: { translation: "Mauvaise traduction", unclear: "Formulation peu claire", outdated: "Dépassée", offensive: "Offensante", other: "Autre chose" }, reportComment: "Commentaire (facultatif)", reportSend: "Envoyer", reportThanks: "Merci ! Nous allons regarder", reportFail: "Envoi impossible — réessayez plus tard", fmtApf: "AP", fmtBp: "BP", fmtHalf: "Demi-BP", fmtCustom: "Personnalisé", gladiator: "Ironman", gladToggle: "Mettre en ironman", gladNote: n => `ironman : ${n}`, tooManyGlad: "Plus d'ironmen que d'équipes", swapHint: "Touchez deux personnes pour les échanger", swapHintTeams: "Touchez deux équipes pour les échanger", rolesApf: [["Premier ministre", "Membre du gouvernement"], ["Chef de l'opposition", "Membre de l'opposition"]], rolesBp: [["Premier ministre", "Vice-Premier ministre"], ["Chef de l'opposition", "Chef adjoint de l'opposition"], ["Membre du gouvernement", "Whip du gouvernement"], ["Membre de l'opposition", "Whip de l'opposition"]] },
  hi: { manualLabel: "खुद से", clearNames: "साफ़ करें", motionLangTitle: "प्रस्तावों की भाषा", motionLangSame: "ऐप जैसी", aiLeft: (n, total) => `आज बाकी: ${total} में से ${n}`, aiLeftNone: "आज की एआई जनरेशन खत्म — संग्रह पहले की तरह काम करता है", reportLabel: "समस्या बताएँ", reportTitle: "इस प्रस्ताव में क्या गलत है?", reportReasons: { translation: "गलत अनुवाद", unclear: "अस्पष्ट शब्द", outdated: "पुराना", offensive: "आपत्तिजनक", other: "कुछ और" }, reportComment: "टिप्पणी (वैकल्पिक)", reportSend: "भेजें", reportThanks: "धन्यवाद! हम देखेंगे", reportFail: "भेजा नहीं जा सका — बाद में कोशिश करें", fmtApf: "AP", fmtBp: "BP", fmtHalf: "हाफ़ BP", fmtCustom: "अपना", gladiator: "आयरनमैन", gladToggle: "आयरनमैन बनाएँ", gladNote: n => `आयरनमैन: ${n}`, tooManyGlad: "टीमों से ज़्यादा आयरनमैन", swapHint: "अदला-बदली के लिए दो लोगों पर टैप करें", swapHintTeams: "अदला-बदली के लिए दो टीमों पर टैप करें", rolesApf: [["प्रधानमंत्री", "सरकार के सदस्य"], ["विपक्ष के नेता", "विपक्ष के सदस्य"]], rolesBp: [["प्रधानमंत्री", "उप प्रधानमंत्री"], ["विपक्ष के नेता", "विपक्ष के उप नेता"], ["सरकार के सदस्य", "सरकार के व्हिप"], ["विपक्ष के सदस्य", "विपक्ष के व्हिप"]] },
  ar: { manualLabel: "يدويًا", clearNames: "مسح", motionLangTitle: "لغة المذكرات", motionLangSame: "مثل التطبيق", aiLeft: (n, total) => `المتبقي اليوم: ${n} من ${total}`, aiLeftNone: "انتهت عمليات التوليد لهذا اليوم — المكتبة تعمل كالمعتاد", reportLabel: "الإبلاغ عن مشكلة", reportTitle: "ما المشكلة في هذه المذكرة؟", reportReasons: { translation: "ترجمة خاطئة", unclear: "صياغة غير واضحة", outdated: "قديمة", offensive: "مسيئة", other: "شيء آخر" }, reportComment: "تعليق (اختياري)", reportSend: "إرسال", reportThanks: "شكرًا! سنراجعها", reportFail: "تعذّر الإرسال — حاول لاحقًا", fmtApf: "AP", fmtBp: "BP", fmtHalf: "نصف BP", fmtCustom: "مخصص", gladiator: "متحدث منفرد", gladToggle: "اجعله متحدثًا منفردًا", gladNote: n => `متحدثون منفردون: ${n}`, tooManyGlad: "عدد المتحدثين المنفردين أكبر من عدد الفرق", swapHint: "اضغط على شخصين لتبديل مكانيهما", swapHintTeams: "اضغط على فريقين لتبديل مكانيهما", rolesApf: [["رئيس الوزراء", "عضو الحكومة"], ["زعيم المعارضة", "عضو المعارضة"]], rolesBp: [["رئيس الوزراء", "نائب رئيس الوزراء"], ["زعيم المعارضة", "نائب زعيم المعارضة"], ["عضو الحكومة", "سوط الحكومة"], ["عضو المعارضة", "سوط المعارضة"]] },
  id: { manualLabel: "Manual", clearNames: "Hapus", motionLangTitle: "Bahasa mosi", motionLangSame: "Sama dengan aplikasi", aiLeft: (n, total) => `Sisa hari ini: ${n} dari ${total}`, aiLeftNone: "Generasi AI hari ini sudah habis — koleksi tetap berfungsi seperti biasa", reportLabel: "Laporkan masalah", reportTitle: "Apa yang salah dengan mosi ini?", reportReasons: { translation: "Terjemahan keliru", unclear: "Kalimat tidak jelas", outdated: "Sudah usang", offensive: "Menyinggung", other: "Lainnya" }, reportComment: "Komentar (opsional)", reportSend: "Kirim", reportThanks: "Terima kasih! Akan kami periksa", reportFail: "Gagal mengirim — coba lagi nanti", fmtApf: "AP", fmtBp: "BP", fmtHalf: "Setengah BP", fmtCustom: "Kustom", gladiator: "Ironman", gladToggle: "Jadikan ironman", gladNote: n => `ironman: ${n}`, tooManyGlad: "Ironman lebih banyak daripada tim", swapHint: "Ketuk dua orang untuk menukar posisi", swapHintTeams: "Ketuk dua tim untuk menukar posisi", rolesApf: [["Perdana Menteri", "Anggota Pemerintah"], ["Pemimpin Oposisi", "Anggota Oposisi"]], rolesBp: [["Perdana Menteri", "Wakil Perdana Menteri"], ["Pemimpin Oposisi", "Wakil Pemimpin Oposisi"], ["Anggota Pemerintah", "Whip Pemerintah"], ["Anggota Oposisi", "Whip Oposisi"]] }
};
for (const code in i18nExtra3) Object.assign(i18n[code], i18nExtra3[code]);

// ==== ИКОНКИ (белые, в стиле макета; цвет берут из currentColor) ====
const ic = body => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const heartPath = `<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>`;
const I = {
  chevRight: ic(`<path d="m9 6 6 6-6 6"/>`),
  hand: ic(`<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>`),
  flag: ic(`<path d="M5 21V4"/><path d="M5 4c3-2 6 2 9 0s5-1 5-1v10s-2-1-5 1-6-2-9 0"/>`),
  swords: ic(`<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"/><path d="m5 14 4 4"/><path d="m7 17-3 3"/><path d="m3 19 2 2"/>`),
  chevLeft: ic(`<path d="m15 6-6 6 6 6"/>`),
  share: ic(`<path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 13v5a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-5"/>`),
  back: ic(`<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>`),
  timer: ic(`<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M10 2h4"/>`),
  users: ic(`<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`),
  search: ic(`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>`),
  shuffle: ic(`<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>`),
  play: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>`,
  heart: ic(heartPath),
  heartFill: ic(heartPath.replace("<path", `<path fill="currentColor"`)),
  copy: ic(`<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M4 16c-1.1 0-2-.9-2-2V5c0-1.7 1.3-3 3-3h9c1.1 0 2 .9 2 2"/>`),
  check: ic(`<path d="M5 12.5 10 17.5 19 7"/>`),
  refresh: ic(`<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>`),
  grid: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="8" height="8" rx="2.2"/><rect x="13" y="3" width="8" height="8" rx="2.2"/><rect x="3" y="13" width="8" height="8" rx="2.2"/><rect x="13" y="13" width="8" height="8" rx="2.2"/></svg>`,
  list: ic(`<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/>`),
  cards: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="5" width="11" height="15" rx="2.5" transform="rotate(-8 8 12.5)" stroke="currentColor" stroke-width="2"/><rect x="10" y="4" width="11.5" height="15.5" rx="2.5" transform="rotate(8 15.75 11.75)" fill="currentColor"/><circle cx="14.2" cy="9" r="1.3" fill="#1E1D2E"/><circle cx="17" cy="14.6" r="1.3" fill="#1E1D2E"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M10 3.5c.4 3.9 2.6 6.1 6.5 6.5-3.9.4-6.1 2.6-6.5 6.5-.4-3.9-2.6-6.1-6.5-6.5 3.9-.4 6.1-2.6 6.5-6.5Z"/><path d="M18 13.5c.2 2 1.3 3.1 3.3 3.3-2 .2-3.1 1.3-3.3 3.3-.2-2-1.3-3.1-3.3-3.3 2-.2 3.1-1.3 3.3-3.3Z"/><path d="M18.5 2.5c.15 1.3.85 2 2.1 2.1-1.25.15-1.95.85-2.1 2.1-.15-1.25-.85-1.95-2.1-2.1 1.25-.1 1.95-.8 2.1-2.1Z"/></svg>`,
  arrow: ic(`<path d="M7 17 17 7"/><path d="M8 7h9v9"/>`),
  chevron: `<svg viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1 7 7 13 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sliders: ic(`<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>`),
  close: ic(`<path d="M6 6 18 18M18 6 6 18"/>`),
  gear: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" stroke="currentColor" stroke-width="1.8"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`
};

// Иконки категорий
const categoryIcons = {
  all: I.grid,
  politics: ic(`<path d="M5 22V4"/><path d="M5 15s1-1 4-1 5 2 8 2 3-1 3-1V3s-1 1-3 1-5-2-8-2-4 1-4 1z" fill="currentColor"/>`),
  ir: ic(`<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`),
  economics: ic(`<circle cx="12" cy="12" r="10"/><path d="M15.5 8.5h-5a2 2 0 1 0 0 4h3a2 2 0 1 1 0 4h-5"/><path d="M12 18.5v-13"/>`),
  business: ic(`<rect x="2.5" y="7" width="19" height="13.5" rx="2.5"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2.5 13h19"/>`),
  law: ic(`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/>`),
  philosophy: ic(`<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>`),
  religion: ic(`<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="currentColor"/><path d="M19 2v4M21 4h-4"/>`),
  education: ic(`<path d="M22 10 12 5 2 10l10 5 10-5Z" fill="currentColor"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v5"/>`),
  science: ic(`<circle cx="12" cy="12" r="1.2" fill="currentColor"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>`),
  health: ic(`<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>`),
  environment: ic(`<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>`),
  media: ic(`<rect x="2" y="4" width="20" height="16" rx="3.5"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>`),
  sport: ic(`<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>`),
  gender: ic(`<circle cx="12" cy="9" r="6" fill="currentColor"/><path d="M12 15v7M9 19h6"/>`),
  lgbtq: ic(`<path d="M22 17a10 10 0 0 0-20 0"/><path d="M18 17a6 6 0 0 0-12 0"/><path d="M14 17a2 2 0 0 0-4 0"/>`),
  family: ic(heartPath.replace("<path", `<path fill="currentColor"`)),
  society: ic(`<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`),
  hypothetical: ic(`<path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/><path d="M9 10h.01M15 10h.01"/>`)
};

// Градиенты категорий: [светлый, тёмный]. Хочешь поменять цвет — меняй только здесь
const categoryGradients = {
  all: ["#F472B6", "#8B5CF6", "#3B82F6"],
  politics: ["#8B8CFF", "#4F46E5"],
  ir: ["#60A5FA", "#1D4ED8"],
  economics: ["#4ADE80", "#15803D"],
  business: ["#38BDF8", "#0369A1"],
  law: ["#FB7185", "#BE123C"],
  philosophy: ["#94A3B8", "#475569"],
  religion: ["#FCD34D", "#D97706"],
  education: ["#A5B4FC", "#6366F1"],
  science: ["#22D3EE", "#0E7490"],
  health: ["#C4B5FD", "#7C3AED"],
  environment: ["#86EFAC", "#16A34A"],
  media: ["#F0ABFC", "#A21CAF"],
  sport: ["#FDBA74", "#EA580C"],
  gender: ["#D8B4FE", "#9333EA"],
  lgbtq: ["#F9A8D4", "#DB2777"],
  family: ["#FDA4AF", "#E11D48"],
  society: ["#FCA5A5", "#DC2626"],
  hypothetical: ["#5EEAD4", "#0F766E"]
};
const gradOf = key => {
  const g = categoryGradients[key] || categoryGradients.all;
  return `linear-gradient(145deg, ${g.join(", ")})`;
};
const colorOf = key => (categoryGradients[key] || categoryGradients.all).slice(-1)[0];
const lightOf = key => (categoryGradients[key] || categoryGradients.all)[0];

// Порядок категорий: похожие цвета не стоят рядом
const allOrder = [
  "politics", "family", "gender", "lgbtq", "health", "religion",
  "economics", "law", "philosophy", "hypothetical", "education", "science",
  "environment", "sport", "society", "ir", "media", "business"
];
function catKeysInOrder() {
  return [
    ...allOrder.filter(k => k in cats()),
    ...Object.keys(cats()).filter(k => !allOrder.includes(k))
  ];
}

// Плашка категории: иконка в цветном квадрате + название
function catIcon(key) {
  const span = document.createElement("span");
  span.className = "cat-ic";
  span.style.setProperty("--g", gradOf(key));
  span.innerHTML = categoryIcons[key] || categoryIcons.all;
  return span;
}
function catChip(key) {
  const chip = document.createElement("span");
  chip.className = "cat-chip";
  const name = document.createElement("span");
  name.className = "cat-chip-name";
  name.textContent = catName(key);
  chip.append(catIcon(key), name);
  return chip;
}

// Склонение: 1 резолюция, 2 резолюции, 5 резолюций
function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
}

function pop(el) {
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
}
function swapIcon(el, svg) {
  el.innerHTML = svg;
  el.classList.remove("icon-swap");
  void el.offsetWidth;
  el.classList.add("icon-swap");
}

let toastTimer;
function toast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1400);
}
function copyText(text) {
  const done = () => toast(t().copied);
  // старый способ — для браузеров и WebView без Clipboard API (часть Android, http-адреса)
  const legacy = () => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
    done();
  };
  if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done, legacy);
  } else legacy();
}

const categoryOf = id => { const r = resolutionById.get(id); return r ? r.cat : null; };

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
const saveLikes = () => writeList(LIKES_KEY, likedResolutions);
const isLiked = id => likedResolutions.includes(id);
function toggleLike(id) {
  const idx = likedResolutions.indexOf(id);
  if (idx === -1) likedResolutions.push(id);
  else likedResolutions.splice(idx, 1);
  saveLikes();
  if (currentResolution && currentResolution.id === id) updateLikeIcon();
  if (aiCurrent && aiCurrent.id === id) updateAiLike();
  return idx === -1; // true = теперь лайкнуто
}

let currentResolution = null;
let currentCategory = null; // null = смесь категорий с экрана рандома, иначе — ключ одной категории
let greetingIndex = 0;

function getAllResolutions() {
  let all = [];
  for (const key in cats()) all = all.concat(cats()[key]);
  return all;
}

// ==== ЭЛЕМЕНТЫ ====
const $ = id => document.getElementById(id);
const splashScreen = $("splash-screen");
const screens = document.querySelectorAll(".screen");
const greetingEl = $("greeting");
const mainResolutionEl = $("main-resolution");
const mainInfoslideEl = $("main-infoslide");
const likeBtn = $("like-btn");
const likeIcon = $("like-icon");
const copyIcon = $("copy-icon");
const resCard = $("res-card");
const cardBody = $("card-body");
const cardCat = $("card-cat");
const refineBtn = $("refine-btn");
const likedList = $("liked-list");
const navHighlight = $("nav-highlight");
const navBtns = document.querySelectorAll(".nav-btn");

document.querySelector(".nav-icon-grid").innerHTML = I.grid;
document.querySelector(".nav-icon-round").innerHTML = I.timer;
document.querySelector(".nav-icon-dice").innerHTML = I.cards;
document.querySelector(".nav-icon-ai").innerHTML = I.sparkle;
document.querySelector(".nav-icon-heart").innerHTML = I.heartFill;
$("another-icon").innerHTML = I.refresh;
$("share-icon").innerHTML = I.share;
$("back-icon").innerHTML = I.back;
$("timer-mini-ic").innerHTML = I.timer;
$("pos-shuffle-ic").innerHTML = I.shuffle;
$("search-ic").innerHTML = I.search;
$("search-clear").innerHTML = I.close;
copyIcon.innerHTML = I.copy;
$("settings-icon").innerHTML = I.gear;

// ==== ПОКАЗ ЭКРАНА ====
function showScreen(id) {
  screens.forEach(s => s.classList.toggle("hidden", s.id !== id));
  navBtns.forEach(btn => {
    const on = btn.dataset.screen === id;
    btn.classList.toggle("active", on);
    if (on) moveHighlight(btn);
  });
  if (id === "library-screen") renderLibrary();
  if (id === "liked-screen") renderLiked();
  if (id === "round-screen") renderRound();
  if (id === "ai-screen") renderAi();
  document.querySelectorAll(`#${id} .scroller`).forEach(s => (s.scrollTop = 0));
}

function moveHighlight(btn) {
  const x = btn.offsetLeft + (btn.offsetWidth - navHighlight.offsetWidth) / 2;
  navHighlight.style.transform = `translateX(${x}px)`;
}
navBtns.forEach(btn => btn.addEventListener("click", () => showScreen(btn.dataset.screen)));
window.addEventListener("resize", () => {
  const activeBtn = document.querySelector(".nav-btn.active");
  if (activeBtn) moveHighlight(activeBtn);
});

// ==== ГЛАВНЫЙ ЭКРАН ====
function updateLikeIcon() {
  const on = isLiked(currentResolution.id);
  likeIcon.innerHTML = on ? I.heartFill : I.heart;
  likeBtn.classList.toggle("on", on);
  likeBtn.setAttribute("aria-label", on ? t().unlike : t().like);
  likeBtn.setAttribute("aria-pressed", String(on));
}

// Кегль под длину текста: короткая резолюция крупно, длинная — мельче
function sizeClass(text) {
  const n = text.length;
  return n < 55 ? "s-short" : n < 120 ? "" : n < 200 ? "s-long" : "s-xlong";
}

function displayPick(pick, animate = true) {
  currentResolution = pick;
  const key = categoryOf(pick.id);
  resCard.style.setProperty("--c", colorOf(key));
  cardCat.innerHTML = "";
  if (key) cardCat.appendChild(catChip(key));
  // пометка формата — только у непарламентских резолюций, чтобы не мельтешила
  const fmt = formatsOf(pick).find(f => f !== "parl");
  if (fmt) {
    const tag = document.createElement("span");
    tag.className = "fmt-tag";
    tag.textContent = formatTag(fmt);
    tag.title = t().fmt[fmt];
    cardCat.appendChild(tag);
  }
  if (animate) {
    resCard.classList.remove("swap");
    void resCard.offsetWidth;          // перезапуск анимации
    resCard.classList.add("swap");
  }
  // жалоба на резолюцию — маленький флажок в углу карточки
  const flag = document.createElement("button");
  flag.className = "card-flag";
  flag.innerHTML = I.flag;
  flag.setAttribute("aria-label", t().reportLabel);
  flag.title = t().reportLabel;
  flag.addEventListener("click", openReport);
  cardCat.appendChild(flag);
  const text = textOf(pick);
  mainResolutionEl.textContent = text;
  mainResolutionEl.className = sizeClass(text);
  mainResolutionEl.dir = mainInfoslideEl.dir = motionDir();
  mainResolutionEl.lang = mainInfoslideEl.lang = mlang();
  mainInfoslideEl.textContent = infoOf(pick);
  copyIcon.innerHTML = I.copy;
  cardBody.scrollTop = 0;
  updateLikeIcon();
}

// Пул для рандома: выбранные форматы × категории, включённые на экране рандома
function mixPool() {
  let pool = [];
  for (const key in cats()) if (!excludedCats.has(key)) pool = pool.concat(cats()[key]);
  return pool.length ? pool : getAllResolutions();
}

function randomFrom(pool, avoidId) {
  if (!pool.length) return null;
  let pick = pool[Math.floor(Math.random() * pool.length)];
  // не показываем ту же резолюцию два раза подряд
  if (pool.length > 1 && avoidId && pick.id === avoidId) {
    pick = pool[(pool.indexOf(pick) + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length];
  }
  return pick;
}

// Без повторов: показанные резолюции не выпадают снова, пока не закончится выбранный набор
const SEEN_KEY = "randomizer-seen";
let seenIds = new Set(readList(SEEN_KEY) || []);
function pickFresh(pool, avoidId) {
  let fresh = pool.filter(r => !seenIds.has(r.id));
  if (!fresh.length) {               // всё уже видели — начинаем этот набор заново
    pool.forEach(r => seenIds.delete(r.id));
    fresh = pool;
  }
  const pick = randomFrom(fresh, avoidId);
  if (!pick) return null;
  seenIds.add(pick.id);
  if (seenIds.size > 3000) seenIds = new Set([...seenIds].slice(-2000));
  writeList(SEEN_KEY, seenIds);
  return pick;
}

// История: можно вернуться к предыдущим резолюциям, если случайно нажал «ещё»
const motionHistory = [];
function updateBackBtn() { $("back-btn").disabled = motionHistory.length === 0; }

function showMainResolution() {
  const pool = cats()[currentCategory] || mixPool();
  const pick = pickFresh(pool, currentResolution && currentResolution.id);
  if (!pick) return;
  if (currentResolution) {
    motionHistory.push(currentResolution);
    if (motionHistory.length > 30) motionHistory.shift();
  }
  displayPick(pick);
  updateBackBtn();
}
function showPrevResolution() {
  const prev = motionHistory.pop();
  if (prev) displayPick(prev);
  updateBackBtn();
}

// «Поделиться»: системное меню телефона; на компьютере без него — копирование
function shareMotion(text, info) {
  const url = location.origin + location.pathname;
  const body = info ? `${text}\n\n${t().infoslide}: ${info}` : text;
  if (navigator.share) {
    navigator.share({ text: `${body}\n\n— Debavly`, url }).catch(() => {});
  } else {
    copyText(`${body}\n\n— Debavly ${url}`);
  }
}

$("copy-btn").addEventListener("click", () => {
  copyText(textOf(currentResolution));
  swapIcon(copyIcon, I.check);
});
$("another-btn").addEventListener("click", showMainResolution);
$("back-btn").addEventListener("click", showPrevResolution);
$("share-btn").addEventListener("click", () => shareMotion(textOf(currentResolution), infoOf(currentResolution)));
likeBtn.addEventListener("click", () => {
  if (toggleLike(currentResolution.id)) pop(likeIcon);
});

// ==== ПЛАШКА «ИЗ КАКИХ КАТЕГОРИЙ» НА ГЛАВНОМ ЭКРАНЕ ====
function renderRefinePill() {
  refineBtn.innerHTML = "";
  const tx = document.createElement("span");
  tx.className = "refine-tx";
  if (currentCategory && currentCategory in cats()) {
    // пришли с экрана категорий: показываем одну категорию и крестик «вернуться к смеси»
    const icon = catIcon(currentCategory);
    tx.textContent = catName(currentCategory);
    const x = document.createElement("span");
    x.className = "refine-x";
    x.innerHTML = I.close;
    x.setAttribute("role", "button");
    x.setAttribute("aria-label", t().refineReset);
    x.addEventListener("click", e => {
      e.stopPropagation();
      currentCategory = null;
      renderRefinePill();
      showMainResolution();
    });
    refineBtn.append(icon, tx, x);
  } else {
    const keys = catKeysInOrder();
    const on = keys.filter(k => !excludedCats.has(k)).length;
    const iconWrap = document.createElement("span");
    iconWrap.className = "refine-ic";
    iconWrap.innerHTML = I.sliders;
    tx.textContent = on === keys.length ? t().refineAll : t().refineSome(on, keys.length);
    refineBtn.append(iconWrap, tx);
  }
  // выбраны не все форматы — дописываем, какие («· PF, LD»)
  if (selFormats.size !== FORMATS.length) {
    const on = FORMATS.filter(f => selFormats.has(f));
    tx.textContent += " · " + (on.length <= 2 ? on.map(f => (f === "parl" ? "BP" : formatTag(f))).join(", ") : `${on.length}/${FORMATS.length}`);
  }
  refineBtn.setAttribute("aria-label", `${t().filtersTitle}: ${tx.textContent}`);
}

// ==== БИБЛИОТЕКА: поиск → сетка категорий → резолюции внутри категории ====
const libList = $("lib-list");
const searchInput = $("search-input");
const searchClear = $("search-clear");
const LIB_PAGE = 20;                 // сколько резолюций показывать за раз
let libCat = null;                   // null — сетка; "all" — все резолюции; иначе ключ категории
let searchTimer = null;
const norm = str => str.toLocaleLowerCase().replace(/ё/g, "е");
const noColon = str => str.replace(/\s*[:：]\s*$/, "");

function categoryCard(key, name, count, onClick) {
  const card = document.createElement("button");
  card.className = "category-card";
  card.style.setProperty("--g", gradOf(key));
  card.style.setProperty("--sh", colorOf(key) + "99");
  card.innerHTML = `<span class="cc-icon">${categoryIcons[key] || categoryIcons.all}</span><span class="cc-arrow">${I.chevRight}</span><span class="cc-name"></span><span class="cc-count"></span>`;
  card.querySelector(".cc-name").textContent = name;
  card.querySelector(".cc-count").textContent = t().resolutions(count);
  card.addEventListener("click", onClick);
  return card;
}

// Резолюция в списке: номер, текст, инфослайд, (категория), сердечко
function motionItem(r, num, withCat, i) {
  const div = document.createElement("div");
  div.className = "acc-item";
  div.style.setProperty("--i", Math.min(i, 10));
  if (num) {
    const n = document.createElement("span");
    n.className = "acc-num";
    n.textContent = String(num).padStart(2, "0");
    div.appendChild(n);
  }
  const txt = document.createElement("div");
  txt.className = "acc-text";
  txt.textContent = textOf(r);
  addInfoslide(txt, r);
  if (withCat) {
    const tags = document.createElement("div");
    tags.className = "liked-tags";
    tags.appendChild(catChip(r.cat));
    txt.appendChild(tags);
  }
  div.append(txt, heartButton(r.id));
  return div;
}

// Список с кнопкой «Показать ещё»
function pagedList(list, withCat, numbered) {
  const wrap = document.createElement("div");
  wrap.className = "lib-items";
  const more = document.createElement("button");
  more.className = "acc-more";
  let shown = 0;
  function showMore() {
    list.slice(shown, shown + LIB_PAGE).forEach((r, i) => wrap.insertBefore(motionItem(r, numbered ? shown + i + 1 : 0, withCat, i), more));
    shown += LIB_PAGE;
    more.classList.toggle("hidden", shown >= list.length);
    if (shown < list.length) more.innerHTML = `<span>${t().showMore(Math.min(LIB_PAGE, list.length - shown))}</span>${I.chevron}`;
    fxKick(500);
  }
  more.addEventListener("click", showMore);
  wrap.appendChild(more);
  showMore();
  return wrap;
}

// Открытая категория — отдельный шаг в истории браузера: «назад» на Android, свайп от края в iOS
// и свайп вправо по списку возвращают к сетке категорий.
function openLibCat(key) {
  libCat = key;
  try { history.pushState({ libCat: key }, ""); } catch (e) {}
  renderLibrary();
  libList.scrollTop = 0;
}
function closeLibCat() {
  if (libCat === null) return;
  if (history.state && history.state.libCat) { history.back(); return; }   // дальше — popstate
  libCat = null;
  renderLibrary();
  libList.scrollTop = 0;
}
window.addEventListener("popstate", () => {
  if (libCat === null) return;
  libCat = null;
  renderLibrary();
  libList.scrollTop = 0;
});
// свайп вправо (в арабском — влево) по экрану категории
(() => {
  let x0 = null, y0 = 0;
  const screen = $("library-screen");
  screen.addEventListener("touchstart", e => {
    if (libCat === null || e.touches.length !== 1) { x0 = null; return; }
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  screen.addEventListener("touchend", e => {
    if (x0 === null) return;
    const t0 = e.changedTouches[0];
    let dx = t0.clientX - x0;
    const dy = t0.clientY - y0;
    if (RTL_LANGS.includes(lang)) dx = -dx;
    x0 = null;
    if (dx > 70 && Math.abs(dy) < dx * 0.6) closeLibCat();
  }, { passive: true });
})();

function renderLibGrid() {
  const grid = document.createElement("div");
  grid.className = "cat-grid";
  grid.appendChild(categoryCard("all", t().allCard, getAllResolutions().length, () => openLibCat("all")));
  for (const key of catKeysInOrder()) {
    grid.appendChild(categoryCard(key, catName(key), cats()[key].length, () => openLibCat(key)));
  }
  libList.appendChild(grid);
}

function renderLibCat() {
  const isAll = libCat === "all";
  const list = isAll ? getAllResolutions() : cats()[libCat];
  // шапка: «назад к категориям», название, сколько резолюций, «Рандом из категории»
  const bar = document.createElement("div");
  bar.className = "lib-bar";
  const back = document.createElement("button");
  back.className = "lib-back";
  back.innerHTML = I.chevLeft;
  back.setAttribute("aria-label", noColon(t().categoriesTitle));
  back.title = noColon(t().categoriesTitle);
  back.addEventListener("click", closeLibCat);
  const title = document.createElement("div");
  title.className = "lib-title";
  const name = document.createElement("div");
  name.className = "lib-name";
  name.innerHTML = `<b></b><span></span>`;
  name.querySelector("b").textContent = isAll ? t().allCard : catName(libCat);
  name.querySelector("span").textContent = t().resolutions(list.length);
  const rnd = document.createElement("button");
  rnd.className = "tool-pill lib-random";
  rnd.innerHTML = `<span class="tool-ic">${I.cards}</span><span class="tool-tx"></span>`;
  rnd.querySelector(".tool-tx").textContent = t().randomTitle;
  rnd.setAttribute("aria-label", t().randomFromCat);
  rnd.addEventListener("click", () => {
    currentCategory = isAll ? null : libCat;
    renderRefinePill();
    showMainResolution();
    showScreen("main-screen");
  });
  const icon = catIcon(isAll ? "all" : libCat);
  icon.classList.add("lib-ic");
  title.append(back, icon, name, rnd);
  bar.append(title);
  libList.appendChild(bar);
  libList.appendChild(pagedList(list, isAll, true));
}

// Поиск по всем резолюциям (на текущем языке и по английскому оригиналу)
function renderSearch(query) {
  const words = norm(query).split(/\s+/).filter(Boolean);
  const hits = getAllResolutions().filter(r => {
    const hay = norm(textOf(r) + " " + r.en);
    return words.every(w => hay.includes(w));
  });
  const head = document.createElement("p");
  head.className = "search-count";
  head.textContent = hits.length ? t().found(hits.length) : t().noResults;
  libList.appendChild(head);
  if (hits.length) libList.appendChild(pagedList(hits, true, false));
}

function renderLibrary() {
  $("lib-sub").textContent = `${t().resolutions(getAllResolutions().length)} · ${t().categories(Object.keys(cats()).length)}`;
  libList.innerHTML = "";
  const query = searchInput.value.trim();
  if (query.length >= 2) renderSearch(query);
  else if (libCat && (libCat === "all" || libCat in cats())) renderLibCat();
  else { libCat = null; renderLibGrid(); }
  fxKick(500);
}

searchInput.addEventListener("input", () => {
  searchClear.classList.toggle("hidden", !searchInput.value);
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { renderLibrary(); libList.scrollTop = 0; }, 150);
});
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchClear.classList.add("hidden");
  renderLibrary();
  searchInput.focus();
});

// Кнопка «Инфослайд» с раскрывающимся текстом (для списков)
function addInfoslide(parent, r) {
  const text = infoOf(r);
  if (!text) return;
  const btn = document.createElement("button");
  btn.className = "info-toggle";
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = `<span>${t().infoslide}</span>${I.chevron}`;
  const info = document.createElement("div");
  info.className = "info-text hidden";
  info.textContent = text;
  btn.addEventListener("click", () => {
    const hidden = info.classList.toggle("hidden");
    btn.setAttribute("aria-expanded", String(!hidden));
  });
  parent.append(btn, info);
}

// Сердечко в списках
function heartButton(id, onChange) {
  const like = document.createElement("button");
  like.className = "heart-btn";
  const paint = () => {
    const on = isLiked(id);
    like.classList.toggle("on", on);
    like.innerHTML = on ? I.heartFill : I.heart;
    like.setAttribute("aria-label", on ? t().unlike : t().like);
    like.setAttribute("aria-pressed", String(on));
  };
  paint();
  like.addEventListener("click", () => {
    const liked = toggleLike(id);
    paint();
    if (liked) pop(like);
    if (onChange) onChange(liked);
  });
  return like;
}

// ==== ЭКРАН ЛАЙКНУТЫХ ====
function renderLiked() {
  likedList.innerHTML = "";
  const updateSub = () => {
    $("liked-sub").textContent = likedTotal() === 0
      ? t().likedNone
      : t().likedCount(likedTotal(), getAllResolutions().length);
  };
  updateSub();
  if (likedTotal() === 0) {
    likedList.innerHTML = `
      <div class="empty-state">
        <div class="empty-ic">${I.heartFill}</div>
        <p class="empty-title"></p>
        <p class="hint"></p>
      </div>`;
    likedList.querySelector(".empty-title").textContent = t().emptyTitle;
    likedList.querySelector(".hint").textContent = t().emptyHint;
    return;
  }
  // карточка: номер, текст, инфослайд, плашка категории, сердечко справа
  function likedItem(n, text, cat, addInfo, heart, isAi, info) {
    const item = document.createElement("div");
    item.className = "liked-item";
    const num = document.createElement("span");
    num.className = "acc-num";
    num.textContent = String(n).padStart(2, "0");
    const body = document.createElement("div");
    body.className = "liked-body";
    const p = document.createElement("p");
    p.textContent = text;
    body.appendChild(p);
    addInfo(body);
    const tags = document.createElement("div");
    tags.className = "liked-tags";
    if (cat) tags.appendChild(catChip(cat));
    if (isAi) {
      const ai = document.createElement("span");
      ai.className = "ai-tag";
      ai.innerHTML = I.sparkle;
      ai.title = t().aiTitle;
      tags.appendChild(ai);
    }
    // копировать и поделиться — маленькие кнопки справа в строке тегов
    const acts = document.createElement("span");
    acts.className = "liked-acts";
    const copy = document.createElement("button");
    copy.className = "mini-btn";
    copy.innerHTML = I.copy;
    copy.setAttribute("aria-label", t().copyLabel);
    copy.title = t().copyLabel;
    copy.addEventListener("click", () => {
      copyText(text);
      swapIcon(copy, I.check);
      setTimeout(() => { copy.innerHTML = I.copy; }, 1400);
    });
    const share = document.createElement("button");
    share.className = "mini-btn";
    share.innerHTML = I.share;
    share.setAttribute("aria-label", t().share);
    share.title = t().share;
    share.addEventListener("click", () => shareMotion(text, info));
    acts.append(copy, share);
    tags.appendChild(acts);
    body.appendChild(tags);
    item.append(num, body, heart);
    likedList.appendChild(item);
  }
  // снять лайк: карточка остаётся до следующего открытия экрана, чтобы можно было вернуть
  likedResolutions.slice().forEach((id, i) => {
    const r = resolutionById.get(id);
    likedItem(i + 1, textOf(r), r.cat, body => addInfoslide(body, r), heartButton(id, updateSub), false, infoOf(r));
  });
  aiLikes.slice().forEach((x, i) => {
    const heart = document.createElement("button");
    heart.className = "heart-btn on";
    const paint = on => {
      heart.classList.toggle("on", on);
      heart.innerHTML = on ? I.heartFill : I.heart;
      heart.setAttribute("aria-label", on ? t().unlike : t().like);
      heart.setAttribute("aria-pressed", String(on));
    };
    paint(true);
    heart.addEventListener("click", () => {
      const idx = aiLikeIndex(x.text);
      if (idx === -1) aiLikes.push(x); else aiLikes.splice(idx, 1);
      saveAiLikes();
      paint(idx === -1);
      if (idx === -1) pop(heart);
      updateSub();
      updateAiLike();
    });
    const addInfo = body => {
      if (!x.info) return;
      addInfoslide(body, { info: x.info, id: -1 });
    };
    likedItem(likedResolutions.length + i + 1, x.text, x.cat in allCategories ? x.cat : null, addInfo, heart, true, x.info || "");
  });
}

// ==== ИИ-ГЕНЕРАЦИЯ ====
// Резолюции пишет сервер api/generate.js (Vercel). Ключ API живёт только на сервере.
// Если сайт открыт с Vercel — сервер на том же адресе. Если с GitHub Pages — впиши адрес
// проекта Vercel в AI_SERVER (например "https://debavly.vercel.app").
// Сервер недоступен или лимит кончился — берём резолюцию из базы и честно пишем об этом.
const AI_SERVER = "https://debavly.vercel.app";
const AI_ENDPOINT = AI_SERVER
  ? AI_SERVER.replace(/\/$/, "") + "/api/generate"
  : (/github\.io$/.test(location.hostname) || location.protocol === "file:" ? "" : "/api/generate");
const AI_CATS_KEY = "randomizer-ai-cats";
const AI_FMT_KEY = "randomizer-ai-format";      // формат для ИИ: один из FORMATS, по умолчанию парламентский
const AI_LIKES_KEY = "liked-ai";            // лайки сгенерированных резолюций (их нет в базе)
let aiCats = new Set((readList(AI_CATS_KEY) || []).filter(k => k in allCategories));
let aiLikes = (readList(AI_LIKES_KEY) || []).filter(x => x && typeof x.text === "string");
let aiFmt = (() => { try { const v = localStorage.getItem(AI_FMT_KEY); return FORMATS.includes(v) ? v : "parl"; } catch (e) { return "parl"; } })();
let aiCurrent = null;   // из базы: { id, cat, fmt }; от ИИ: { text, info, cat, fmt, ai: true }
let aiRecent = [];      // последние тексты — сервер не будет их повторять
let aiBusy = false;

const aiChips = $("ai-chips");
const aiResult = $("ai-result");
const aiText = $("ai-text");
const aiCat = $("ai-cat");
const aiActions = $("ai-actions");
const aiGenBtn = $("ai-generate");
$("ai-gen-icon").innerHTML = I.sparkle;
const aiBtns = { copy: $("ai-copy"), share: $("ai-share"), like: $("ai-like"), new: $("ai-new") };
const aiFmtList = $("ai-fmt");

const saveAiLikes = () => { try { localStorage.setItem(AI_LIKES_KEY, JSON.stringify(aiLikes)); } catch (e) {} };
const aiLikeIndex = text => aiLikes.findIndex(x => x.text === text);
const likedTotal = () => likedResolutions.length + aiLikes.length;

function renderAi() {
  aiChips.innerHTML = "";
  catKeysInOrder().forEach(key => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.style.setProperty("--c", lightOf(key));
    chip.setAttribute("aria-pressed", String(aiCats.has(key)));
    const name = document.createElement("span");
    name.textContent = catName(key);
    chip.append(catIcon(key), name);
    chip.addEventListener("click", () => {
      aiCats.has(key) ? aiCats.delete(key) : aiCats.add(key);
      writeList(AI_CATS_KEY, aiCats);
      chip.setAttribute("aria-pressed", String(aiCats.has(key)));
      $("ai-count").textContent = t().aiSelected(aiCats.size);
    });
    aiChips.appendChild(chip);
  });
  $("ai-count").textContent = t().aiSelected(aiCats.size);
  renderAiFormats();
  $("ai-gen-text").textContent = aiBusy ? t().aiGenerating : t().aiGenerate;
  aiBtns.copy.querySelector(".pill-ic").innerHTML = I.copy;
  aiBtns.copy.setAttribute("aria-label", t().copyLabel);
  aiBtns.copy.title = t().copyLabel;
  aiBtns.share.querySelector(".pill-ic").innerHTML = I.share;
  aiBtns.share.setAttribute("aria-label", t().share);
  aiBtns.share.title = t().share;
  aiBtns.new.querySelector(".pill-ic").innerHTML = I.refresh;
  aiBtns.new.querySelector(".pill-tx").textContent = t().newLabel;
  aiBtns.like.querySelector(".pill-tx").textContent = t().likeLabel;
  paintAiResult(false);
  renderAiLeft();
  if (aiLeft.n === null) fetchAiLeft();
}

// Формат для ИИ: выбирается ровно один (как радиокнопки)
function renderAiFormats() {
  aiFmtList.innerHTML = "";
  FORMATS.forEach(code => {
    const chip = document.createElement("button");
    chip.className = "chip plain";
    chip.setAttribute("role", "radio");
    chip.setAttribute("aria-checked", String(code === aiFmt));
    chip.setAttribute("aria-pressed", String(code === aiFmt));
    const name = document.createElement("span");
    name.textContent = t().fmt[code];
    chip.append(name);
    const tag = formatTag(code);
    if (tag !== name.textContent) {
      const sub = document.createElement("span");
      sub.className = "chip-sub";
      sub.textContent = tag;
      chip.append(sub);
    }
    chip.addEventListener("click", () => {
      aiFmt = code;
      try { localStorage.setItem(AI_FMT_KEY, code); } catch (e) {}
      renderAiFormats();
    });
    aiFmtList.appendChild(chip);
  });
}

// Сколько генераций осталось сегодня: спрашиваем у сервера (GET не тратит попытку)
const aiLeft = { n: null, total: 3, loading: false };
function setAiLeft(n, total) {
  aiLeft.n = Math.max(0, n);
  if (total) aiLeft.total = total;
  renderAiLeft();
}
function renderAiLeft() {
  const el = $("ai-left");
  if (!AI_ENDPOINT || aiLeft.n === null) { el.textContent = ""; return; }
  el.textContent = aiLeft.n > 0 ? t().aiLeft(aiLeft.n, aiLeft.total) : t().aiLeftNone;
  el.classList.toggle("none", aiLeft.n === 0);
}
async function fetchAiLeft() {
  if (!AI_ENDPOINT || aiLeft.loading) return;
  aiLeft.loading = true;
  try {
    const res = await fetch(AI_ENDPOINT, { method: "GET" });
    if (res.ok) {
      const data = await res.json();
      if (data && Number.isFinite(data.remaining)) setAiLeft(data.remaining, data.limit);
    }
  } catch (e) { /* сервер недоступен — просто не показываем счётчик */ }
  aiLeft.loading = false;
}

function aiCurrentText() {
  if (!aiCurrent) return "";
  if (aiCurrent.ai) return aiCurrent.text;
  return textOf(resolutionById.get(aiCurrent.id));
}

function paintAiResult(animate) {
  aiCat.innerHTML = "";
  const old = aiResult.querySelector(".ai-info");
  if (old) old.remove();
  if (!aiCurrent) {
    aiResult.classList.add("empty");
    aiText.textContent = t().aiHint;
    aiActions.classList.add("off");
  } else {
    aiResult.classList.remove("empty");
    aiText.textContent = aiCurrentText();
    aiText.dir = motionDir();
    const info = aiCurrent.ai ? aiCurrent.info : infoOf(resolutionById.get(aiCurrent.id));
    if (info) {
      const p = document.createElement("p");
      p.className = "ai-info";
      p.textContent = info;
      aiText.after(p);
    }
    if (aiCurrent.cat) aiCat.appendChild(catChip(aiCurrent.cat));
    // пометка формата — как на главной, только у непарламентских
    if (aiCurrent.fmt && aiCurrent.fmt !== "parl") {
      const tag = document.createElement("span");
      tag.className = "fmt-tag";
      tag.textContent = formatTag(aiCurrent.fmt);
      tag.title = t().fmt[aiCurrent.fmt];
      aiCat.appendChild(tag);
    }
    aiActions.classList.remove("off");
  }
  updateAiLike();
  if (animate) {
    aiResult.classList.remove("swap");
    void aiResult.offsetWidth;
    aiResult.classList.add("swap");
  }
}

function updateAiLike() {
  let on = false;
  if (aiCurrent) on = aiCurrent.ai ? aiLikeIndex(aiCurrent.text) !== -1 : isLiked(aiCurrent.id);
  aiBtns.like.classList.toggle("liked", on);
  aiBtns.like.setAttribute("aria-pressed", String(on));
  aiBtns.like.querySelector(".pill-ic").innerHTML = on ? I.heartFill : I.heart;
}

// Резолюция из базы по выбранным темам и формату (запасной путь)
async function pickFromBank(keys, fmt) {
  const inFmt = r => formatsOf(r).includes(fmt);
  let pool = [];
  keys.forEach(k => { if (allCategories[k]) pool = pool.concat(allCategories[k].filter(inFmt)); });
  if (!pool.length) pool = MOTIONS.filter(inFmt);
  if (!pool.length) pool = getAllResolutions();
  await new Promise(r => setTimeout(r, 450));
  const pick = pickFresh(pool, aiCurrent && aiCurrent.id);
  return { id: pick.id, cat: pick.cat, fmt: formatsOf(pick).includes(fmt) ? fmt : formatsOf(pick)[0] };
}

async function generateMotion() {
  const keys = aiCats.size ? [...aiCats] : catKeysInOrder();
  const fmt = aiFmt;
  if (!AI_ENDPOINT) return pickFromBank(keys, fmt);
  let reason = "aiOffline";
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    const res = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cats: keys, lang: mlang(), fmt, avoid: aiRecent }),
      signal: ctrl.signal
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data && Number.isFinite(data.remaining)) setAiLeft(data.remaining);
      if (data && typeof data.text === "string" && data.text) {
        aiRecent = [data.text, ...aiRecent].slice(0, 5);
        return { ai: true, text: data.text, info: typeof data.info === "string" ? data.info : "", cat: keys.includes(data.cat) ? data.cat : null, fmt: FORMATS.includes(data.fmt) ? data.fmt : fmt };
      }
    } else if (res.status === 429) {
      reason = "aiLimit";
      const data = await res.json().catch(() => null);
      if (data && data.error === "limit") setAiLeft(Number.isFinite(data.remaining) ? data.remaining : 0);
    }
  } catch (e) { /* сеть или сервер недоступны */ }
  toast(t()[reason]);
  return pickFromBank(keys, fmt);
}

async function runGenerate() {
  if (aiBusy) return;
  aiBusy = true;
  aiGenBtn.classList.add("busy");
  $("ai-gen-text").textContent = t().aiGenerating;
  try {
    aiCurrent = await generateMotion();
  } finally {
    aiBusy = false;
    aiGenBtn.classList.remove("busy");
    $("ai-gen-text").textContent = t().aiGenerate;
    paintAiResult(true);
    // результат может быть ниже экрана (под списком тем) — докручиваем к нему
    const scroller = aiResult.closest(".scroller");
    const navTop = navEl.getBoundingClientRect().top;
    const overflow = aiActions.getBoundingClientRect().bottom + 12 - navTop;
    if (overflow > 0) scroller.scrollBy({ top: overflow, behavior: "smooth" });
  }
}
aiGenBtn.addEventListener("click", runGenerate);
aiBtns.new.addEventListener("click", runGenerate);
aiBtns.copy.addEventListener("click", () => {
  if (!aiCurrent) return;
  copyText(aiCurrentText());
  swapIcon(aiBtns.copy.querySelector(".pill-ic"), I.check);
  setTimeout(() => { aiBtns.copy.querySelector(".pill-ic").innerHTML = I.copy; }, 1400);
});
aiBtns.share.addEventListener("click", () => {
  if (!aiCurrent) return;
  const info = aiCurrent.ai ? aiCurrent.info : infoOf(resolutionById.get(aiCurrent.id));
  shareMotion(aiCurrentText(), info);
});
aiBtns.like.addEventListener("click", () => {
  if (!aiCurrent) return;
  let liked;
  if (aiCurrent.ai) {
    const idx = aiLikeIndex(aiCurrent.text);
    if (idx === -1) aiLikes.push({ text: aiCurrent.text, info: aiCurrent.info, cat: aiCurrent.cat, fmt: aiCurrent.fmt });
    else aiLikes.splice(idx, 1);
    saveAiLikes();
    liked = idx === -1;
    updateAiLike();
  } else {
    liked = toggleLike(aiCurrent.id);
  }
  if (liked) pop(aiBtns.like.querySelector(".pill-ic"));
});

// ==== ПАНЕЛИ СНИЗУ ====
const closeIconSvg = I.close;
function openSheet(overlay, opener) {
  overlay.classList.remove("hidden");
  void overlay.offsetWidth;          // чтобы сработала анимация появления
  overlay.classList.add("open");
  if (opener) opener.setAttribute("aria-expanded", "true");
  const close = overlay.querySelector(".sheet-close");
  if (close) close.focus({ preventScroll: true });
}
function closeSheet(overlay, opener) {
  if (overlay.classList.contains("hidden")) return false;
  overlay.classList.remove("open");
  if (opener) {
    opener.setAttribute("aria-expanded", "false");
    opener.focus({ preventScroll: true });
  }
  setTimeout(() => overlay.classList.add("hidden"), 280);
  return true;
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

// --- «Рандом из категорий» (с главного экрана) ---
const refineOverlay = $("refine-overlay");
const catsList = $("cats-list");
const catsAll = $("cats-all");
let refineDirty = false;
$("refine-close").innerHTML = closeIconSvg;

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
      refineDirty = true;
      renderCatsList();
    });
    chip.classList.add("dim");
    chip.style.setProperty("--c", lightOf(key));
    const name = document.createElement("span");
    name.textContent = catName(key);
    chip.append(catIcon(key), name);
    catsList.appendChild(chip);
  });
  catsAll.disabled = onCount === keys.length;
  $("refine-count").textContent = onCount === keys.length ? t().refineAll : t().refineSome(onCount, keys.length);
}
catsAll.addEventListener("click", () => {
  catKeysInOrder().forEach(k => excludedCats.delete(k));
  writeList(EXCL_CATS_KEY, excludedCats);
  refineDirty = true;
  renderCatsList();
});

function openRefine() {
  // открыли панель — значит хотим смесь категорий, а не одну
  if (currentCategory) { currentCategory = null; refineDirty = true; }
  renderFormatList();
  renderCatsList();
  openSheet(refineOverlay, refineBtn);
}
function closeRefine() {
  if (!closeSheet(refineOverlay, refineBtn)) return;
  renderRefinePill();
  if (refineDirty) { refineDirty = false; showMainResolution(); }
}
refineBtn.addEventListener("click", openRefine);
$("refine-close").addEventListener("click", closeRefine);
$("refine-done").addEventListener("click", closeRefine);
refineOverlay.addEventListener("click", e => { if (e.target === refineOverlay) closeRefine(); });

// --- Настройки (шестерёнка): форматы и язык. Любой язык можно открыть и через адрес: ?lang=es ---
const settingsBtn = $("settings-btn");
const settingsOverlay = $("settings-overlay");
const settingsClose = $("settings-close");
const langList = $("lang-list");
const fmtList = $("fmt-list");
const fmtAll = $("fmt-all");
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
    mark.innerHTML = I.check;
    btn.append(names, mark);
    btn.addEventListener("click", () => setLang(code));
    langList.appendChild(btn);
  });
}

function renderFormatList() {
  fmtList.innerHTML = "";
  FORMATS.forEach(code => {
    const on = selFormats.has(code);
    const chip = makeChip(on, () => {
      if (on && selFormats.size === 1) return false;
      on ? selFormats.delete(code) : selFormats.add(code);
      writeList(FMT_KEY, selFormats);
      refineDirty = true;
      filtersChanged();
    });
    chip.classList.add("plain");
    const name = document.createElement("span");
    name.textContent = t().fmt[code];
    chip.append(name);
    const tag = formatTag(code);
    if (tag !== name.textContent) {
      const sub = document.createElement("span");
      sub.className = "chip-sub";
      sub.textContent = tag;
      chip.append(sub);
    }
    fmtList.appendChild(chip);
  });
  fmtAll.disabled = selFormats.size === FORMATS.length;
}
fmtAll.addEventListener("click", () => {
  selFormats = new Set(FORMATS);
  writeList(FMT_KEY, selFormats);
  refineDirty = true;
  filtersChanged();
});

// После смены форматов: перерисовать панель и открытый экран, следующий бросок — уже по новым правилам
function filtersChanged() {
  if (!(currentCategory in cats())) currentCategory = null;
  renderFormatList();
  renderCatsList();
  renderRefinePill();
  const active = document.querySelector(".nav-btn.active");
  if (active && active.dataset.screen !== "main-screen") showScreen(active.dataset.screen);
}

// Язык резолюций: «как в приложении» или любой из поддерживаемых
function renderMotionLangList() {
  const box = $("mlang-list");
  box.innerHTML = "";
  ["", ...SUPPORTED_LANGS].forEach(code => {
    const chip = document.createElement("button");
    chip.className = "chip plain";
    chip.setAttribute("aria-pressed", String(code === motionLangPref));
    chip.textContent = code ? LANG_NAMES[code] : t().motionLangSame;
    if (code) { chip.lang = code; chip.dir = RTL_LANGS.includes(code) ? "rtl" : "ltr"; }
    chip.addEventListener("click", () => setMotionLang(code));
    box.appendChild(chip);
  });
}
async function setMotionLang(code) {
  if (code === motionLangPref) return;
  await loadLang(code || lang);
  motionLangPref = code;
  try { localStorage.setItem(MLANG_KEY, code); } catch (e) {}
  renderMotionLangList();
  if (currentResolution) displayPick(currentResolution, false);
  aiRecent = [];
}

function openSettings() {
  renderLangList();
  renderMotionLangList();
  openSheet(settingsOverlay, settingsBtn);
}
function closeSettings() { closeSheet(settingsOverlay, settingsBtn); }
settingsBtn.addEventListener("click", openSettings);
settingsClose.addEventListener("click", closeSettings);
settingsOverlay.addEventListener("click", e => { if (e.target === settingsOverlay) closeSettings(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeSettings(); closeRefine(); closeReport(); return; }
  // горячие клавиши на ноутбуке: пробел / → — новая резолюция, L — лайк (только на экране рандома)
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const sheetOpen = [...document.querySelectorAll(".sheet-overlay")].some(o => !o.classList.contains("hidden"));
  const onMain = !$("main-screen").classList.contains("hidden");
  const onRound = !$("round-screen").classList.contains("hidden");
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement && document.activeElement.tagName);
  if (sheetOpen || typing) return;
  if (onRound && e.key === " ") { e.preventDefault(); toggleTimer(); return; }  // пробел — старт/пауза таймера
  if (!onMain || !currentResolution) return;
  if (e.key === " " || e.key === "ArrowRight") { e.preventDefault(); showMainResolution(); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); showPrevResolution(); }
  else if (e.key === "l" || e.key === "L" || e.key === "д" || e.key === "Д") { if (toggleLike(currentResolution.id)) pop(likeIcon); }
});

function applyStaticTexts() {
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle("rtl", RTL_LANGS.includes(lang));
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t()[el.dataset.i18n];
  });
  // в новом дизайне заголовки без двоеточия («Категории:» → «Категории»)
  document.querySelectorAll(".screen-head h2[data-i18n]").forEach(el => {
    el.textContent = el.textContent.replace(/\s*[:：]\s*$/, "");
  });
  greetingEl.textContent = t().greetings[greetingIndex];
  $("splash-tag").textContent = t().splashTag;
  settingsBtn.setAttribute("aria-label", t().settingsTitle);
  settingsClose.setAttribute("aria-label", t().close);
  $("refine-close").setAttribute("aria-label", t().close);
  $("copy-btn").setAttribute("aria-label", t().copyLabel);
  $("share-btn").setAttribute("aria-label", t().share);
  $("back-btn").setAttribute("aria-label", t().prevMotion);
  timerMini.setAttribute("aria-label", t().timerTitle);
  searchInput.placeholder = t().searchPh;
  searchInput.setAttribute("aria-label", t().searchPh);
  searchClear.setAttribute("aria-label", t().close);
  // подписи кнопок навбара для экранных читалок и подсказок при наведении
  const navNames = { "library-screen": t().libraryTitle, "ai-screen": t().aiTitle, "main-screen": t().randomTitle, "round-screen": t().roundTitle, "liked-screen": noColon(t().likedTitle) };
  navBtns.forEach(b => { b.setAttribute("aria-label", navNames[b.dataset.screen]); b.title = navNames[b.dataset.screen]; });
  $("another-btn").setAttribute("aria-label", t().newLabel);
  renderRefinePill();
}

// Перерисовать всё на текущем языке
function rerenderLang() {
  if (!(currentCategory in cats())) currentCategory = null;
  applyStaticTexts();
  if (currentResolution) displayPick(currentResolution, false); // та же резолюция, но на другом языке
  const active = document.querySelector(".nav-btn.active");
  if (active && active.dataset.screen !== "main-screen") showScreen(active.dataset.screen);
  if (!settingsOverlay.classList.contains("hidden")) { renderLangList(); renderMotionLangList(); }
  if (!refineOverlay.classList.contains("hidden")) { renderFormatList(); renderCatsList(); }
  renderTimer();

}

async function setLang(code) {
  if (!SUPPORTED_LANGS.includes(code) || code === lang) return;
  await loadLang(code);
  lang = code;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  rerenderLang();
  const active = langList.querySelector(".lang-option.active");
  if (active) active.focus({ preventScroll: true });
}

// ==== ТАЙМЕР: подготовка и речи (экран «Раунд») ====
// Время считается от отметки «когда закончится», поэтому таймер не сбивается,
// если вкладку свернуть или телефон заблокировать. Состояние переживает перезагрузку.
// Пресеты свои у каждого режима: любое время можно сохранить кнопкой «Сохранить 7:30».
const TIMER_KEY = "randomizer-timer";
const PRESETS_KEY = "randomizer-timer-presets";
const DEFAULT_PRESETS = { prep: [600, 900, 1200, 1800], speech: [240, 300, 360, 420, 480] }; // секунды
const STEP = 30;                            // шаг кнопок −/+ (секунд)
const GRACE = 15;                           // секунд льготного времени после конца речи
const timer = Object.assign(
  { mode: "prep", total: 900, endAt: 0, left: 900, running: false, fired: [], last: { prep: 900, speech: 420 } },
  (() => { try { return JSON.parse(localStorage.getItem(TIMER_KEY)) || {}; } catch (e) { return {}; } })()
);
if (!timer.last) timer.last = { prep: 900, speech: 420 };
let presets = (() => {
  try {
    const p = JSON.parse(localStorage.getItem(PRESETS_KEY));
    if (p && Array.isArray(p.prep) && Array.isArray(p.speech)) return p;
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_PRESETS));
})();
const saveTimer = () => { try { localStorage.setItem(TIMER_KEY, JSON.stringify(timer)); } catch (e) {} };
const savePresets = () => { try { localStorage.setItem(PRESETS_KEY, JSON.stringify(presets)); } catch (e) {} };
const timerMini = $("timer-mini");
const RING_LEN = 2 * Math.PI * 90;
let timerTick = null, audioCtx = null, wakeLock = null;

function timerLeft() {
  return timer.running ? Math.round((timer.endAt - Date.now()) / 1000) : timer.left;
}
const fmtTime = s => {
  const neg = s < 0, a = Math.abs(s);
  return (neg ? "+" : "") + Math.floor(a / 60) + ":" + String(a % 60).padStart(2, "0");
};
const roundVisible = () => !$("round-screen").classList.contains("hidden");

// Сигналы-звонки через Web Audio (+ вибрация на Android)
function beep(times = 1) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    // настольный звонок, как на турнирах: несколько негармоничных обертонов с затуханием
    const PARTIALS = [[1, 0.5, 1.6], [2.76, 0.22, 0.9], [5.4, 0.12, 0.5], [8.93, 0.06, 0.3]]; // [множитель, громкость, затухание с]
    const BASE = 1320;
    for (let i = 0; i < times; i++) {
      const t0 = audioCtx.currentTime + 0.02 + i * 0.42;
      PARTIALS.forEach(([mult, vol, decay]) => {
        const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = BASE * mult;
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(vol * 0.6, t0 + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + decay + 0.05);
      });
    }
  } catch (e) {}
  if (times > 0 && navigator.vibrate) navigator.vibrate(Array.from({ length: times * 2 - 1 }, (_, i) => (i % 2 ? 120 : 200)));
}

// Сигналы: речь — конец 1-й минуты и начало последней (защищённое время), конец, конец льготного времени.
// Подготовка — за 5 минут, за 1 минуту и в конце.
function timerSignals() {
  const s = [];
  if (timer.mode === "speech") {
    if (timer.total >= 180) s.push({ at: timer.total - 60, n: 1 }, { at: 60, n: 1 });
    s.push({ at: 0, n: 2 }, { at: -GRACE, n: 3 });
  } else {
    if (timer.total > 300) s.push({ at: 300, n: 1 });
    if (timer.total > 60) s.push({ at: 60, n: 1 });
    s.push({ at: 0, n: 3 });
  }
  return s;
}

function renderTimer() {
  const left = timerLeft();
  const label = fmtTime(left);
  // мини-таймер над панелью — на всех экранах, кроме «Раунда», пока идёт отсчёт
  $("timer-mini-tx").textContent = label;
  timerMini.classList.toggle("hidden", !timer.running || roundVisible());
  timerMini.classList.toggle("over", left < 0);
  if (!roundVisible()) return;

  $("timer-time").textContent = label;
  $("timer-time").classList.toggle("over", left < 0);
  const frac = Math.max(0, Math.min(1, left / timer.total));
  const ring = $("timer-ring");
  ring.style.strokeDasharray = RING_LEN;
  ring.style.strokeDashoffset = RING_LEN * (1 - frac);
  ring.classList.toggle("over", left < 0);
  let note = "";
  if (left < 0) note = timer.mode === "speech" && left >= -GRACE ? t().protectedTime : t().overtime;
  else if (left === 0 && !timer.running && timer.endAt) note = t().timeUp;
  else if (timer.mode === "speech" && timer.total >= 180 && left < timer.total && (left > timer.total - 60 || left <= 60)) note = t().protectedTime;
  $("timer-note").textContent = note;
  $("timer-start").innerHTML = `<span class="tool-ic">${timer.running ? I.pause : I.play}</span><span>${timer.running ? t().pause : (left !== timer.total ? t().resume : t().start)}</span>`;
  document.querySelectorAll("#timer-mode button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.mode === timer.mode)));
  // «Сохранить 7:30» — только если такого времени ещё нет среди пресетов
  const save = $("timer-save");
  const known = presets[timer.mode].includes(timer.total);
  save.classList.toggle("hidden", known);
  save.textContent = t().savePreset(fmtTime(timer.total));
}

function renderTimerPresets() {
  const box = $("timer-presets");
  box.innerHTML = "";
  presets[timer.mode].slice().sort((a, b) => a - b).forEach(sec => {
    const chip = document.createElement("button");
    const on = timer.total === sec;
    chip.className = "chip plain preset-chip";
    chip.setAttribute("aria-pressed", String(on));
    chip.textContent = fmtTime(sec);
    chip.addEventListener("click", () => { if (!on) setTimerTotal(sec); });
    // у выбранного пресета — крестик «удалить» (последний не удаляется)
    if (on && presets[timer.mode].length > 1) {
      const x = document.createElement("span");
      x.className = "preset-x";
      x.setAttribute("role", "button");
      x.setAttribute("aria-label", `${t().removePreset} ${fmtTime(sec)}`);
      x.innerHTML = I.close;
      x.addEventListener("click", e => {
        e.stopPropagation();
        presets[timer.mode] = presets[timer.mode].filter(v => v !== sec);
        savePresets();
        renderTimerPresets();
        renderTimer();
      });
      chip.appendChild(x);
    }
    box.appendChild(chip);
  });
}

function setTimerTotal(sec) {
  timer.total = Math.max(30, Math.min(90 * 60, sec));
  timer.last[timer.mode] = timer.total;
  timer.left = timer.total;
  timer.running = false;
  timer.endAt = 0;
  timer.fired = [];
  stopTick();
  saveTimer();
  renderTimerPresets();
  renderTimer();
}

async function keepAwake(on) {
  try {
    if (on && "wakeLock" in navigator && !wakeLock) wakeLock = await navigator.wakeLock.request("screen");
    if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) { wakeLock = null; }
}
function stopTick() { clearInterval(timerTick); timerTick = null; keepAwake(false); }
function startTick() {
  clearInterval(timerTick);
  timerTick = setInterval(() => {
    const left = timerLeft();
    for (const sig of timerSignals()) {
      if (left <= sig.at && !timer.fired.includes(sig.at)) {
        timer.fired.push(sig.at);
        // сигналы, «проспанные» в свёрнутой вкладке дольше 3 секунд, не догоняем
        if (left > sig.at - 3) beep(sig.n);
        saveTimer();
      }
    }
    // подготовка останавливается на нуле, речь продолжает считать «сверх времени»
    if (timer.mode === "prep" && left <= 0) {
      timer.running = false; timer.left = 0; saveTimer(); stopTick();
    }
    renderTimer();
  }, 250);
  keepAwake(true);
}

function toggleTimer() {
  if (timer.running) {
    timer.left = timerLeft();
    timer.running = false;
    stopTick();
  } else {
    if (timer.mode === "prep" && timer.left <= 0) { timer.left = timer.total; timer.fired = []; }
    timer.endAt = Date.now() + timer.left * 1000;
    timer.running = true;
    beep(0); // «разбудить» звук по нажатию — иначе браузер не даст пикнуть позже
    startTick();
  }
  saveTimer();
  renderTimer();
}

$("timer-start").addEventListener("click", toggleTimer);
$("timer-reset").addEventListener("click", () => setTimerTotal(timer.total));
$("timer-minus").addEventListener("click", () => setTimerTotal(timer.total - STEP));
$("timer-plus").addEventListener("click", () => setTimerTotal(timer.total + STEP));
$("timer-save").addEventListener("click", () => {
  if (!presets[timer.mode].includes(timer.total)) presets[timer.mode].push(timer.total);
  savePresets();
  renderTimerPresets();
  renderTimer();
});
document.querySelectorAll("#timer-mode button").forEach(b => b.addEventListener("click", () => {
  if (b.dataset.mode === timer.mode) return;
  timer.mode = b.dataset.mode;
  setTimerTotal(timer.last[timer.mode] || (timer.mode === "speech" ? 420 : 900));
}));
timerMini.addEventListener("click", () => showScreen("round-screen"));
if (timer.running) startTick();
document.addEventListener("visibilitychange", () => { if (!document.hidden && timer.running) { keepAwake(true); renderTimer(); } });

function renderRound() {
  renderTimerPresets();
  renderTimer();
  renderPosTeams();
}

// ==== ПОЗИЦИИ КОМАНД ====
// Формат: АПФ (2×2), БП (4×2), полубританка (2×2, открывающая половина БП) или свой (2/4 команды, 1–3 человека).
// Режим «Команды»: вписываешь названия команд, позиции раздаются командам.
// Режим «Участники»: вписываешь имена — приложение делит людей на команды и раздаёт роли.
//   Гладиатор — один человек за всю команду. Его можно отметить мечами у имени, а если людей
//   не хватает, гладиаторы назначаются сами. Лишние становятся судьями.
// После распределения можно поменять любых двух людей (или две команды) местами нажатием.
const POS_KEY = "randomizer-positions";
const POS_FORMATS = ["apf", "bp", "half", "custom"];
const posState = Object.assign({ mode: "teams", fmt: "", n: 4, per: 2, teams: ["", "", "", ""], people: [], glad: [], result: null },
  (() => { try { return JSON.parse(localStorage.getItem(POS_KEY)) || {}; } catch (e) { return {}; } })());
if (!POS_FORMATS.includes(posState.fmt)) posState.fmt = posState.n === 4 ? "bp" : "apf";   // старые настройки
if (![1, 2, 3].includes(posState.per)) posState.per = 2;
if (!Array.isArray(posState.glad)) posState.glad = [];
const savePos = () => { try { localStorage.setItem(POS_KEY, JSON.stringify(posState)); } catch (e) {} };
const POS_COLORS = ["#8B7BFF", "#FF7A93", "#4FD1C5", "#FDBA74"];
const JUDGE_COLOR = "rgba(255,255,255,0.3)";
const MAX_PEOPLE = 16;
let posSel = null;      // выбранное место для обмена: { r, k }

const teamCount = () => ({ apf: 2, half: 2, bp: 4 })[posState.fmt] || posState.n;
const perTeam = () => (posState.fmt === "custom" ? posState.per : 2);
const needPeople = () => teamCount() * perTeam();
const gladAllowed = () => perTeam() > 1;
function teamLabels(fmt = posState.fmt, n = teamCount()) {
  if (fmt === "apf") return t().posTwo;
  if (fmt === "half") return t().posBP.slice(0, 2);
  if (fmt === "bp") return t().posBP;
  return n === 4 ? t().posBP : t().posTwo;
}
// роли спикеров в команде ti (для формата результата)
function teamRoles(res, ti) {
  if (res.fmt === "apf") return t().rolesApf[ti];
  if (res.fmt === "bp" || res.fmt === "half") return t().rolesBp[ti];
  return res.per > 1 ? Array.from({ length: res.per }, (_, k) => t().speakerN(k + 1)) : [];
}

function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Кто есть и сколько гладиаторов понадобится
function planSeats() {
  const T = teamCount(), P = perTeam();
  const list = posState.people.map((x, i) => ({ name: (x || "").trim(), i })).filter(p => p.name);
  const marked = gladAllowed() ? list.filter(p => posState.glad.includes(p.i)) : [];
  const rest = list.filter(p => !marked.includes(p));
  if (marked.length > T) return { error: "tooMany", list };
  if (list.length < T || (!gladAllowed() && list.length < T * P)) {
    return { short: (gladAllowed() ? T : T * P) - list.length, list };
  }
  const regularSlots = g => (T - marked.length - g) * P;
  let auto = 0;
  while (gladAllowed() && rest.length - auto < regularSlots(auto) && marked.length + auto < T) auto++;
  return { ok: true, list, marked, rest, auto, T, P };
}

function renderPosFormats() {
  const box = $("pos-fmt");
  box.innerHTML = "";
  const names = { apf: t().fmtApf, bp: t().fmtBp, half: t().fmtHalf, custom: t().fmtCustom };
  POS_FORMATS.forEach(code => {
    const chip = document.createElement("button");
    chip.className = "chip plain";
    chip.setAttribute("role", "radio");
    chip.setAttribute("aria-checked", String(code === posState.fmt));
    chip.setAttribute("aria-pressed", String(code === posState.fmt));
    chip.textContent = names[code];
    chip.addEventListener("click", () => {
      if (posState.fmt === code) return;
      posState.fmt = code; savePos(); resetPosResult(); renderPosTeams();
    });
    box.appendChild(chip);
  });
}

function renderPosTeams() {
  const people = posState.mode === "people";
  renderPosFormats();
  document.querySelectorAll("#pos-mode button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.mode === posState.mode)));
  const custom = posState.fmt === "custom";
  $("pos-custom").classList.toggle("hidden", !custom);
  document.querySelectorAll("#pos-count button").forEach(b => {
    b.setAttribute("aria-selected", String(Number(b.dataset.n) === posState.n));
    b.textContent = (b.dataset.n === "4" ? t().fourTeams : t().twoTeams).replace(/\s*\(BP\)/, ""); // БП — отдельный формат
  });
  const perSeg = $("pos-per");
  perSeg.classList.toggle("hidden", !people);
  perSeg.querySelectorAll("button").forEach(b => {
    b.textContent = t().perTeam(Number(b.dataset.per));
    b.setAttribute("aria-selected", String(Number(b.dataset.per) === posState.per));
  });
  $("pos-section").textContent = people ? t().modePeople : t().teamsLabel;

  const box = $("pos-teams");
  box.innerHTML = "";
  box.classList.toggle("people", people);
  if (!people) {
    updatePosNote();
    for (let i = 0; i < teamCount(); i++) {
      const input = document.createElement("input");
      input.className = "pos-input";
      input.type = "text";
      input.maxLength = 40;
      input.placeholder = t().teamN(i + 1);
      input.value = posState.teams[i] || "";
      input.style.setProperty("--c", POS_COLORS[i]);
      input.addEventListener("input", () => { posState.teams[i] = input.value; savePos(); updatePosNote(); });
      box.appendChild(input);
    }
    renderPosResult();
    return;
  }
  // участники: нужное число полей + одно пустое в конце, пока не дошли до максимума
  const rows = Math.min(MAX_PEOPLE, Math.max(needPeople(), posState.people.length + 1));
  for (let i = 0; i < rows; i++) {
    const wrap = document.createElement("div");
    wrap.className = "pos-person";
    const input = document.createElement("input");
    input.className = "pos-input";
    input.type = "text";
    input.maxLength = 40;
    input.placeholder = t().participantN(i + 1);
    input.value = posState.people[i] || "";
    input.style.setProperty("--c", i < needPeople() ? "#8B7BFF" : "rgba(255,255,255,0.18)");
    const glad = document.createElement("button");
    glad.className = "pos-glad";
    glad.innerHTML = I.swords;
    glad.setAttribute("aria-label", t().gladToggle);
    glad.title = t().gladToggle;
    const paintGlad = () => {
      const on = posState.glad.includes(i);
      glad.setAttribute("aria-pressed", String(on));
      glad.classList.toggle("hidden", !gladAllowed() || !input.value.trim());
      wrap.classList.toggle("is-glad", on && gladAllowed() && !!input.value.trim());
    };
    glad.addEventListener("click", () => {
      const at = posState.glad.indexOf(i);
      at === -1 ? posState.glad.push(i) : posState.glad.splice(at, 1);
      savePos(); paintGlad(); updatePosNote();
    });
    input.addEventListener("input", () => {
      posState.people[i] = input.value;
      // убираем пустые хвосты, чтобы список не разрастался
      while (posState.people.length && !(posState.people[posState.people.length - 1] || "").trim()) posState.people.pop();
      if (!input.value.trim()) posState.glad = posState.glad.filter(x => x !== i);
      savePos();
      paintGlad();
      updatePosNote();
      // заполнили последнее поле — добавляем ещё одно пустое
      if (i === box.children.length - 1 && input.value.trim() && box.children.length < MAX_PEOPLE) {
        renderPosTeams();
        const next = box.children[i].querySelector("input");
        next.focus();
        next.setSelectionRange(next.value.length, next.value.length);
      }
    });
    input.addEventListener("keydown", e => {
      if (e.key === "Enter" && box.children[i + 1]) { e.preventDefault(); box.children[i + 1].querySelector("input").focus(); }
    });
    wrap.append(input, glad);
    box.appendChild(wrap);
    paintGlad();
  }
  updatePosNote();
  renderPosResult();
}

// «7 из 8 · гладиаторов: 1»
function updatePosNote() {
  const note = $("pos-count-note");
  const anyName = posState.mode === "people" ? posState.people.some(x => (x || "").trim()) : (posState.teams || []).some(x => (x || "").trim());
  $("pos-clear").classList.toggle("hidden", !anyName);
  if (posState.mode !== "people") { note.textContent = ""; return; }
  const plan = planSeats();
  const have = plan.list.length, need = needPeople();
  let text = t().peopleCount(have, need);
  const g = plan.ok ? plan.marked.length + plan.auto : posState.glad.filter(i => (posState.people[i] || "").trim()).length;
  if (gladAllowed() && g > 0) text += " · " + t().gladNote(g);
  note.textContent = text;
  note.classList.toggle("ok", !!plan.ok);
}

// random = false — «Вручную»: по порядку ввода, без жребия; дальше меняешь местами нажатием
function shufflePositions(random = true) {
  const mix = random ? shuffled : a => a.slice();
  const T = teamCount();
  let res;
  if (posState.mode === "people") {
    const plan = planSeats();
    if (plan.error === "tooMany") { toast(t().tooManyGlad); return; }
    if (!plan.ok) {
      toast(t().needMore(plan.short));
      const firstEmpty = [...$("pos-teams").querySelectorAll("input")].find(inp => !inp.value.trim());
      if (firstEmpty) firstEmpty.focus();
      return;
    }
    const mixedRest = mix(plan.rest);
    const cut = random ? plan.auto : mixedRest.length - plan.auto;   // вручную гладиаторами становятся последние
    const autoGlad = random ? mixedRest.slice(0, cut) : mixedRest.slice(cut);
    const regulars = random ? mixedRest.slice(cut) : mixedRest.slice(0, cut);
    const glads = mix([...plan.marked, ...autoGlad]);
    const order = random ? shuffled([...Array(T).keys()]) : [...Array(T).keys()].reverse(); // вручную гладиаторы — в последних командах
    const rows = Array.from({ length: T }, () => ({ slots: [], glad: false }));
    glads.forEach((p, k) => { rows[order[k]] = { slots: [p.name], glad: true }; });
    let r = 0;
    rows.forEach(row => {
      if (row.glad) return;
      row.slots = regulars.slice(r, r + plan.P).map(p => p.name);   // порядок внутри команды — тоже по жребию
      r += plan.P;
    });
    res = { kind: "people", fmt: posState.fmt, n: T, per: plan.P, rows, judges: regulars.slice(r).map(p => p.name) };
  } else {
    const names = mix(Array.from({ length: T }, (_, i) => (posState.teams[i] || "").trim() || t().teamN(i + 1)));
    res = { kind: "teams", fmt: posState.fmt, n: T, per: perTeam(), rows: names.map(n => ({ slots: [n], glad: false })), judges: [] };
  }
  posState.result = res;
  posSel = null;
  savePos();
  renderPosResult(true);
}

// результат: строки команд с ролями; любое имя можно нажать и поменять с другим
function renderPosResult(animate = false) {
  const box = $("pos-result");
  const res = posState.result;
  box.innerHTML = "";
  const valid = res && res.kind === posState.mode && res.fmt === posState.fmt && res.n === teamCount();
  $("pos-after").classList.toggle("hidden", !valid);
  $("pos-hint").classList.toggle("hidden", !valid);
  if (!valid) return;
  $("pos-hint").textContent = res.kind === "people" ? t().swapHint : t().swapHintTeams;
  const labels = teamLabels(res.fmt, res.n);
  const addRow = (label, color, i, slots, rowKey, captionOf) => {
    const row = document.createElement("div");
    row.className = "pos-row" + (res.kind === "people" ? " people" : "") + (animate ? " in" : "");
    row.style.setProperty("--i", i);
    row.style.setProperty("--c", color);
    const l = document.createElement("span");
    l.className = "pos-label";
    l.textContent = label;
    const list = document.createElement("span");
    list.className = "pos-names";
    slots.forEach((name, k) => {
      const el = document.createElement("button");
      el.className = "pos-name";
      if (posSel && posSel.r === rowKey && posSel.k === k) el.classList.add("sel");
      const cap = captionOf(k);
      if (cap) {
        const c = document.createElement("small");
        if (cap.glad) { c.className = "glad"; c.innerHTML = I.swords; c.append(cap.text); }
        else c.textContent = cap;
        el.appendChild(c);
      }
      const nm = document.createElement("span");
      nm.className = "pn";
      nm.textContent = name;
      el.appendChild(nm);
      el.addEventListener("click", () => pickSeat(rowKey, k));
      list.appendChild(el);
    });
    row.append(l, list);
    box.appendChild(row);
  };
  res.rows.forEach((row, ti) => {
    const roles = res.kind === "people" ? teamRoles(res, ti) : [];
    addRow(labels[ti], POS_COLORS[ti], ti, row.slots, ti,
      k => (row.glad ? { glad: true, text: t().gladiator } : roles[k] || ""));
  });
  if (res.judges.length) addRow(t().judges, JUDGE_COLOR, res.rows.length, res.judges, "j", () => "");
}

function seatList(key) { return key === "j" ? posState.result.judges : posState.result.rows[key].slots; }
function pickSeat(r, k) {
  if (!posSel) { posSel = { r, k }; renderPosResult(); return; }
  if (posSel.r !== r || posSel.k !== k) {
    const a = seatList(posSel.r), b = seatList(r);
    [a[posSel.k], b[k]] = [b[k], a[posSel.k]];
    savePos();
  }
  posSel = null;
  renderPosResult();
}

// текст для «Поделиться» — по текущей рассадке (с учётом обменов)
function posShareText() {
  const res = posState.result;
  const lines = [];
  if (currentResolution) lines.push(`${t().motionLabel}: ${textOf(currentResolution)}`, "");
  const labels = teamLabels(res.fmt, res.n);
  res.rows.forEach((row, ti) => {
    if (res.kind !== "people") { lines.push(`${labels[ti]}: ${row.slots[0]}`); return; }
    if (row.glad) { lines.push(`${labels[ti]}: ${row.slots[0]} (${t().gladiator})`); return; }
    const roles = teamRoles(res, ti);
    lines.push(`${labels[ti]}: ${row.slots.map((n, k) => (roles[k] ? `${roles[k]} — ${n}` : n)).join(", ")}`);
  });
  if (res.judges.length) lines.push(`${t().judges}: ${res.judges.join(", ")}`);
  return lines.join("\n");
}

function resetPosResult() {
  posState.result = null;
  posSel = null;
  savePos();
  renderPosResult();
}
document.querySelectorAll("#pos-mode button").forEach(b => b.addEventListener("click", () => {
  if (posState.mode === b.dataset.mode) return;
  posState.mode = b.dataset.mode; savePos(); resetPosResult(); renderPosTeams();
}));
document.querySelectorAll("#pos-count button").forEach(b => b.addEventListener("click", () => {
  posState.n = Number(b.dataset.n); savePos(); resetPosResult(); renderPosTeams();
}));
document.querySelectorAll("#pos-per button").forEach(b => b.addEventListener("click", () => {
  posState.per = Number(b.dataset.per); savePos(); resetPosResult(); renderPosTeams();
}));
$("pos-shuffle").addEventListener("click", () => shufflePositions(true));
$("pos-manual").addEventListener("click", () => shufflePositions(false));
$("pos-manual-ic").innerHTML = I.hand;
$("pos-reset").addEventListener("click", resetPosResult);
$("pos-reset-ic").innerHTML = I.refresh;
// «Очистить» — стереть все имена (участников или команд)
$("pos-clear").addEventListener("click", () => {
  if (posState.mode === "people") { posState.people = []; posState.glad = []; }
  else posState.teams = [];
  posState.result = null;
  posSel = null;
  savePos();
  renderPosTeams();
});
$("pos-share-ic").innerHTML = I.share;
$("pos-share").addEventListener("click", () => {
  if (!posState.result) return;
  const text = posShareText();
  if (navigator.share) navigator.share({ text: `${text}\n\n— Debavly` }).catch(() => {});
  else copyText(text);
});

// ==== ЖАЛОБА НА РЕЗОЛЮЦИЮ ====
// Уходит на сервер (api/report.js) и складывается в Redis — потом можно поправить перевод или убрать резолюцию.
const REPORT_ENDPOINT = AI_ENDPOINT ? AI_ENDPOINT.replace(/\/generate$/, "/report") : "";
const REPORT_REASONS = ["translation", "unclear", "outdated", "offensive", "other"];
const reportOverlay = $("report-overlay");
let reportReason = null, reportFor = null, reportOpener = null;
$("report-close").innerHTML = closeIconSvg;

function renderReport() {
  $("report-motion").textContent = reportFor ? textOf(reportFor) : "";
  $("report-motion").dir = motionDir();
  const box = $("report-reasons");
  box.innerHTML = "";
  REPORT_REASONS.forEach(code => {
    const chip = document.createElement("button");
    chip.className = "chip plain";
    chip.setAttribute("aria-pressed", String(code === reportReason));
    chip.textContent = t().reportReasons[code];
    chip.addEventListener("click", () => {
      reportReason = code;
      box.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
      $("report-send").disabled = false;
    });
    box.appendChild(chip);
  });
  $("report-comment").placeholder = t().reportComment;
  $("report-comment").setAttribute("aria-label", t().reportComment);
  $("report-close").setAttribute("aria-label", t().close);
  $("report-send").disabled = !reportReason;
}
function openReport(e) {
  if (!currentResolution) return;
  reportFor = currentResolution;
  reportReason = null;
  reportOpener = e && e.currentTarget;
  $("report-comment").value = "";
  renderReport();
  openSheet(reportOverlay, null);
}
function closeReport() { closeSheet(reportOverlay, reportOpener); }
async function sendReport() {
  if (!reportReason || !reportFor) return;
  const btn = $("report-send");
  btn.disabled = true;
  let ok = false;
  try {
    if (REPORT_ENDPOINT) {
      const res = await fetch(REPORT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: reportFor.id, lang: mlang(), reason: reportReason, comment: $("report-comment").value })
      });
      ok = res.ok;
    }
  } catch (e) { ok = false; }
  btn.disabled = false;
  if (ok) { closeReport(); toast(t().reportThanks); }
  else toast(t().reportFail);
}
$("report-close").addEventListener("click", closeReport);
$("report-send").addEventListener("click", sendReport);
reportOverlay.addEventListener("click", e => { if (e.target === reportOverlay) closeReport(); });

// ==== СТАРТ ====
greetingIndex = Math.floor(Math.random() * t().greetings.length);
$("splash-tag").textContent = t().splashTag;
window.addEventListener("load", () => {
  const minSplash = new Promise(resolve => setTimeout(resolve, 1500));
  Promise.all([minSplash, loadLang(lang), loadLang(mlang()), migrateOldLikes()]).then(() => {
    applyStaticTexts();
    showScreen("main-screen");
    showMainResolution();
    splashScreen.classList.add("leave");
    setTimeout(() => splashScreen.classList.add("hidden"), 480);
  });
});

// ==== ЗАТЕМНЕНИЕ И УМЕНЬШЕНИЕ КАРТОЧЕК У КРАЁВ СПИСКА ====
const FX_ZONE = 130;
const FX_INSET = 30;
const FX_MIN_SCALE = 0.8;
const FX_MIN_OPACITY = 0.25;
const FX_LISTS = [
  { scroller: "#lib-list",      items: ".category-card, .acc-item" },
  { scroller: "#liked-list",    items: ".liked-item" }
];
const fxClamp = v => Math.min(1, Math.max(0, v));
const navEl = $("bottom-nav");

function updateScrollFx() {
  // нижний край — верх нижней панели: карточки уходят под неё
  const navTop = navEl.getBoundingClientRect().top;
  FX_LISTS.forEach(({ scroller, items }) => {
    const box = document.querySelector(scroller);
    if (!box || !box.offsetParent) return;      // экран сейчас скрыт
    const area = box.getBoundingClientRect();
    const areaBottom = Math.min(area.bottom, navTop);

    box.querySelectorAll(items).forEach(el => {
      const r = el.getBoundingClientRect();
      // считаем по центру и настоящей высоте, чтобы уменьшение не влияло на расчёт
      const mid = (r.top + r.bottom) / 2;
      const top = mid - el.offsetHeight / 2;
      const bottom = mid + el.offsetHeight / 2;
      const nearBottom = fxClamp((top - (areaBottom - FX_INSET - FX_ZONE)) / FX_ZONE);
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
showScreen = function (id) { _showScreen(id); fxKick(600); renderTimer(); };
