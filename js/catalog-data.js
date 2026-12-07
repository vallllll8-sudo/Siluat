const COLLECTION_PHOTOS = {
  "accessories-collection-21": "raffia-bag.jpg",
  "accessories-collection-22": "sunglasses.jpg",
  "accessories-collection-23": "sun-hat.jpg",
  "accessories-collection-24": "scarf.jpg",
  "accessories-collection-25": "belt.jpg",
  "accessories-collection-26": "bracelet.jpg",
  "dresses-collection-1": "dress-1.jpg",
  "dresses-collection-10": "dress-10.jpg",
  "dresses-collection-11": "dress-11.jpg",
  "dresses-collection-12": "dress-12.jpg",
  "dresses-collection-13": "skirt-13.jpg",
  "dresses-collection-14": "skirt-14.jpg",
  "dresses-collection-15": "skirt-15.jpg",
  "dresses-collection-16": "skirt-16.jpg",
  "dresses-collection-17": "skirt-17.jpg",
  "dresses-collection-18": "skirt-18.jpg",
  "dresses-collection-19": "skirt-19.jpg",
  "dresses-collection-2": "dress-2.jpg",
  "dresses-collection-20": "skirt-20.jpg",
  "dresses-collection-21": "sundress.jpg",
  "dresses-collection-3": "dress-3.jpg",
  "dresses-collection-4": "dress-4.jpg",
  "dresses-collection-5": "dress-5.jpg",
  "dresses-collection-6": "dress-6.jpg",
  "dresses-collection-7": "dress-7.jpg",
  "dresses-collection-8": "dress-8.jpg",
  "dresses-collection-9": "dress-9.jpg",
  "knit-collection-1": "sweater-1.jpg",
  "knit-collection-10": "jumper-10.jpg",
  "knit-collection-11": "cardigan-11.jpg",
  "knit-collection-12": "cardigan-12.jpg",
  "knit-collection-13": "cardigan-13.jpg",
  "knit-collection-14": "cardigan-14.jpg",
  "knit-collection-15": "cardigan-15.jpg",
  "knit-collection-16": "turtleneck-16.jpg",
  "knit-collection-17": "turtleneck-17.jpg",
  "knit-collection-18": "vest-18.jpg",
  "knit-collection-19": "vest-19.jpg",
  "knit-collection-2": "sweater-2.jpg",
  "knit-collection-20": "top-20.jpg",
  "knit-collection-3": "sweater-3.jpg",
  "knit-collection-4": "sweater-4.jpg",
  "knit-collection-5": "sweater-5.jpg",
  "knit-collection-6": "sweater-6.jpg",
  "knit-collection-7": "jumper-7.jpg",
  "knit-collection-8": "jumper-8.jpg",
  "knit-collection-9": "jumper-9.jpg",
  "outer-collection-1": "coat-1.jpg",
  "outer-collection-10": "trench-10.jpg",
  "outer-collection-11": "trench-11.jpg",
  "outer-collection-12": "trench-12.jpg",
  "outer-collection-13": "jacket-13.jpg",
  "outer-collection-14": "jacket-14.jpg",
  "outer-collection-15": "jacket-15.jpg",
  "outer-collection-16": "jacket-16.jpg",
  "outer-collection-17": "jacket-17.jpg",
  "outer-collection-18": "coat-18.jpg",
  "outer-collection-19": "coat-19.jpg",
  "outer-collection-2": "coat-2.jpg",
  "outer-collection-20": "vest-20.jpg",
  "outer-collection-3": "coat-3.jpg",
  "outer-collection-4": "coat-4.jpg",
  "outer-collection-5": "coat-5.jpg",
  "outer-collection-6": "coat-6.jpg",
  "outer-collection-7": "coat-7.jpg",
  "outer-collection-8": "coat-8.jpg",
  "outer-collection-9": "trench-9.jpg",
  "pants-collection-15": "wide-jeans.jpg",
  "pants-collection-2": "palazzo.jpg",
  "pants-collection-21": "bermudas.jpg",
  "pants-collection-3": "pants-3.jpg",
  "shirts-collection-1": "shirt-1.jpg",
  "shirts-collection-15": "bow-blouse.jpg",
  "shirts-collection-21": "linen-shirt.jpg",
  "shirts-collection-4": "shirt-4.jpg",
  "shirts-collection-6": "shirt-6.jpg",
  "shoes-collection-21": "sandals.jpg",
  "shoes-collection-22": "heels.jpg",
  "shoes-collection-23": "sneakers.jpg",
};

