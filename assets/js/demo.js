/* Demo logic — fictional sales department, one day of calls.
   Data is invented for the demo and labelled as such in the UI.
   Fully bilingual (DEMO-RULES §1): all data and strings exist in EN and RU;
   switching language re-renders without resetting state. */
(function () {
  "use strict";
  var DATA = {
    en: {
      steps: [
        { id: "greet", title: "Greeting and introduction", hint: "Name, company, reason for the call" },
        { id: "need", title: "Needs discovery", hint: "What the client wants, timing, budget" },
        { id: "present", title: "Presentation matched to the need", hint: "Benefits for the client's task, not a feature list" },
        { id: "objection", title: "Objection handling", hint: "Answering “too expensive” / “I'll think about it” without pressure" },
        { id: "next", title: "Next step", hint: "A concrete meeting or follow-up call date" }
      ],
      calls: [
        { id: 1, time: "09:12", manager: "Anna", client: "Client · two-bedroom near the metro", dur: "6:40", outcome: "next",
          reason: "Meeting on Saturday", done: ["greet","need","present","objection","next"],
          evidence: { greet: "“Anna, from the agency…”", need: "Asked about area, timing and budget", present: "Picked 2 options within budget", objection: "“Too expensive” — showed the developer's instalment plan", next: "Saturday, 12:00, office" },
          lines: [
            ["Manager", "Hello, this is Anna from the agency. You left a request about two-bedroom flats — is now a good time?"],
            ["Client", "Yes. We want a place near the metro, move in by spring, budget up to a set amount, mortgage approved."],
            ["Manager", "Got it. There are two options within your budget, one already finished. On the price you called expensive, the developer offers instalments without a bank."],
            ["Client", "Instalments sound interesting. Let's look on Saturday."],
            ["Manager", "Saturday, 12:00, our office by the metro. I'll send the address and both options in a messenger."]
          ],
          advice: "The model call of the day: every stage closed, next step with a date." },
        { id: 2, time: "10:05", manager: "Dmitry", client: "Client · new development", dur: "3:18", outcome: "lost",
          reason: "Price: objection not handled", done: ["greet","present"],
          evidence: { greet: "Introduced himself", need: "Did not ask about budget or timing", present: "Talked about the development", objection: "To “too expensive” replied “prices rise everywhere”", next: "“Call back if you decide”" },
          lines: [
            ["Manager", "Hello, Dmitry, from the agency. You called about the new development? Great layouts there, car-free courtyard."],
            ["Client", "And the price? … That's expensive for us."],
            ["Manager", "Prices rise everywhere, it won't get cheaper.", "Objection not handled"],
            ["Client", "I see. We'll think about it."],
            ["Manager", "Sure, call back if you decide.", "No next step"]
          ],
          advice: "Budget and timing first, presentation second. On “too expensive” — ask what the client is comparing with." },
        { id: 3, time: "11:47", manager: "Igor", client: "Client · selling their flat", dur: "4:52", outcome: "lost",
          reason: "“I'll think about it”: no next step", done: ["greet","need","present","objection"],
          evidence: { greet: "Introduced himself", need: "Found out the selling timeline", present: "Explained valuation and commission", objection: "Answered the commission question", next: "No follow-up call date set" },
          lines: [
            ["Manager", "Hello, Igor here. You want to sell your flat by summer, right?"],
            ["Client", "Yes. And what is your commission?"],
            ["Manager", "The commission is fixed; it includes valuation, photos and deal support."],
            ["Client", "OK, we'll think about it and call you ourselves."],
            ["Manager", "Of course, I'll wait for your call.", "Client left without a date"]
          ],
          advice: "“I'll think about it” is closed with a date: “I'll call on Thursday at 11:00, does that work?”" },
        { id: 4, time: "13:20", manager: "Anna", client: "Client · three-bedroom for a family", dur: "7:05", outcome: "next",
          reason: "Viewing on Sunday", done: ["greet","need","present","next"],
          evidence: { greet: "Introduced herself", need: "School nearby, three rooms, timing", present: "Option by the school, matched to the family", objection: "No objections came up", next: "Sunday, viewing" },
          lines: [
            ["Manager", "Hello, Anna here. You're looking for your family, right? What matters more — the school or the size?"],
            ["Client", "A school nearby and three rooms."],
            ["Manager", "There's an option five minutes from the school. Shall we view it on Sunday?"],
            ["Client", "Let's do Sunday afternoon."]
          ],
          advice: "Strong needs discovery: the presentation hit the task right away." },
        { id: 5, time: "15:31", manager: "Dmitry", client: "Client · studio to rent out", dur: "2:44", outcome: "lost",
          reason: "Bought from a competitor", done: ["greet","need"],
          evidence: { greet: "Introduced himself", need: "Asked about the purpose of the purchase", present: "No chance: client had already chosen", objection: "Not applicable", next: "None" },
          lines: [
            ["Manager", "Hello, Dmitry here. Are you considering a studio to rent out?"],
            ["Client", "We already bought yesterday from another agency, thanks."],
            ["Manager", "Understood, good luck. If you ever need to sell or rent it out — get in touch."]
          ],
          advice: "The reason is outside the script: a competitor closed the client first. Such calls don't spoil stage scores." },
        { id: 6, time: "16:58", manager: "Igor", client: "Client · mortgage", dur: "5:27", outcome: "lost",
          reason: "Price: objection not handled", done: ["greet","need","present"],
          evidence: { greet: "Introduced himself", need: "Budget and down payment clarified", present: "Showed the mortgage payment", objection: "To “the payment is big” suggested “take a smaller flat”", next: "No date" },
          lines: [
            ["Manager", "Hello, Igor here. Your down payment is ready, right?"],
            ["Client", "It is. But the monthly payment comes out big."],
            ["Manager", "You could take a smaller flat, the payment would drop.", "Client heard “you can't afford it”"],
            ["Client", "We'll look at more options ourselves."]
          ],
          advice: "Instead of a smaller flat — term, rate, subsidies: a payment can be lowered three ways." }
      ],
      extraCall: { id: 7, time: "17:40", manager: "Anna", client: "Client · one-bedroom, first call", dur: "4:10", outcome: "lost",
        reason: "“I'll think about it”: no next step", done: ["greet","need","present","objection"],
        evidence: { greet: "Introduced herself", need: "Area and timing clarified", present: "Two options within budget", objection: "Answered about negotiation", next: "No date set" },
        lines: [
          ["Manager", "Hello, Anna here. Are you looking for a one-bedroom for yourself?"],
          ["Client", "Yes. Is the price negotiable?"],
          ["Manager", "On one option the owner is ready to discuss the price."],
          ["Client", "OK, we'll think it over at home."],
          ["Manager", "Of course, I'm in touch.", "No next step"]
        ],
        advice: "The same miss as Igor's 11:47 call: “I'll think about it” without a date. A systemic growth point for the team." }
    },
    ru: {
steps: [
  { id: "greet", title: "Приветствие и представление", hint: "Имя, компания, причина звонка" },
  { id: "need", title: "Выявление потребности", hint: "Что ищет клиент, сроки, бюджет" },
  { id: "present", title: "Презентация под потребность", hint: "Выгоды под задачу клиента, а не список характеристик" },
  { id: "objection", title: "Работа с возражением", hint: "Ответ на «дорого» / «подумаю» без давления" },
  { id: "next", title: "Следующий шаг", hint: "Конкретная дата встречи или повторного звонка" }
],
calls: [
  { id: 1, time: "09:12", manager: "Анна", client: "Клиент · двушка у метро", dur: "6:40", outcome: "next",
    reason: "Встреча в субботу", done: ["greet","need","present","objection","next"],
    evidence: { greet: "«Анна, агентство…»", need: "Спросила район, сроки и бюджет", present: "Подобрала 2 варианта под бюджет", objection: "«Дорого» — показала рассрочку от застройщика", next: "Суббота, 12:00, офис" },
    lines: [
      ["Менеджер", "Здравствуйте, это Анна из агентства. Вы оставляли заявку по двухкомнатным квартирам, удобно говорить?"],
      ["Клиент", "Да. Ищем у метро, переехать хотим до весны, бюджет — до определённой суммы, ипотека одобрена."],
      ["Менеджер", "Поняла. Есть два варианта в вашем бюджете, один с отделкой. По цене, о которой вы сказали «дорого», застройщик даёт рассрочку без банка."],
      ["Клиент", "Рассрочка интересна. Давайте посмотрим в субботу."],
      ["Менеджер", "Суббота, 12:00, наш офис у метро. Пришлю адрес и оба варианта в мессенджер."]
    ],
    advice: "Эталонный звонок дня: все этапы закрыты, следующий шаг с датой." },
  { id: 2, time: "10:05", manager: "Дмитрий", client: "Клиент · новостройка", dur: "3:18", outcome: "lost",
    reason: "Цена: не отработано возражение", done: ["greet","present"],
    evidence: { greet: "Представился", need: "Не спросил бюджет и сроки", present: "Рассказал про ЖК", objection: "На «дорого» ответил «цены везде растут»", next: "«Перезвоните, если надумаете»" },
    lines: [
      ["Менеджер", "Здравствуйте, Дмитрий, агентство. По новостройке звонили? Там сейчас хорошие планировки, двор без машин."],
      ["Клиент", "А цена? … Это дорого для нас."],
      ["Менеджер", "Цены везде растут, дешевле уже не будет.", "Возражение не отработано"],
      ["Клиент", "Понятно. Мы подумаем."],
      ["Менеджер", "Хорошо, перезвоните, если надумаете.", "Нет следующего шага"]
    ],
    advice: "Сначала бюджет и сроки, потом презентация. На «дорого» — уточнить, с чем сравнивает клиент." },
  { id: 3, time: "11:47", manager: "Игорь", client: "Клиент · продажа своей квартиры", dur: "4:52", outcome: "lost",
    reason: "«Подумаю»: нет следующего шага", done: ["greet","need","present","objection"],
    evidence: { greet: "Представился", need: "Выяснил сроки продажи", present: "Объяснил оценку и комиссию", objection: "Ответил на вопрос о комиссии", next: "Дата повторного звонка не назначена" },
    lines: [
      ["Менеджер", "Здравствуйте, Игорь. Вы хотите продать квартиру до лета, верно?"],
      ["Клиент", "Да. А комиссия у вас какая?"],
      ["Менеджер", "Комиссия фиксированная, в неё входит оценка, фото и сопровождение сделки."],
      ["Клиент", "Хорошо, мы подумаем и сами перезвоним."],
      ["Менеджер", "Конечно, жду звонка.", "Клиент ушёл без даты"]
    ],
    advice: "«Подумаю» закрывается датой: «Позвоню в четверг в 11:00, удобно?»" },
  { id: 4, time: "13:20", manager: "Анна", client: "Клиент · трёшка для семьи", dur: "7:05", outcome: "next",
    reason: "Показ в воскресенье", done: ["greet","need","present","next"],
    evidence: { greet: "Представилась", need: "Школа рядом, три комнаты, сроки", present: "Вариант у школы, под задачу семьи", objection: "Возражений не было", next: "Воскресенье, показ" },
    lines: [
      ["Менеджер", "Здравствуйте, Анна. Для семьи ищете, верно? Что важнее — школа или площадь?"],
      ["Клиент", "Школа рядом и три комнаты."],
      ["Менеджер", "Есть вариант в пяти минутах от школы. Посмотрим в воскресенье?"],
      ["Клиент", "Давайте в воскресенье после обеда."]
    ],
    advice: "Сильное выявление потребности: презентация сразу попала в задачу." },
  { id: 5, time: "15:31", manager: "Дмитрий", client: "Клиент · студия под аренду", dur: "2:44", outcome: "lost",
    reason: "Купил у конкурента", done: ["greet","need"],
    evidence: { greet: "Представился", need: "Спросил цель покупки", present: "Не успел: клиент уже выбрал", objection: "Не применимо", next: "Нет" },
    lines: [
      ["Менеджер", "Здравствуйте, Дмитрий. Студию для аренды рассматриваете?"],
      ["Клиент", "Уже купили вчера у другого агентства, спасибо."],
      ["Менеджер", "Понял, удачи. Если понадобится продать или сдать — обращайтесь."]
    ],
    advice: "Причина вне скрипта: клиент закрыт конкурентом раньше. Такие звонки не портят оценку этапов." },
  { id: 6, time: "16:58", manager: "Игорь", client: "Клиент · ипотека", dur: "5:27", outcome: "lost",
    reason: "Цена: не отработано возражение", done: ["greet","need","present"],
    evidence: { greet: "Представился", need: "Бюджет и первоначальный взнос выяснены", present: "Показал платёж по ипотеке", objection: "На «платёж большой» предложил «взять поменьше квартиру»", next: "Нет даты" },
    lines: [
      ["Менеджер", "Здравствуйте, Игорь. Первоначальный взнос у вас готов, верно?"],
      ["Клиент", "Готов. Но платёж получается большой."],
      ["Менеджер", "Можно взять квартиру поменьше, платёж снизится.", "Клиент услышал «вам не по карману»"],
      ["Клиент", "Мы ещё посмотрим варианты сами."]
    ],
    advice: "Вместо уменьшения квартиры — срок, ставка, субсидии: платёж можно снизить тремя способами." }
],
extraCall: { id: 7, time: "17:40", manager: "Анна", client: "Клиент · однушка, первый звонок", dur: "4:10", outcome: "lost",
  reason: "«Подумаю»: нет следующего шага", done: ["greet","need","present","objection"],
  evidence: { greet: "Представилась", need: "Район и сроки выяснены", present: "Два варианта под бюджет", objection: "Ответила про торг", next: "Дата не назначена" },
  lines: [
    ["Менеджер", "Здравствуйте, Анна. Однокомнатную ищете для себя?"],
    ["Клиент", "Да. А торг возможен?"],
    ["Менеджер", "По одному варианту собственник готов обсуждать цену."],
    ["Клиент", "Хорошо, подумаем дома."],
    ["Менеджер", "Конечно, я на связи.", "Нет следующего шага"]
  ],
  advice: "Тот же пропуск, что у Игоря в 11:47: «подумаю» без даты. Это системная точка роста команды." }
    }
  };
  var UI = {
    en: {
      nextStep: "Next step", refusal: "Refusal",
      empty: "No calls with this outcome today.",
      duration: "duration", transcriptReady: "transcript ready",
      scriptCheck: "Script check", of: "of",
      doneWord: "done", missedWord: "missed",
      meterAria: function (d, t) { return d + " of " + t + " script stages completed"; },
      outcome: "Outcome", advice: "Recommendation",
      insight: "The day's main takeaway: deals are lost not at the presentation but at the end — the price objection and “I'll think about it” without a set date. Tomorrow's stand-up should review the 10:05 and 11:47 calls.",
      stepAria: "Stage: ",
      reportTitle: "Evening sales report (demo data)",
      reportLine: function (n, nx, l) { return "Calls reviewed: " + n + ". Next step: " + nx + ". Refusals: " + l + "."; },
      reportReasons: "Refusal reasons:",
      reportConclusion: "Main takeaway: the team loses deals on the price objection and on “I'll think about it” without a next-step date.",
      toastSend: "Demo: the report would go to the sales lead in a messenger or by email",
      toastCopied: "Report copied", toastCopyFail: "Could not copy",
      toastNoClipboard: "Clipboard is unavailable in this browser",
      toastAlready: "Demo: the new call is already reviewed — it is in the list above",
      processing: "Reviewing the 17:40 call…",
      stages: ["Transcribing the recording…", "Checking against the script, stage by stage…", "Determining the outcome reason…"],
      toastAnalyzed: "Call reviewed and added to the evening report"
    },
    ru: {
      nextStep: "Следующий шаг", refusal: "Отказ",
      empty: "Звонков с таким исходом сегодня нет.",
      duration: "длительность", transcriptReady: "расшифровка готова",
      scriptCheck: "Сверка со скриптом", of: "из",
      doneWord: "выполнен", missedWord: "пропущен",
      meterAria: function (d, t) { return "Выполнено " + d + " из " + t + " этапов скрипта"; },
      outcome: "Исход", advice: "Рекомендация",
      insight: "Главный вывод дня: сделки теряются не на презентации, а в конце — возражение о цене и «подумаю» без назначенной даты. Завтра на планёрке разобрать звонки 10:05 и 11:47.",
      stepAria: "Этап: ",
      reportTitle: "Вечерний отчёт отдела продаж (демо-данные)",
      reportLine: function (n, nx, l) { return "Звонков разобрано: " + n + ". Следующий шаг: " + nx + ". Отказы: " + l + "."; },
      reportReasons: "Причины отказов:",
      reportConclusion: "Главный вывод: команда теряет сделки на возражении о цене и на «подумаю» без даты следующего шага.",
      toastSend: "Демо: отчёт ушёл бы руководителю в мессенджер или на почту",
      toastCopied: "Отчёт скопирован", toastCopyFail: "Не удалось скопировать",
      toastNoClipboard: "Буфер обмена недоступен в этом браузере",
      toastAlready: "Демо: новый звонок уже разобран — он в списке выше",
      processing: "Разбираем звонок 17:40…",
      stages: ["Расшифровка записи…", "Сверка со скриптом по этапам…", "Определение причины исхода…"],
      toastAnalyzed: "Звонок разобран и добавлен в вечерний отчёт"
    }
  };

  var enabled = { greet: true, need: true, present: true, objection: true, next: true };
  var selected = 2, filter = "all", analyzed = false, processing = false;
  var $ = function (s) { return document.querySelector(s); };
  function lang() { return window.I18N ? window.I18N.lang : "en"; }
  function d() { return DATA[lang()]; }
  function ui() { return UI[lang()]; }
  function calls() { return analyzed ? d().calls.concat([d().extraCall]) : d().calls; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function activeSteps(){ return d().steps.filter(function(s){ return enabled[s.id]; }); }
  function score(call){
    var act = activeSteps();
    var done = act.filter(function(s){ return call.done.indexOf(s.id) > -1; }).length;
    return { done: done, total: act.length };
  }
  function badge(call){
    return call.outcome === "next"
      ? '<span class="badge badge-success"><span class="dot"></span>' + ui().nextStep + '</span>'
      : '<span class="badge badge-danger"><span class="dot"></span>' + ui().refusal + '</span>';
  }

  function renderList(){
    var list = $("[data-call-list]");
    var shown = calls().filter(function(c){ return filter === "all" || c.outcome === filter; });
    list.innerHTML = shown.map(function(c){
      var sc = score(c);
      return '<button class="call-row" type="button" role="option" aria-selected="' + (c.id === selected) + '" data-call="' + c.id + '">' +
        '<span class="avatar" aria-hidden="true">' + esc(c.manager[0]) + '</span>' +
        '<span class="meta"><strong>' + esc(c.manager) + ' · ' + esc(c.client) + '</strong>' +
        '<span>' + c.time + ' · ' + c.dur + ' · ' + esc(c.reason) + '</span></span>' +
        '<span class="score">' + sc.done + '<small>/' + sc.total + '</small></span></button>';
    }).join("") || '<p class="muted">' + ui().empty + '</p>';
    $("[data-calls-count]").textContent = calls().length;
  }

  function renderDetail(){
    if (processing) return;
    var c = calls().filter(function(x){ return x.id === selected; })[0] || calls()[0];
    var sc = score(c);
    var pct = sc.total ? Math.round(sc.done / sc.total * 100) : 0;
    var wave = [10,18,26,14,30,20,12,24,16,28,11,19,25,13,21,15].map(function(h){
      return '<i style="height:' + h + 'px"></i>';
    }).join("");
    var lines = c.lines.map(function(l){
      return '<div class="line"><span class="who">' + esc(l[0]) + '</span><div><p>' +
        (l[2] ? '<mark>' + esc(l[1]) + '</mark>' : esc(l[1])) + '</p>' +
        (l[2] ? '<span class="badge badge-warning flag">' + esc(l[2]) + '</span>' : '') +
        '</div></div>';
    }).join("");
    var checks = activeSteps().map(function(s){
      var ok = c.done.indexOf(s.id) > -1;
      return '<li class="check-item"><span class="mark ' + (ok ? "mark-ok" : "mark-bad") + '" aria-hidden="true">' + (ok ? "✓" : "✕") + '</span>' +
        '<div><strong>' + esc(s.title) + ' — ' + (ok ? ui().doneWord : ui().missedWord) + '</strong><span>' + esc(c.evidence[s.id] || "") + '</span></div></li>';
    }).join("");
    $("[data-call-detail]").innerHTML =
      '<div class="card-head"><div><div class="card-title">' + esc(c.manager) + ' · ' + esc(c.client) + '</div>' +
      '<div class="card-sub">' + c.time + ' · ' + ui().duration + ' ' + c.dur + ' · ' + ui().transcriptReady + '</div></div>' + badge(c) + '</div>' +
      '<div class="wave" aria-hidden="true">' + wave + '</div>' +
      '<hr class="divider"><div class="transcript">' + lines + '</div>' +
      '<hr class="divider"><div class="card-title" style="margin-bottom:var(--space-2)">' + ui().scriptCheck + ': ' + sc.done + ' ' + ui().of + ' ' + sc.total + '</div>' +
      '<div class="meter" role="img" aria-label="' + ui().meterAria(sc.done, sc.total) + '" style="margin-bottom:var(--space-4)"><span style="width:' + pct + '%"></span></div>' +
      '<ul class="check-list">' + checks + '</ul>' +
      '<hr class="divider"><p style="font-size:var(--text-sm)"><strong>' + ui().outcome + ':</strong> ' + esc(c.reason) + '.</p>' +
      '<p class="muted" style="font-size:var(--text-sm);margin-top:var(--space-2)"><strong>' + ui().advice + ':</strong> ' + esc(c.advice) + '</p>';
  }

  function reportText(){
    var lost = calls().filter(function(c){ return c.outcome === "lost"; });
    var next = calls().filter(function(c){ return c.outcome === "next"; });
    var reasons = {};
    lost.forEach(function(c){ reasons[c.reason] = (reasons[c.reason] || 0) + 1; });
    var top = Object.keys(reasons).sort(function(a,b){ return reasons[b]-reasons[a]; })
      .map(function(r){ return "— " + r + ": " + reasons[r]; }).join("\n");
    return ui().reportTitle + "\n" +
      ui().reportLine(calls().length, next.length, lost.length) + "\n" +
      ui().reportReasons + "\n" + top + "\n" + ui().reportConclusion;
  }

  function renderReport(){
    var lost = calls().filter(function(c){ return c.outcome === "lost"; });
    var next = calls().filter(function(c){ return c.outcome === "next"; });
    var avg = calls().reduce(function(a,c){ var s = score(c); return a + (s.total ? s.done/s.total : 0); }, 0) / calls().length;
    $("[data-stat='total']").textContent = calls().length;
    $("[data-stat='next']").textContent = next.length;
    $("[data-stat='lost']").textContent = lost.length;
    $("[data-stat='avg']").textContent = Math.round(avg * 100) + "%";
    var reasons = {};
    lost.forEach(function(c){ reasons[c.reason] = (reasons[c.reason] || 0) + 1; });
    var max = Math.max.apply(null, Object.keys(reasons).map(function(r){ return reasons[r]; }).concat([1]));
    $("[data-reasons]").innerHTML = Object.keys(reasons).sort(function(a,b){ return reasons[b]-reasons[a]; }).map(function(r){
      return '<div class="reason-row"><span>' + esc(r) + '</span><strong>' + reasons[r] + '</strong>' +
        '<span class="meter"><span style="width:' + Math.round(reasons[r]/max*100) + '%"></span></span></div>';
    }).join("");
    $("[data-report-insight]").textContent = ui().insight;
    var managers = {};
    calls().forEach(function(c){
      managers[c.manager] = managers[c.manager] || { n:0, sum:0, next:0 };
      var s = score(c);
      managers[c.manager].n++; managers[c.manager].sum += s.total ? s.done/s.total : 0;
      if (c.outcome === "next") managers[c.manager].next++;
    });
    $("[data-managers]").innerHTML = Object.keys(managers).map(function(m){
      var dd = managers[m];
      return '<tr><td class="cell-strong">' + esc(m) + '</td><td class="num">' + dd.n + '</td><td class="num">' +
        Math.round(dd.sum/dd.n*100) + '%</td><td class="num">' + dd.next + '</td></tr>';
    }).join("");
  }

  function renderScript(){
    $("[data-script-steps]").innerHTML = d().steps.map(function(s){
      return '<div class="check-item"><div style="flex:1"><strong>' + esc(s.title) + '</strong><span>' + esc(s.hint) + '</span></div>' +
        '<span class="switch" role="switch" tabindex="0" aria-checked="' + enabled[s.id] + '" aria-label="' + ui().stepAria + esc(s.title) + '" data-step="' + s.id + '"></span></div>';
    }).join("");
  }
  function renderAll(){ renderList(); renderDetail(); renderReport(); renderScript(); }

  document.addEventListener("click", function(e){
    var row = e.target.closest("[data-call]");
    if (row){ selected = +row.getAttribute("data-call"); renderList(); renderDetail(); return; }
    var tab = e.target.closest("[data-filter]");
    if (tab){ filter = tab.getAttribute("data-filter"); renderList(); return; }
    var sw = e.target.closest("[data-step]");
    if (sw){
      var id = sw.getAttribute("data-step");
      setTimeout(function(){ enabled[id] = sw.getAttribute("aria-checked") === "true"; renderAll(); }, 0);
      return;
    }
    if (e.target.closest("[data-send-report]")){ window.toast(ui().toastSend); return; }
    if (e.target.closest("[data-copy-report]")){
      var text = reportText();
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(text).then(function(){ window.toast(ui().toastCopied); }, function(){ window.toast(ui().toastCopyFail); });
      else window.toast(ui().toastNoClipboard);
      return;
    }
    if (e.target.closest("[data-analyze]")){
      if (analyzed){ window.toast(ui().toastAlready); return; }
      var btn = e.target.closest("[data-analyze]");
      btn.disabled = true; processing = true;
      var detail = $("[data-call-detail]");
      detail.innerHTML = '<div class="processing" role="status"><strong style="color:var(--text)">' + ui().processing + '</strong>' +
        '<span data-stage>' + ui().stages[0] + '</span><div class="skeleton" style="height:14px"></div><div class="skeleton" style="height:14px;width:72%"></div><div class="skeleton" style="height:14px;width:54%"></div></div>';
      ui().stages.forEach(function(s, i){
        setTimeout(function(){ var el = $("[data-stage]"); if (el) el.textContent = UI[lang()].stages[i]; }, i * 650);
      });
      setTimeout(function(){
        analyzed = true; processing = false;
        selected = d().extraCall.id; filter = "all";
        document.querySelectorAll("[data-filter]").forEach(function(t){
          t.setAttribute("aria-selected", String(t.getAttribute("data-filter") === "all"));
        });
        btn.disabled = false;
        renderAll();
        window.toast(ui().toastAnalyzed);
      }, ui().stages.length * 650 + 250);
    }
  });
  document.addEventListener("keydown", function(e){
    var sw = e.target.closest && e.target.closest("[data-step]");
    if (sw && (e.key === " " || e.key === "Enter")){
      var id = sw.getAttribute("data-step");
      setTimeout(function(){ enabled[id] = sw.getAttribute("aria-checked") === "true"; renderAll(); }, 0);
    }
  });

  if (window.I18N) window.I18N.onChange(renderAll);
  renderAll();
})();
