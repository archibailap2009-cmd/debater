// База резолюций (MOTIONS, CATEGORY_KEYS) подключается из motions.js, главный язык — английский.
// Переводы резолюций — файлы lang/<код>.js, грузятся по требованию (русский тоже).

// ==== ЯЗЫК ====
// Поддерживаемые языки. en встроен в motions.js, остальные — в lang/*.js
const SUPPORTED_LANGS = ["ru", "en", "de", "es", "pt", "fr", "hi", "ar", "id"];
const RTL_LANGS = ["ar"];
const APP_VERSION = 15; // то же число, что ?v=… в index.html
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

// ==== НОВЫЕ НАДПИСИ (дизайн v2: ИИ-генерация, плашка категорий на главном, сплеш) ====
const i18nExtra = {
  ru: { aiTitle: "ИИ-генерация", aiTopic: "Тема (необязательно)", aiSelected: n => `Тем выбрано: ${n}`, aiGenerate: "Сгенерировать", aiGenerating: "Генерирую…", aiHint: "Выбери темы или просто нажми «Сгенерировать», чтобы получить резолюцию на любую тему", copyLabel: "Копировать", copied: "Скопировано", likeLabel: "Нравится", newLabel: "Новая", refineAll: "Все категории", refineSome: (n, total) => `Категории: ${n} из ${total}`, refineReset: "Сбросить", done: "Готово", splashTag: "Резолюции для дебатов", aiLimit: "Лимит ИИ на сегодня исчерпан — вот резолюция из базы", aiOffline: "ИИ сейчас недоступен — вот резолюция из базы" },
  en: { aiTitle: "AI generation", aiTopic: "Topic (optional)", aiSelected: n => `Topics selected: ${n}`, aiGenerate: "Generate", aiGenerating: "Generating…", aiHint: "Pick topics or just tap Generate to get a motion on any topic", copyLabel: "Copy", copied: "Copied", likeLabel: "Like", newLabel: "New", refineAll: "All categories", refineSome: (n, total) => `Categories: ${n} of ${total}`, refineReset: "Reset", done: "Done", splashTag: "Debate motions", aiLimit: "Today's AI limit is used up — here is a motion from the library", aiOffline: "AI is unavailable right now — here is a motion from the library" },
  de: { aiTitle: "KI-Generierung", aiTopic: "Thema (optional)", aiSelected: n => `Themen gewählt: ${n}`, aiGenerate: "Generieren", aiGenerating: "Wird generiert…", aiHint: "Wähle Themen oder tippe einfach auf „Generieren“, um ein Thema aus allen Bereichen zu bekommen", copyLabel: "Kopieren", copied: "Kopiert", likeLabel: "Gefällt mir", newLabel: "Neu", refineAll: "Alle Kategorien", refineSome: (n, total) => `Kategorien: ${n} von ${total}`, refineReset: "Zurücksetzen", done: "Fertig", splashTag: "Debattenthemen", aiLimit: "Das KI-Limit für heute ist aufgebraucht – hier ein Thema aus der Sammlung", aiOffline: "Die KI ist gerade nicht erreichbar – hier ein Thema aus der Sammlung" },
  es: { aiTitle: "Generación con IA", aiTopic: "Tema (opcional)", aiSelected: n => `Temas elegidos: ${n}`, aiGenerate: "Generar", aiGenerating: "Generando…", aiHint: "Elige temas o pulsa «Generar» para obtener una moción de cualquier tema", copyLabel: "Copiar", copied: "Copiado", likeLabel: "Me gusta", newLabel: "Nueva", refineAll: "Todas las categorías", refineSome: (n, total) => `Categorías: ${n} de ${total}`, refineReset: "Restablecer", done: "Listo", splashTag: "Mociones de debate", aiLimit: "Se agotó el límite de IA de hoy: aquí tienes una moción de la base", aiOffline: "La IA no está disponible ahora: aquí tienes una moción de la base" },
  pt: { aiTitle: "Geração com IA", aiTopic: "Tema (opcional)", aiSelected: n => `Temas escolhidos: ${n}`, aiGenerate: "Gerar", aiGenerating: "Gerando…", aiHint: "Escolha temas ou toque em “Gerar” para receber uma moção de qualquer tema", copyLabel: "Copiar", copied: "Copiado", likeLabel: "Curtir", newLabel: "Nova", refineAll: "Todas as categorias", refineSome: (n, total) => `Categorias: ${n} de ${total}`, refineReset: "Redefinir", done: "Pronto", splashTag: "Moções de debate", aiLimit: "O limite de IA de hoje acabou — aqui está uma moção do banco", aiOffline: "A IA está indisponível agora — aqui está uma moção do banco" },
  fr: { aiTitle: "Génération par IA", aiTopic: "Thème (facultatif)", aiSelected: n => `Thèmes choisis : ${n}`, aiGenerate: "Générer", aiGenerating: "Génération…", aiHint: "Choisissez des thèmes ou appuyez sur « Générer » pour obtenir une motion sur n'importe quel thème", copyLabel: "Copier", copied: "Copié", likeLabel: "J'aime", newLabel: "Nouvelle", refineAll: "Toutes les catégories", refineSome: (n, total) => `Catégories : ${n} sur ${total}`, refineReset: "Réinitialiser", done: "Terminé", splashTag: "Motions de débat", aiLimit: "La limite d'IA du jour est atteinte — voici une motion de la base", aiOffline: "L'IA est indisponible pour le moment — voici une motion de la base" },
  hi: { aiTitle: "एआई जनरेशन", aiTopic: "विषय (वैकल्पिक)", aiSelected: n => `चुने गए विषय: ${n}`, aiGenerate: "जनरेट करें", aiGenerating: "जनरेट हो रहा है…", aiHint: "विषय चुनें या किसी भी विषय पर प्रस्ताव पाने के लिए “जनरेट करें” दबाएँ", copyLabel: "कॉपी करें", copied: "कॉपी हो गया", likeLabel: "पसंद", newLabel: "नया", refineAll: "सभी श्रेणियाँ", refineSome: (n, total) => `श्रेणियाँ: ${total} में से ${n}`, refineReset: "रीसेट करें", done: "हो गया", splashTag: "वाद-विवाद के प्रस्ताव", aiLimit: "आज की एआई सीमा पूरी हो गई — यह संग्रह से एक प्रस्ताव है", aiOffline: "एआई अभी उपलब्ध नहीं है — यह संग्रह से एक प्रस्ताव है" },
  ar: { aiTitle: "التوليد بالذكاء الاصطناعي", aiTopic: "الموضوع (اختياري)", aiSelected: n => `المواضيع المختارة: ${n}`, aiGenerate: "توليد", aiGenerating: "جارٍ التوليد…", aiHint: "اختر مواضيع أو اضغط «توليد» للحصول على مذكرة في أي موضوع", copyLabel: "نسخ", copied: "تم النسخ", likeLabel: "إعجاب", newLabel: "جديدة", refineAll: "كل الفئات", refineSome: (n, total) => `الفئات: ${n} من ${total}`, refineReset: "إعادة ضبط", done: "تم", splashTag: "مذكرات المناظرة", aiLimit: "نفد حد الذكاء الاصطناعي لهذا اليوم — إليك مذكرة من المكتبة", aiOffline: "الذكاء الاصطناعي غير متاح الآن — إليك مذكرة من المكتبة" },
  id: { aiTitle: "Generasi AI", aiTopic: "Topik (opsional)", aiSelected: n => `Topik dipilih: ${n}`, aiGenerate: "Buat", aiGenerating: "Sedang membuat…", aiHint: "Pilih topik atau ketuk “Buat” untuk mendapatkan mosi dari topik apa pun", copyLabel: "Salin", copied: "Tersalin", likeLabel: "Suka", newLabel: "Baru", refineAll: "Semua kategori", refineSome: (n, total) => `Kategori: ${n} dari ${total}`, refineReset: "Atur ulang", done: "Selesai", splashTag: "Mosi debat", aiLimit: "Batas AI hari ini sudah habis — ini mosi dari koleksi", aiOffline: "AI sedang tidak tersedia — ini mosi dari koleksi" }
};
for (const code in i18nExtra) Object.assign(i18n[code], i18nExtra[code]);