const CATALOG_COLLECTION = [
  [
    ["outer", "Верхняя одежда"],
    ["Пальто с английским воротником", 14990, "coat", "navy"],
    ["Пальто-халат с поясом", 13990, "coat", "sand"],
    ["Пальто двубортное шерстяное", 16990, "coat", "brown"],
    ["Пальто укороченное", 11990, "jacket", "white"],
    ["Пальто миди с мягким плечом", 15990, "coat", "wine"],
    ["Пальто-кокон", 15490, "coat", "blue"],
    ["Пальто с воротником-стойкой", 16490, "coat", "brown"],
    ["Пальто с потайной застёжкой", 14990, "coat", "navy"],
    ["Тренч двубортный", 12990, "coat", "sand"],
    ["Тренч укороченный", 9990, "jacket", "brown"],
    ["Тренч с широкими лацканами", 13490, "coat", "white"],
    ["Плащ свободного кроя", 12490, "coat", "blue"],
    ["Жакет прямой с одним рядом пуговиц", 8990, "jacket", "navy"],
    ["Жакет двубортный", 9990, "jacket", "brown"],
    ["Жакет без воротника", 8490, "jacket", "white"],
    ["Жакет укороченный", 7990, "jacket", "wine"],
    ["Жакет с поясом", 9490, "jacket", "sand"],
    ["Куртка-рубашка", 8490, "jacket", "blue"],
    ["Куртка с накладными карманами", 9290, "jacket", "brown"],
    ["Жилет удлинённый", 7490, "vest", "navy"],
  ],
  [
    ["knit", "Трикотаж"],
    ["Свитер с круглым вырезом", 3990, "knit", "white"],
    ["Свитер с высоким воротом", 4490, "knit", "navy"],
    ["Свитер с рельефной вязкой", 4790, "knit", "sand"],
    ["Свитер со спущенным плечом", 4290, "knit", "wine"],
    ["Свитер с широкими манжетами", 4690, "knit", "brown"],
    ["Свитер укороченный", 3690, "knit", "blue"],
    ["Джемпер с V-образным вырезом", 3690, "knit", "navy"],
    ["Джемпер в рубчик", 3890, "knit", "wine"],
    ["Джемпер с вырезом лодочкой", 3790, "knit", "white"],
    ["Джемпер с рукавом три четверти", 3490, "knit", "sand"],
    ["Кардиган на пуговицах", 4590, "cardigan", "brown"],
    ["Кардиган короткий", 4190, "cardigan", "pink"],
    ["Кардиган с поясом", 4990, "cardigan", "sand"],
    ["Кардиган с глубоким вырезом", 4690, "cardigan", "navy"],
    ["Кардиган удлинённый", 5490, "cardigan", "blue"],
    ["Водолазка тонкой вязки", 2990, "knit", "wine"],
    ["Водолазка с высоким манжетом", 3290, "knit", "brown"],
    ["Жилет трикотажный в рубчик", 3190, "vest", "white"],
    ["Жилет с V-образным вырезом", 3490, "vest", "navy"],
    ["Топ трикотажный с квадратным вырезом", 2690, "vest", "sand"],
  ],
  [
    ["dresses", "Платья и юбки"],
    ["Платье-комбинация миди", 6490, "dress", "wine"],
    ["Платье-футляр", 7490, "dress", "navy"],
    ["Платье с запахом", 7190, "dress", "brown"],
    ["Платье-рубашка миди", 6890, "dress", "blue"],
    ["Платье с квадратным вырезом", 7390, "dress", "wine"],
    ["Платье с мягкой драпировкой", 7990, "dress", "sand"],
    ["Платье с воротником-стойкой", 7690, "dress", "navy"],
    ["Платье А-силуэта", 6790, "dress", "white"],
    ["Платье с поясом и длинным рукавом", 7890, "dress", "brown"],
    ["Платье с вырезом лодочкой", 7290, "dress", "blue"],
    ["Платье макси с расклешённой юбкой", 8490, "dress", "wine"],
    ["Платье с асимметричным подолом", 7990, "dress", "navy"],
    ["Юбка прямая с разрезом", 4290, "skirt", "navy"],
    ["Юбка миди по косой", 4590, "skirt", "wine"],
    ["Юбка с крупными складками", 4790, "skirt", "brown"],
    ["Юбка А-силуэта", 3990, "skirt", "sand"],
    ["Юбка с запахом", 4490, "skirt", "blue"],
    ["Юбка-карандаш", 4390, "skirt", "navy"],
    ["Юбка плиссированная", 4890, "skirt", "white"],
    ["Юбка макси с высокой посадкой", 5190, "skirt", "brown"],
    ["Хлопковый сарафан миди", 5590, "dress", "blue", "Лето", "Повседневный,Вечерний"],
  ],
  [
    ["shirts", "Рубашки"],
    ["Рубашка хлопковая свободного кроя", 3490, "shirt", "white"],
    ["Рубашка с двойными манжетами", 3990, "shirt", "blue"],
    ["Рубашка с потайной планкой", 3690, "shirt", "sand"],
    ["Рубашка с накладным карманом", 3290, "shirt", "navy"],
    ["Рубашка с воротником-стойкой", 3590, "shirt", "white"],
    ["Рубашка приталенная", 3790, "shirt", "pink"],
    ["Рубашка удлинённая", 3890, "shirt", "blue"],
    ["Рубашка с коротким рукавом", 2990, "blouse", "sand"],
    ["Рубашка с отложным воротником", 3390, "shirt", "brown"],
    ["Рубашка с широким рукавом", 3690, "shirt", "white"],
    ["Блуза с V-образным вырезом", 3790, "blouse", "wine"],
    ["Блуза с мягким бантом", 4190, "blouse", "white"],
    ["Блуза с защипами у горловины", 3890, "blouse", "blue"],
    ["Блуза с рукавом три четверти", 3590, "blouse", "sand"],
    ["Блуза с воротником-галстуком", 4290, "blouse", "navy"],
    ["Блуза с мягкими сборками", 3890, "blouse", "pink"],
    ["Блуза с запахом", 4090, "blouse", "brown"],
    ["Блуза с вырезом лодочкой", 3490, "blouse", "white"],
    ["Блуза с объёмными манжетами", 4190, "blouse", "wine"],
    ["Блуза с круглым воротником", 3690, "blouse", "blue"],
    ["Льняная рубашка с коротким рукавом", 3190, "shirt", "white", "Лето", "Повседневный,Деловой"],
  ],
  [
    ["pants", "Брюки"],
    ["Брюки прямые со стрелками", 5290, "pants", "navy"],
    ["Брюки палаццо", 5790, "wide", "sand"],
    ["Брюки классические с защипами", 5490, "pants", "brown"],
    ["Брюки с высокой талией", 5190, "pants", "wine"],
    ["Брюки зауженные", 4590, "pants", "navy"],
    ["Брюки укороченные со стрелками", 4890, "pants", "blue"],
    ["Брюки широкие с поясом", 5690, "wide", "white"],
    ["Брюки со складками у талии", 5490, "wide", "sand"],
    ["Брюки свободные на кулиске", 4690, "wide", "brown"],
    ["Брюки с отворотами", 4990, "pants", "navy"],
    ["Брюки-кюлоты", 4790, "wide", "sand"],
    ["Брюки с боковой застёжкой", 5190, "pants", "wine"],
    ["Брюки полной длины", 5590, "wide", "blue"],
    ["Брюки с манжетами", 4790, "pants", "brown"],
    ["Джинсы широкие", 4990, "wide", "blue"],
    ["Джинсы укороченные", 4490, "pants", "navy"],
    ["Джинсы с высокой талией", 4790, "pants", "blue"],
    ["Джинсы расклешённые", 5190, "wide", "navy"],
    ["Джинсы свободного кроя", 4890, "wide", "blue"],
    ["Джинсы прямые молочного оттенка", 4790, "pants", "white"],
    ["Льняные бермуды", 3290, "pants", "sand", "Лето", "Повседневный"],
  ],
  [
    ["shoes", "Обувь"],
    ["Ботильоны с квадратным мысом", 7490, "boot", "brown"],
    ["Ботильоны на широком каблуке", 7790, "boot", "navy"],
    ["Ботильоны с боковой молнией", 7290, "boot", "wine"],
    ["Челси на рельефной подошве", 8290, "boot", "brown"],
    ["Челси с гладкой подошвой", 7990, "boot", "navy"],
    ["Сапоги с прямым голенищем", 10990, "tallboot", "brown"],
    ["Сапоги на низком каблуке", 10490, "tallboot", "navy"],
    ["Сапоги с мягким голенищем", 11490, "tallboot", "wine"],
    ["Лоферы с перемычкой", 6290, "loafer", "brown"],
    ["Лоферы с квадратным мысом", 6590, "loafer", "navy"],
    ["Лоферы на тонкой подошве", 5990, "loafer", "wine"],
    ["Лоферы с кисточками", 6790, "loafer", "brown"],
    ["Балетки с миндалевидным мысом", 4990, "flat", "sand"],
    ["Балетки с ремешком", 5290, "flat", "wine"],
    ["Балетки с квадратным мысом", 5490, "flat", "navy"],
    ["Туфли с закрытым мысом", 6490, "heel", "brown"],
    ["Туфли на каблуке-рюмочке", 6890, "heel", "wine"],
    ["Туфли с ремешком на пятке", 6290, "heel", "sand"],
    ["Кеды на плоской подошве", 4590, "sneaker", "white"],
    ["Кеды с контрастной вставкой", 4890, "sneaker", "sand"],
    ["Сандалии с широкими ремешками", 3690, "sandal", "sand", "Лето", "Повседневный"],
    ["Босоножки на низком каблуке", 4290, "heel", "wine", "Лето", "Вечерний"],
    ["Кроссовки с дышащей сеткой", 4490, "sneaker", "white", "Лето", "Повседневный"],
  ],
  [
    ["accessories", "Аксессуары"],
    ["Сумка-багет", 4190, "bag", "wine"],
    ["Сумка-тоут", 5490, "tote", "brown"],
    ["Сумка-портфель", 5790, "bag", "navy"],
    ["Сумка-полумесяц", 4590, "bag", "sand"],
    ["Сумка-кроссбоди", 3990, "bag", "navy"],
    ["Сумка мягкой формы", 4990, "tote", "brown"],
    ["Сумка с короткими ручками", 4790, "tote", "wine"],
    ["Сумка с клапаном", 4490, "bag", "brown"],
    ["Сумка мини с ремешком", 3190, "bag", "pink"],
    ["Клатч прямоугольный", 2990, "bag", "navy"],
    ["Ремень с круглой пряжкой", 1890, "belt", "brown"],
    ["Ремень с квадратной пряжкой", 1990, "belt", "wine"],
    ["Ремень узкий", 1590, "belt", "navy"],
    ["Ремень широкий", 2190, "belt", "sand"],
    ["Шарф с бахромой", 2490, "scarf", "sand"],
    ["Шарф в рубчик", 2290, "scarf", "wine"],
    ["Палантин однотонный", 2790, "scarf", "blue"],
    ["Платок с контрастной каймой", 1790, "scarf", "white"],
    ["Косынка с графичным кантом", 1490, "scarf", "pink"],
    ["Платок с диагональной полосой", 1690, "scarf", "navy"],
    ["Плетёная сумка из рафии", 2690, "bag", "sand", "Лето", "Повседневный,Вечерний"],
    ["Солнечные очки в черепаховой оправе", 1490, "glasses", "brown", "Лето", "Повседневный"],
    ["Соломенная панама", 1990, "hat", "sand", "Лето", "Повседневный"],
    ["Шёлковый платок с бордовой каймой", 1990, "scarf", "white", "Лето", "Деловой"],
    ["Узкий плетёный ремень", 2190, "belt", "sand", "Лето", "Деловой"],
    ["Тонкий браслет цвета шампанского", 1690, "bracelet", "sand", "Лето", "Вечерний"],
  ],
];

