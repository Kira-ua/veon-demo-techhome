// Facts for the homepage. Every value here comes from veon/client.json (ids in comments)
// or from the client's saved homepage veon/research/raw/home.html. Nothing is invented.

// Public files respect the build base (the demo is published under a sub-path).
export const asset = (path: string): string => `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;

export const FUTURE_NOTE = "Розділ з'явиться в повній версії сайту";

// company.contacts
export const contacts = {
  phoneMain: { label: "(067) 401-23-19", href: "tel:+380674012319" },
  phoneSecond: { label: "(063) 233-27-36", href: "tel:+380632332736" },
  viber: { label: "Viber", href: "viber://chat?number=+380674012319" },
  telegram: { label: "Telegram", href: "tg://resolve?domain=TechhomeUA" },
  email: { label: "dslv@techhome.kiev.ua", href: "mailto:dslv@techhome.kiev.ua" },
  address: {
    street: "вул. Козацька, 122, 2 поверх",
    city: "03022, Київ",
    metro: "8 хвилин від м. Васильківська",
    map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Київ, вул. Козацька, 122"),
  },
  // company.contacts.hours (contacts page), C-022
  hours: [
    { days: "Пн–Чт", time: "9:00–18:00" },
    { days: "Пт", time: "9:00–17:00" },
  ],
  hoursLine: "Пн–Чт 9:00–18:00, Пт 9:00–17:00",
  facebook: "https://www.facebook.com/TechhomeKiev",
  youtube: "https://www.youtube.com/user/Techhomekievua",
} as const;

// Client calculator, home.html:853 (R-103). Widths of the ruler follow the real ranges: 11 : 9 : 17.
export const sizing = [
  { id: "a16", area: "16–27", btu: "7 000–9 000", kw: "2,1–2,6", span: 11 },
  { id: "a28", area: "28–37", btu: "12 000", kw: "3,2–3,6", span: 9 },
  { id: "a38", area: "38–55", btu: "18 000", kw: "4,2–5,5", span: 17 },
] as const;

// «Найкращі пропозиції», home.html:338–470; C-005, C-006. Prices as of 18.12.2026.
export interface Model {
  name: string;
  price: string;
  img: string;
  mount: boolean; // badge «Монтаж стандарт*: 5 500 ₴»
  gift: boolean; // badge «+ антивібраційні опори Tecnosystemi S30»
}
export const models: Model[] = [
  { name: "Olmo OSH-10LDH3", price: "13 799", img: "osh-10ldh3", mount: true, gift: false },
  { name: "Bosch CL3000i RAC 2,6 кВт", price: "22 399", img: "cl-3000-i-rac-26", mount: true, gift: false },
  { name: "AUX ASW/AS-H07FFR3DI", price: "17 199", img: "asw-as-h07ffr3di", mount: true, gift: true },
  { name: "Cooper&Hunter CH-S09FTXF2-NG", price: "22 699", img: "ch-s09ftxf2-ng", mount: true, gift: true },
  { name: "AUX ASW-H12A4/FAR1", price: "15 250", img: "asw-h12a4far1", mount: false, gift: true },
  { name: "Mitsubishi Heavy SRK20ZSPR-S/SRC20ZSPR-S", price: "25 869", img: "srk20zspr-s", mount: true, gift: false },
];

// C-003
export const brands = "Olmo, Bosch, AUX, Cooper&Hunter, Mitsubishi Heavy, GCHV Chigo, Daiko, Hisense, AirCool";

// Calculator step «Етап монтажу», home.html:863
export const installVariants = [
  { title: "До ремонту", text: "Підготовка до встановлення кондиціонера: закладка магістралі, поки триває ремонт." },
  { title: "Вже куплений", text: "Встановимо кондиціонер, який у вас уже є." },
  { title: "Під ключ", text: "Купити та встановити: підберемо модель і змонтуємо її." },
];

// Menu «Послуги», home.html:141–148
export const services = [
  "Обслуговування кондиціонерів",
  "Ремонт кондиціонерів",
  "Демонтаж кондиціонерів",
  "Закладка магістралі під кондиціонер",
  "Фарбування кондиціонерів",
  "Встановлення бойлерів",
  "Встановлення теплових завіс",
];

// company.products_services
export const catalog = [
  {
    title: "Кондиціонери",
    items: ["Інверторні", "Неінверторні", "Мульти-спліт системи", "Касетні", "Напольно-стельові", "Канальні", "Мобільні"],
  },
  {
    title: "Кліматичні системи",
    items: [
      "Припливно-очисні комплекси",
      "Модулі подачі свіжого повітря",
      "Електроконвектори",
      "Зволожувачі",
      "Теплові гармати",
      "Водонагрівачі (бойлери)",
      "Бактерицидні рециркулятори",
      "Очисники повітря",
    ],
  },
  {
    title: "Аксесуари",
    items: [
      "Антивібраційні опори",
      "Монтажні комплекти",
      "Дренажні насоси",
      "Кронштейни",
      "Модулі Wi-Fi",
      "Сифони",
      "Фільтри",
      "Дисипатори",
      "Шасі, коліщатка, релінги",
      "Ізоляційні матеріали",
      "Нагрівальні елементи",
      "Підлогові підставки під блоки",
    ],
  },
];

export const nav = [
  { href: "#sizing", label: "Підбір" },
  { href: "#installation", label: "Монтаж" },
  { href: "#services", label: "Сервіс" },
  { href: "#payment", label: "Оплата" },
  { href: "#contacts", label: "Контакти" },
];
