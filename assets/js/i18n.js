/* i18n — EN default, EN|RU switcher, full language match (DEMO-RULES §1).
   Static strings via [data-i18n] / [data-i18n-aria]; dynamic strings via
   window.I18N.t(key). Language choice persists in localStorage. */
(function () {
  "use strict";
  var KEY = "adil-demo-lang";
  var STR = {
    en: {
      title: "Sales Call Review — evening sales report · Adil",
      meta: "Sales call review: transcripts, script checklist, refusal reasons and an evening report for the sales lead. Demo by Adil.",
      skip: "Skip to content",
      sidebarAria: "Sidebar", navAria: "Sections", navLabel: "Sales team",
      navReport: "Evening report", navCalls: "Calls", navScript: "Script",
      demoTag: "Demo",
      demoNote: "Real-estate sales team, 3 managers. All calls and figures are fictional — this shows the scenario, not real data.",
      menu: "Menu", brandCrumb: "Sales Call Review",
      sendReport: "Send report",
      themeLight: "Switch to light theme", themeDark: "Switch to dark theme",
      langAria: "Language",
      rEyebrow: "Today · 18:00 · report for the sales lead",
      rH1: "Where deals were lost today",
      rSub: "Every call is transcribed and checked against the script. Below is the short summary of the day: refusal reasons, weak stages and how each manager performed.",
      statTotal: "Calls reviewed", statTotalFoot: "all of today's recordings, not a sample",
      statNext: "Next step", statNextFoot: "a meeting or a follow-up call",
      statLost: "Refusals", statLostFoot: "a reason for every one",
      statAvg: "Script average", statAvgFoot: "of stages completed",
      reasonsTitle: "Refusal reasons today", reasonsSub: "From transcripts, not from managers' words",
      managersTitle: "Managers", managersSub: "Calls, average script score, next steps",
      thManager: "Manager", thCalls: "Calls", thScript: "Script", thStep: "Step",
      copyReport: "Copy report", viewCalls: "View calls",
      cEyebrow: "Transcript · script check", cH1: "Today's calls",
      cSub: "Open a call: the transcript with marked moments, script stage scores and the reason for the outcome.",
      filterAria: "Call outcome", fAll: "All", fLost: "Refusals", fNext: "Next step",
      analyze: "Review a new call", callListAria: "Call list",
      sEyebrow: "The checklist every call is checked against", sH1: "Sales script",
      sSub: "Five mandatory stages. Switch a stage off and call scores are recalculated without it. That is how a sales lead tunes the check to their team.",
      stepsTitle: "Mandatory stages", stepsSub: "Enabled stages count toward the score",
      howTitle: "How the score works",
      how1: "For each call the system looks for signs of a stage in the transcript and shows a quote as evidence. A stage without evidence counts as missed.",
      how2: "The refusal reason comes from the client's words and context: price, “I'll think about it”, already bought from a competitor, off-target request, and so on.",
      how3: "In the evening the scores become a report: top refusal reasons, the team's weak stages and a manager comparison.",
      viewReport: "View the evening report",
      footerBy: "Demo by", footerPortfolio: "Adil — portfolio",
      copied: "Copied", copyManual: "Copy manually: "
    },
    ru: {
      title: "Разбор звонков — вечерний отчёт отдела продаж · Adil",
      meta: "Разбор звонков отдела продаж: расшифровка, сверка со скриптом, причины отказов и вечерний отчёт руководителю. Демо от Adil.",
      skip: "К содержимому",
      sidebarAria: "Боковая панель", navAria: "Разделы", navLabel: "Отдел продаж",
      navReport: "Вечерний отчёт", navCalls: "Звонки", navScript: "Скрипт",
      demoTag: "Демо",
      demoNote: "Отдел продаж недвижимости, 3 менеджера. Все звонки и цифры вымышлены — это показ сценария, а не реальные данные.",
      menu: "Меню", brandCrumb: "Разбор звонков",
      sendReport: "Отправить отчёт",
      themeLight: "Включить светлую тему", themeDark: "Включить тёмную тему",
      langAria: "Язык",
      rEyebrow: "Сегодня · 18:00 · отчёт руководителю",
      rH1: "Где сегодня потеряли сделки",
      rSub: "Каждый звонок расшифрован и сверен со скриптом. Ниже — короткий итог дня: причины отказов, слабые этапы и кто как отработал.",
      statTotal: "Звонков разобрано", statTotalFoot: "все записи дня, не выборка",
      statNext: "Следующий шаг", statNextFoot: "встреча или повторный звонок",
      statLost: "Отказы", statLostFoot: "причина указана по каждому",
      statAvg: "Скрипт в среднем", statAvgFoot: "выполненных этапов",
      reasonsTitle: "Причины отказов сегодня", reasonsSub: "По расшифровкам, а не по словам менеджеров",
      managersTitle: "Менеджеры", managersSub: "Звонки, средний балл скрипта, следующий шаг",
      thManager: "Менеджер", thCalls: "Звонков", thScript: "Скрипт", thStep: "Шаг",
      copyReport: "Скопировать отчёт", viewCalls: "Смотреть звонки",
      cEyebrow: "Расшифровка · сверка со скриптом", cH1: "Звонки дня",
      cSub: "Откройте звонок: расшифровка с отмеченными местами, оценка этапов скрипта и причина исхода.",
      filterAria: "Исход звонка", fAll: "Все", fLost: "Отказы", fNext: "Следующий шаг",
      analyze: "Разобрать новый звонок", callListAria: "Список звонков",
      sEyebrow: "Чек-лист, по которому сверяется каждый звонок", sH1: "Скрипт продаж",
      sSub: "Пять обязательных этапов. Отключите этап — и оценки звонков пересчитаются без него. Так руководитель настраивает проверку под свой отдел.",
      stepsTitle: "Обязательные этапы", stepsSub: "Включённые этапы участвуют в оценке",
      howTitle: "Как считается оценка",
      how1: "По каждому звонку система ищет в расшифровке признаки этапа и показывает цитату-доказательство. Этап без доказательства считается пропущенным.",
      how2: "Причина отказа определяется по словам клиента и контексту: цена, «подумаю», уже купил у конкурента, нецелевой запрос и так далее.",
      how3: "Вечером оценки собираются в отчёт: топ причин отказов, слабые этапы команды и сравнение менеджеров.",
      viewReport: "Посмотреть вечерний отчёт",
      footerBy: "Демо от", footerPortfolio: "Adil — портфолио",
      copied: "Скопировано", copyManual: "Скопируйте вручную: "
    }
  };
  var lang = "en";
  try { var saved = localStorage.getItem(KEY); if (saved === "ru" || saved === "en") lang = saved; } catch (e) {}
  var listeners = [];

  function t(key) { return (STR[lang] && STR[lang][key]) || STR.en[key] || key; }
  function apply() {
    document.documentElement.lang = lang;
    document.title = t("title");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta"));
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang-btn") === lang));
    });
    var cur = document.querySelector(".nav-item[aria-current='page']");
    var crumb = document.querySelector("[data-breadcrumb]");
    if (cur && crumb) crumb.textContent = t(cur.getAttribute("data-title-key"));
    listeners.forEach(function (fn) { fn(lang); });
  }
  function set(next) {
    if (next !== "en" && next !== "ru") return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang-btn]");
    if (b) set(b.getAttribute("data-lang-btn"));
  });
  window.I18N = {
    get lang() { return lang; },
    t: t, set: set,
    onChange: function (fn) { listeners.push(fn); }
  };
  apply();
})();