const PRODUCTS = {
  coat: {
    name: "Пальто прямого кроя",
    price: 12990,
    img: "images/product_card/first_product_type.webp",
    cat: "Верхняя одежда",
    text: "Элегантное пальто прямого кроя с классическим воротником. Подходит для повседневных и деловых образов.",
  },
  blazer: {
    name: "Жакет приталенный",
    price: 8490,
    img: "images/catalog/catalog2.jpg",
    cat: "Верхняя одежда",
    text: "Приталенный жакет с мягкой линией плеча. Хорошо садится на рубашку и тонкий трикотаж.",
  },
  sweater: {
    name: "Свитер базовый",
    price: 3490,
    img: "images/catalog/catalog3.jpg",
    cat: "Трикотаж",
    text: "Мягкий базовый свитер с высоким воротом. Тёплый слой для осени и зимы.",
  },
  shirt: {
    name: "Рубашка классическая",
    price: 2990,
    img: "images/catalog/catalog4.jpg",
    cat: "Рубашки",
    text: "Свободная рубашка из лёгкой ткани. Носится самостоятельно или как слой под жакет.",
  },
  pants: {
    name: "Брюки широкие",
    price: 4690,
    img: "images/catalog/catalog5.jpg",
    cat: "Брюки",
    text: "Широкие брюки со спокойной посадкой. Удлиняют силуэт и сочетаются с трикотажем.",
  },
  skirt: {
    name: "Юбка миди",
    price: 3890,
    img: "images/catalog/catalog6.jpg",
    cat: "Платья и юбки",
    text: "Юбка миди насыщенного оттенка. Хороша с рубашкой и жакетом.",
  },
  boots: {
    name: "Ботильоны",
    price: 6490,
    img: "images/catalog/catalog7.jpg",
    cat: "Обувь",
    text: "Кожаные ботильоны на устойчивом каблуке для города и офиса.",
  },
  dress: {
    name: "Платье миди",
    price: 7290,
    img: "images/catalog/catalog8.jpg",
    cat: "Платья и юбки",
    text: "Платье миди с аккуратной линией. Подходит для вечера и особых случаев.",
  },
  sneakers: {
    name: "Кеды базовые",
    price: 4190,
    img: "images/catalog/catalog9.jpg",
    cat: "Обувь",
    text: "Базовые кеды светлого оттенка. Завершают повседневный образ.",
  },
  jeans: {
    name: "Джинсы прямые",
    price: 4290,
    img: "images/product_card/jeans.jpg",
    cat: "Брюки",
    text: "Прямые джинсы с высокой посадкой. Универсальная пара на каждый день.",
  },
  bag: {
    name: "Сумка небольшая",
    price: 1990,
    img: "images/product_card/bag.jpg",
    cat: "Аксессуары",
    text: "Компактная сумка с коротким ремнём. Держит силуэт и не перегружает образ.",
  },
  trench: {
    name: "Тренч с поясом",
    price: 11490,
    img: "images/catalog/catalog1.jpg",
    cat: "Верхняя одежда",
    text: "Тренч прямого кроя с поясом. Лёгкая верхняя одежда на межсезонье.",
  },
};

