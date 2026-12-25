"use strict";

// Only the language preference is stored on the visitor's device.
// No analytics, cookies, or network requests.
const russian = {
  skip: "Перейти к содержанию",
  navRitual: "Ритуал",
  navCombat: "Бой",
  navBuilds: "Сборки",
  status: "В АКТИВНОЙ РАЗРАБОТКЕ",
  genre: "ЭКШЕН-РОГЛАЙТ",
  tagline: "Ритуал девяти жизней.",
  heroDescription: "Под тревожной луной ждёт древняя поляна. Лови бродячих котов, неси их к ритуальной яме и защищай от теней. Каждое подношение приближает пробуждение.",
  discover: "Узнать о ритуале",
  testBuilds: "Тестовые сборки",
  platformsLine: "GODOT ENGINE · MACOS · WINDOWS · LINUX",
  artLabel: "ГЛАВА I / ПОЛЯНА",
  artCredit: "Авторский концепт-арт · не кадр из игры",
  ritualLabel: "РИТУАЛ",
  ritualTitle: "Поймай. Донеси. Поднеси.",
  ritualIntro: "Твоя цель — завершить обряд. Одних сражений недостаточно, чтобы заполнить шкалу ритуала. Защищай котов на пути к яме.",
  catchTitle: "Поймай фамильяра",
  catchText: "Подойди к бродячему коту и нажми E, чтобы поймать его. Выбери момент, пока тени не окружили тебя.",
  carryTitle: "Защити подношение",
  carryText: "С котом на руках ты движешься медленнее. Уклоняйся от существ, охотящихся на твоего спутника, и следи за предупреждениями об атаках.",
  offerTitle: "Пробуди Великого",
  offerText: "Возле ритуальной ямы повернись к её центру и снова нажми E. Заполни шкалу обряда и переживи схватку с призванным боссом.",
  combatLabel: "КЛИНОК И ОБРЯД",
  combatTitle: "Каждый забег — новое заклинание.",
  combatText: "Стань самым быстрым паломником поляны или неутомимым бойцом. Собирай опыт и выбирай случайные карты улучшений. Создай свой билд из скорости, урона и выживаемости.",
  daggerTitle: "Кинжал",
  daggerText: "Автоатака в пределах досягаемости и точные удары в сторону курсора.",
  magicTitle: "Ритуальная магия",
  magicText: "Отдельное направленное заклинание со своей перезарядкой.",
  healthTitle: "Без пассивного лечения",
  healthText: "Здоровье не восстанавливается само. Некоторые подношения и улучшения могут его восполнить.",
  grimoireLabel: "ГРИМУАР ПАЛОМНИКА",
  controlsTitle: "Освой обряды",
  move: "Движение",
  dash: "Рывок",
  interact: "Поймать / поднести",
  attack: "Кинжал",
  magic: "Заклинание",
  lmb: "ЛКМ",
  rmb: "ПКМ",
  controlsNote: "Кнопки мыши направляют атаку к курсору. Space и C атакуют вперёд. Открой Esc, чтобы снова прочитать гримуар обучения.",
  buildLabel: "МАСТЕРСКАЯ",
  buildsTitle: "Ритуал обретает форму.",
  buildsIntro: "PURRITUAL — независимый трёхмерный проект на Godot в активной разработке. Игра меняется; текущие сборки предназначены для тестирования, а не являются готовым релизом.",
  macInfo: "Apple silicon + Intel\nUniversal · ZIP",
  winInfo: "x86_64 · ZIP",
  linuxInfo: "x86_64 · TAR.GZ",
  buildCtaTitle: "Заглянуть в мастерскую",
  buildCtaText: "Тестовые сборки доступны через GitHub Actions. Для скачивания войди в GitHub. Артефакты хранятся 3 дня: выбирай недавний успешный запуск. Дата публичного релиза пока не объявлена.",
  githubBuilds: "GitHub Actions",
  githubRepo: "Репозиторий игры",
  footerLine: "Независимая игра в разработке. Создана на Godot.",
  backTop: "Вернуться к луне",
};

const nodes = Array.from(document.querySelectorAll("[data-i18n]"));
const english = Object.fromEntries(nodes.map((element) => [element.dataset.i18n, element.textContent]));
// The English macOS label has an HTML line break; keep its intended line break after switching.
english.macInfo = "Apple silicon + Intel\nUniversal · ZIP";
const languages = { en: english, ru: russian };
const buttons = Array.from(document.querySelectorAll("[data-lang]"));
const artwork = document.querySelector(".key-art-image");
const artAlt = {
  en: artwork.alt,
  ru: "Авторская иллюстрация: паломник несёт кота к сияющему ритуальному кругу под огромным кошачьим духом и лунным затмением.",
};
const pageTitles = {
  en: "PURRITUAL — A ritual of nine lives",
  ru: "PURRITUAL — Ритуал девяти жизней",
};

function selectLanguage(language) {
  if (!Object.hasOwn(languages, language)) language = "en";
  for (const element of nodes) {
    element.textContent = languages[language][element.dataset.i18n] ?? english[element.dataset.i18n];
  }
  document.documentElement.lang = language;
  document.title = pageTitles[language];
  artwork.alt = artAlt[language];
  document.querySelector("nav").setAttribute("aria-label", language === "ru" ? "Основная навигация" : "Main navigation");
  document.querySelector(".lang").setAttribute("aria-label", language === "ru" ? "Язык" : "Language");
  buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.lang === language)));
  try { localStorage.setItem("purritual-language", language); } catch { /* Works without storage. */ }
}

for (const button of buttons) {
  button.addEventListener("click", () => selectLanguage(button.dataset.lang));
}
let preferred = "en";
try { preferred = localStorage.getItem("purritual-language") || preferred; } catch { /* Works without storage. */ }
selectLanguage(preferred);