// ==== ИКОНКИ (белые, в стиле макета; цвет берут из currentColor) ====
const ic = body => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const heartPath = `<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>`;
const I = {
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
const categoryGrid = $("category-grid");
const likedList = $("liked-list");
const allList = $("all-list");
const navHighlight = $("nav-highlight");
const navBtns = document.querySelectorAll(".nav-btn");

document.querySelector(".nav-icon-grid").innerHTML = I.grid;
document.querySelector(".nav-icon-list").innerHTML = I.list;
document.querySelector(".nav-icon-dice").innerHTML = I.cards;
document.querySelector(".nav-icon-ai").innerHTML = I.sparkle;
document.querySelector(".nav-icon-heart").innerHTML = I.heartFill;
$("another-icon").innerHTML = I.refresh;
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
  if (id === "categories-screen") renderCategories();
  if (id === "liked-screen") renderLiked();
  if (id === "all-screen") renderAll();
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
  const text = textOf(pick);
  mainResolutionEl.textContent = text;
  mainResolutionEl.className = sizeClass(text);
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

function showMainResolution() {
  const pool = cats()[currentCategory] || mixPool();
  const pick = randomFrom(pool, currentResolution && currentResolution.id);
  if (pick) displayPick(pick);
}

$("copy-btn").addEventListener("click", () => {
  copyText(textOf(currentResolution));
  swapIcon(copyIcon, I.check);
});
$("another-btn").addEventListener("click", showMainResolution);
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
  refineBtn.setAttribute("aria-label", `${t().randomCatsTitle}: ${tx.textContent}`);
}