const ORIGINAL_LOOK_ROLES = {
  coat: "outerwear",
  trench: "outerwear",
  blazer: "jacket",
  sweater: "knit",
  skirt: "skirt",
  dress: "dress",
  bag: "bag",
};
const COLLECTION_LOOK_ROLES = {
  coat: "outerwear",
  jacket: "jacket",
  knit: "knit",
  cardigan: "knit",
  bag: "bag",
  belt: "accessory",
  scarf: "accessory",
  glasses: "accessory",
  hat: "accessory",
  bracelet: "jewelry",
  dress: "dress",
  skirt: "skirt",
  tote: "bag",
};
const LOOK_ROLES_BY_CATEGORY = {
  shirts: "top",
  pants: "pants",
  shoes: "shoes",
};

const COLORS = {
  navy: { name: "Чернильный", hex: "#4b5b8a" },
  pink: { name: "Пудровый", hex: "#dca3bc" },
  sand: { name: "Песочный", hex: "#e3c1af" },
  wine: { name: "Бордовый", hex: "#811e37" },
  blue: { name: "Синий", hex: "#547593" },
  brown: { name: "Коричневый", hex: "#644333" },
  white: { name: "Молочный", hex: "#e8dfcb" },
};
const DETAILS = {
  coat: ["outer", "navy,pink,sand", "Осень,Зима", "Повседневный,Деловой"],
  blazer: [
    "outer",
    "navy,wine,sand",
    "Весна,Осень,Зима",
    "Повседневный,Деловой",
  ],
  sweater: ["knit", "white,sand,wine", "Весна,Осень,Зима", "Повседневный"],
  shirt: [
    "shirts",
    "white,blue,sand",
    "Весна,Лето,Осень,Зима",
    "Повседневный,Деловой",
  ],
  pants: [
    "pants",
    "navy,sand",
    "Весна,Лето,Осень,Зима",
    "Повседневный,Деловой",
  ],
  skirt: [
    "dresses",
    "wine,sand,navy",
    "Весна,Осень",
    "Повседневный,Деловой,Вечерний",
  ],
  boots: ["shoes", "brown,navy", "Осень,Зима", "Повседневный,Деловой,Вечерний"],
  dress: ["dresses", "wine,navy", "Весна,Лето,Осень,Зима", "Вечерний"],
  sneakers: ["shoes", "white,sand", "Весна,Лето,Осень", "Повседневный"],
  jeans: ["pants", "blue,navy", "Весна,Лето,Осень,Зима", "Повседневный"],
  bag: [
    "accessories",
    "brown,wine,navy",
    "Весна,Лето,Осень,Зима",
    "Повседневный,Деловой,Вечерний",
  ],
  trench: ["outer", "sand,navy,wine", "Весна,Осень", "Повседневный,Деловой"],
};

