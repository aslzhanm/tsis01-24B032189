"use strict";

// English is the readable HTML fallback. Other languages use the same keys.
const contentNodes = [...document.querySelectorAll('[data-i18n]')];
const ariaNodes = [...document.querySelectorAll('[data-i18n-aria]')];
const description = document.querySelector('meta[name="description"]');
const en = Object.fromEntries([
  ...contentNodes.map(node => [node.dataset.i18n, node.textContent.trim()]),
  ...ariaNodes.map(node => [node.dataset.i18nAria, node.getAttribute('aria-label')]),
  ['pageTitle', document.title], ['description', description.content]
]);
const translations = {
  en,
  ru: {
    pageTitle: 'Zhapbar Assylzhan | Учёба в движении',
    description: 'Портфолио студента КБТУ Zhapbar Assylzhan: образование, дисциплины, проекты и планы.',
    skip: 'Перейти к содержимому', homeAria: 'Zhapbar Assylzhan — главная', navAria: 'Основная навигация', langAria: 'Выбор языка', overviewAria: 'Портфолио в цифрах',
    brand: 'Дневник студента', navEducation: 'Образование', navSubjects: 'Предметы', navActivities: 'Увлечения', navProjects: 'Проекты', navPlans: 'Планы', navContact: 'Контакты',
    heroLabel: 'КБТУ / 3 КУРС / 2026', name: 'Zhapbar Assylzhan', heroTheme: 'Учёба в движении.',
    intro: 'Я студент третьего курса КБТУ по специальности «Вычислительная техника и программное обеспечение». Здесь я рассказываю о своей учёбе, проектах и будущих целях.',
    explore: 'Посмотреть проекты', myJourney: 'Мой учебный путь ↘', artLabel: 'УЧИТЬСЯ · СОЗДАВАТЬ · РАСТИ',
    yearMetric: 'Курс обучения', languageMetric: 'Языка сайта', projectMetric: 'Направления проектов', nextMetric: 'Взгляд в будущее',
    educationHeading: 'С чего всё началось.', educationLead: 'Мой путь от школы до университета.', current: 'СЕЙЧАС',
    university: 'Казахстанско-Британский технический университет (КБТУ)', major: 'Вычислительная техника и программное обеспечение (ВТиПО) · 3 курс',
    schoolTag: 'ПРЕДЫДУЩЕЕ ОБРАЗОВАНИЕ', school: 'Лицей № 33 и Dostyq School', schoolText: 'Школы, в которых я учился до университета.',
    subjectsHeading: 'Что я изучаю.', subjectsLead: 'Три пройденные дисциплины и их основные темы.',
    ppTitle: 'Основы программирования I (PP1)', ppText: 'Основы программирования, решение задач и работа с базовыми структурами программ.',
    oopTitle: 'Объектно-ориентированное программирование', oopText: 'Организация кода с помощью объектов, классов, инкапсуляции и переиспользуемых структур.',
    webTitle: 'Веб-разработка', webText: 'Создание веб-интерфейсов, структура страниц, стилизация и взаимодействие с пользователем.',
    activitiesHeading: 'Вне экрана.', activitiesLead: 'То, чем я увлекаюсь в свободное от учёбы время.',
    seriesTitle: 'Сериалы', seriesText: 'Смотрю сериалы в свободное время.', animeTitle: 'Аниме', animeText: 'Знакомлюсь с анимационными историями и разными мирами.', workoutTitle: 'Тренировки', workoutText: 'Уделяю время физическим тренировкам.',
    milestoneTag: 'УЧЕБНЫЙ РЕЗУЛЬТАТ', milestoneText: 'Я учусь на третьем курсе КБТУ и прошёл дисциплины по программированию, ООП и веб-разработке.',
    projectsHeading: 'Что я создаю.', projectsLead: 'Учебные проекты и направления, в которых я практикую разработку.',
    featuredTag: 'ПРОГРАММНАЯ ИНЖЕНЕРИЯ / УЧЕБНЫЙ ПРОЕКТ', campusTitle: 'Smart Campus Room Availability Checker', campusText: 'Учебный проект проверки доступности и бронирования аудиторий. Я улучшил сообщение о проверке длительности и добавил регрессионный тест.', featureArt: 'ПРОВЕРКА / ТЕСТ / РЕВЬЮ',
    webProjectTitle: 'Проекты по веб-разработке', webProjectText: 'Университетские веб-проекты и практика создания интерфейсов.',
    oopProjectTitle: 'Проекты по ООП', oopProjectText: 'Учебные проекты с применением объектно-ориентированного программирования.',
    devopsProjectTitle: 'Проект по DevOps', devopsProjectText: 'Учебный проект по DevOps, знакомство с процессом поставки программного обеспечения.', githubProjects: 'Мой профиль на GitHub ↗',
    plansHeading: 'Следующая глава.', plansLead: 'Цели, над которыми я работаю, а не уже полученные достижения.',
    ieltsTitle: 'Подготовка к IELTS', ieltsText: 'Сдать IELTS летом и стремиться к результату 6–7 баллов.', summer: 'ЛЕТО',
    academicTitle: 'Учебный прогресс', academicText: 'Улучшить успеваемость и укрепить техническую подготовку.', ongoing: 'В ПРОЦЕССЕ',
    italyTitle: 'Магистратура в Италии', italyText: 'Изучить магистерские программы в Италии и подготовиться к поступлению.', future: 'В БУДУЩЕМ',
    contactHeading: 'На связи.', contactText: 'Мой открытый профиль GitHub — профессиональный способ связи в этом портфолио.', contactButton: 'GitHub · @aslzhanm ↗',
    privacyHeading: 'Конфиденциальность', privacyText: 'В портфолио нет регистрации, форм, аналитики или сбора персональных данных кодом сайта. Выбранный язык может сохраняться локально в браузере. У хостинга и внешнего сервиса GitHub действуют собственные правила конфиденциальности.',
    footerText: 'Индивидуальный учебный проект студента КБТУ.', backTop: 'Наверх ↑'
  },
  kk: {
    pageTitle: 'Zhapbar Assylzhan | Үздіксіз даму',
    description: 'ҚБТУ студенті Zhapbar Assylzhan портфолиосы: білім, пәндер, жобалар және болашақ жоспарлар.',
    skip: 'Мазмұнға өту', homeAria: 'Zhapbar Assylzhan — басты бет', navAria: 'Негізгі навигация', langAria: 'Тілді таңдау', overviewAria: 'Портфолио көрсеткіштері',
    brand: 'Студент күнделігі', navEducation: 'Білім', navSubjects: 'Пәндер', navActivities: 'Қызығушылықтар', navProjects: 'Жобалар', navPlans: 'Жоспарлар', navContact: 'Байланыс',
    heroLabel: 'ҚБТУ / 3 КУРС / 2026', name: 'Zhapbar Assylzhan', heroTheme: 'Үздіксіз даму.',
    intro: 'Мен ҚБТУ-дың үшінші курсында «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығы бойынша оқимын. Бұл күнделікте оқуым, жобаларым және болашақ мақсаттарым туралы айтамын.',
    explore: 'Жобаларымды көру', myJourney: 'Менің оқу жолым ↘', artLabel: 'ҮЙРЕНУ · ЖАСАУ · ДАМУ',
    yearMetric: 'Оқу курсы', languageMetric: 'Сайт тілі', projectMetric: 'Жоба бағыты', nextMetric: 'Болашаққа қадам',
    educationHeading: 'Бәрі неден басталды.', educationLead: 'Мектептен университетке дейінгі оқу жолым.', current: 'ҚАЗІР',
    university: 'Қазақстан-Британ техникалық университеті (ҚБТУ)', major: 'Есептеу техникасы және бағдарламалық қамтамасыз ету · 3 курс',
    schoolTag: 'БҰРЫНҒЫ БІЛІМ', school: '№ 33 лицей және Dostyq School', schoolText: 'Университетке дейін білім алған мектептерім.',
    subjectsHeading: 'Не оқимын.', subjectsLead: 'Аяқтаған үш пәнім және олардың негізгі тақырыптары.',
    ppTitle: 'Бағдарламалау негіздері I (PP1)', ppText: 'Бағдарламалау негіздері, есептерді шешу және бағдарламаның негізгі құрылымдарымен жұмыс істеу.',
    oopTitle: 'Объектіге бағытталған бағдарламалау', oopText: 'Объектілер, кластар, инкапсуляция және қайта пайдаланылатын құрылымдар арқылы кодты ұйымдастыру.',
    webTitle: 'Веб-әзірлеу', webText: 'Веб-интерфейстерді жасау, бет құрылымы, стильдер және пайдаланушымен әрекеттесу.',
    activitiesHeading: 'Экраннан тыс өмір.', activitiesLead: 'Сабақтан бос уақытымда ұнататын істерім.',
    seriesTitle: 'Сериалдар', seriesText: 'Бос уақытымда сериал көремін.', animeTitle: 'Аниме', animeText: 'Анимациялық оқиғалармен және әртүрлі әлемдермен танысамын.', workoutTitle: 'Жаттығу', workoutText: 'Дене жаттығуларына уақыт бөлемін.',
    milestoneTag: 'ОҚУДАҒЫ НӘТИЖЕ', milestoneText: 'ҚБТУ-дың үшінші курсында оқимын және бағдарламалау, объектіге бағытталған бағдарламалау мен веб-әзірлеу пәндерін аяқтадым.',
    projectsHeading: 'Не жасаймын.', projectsLead: 'Оқу жобалары және бағдарламалық жасақтама әзірлеуді тәжірибеде қолданатын бағыттарым.',
    featuredTag: 'БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ / ОҚУ ЖОБАСЫ', campusTitle: 'Smart Campus Room Availability Checker', campusText: 'Кампус аудиторияларының қолжетімділігін тексеру және брондау бойынша оқу жобасы. Ұзақтықты тексеру хабарламасын жақсартып, регрессиялық тест қостым.', featureArt: 'ТЕКСЕРУ / ТЕСТ / ШОЛУ',
    webProjectTitle: 'Веб-әзірлеу жобалары', webProjectText: 'Университеттегі веб-жобалар және интерфейс жасау тәжірибесі.',
    oopProjectTitle: 'ОББ жобалары', oopProjectText: 'Объектіге бағытталған бағдарламалау ұғымдарын қолданатын оқу жобалары.',
    devopsProjectTitle: 'DevOps жобасы', devopsProjectText: 'DevOps пәніндегі оқу жобасы, бағдарламалық жасақтаманы жеткізу үдерісімен танысу.', githubProjects: 'GitHub профилім ↗',
    plansHeading: 'Келесі тарау.', plansLead: 'Қол жеткізген жетістіктерім емес, алға қойған мақсаттарым.',
    ieltsTitle: 'IELTS-ке дайындық', ieltsText: 'Жазда IELTS тапсырып, 6–7 балл алуға ұмтылу.', summer: 'ЖАЗ',
    academicTitle: 'Оқудағы ілгерілеу', academicText: 'Оқу үлгерімімді жақсарту және техникалық білімімді нығайту.', ongoing: 'ҮДЕРІСТЕ',
    italyTitle: 'Италияда магистратура', italyText: 'Италиядағы магистрлік бағдарламаларды зерттеп, оқуға түсуге дайындалу.', future: 'БОЛАШАҚТА',
    contactHeading: 'Байланыс орнатайық.', contactText: 'Ашық GitHub профилім — осы портфолиодағы кәсіби байланыс арнасы.', contactButton: 'GitHub · @aslzhanm ↗',
    privacyHeading: 'Құпиялық', privacyText: 'Портфолиода тіркелу, байланыс формасы, аналитика немесе сайт коды арқылы дербес деректер жинау жоқ. Таңдалған тіл браузерде жергілікті сақталуы мүмкін. Хостинг провайдері мен сыртқы GitHub сервисінің жеке құпиялық ережелері бар.',
    footerText: 'ҚБТУ студентінің жеке оқу жобасы.', backTop: 'Жоғарыға ↑'
  }
};

const supportedLanguages = ['kk', 'ru', 'en'];
const storageKey = 'za-portfolio-language';
const languageButtons = [...document.querySelectorAll('[data-lang]')];

function readLanguage() {
  try {
    const saved = localStorage.getItem(storageKey);
    return supportedLanguages.includes(saved) ? saved : 'en';
  } catch {
    return 'en';
  }
}

function setLanguage(language, persist = true) {
  if (!supportedLanguages.includes(language)) return;
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.title = dictionary.pageTitle;
  description.content = dictionary.description;
  for (const node of contentNodes) {
    node.textContent = dictionary[node.dataset.i18n] ?? en[node.dataset.i18n];
  }
  for (const node of ariaNodes) {
    node.setAttribute('aria-label', dictionary[node.dataset.i18nAria] ?? en[node.dataset.i18nAria]);
  }
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  }
  if (persist) {
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // A blocked storage API must never prevent a visitor from switching languages.
    }
  }
}

for (const button of languageButtons) {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
}
setLanguage(readLanguage(), false);