// ==== ЭКРАН КАТЕГОРИЙ ====
function categoryCard(key, name, count, onClick) {
  const card = document.createElement("button");
  card.className = "category-card";
  card.style.setProperty("--g", gradOf(key));
  card.style.setProperty("--sh", colorOf(key) + "99");
  card.innerHTML = `<span class="cc-icon">${categoryIcons[key] || categoryIcons.all}</span><span class="cc-arrow">${I.arrow}</span><span class="cc-name"></span><span class="cc-count"></span>`;
  card.querySelector(".cc-name").textContent = name;
  card.querySelector(".cc-count").textContent = t().resolutions(count);
  card.addEventListener("click", onClick);
  return card;
}

function renderCategories() {
  categoryGrid.innerHTML = "";
  categoryGrid.appendChild(categoryCard("all", t().allCard, getAllResolutions().length, () => {
    currentCategory = null;
    renderRefinePill();
    showMainResolution();
    showScreen("main-screen");
  }));
  for (const key of catKeysInOrder()) {
    categoryGrid.appendChild(categoryCard(key, catName(key), cats()[key].length, () => {
      currentCategory = key;
      renderRefinePill();
      showMainResolution();
      showScreen("main-screen");
    }));
  }
}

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

// ==== ЭКРАН «ВСЕ РЕЗОЛЮЦИИ» ====
const PAGE_SIZE = 10; // сколько резолюций показывать за один раз