const COLLECTION_PROFILE = {
  outer: [
    "Весна,Осень,Зима",
    "Повседневный,Деловой",
    "Лаконичный силуэт для многослойных образов.",
  ],
  knit: [
    "Весна,Осень,Зима",
    "Повседневный",
    "Трикотаж для повседневных сочетаний и многослойных образов.",
  ],
  dresses: [
    "Весна,Лето,Осень",
    "Повседневный,Деловой,Вечерний",
    "Модель для сдержанных образов с лаконичной обувью и аксессуарами.",
  ],
  shirts: [
    "Весна,Лето,Осень,Зима",
    "Повседневный,Деловой",
    "Сочетается с костюмными брюками, прямыми джинсами и жакетами.",
  ],
  pants: [
    "Весна,Лето,Осень,Зима",
    "Повседневный,Деловой",
    "Лаконичная модель для сочетаний с рубашками, жакетами и мягким трикотажем.",
  ],
  shoes: [
    "Весна,Лето,Осень",
    "Повседневный,Деловой",
    "Сдержанный силуэт для повседневного гардероба.",
  ],
  accessories: [
    "Весна,Лето,Осень,Зима",
    "Повседневный,Деловой,Вечерний",
    "Аксессуар для нейтральной палитры гардероба.",
  ],
};

for (const [[category, cat], ...models] of CATALOG_COLLECTION) {
  const [seasons, styles, text] = COLLECTION_PROFILE[category];
  models.forEach(
    ([name, price, shape, color, seasonOverride, styleOverride], index) => {
      const id = `${category}-collection-${index + 1}`;
      const photo = COLLECTION_PHOTOS[id];
      if (!photo) return;
      const palette = [...new Set([color, "navy", "sand"])].slice(0, 2);
      const coldWeather =
        (shape === "coat" &&
          !name.startsWith("Тренч") &&
          !name.startsWith("Плащ")) ||
        shape === "boot" ||
        shape === "tallboot";
      const isEveningShoe = ["heel", "flat", "boot"].includes(shape);
      const isEveningBlouse = name.startsWith("Блуза");
      const isDress = shape === "dress";
      const modelSeasons =
        isDress || isEveningBlouse
          ? "Весна,Лето,Осень,Зима"
          : coldWeather
            ? "Осень,Зима"
            : seasons;
      const modelStyles = name.startsWith("Джинсы")
        ? "Повседневный"
        : isEveningShoe || isEveningBlouse
          ? styles + ",Вечерний"
          : styles;
      const lookRole =
        shape === "vest"
          ? category === "knit"
            ? "knit"
            : "jacket"
          : COLLECTION_LOOK_ROLES[shape] || LOOK_ROLES_BY_CATEGORY[category];
      PRODUCTS[id] = {
        name,
        price: Number(price),
        cat,
        img: "images/collection/" + photo,
        text,
        lookRole,
      };
      DETAILS[id] = [
        category,
        palette.join(","),
        seasonOverride || modelSeasons,
        styleOverride || modelStyles,
      ];
    },
  );
}

for (const [id, product] of Object.entries(PRODUCTS)) {
  const [category, colors, seasons, styles] = DETAILS[id];
  Object.assign(product, {
    category,
    lookRole:
      product.lookRole ||
      ORIGINAL_LOOK_ROLES[id] ||
      LOOK_ROLES_BY_CATEGORY[category],
    colors: colors.split(","),
    seasons: seasons.split(","),
    styles: styles.split(","),
    sizes:
      category === "shoes"
        ? ["36", "37", "38", "39", "40"]
        : category === "accessories"
          ? ["ONE"]
          : ["XS", "S", "M", "L", "XL"],
  });
}

export { PRODUCTS, COLORS };