function renderAll() {
  allList.innerHTML = "";
  $("all-sub").textContent = `${t().resolutions(getAllResolutions().length)} · ${t().categories(Object.keys(cats()).length)}`;

  for (const key of catKeysInOrder()) {
    const list = cats()[key];
    let shown = 0; // сколько резолюций уже выведено в этой категории

    const card = document.createElement("div");
    card.className = "acc-card";
    card.innerHTML = `
      <button class="acc-head" aria-expanded="false">
        <span class="acc-title"></span>
        <span class="acc-chevron">${I.chevron}</span>
      </button>
      <div class="acc-body"><div class="acc-inner"><div class="acc-pad">
        <div class="acc-items"></div>
        <button class="acc-more hidden"></button>
      </div></div></div>`;
    const head = card.querySelector(".acc-head");
    head.prepend(catIcon(key));
    card.querySelector(".acc-title").textContent = catName(key);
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
        div.append(num, txt, heartButton(r.id));
        items.appendChild(div);
      });
      shown += next.length;
      const left = list.length - shown;
      more.classList.toggle("hidden", left <= 0);
      if (left > 0) more.innerHTML = `<span>${t().showMore(Math.min(PAGE_SIZE, left))}</span>${I.chevron}`;
    }

    head.addEventListener("click", () => {
      const opening = !card.classList.contains("open");
      card.classList.toggle("open", opening);
      head.setAttribute("aria-expanded", String(opening));
      if (opening && shown === 0) showMore(); // резолюции рисуются при первом открытии
    });
    more.addEventListener("click", showMore);
    allList.appendChild(card);
  }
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
  function likedItem(n, text, cat, addInfo, heart, isAi) {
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
    body.appendChild(tags);
    item.append(num, body, heart);
    likedList.appendChild(item);
  }
  // снять лайк: карточка остаётся до следующего открытия экрана, чтобы можно было вернуть
  likedResolutions.slice().forEach((id, i) => {
    const r = resolutionById.get(id);
    likedItem(i + 1, textOf(r), r.cat, body => addInfoslide(body, r), heartButton(id, updateSub), false);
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
    likedItem(likedResolutions.length + i + 1, x.text, x.cat in allCategories ? x.cat : null, addInfo, heart, true);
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
const AI_LIKES_KEY = "liked-ai";            // лайки сгенерированных резолюций (их нет в базе)
let aiCats = new Set((readList(AI_CATS_KEY) || []).filter(k => k in allCategories));
let aiLikes = (readList(AI_LIKES_KEY) || []).filter(x => x && typeof x.text === "string");
let aiCurrent = null;   // из базы: { id, cat }; от ИИ: { text, info, cat, ai: true }
let aiRecent = [];      // последние тексты — сервер не будет их повторять
let aiBusy = false;

const aiChips = $("ai-chips");
const aiResult = $("ai-result");
const aiText = $("ai-text");
const aiCat = $("ai-cat");
const aiActions = $("ai-actions");
const aiGenBtn = $("ai-generate");
$("ai-gen-icon").innerHTML = I.sparkle;
const aiBtns = { copy: $("ai-copy"), like: $("ai-like"), new: $("ai-new") };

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
  $("ai-gen-text").textContent = aiBusy ? t().aiGenerating : t().aiGenerate;
  aiBtns.copy.querySelector(".pill-ic").innerHTML = I.copy;
  aiBtns.copy.querySelector(".pill-tx").textContent = t().copyLabel;
  aiBtns.new.querySelector(".pill-ic").innerHTML = I.refresh;
  aiBtns.new.querySelector(".pill-tx").textContent = t().newLabel;
  aiBtns.like.querySelector(".pill-tx").textContent = t().likeLabel;
  paintAiResult(false);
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
    const info = aiCurrent.ai ? aiCurrent.info : infoOf(resolutionById.get(aiCurrent.id));
    if (info) {
      const p = document.createElement("p");
      p.className = "ai-info";
      p.textContent = info;
      aiText.after(p);
    }
    if (aiCurrent.cat) aiCat.appendChild(catChip(aiCurrent.cat));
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

// Резолюция из базы по выбранным темам (запасной путь)
async function pickFromBank(keys) {
  let pool = [];
  keys.forEach(k => { if (cats()[k]) pool = pool.concat(cats()[k]); });
  if (!pool.length) pool = getAllResolutions();
  await new Promise(r => setTimeout(r, 450));
  const pick = randomFrom(pool, aiCurrent && aiCurrent.id);
  return { id: pick.id, cat: pick.cat };
}

async function generateMotion() {
  const keys = aiCats.size ? [...aiCats] : catKeysInOrder();
  if (!AI_ENDPOINT) return pickFromBank(keys);
  let reason = "aiOffline";
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    const res = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cats: keys, lang, avoid: aiRecent }),
      signal: ctrl.signal
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.text === "string" && data.text) {
        aiRecent = [data.text, ...aiRecent].slice(0, 5);
        return { ai: true, text: data.text, info: typeof data.info === "string" ? data.info : "", cat: keys.includes(data.cat) ? data.cat : null };
      }
    } else if (res.status === 429) {
      reason = "aiLimit";
    }
  } catch (e) { /* сеть или сервер недоступны */ }
  toast(t()[reason]);
  return pickFromBank(keys);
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
aiBtns.like.addEventListener("click", () => {
  if (!aiCurrent) return;
  let liked;
  if (aiCurrent.ai) {
    const idx = aiLikeIndex(aiCurrent.text);
    if (idx === -1) aiLikes.push({ text: aiCurrent.text, info: aiCurrent.info, cat: aiCurrent.cat });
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
  filtersChanged();
});

// После смены форматов: перерисовать панель и открытый экран, следующий бросок — уже по новым правилам
function filtersChanged() {
  if (!(currentCategory in cats())) currentCategory = null;
  renderFormatList();
  renderRefinePill();
  const active = document.querySelector(".nav-btn.active");
  if (active && active.dataset.screen !== "main-screen") showScreen(active.dataset.screen);
}

function openSettings() {
  renderFormatList();
  renderLangList();
  openSheet(settingsOverlay, settingsBtn);
}
function closeSettings() { closeSheet(settingsOverlay, settingsBtn); }
settingsBtn.addEventListener("click", openSettings);
settingsClose.addEventListener("click", closeSettings);
settingsOverlay.addEventListener("click", e => { if (e.target === settingsOverlay) closeSettings(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeSettings(); closeRefine(); return; }
  // горячие клавиши на ноутбуке: пробел / → — новая резолюция, L — лайк (только на экране рандома)
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const sheetOpen = !settingsOverlay.classList.contains("hidden") || !refineOverlay.classList.contains("hidden");
  const onMain = !$("main-screen").classList.contains("hidden");
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement && document.activeElement.tagName);
  if (sheetOpen || !onMain || typing || !currentResolution) return;
  if (e.key === " " || e.key === "ArrowRight") { e.preventDefault(); showMainResolution(); }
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
  if (!settingsOverlay.classList.contains("hidden")) { renderFormatList(); renderLangList(); }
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

// ==== СТАРТ ====
greetingIndex = Math.floor(Math.random() * t().greetings.length);
$("splash-tag").textContent = t().splashTag;
window.addEventListener("load", () => {
  const minSplash = new Promise(resolve => setTimeout(resolve, 1500));
  Promise.all([minSplash, loadLang(lang), migrateOldLikes()]).then(() => {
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
  { scroller: "#category-grid", items: ".category-card" },
  { scroller: "#all-list",      items: ".acc-card" },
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
showScreen = function (id) { _showScreen(id); fxKick(600); };
