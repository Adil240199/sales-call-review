/* Demo logic — fictional sales department, one day of calls.
   Data is invented for the demo and labelled as such in the UI. */
(function () {
  "use strict";
  var steps = [
    { id: "greet", title: "Приветствие и представление", hint: "Имя, компания, причина звонка" },
    { id: "need", title: "Выявление потребности", hint: "Что ищет клиент, сроки, бюджет" },
    { id: "present", title: "Презентация под потребность", hint: "Выгоды под задачу клиента, а не список характеристик" },
    { id: "objection", title: "Работа с возражением", hint: "Ответ на «дорого» / «подумаю» без давления" },
    { id: "next", title: "Следующий шаг", hint: "Конкретная дата встречи или повторного звонка" }
  ];
  var enabled = { greet: true, need: true, present: true, objection: true, next: true };

  var calls = [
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
  ];
  var extraCall = { id: 7, time: "17:40", manager: "Анна", client: "Клиент · однушка, первый звонок", dur: "4:10", outcome: "lost",
    reason: "«Подумаю»: нет следующего шага", done: ["greet","need","present","objection"],
    evidence: { greet: "Представилась", need: "Район и сроки выяснены", present: "Два варианта под бюджет", objection: "Ответила про торг", next: "Дата не назначена" },
    lines: [
      ["Менеджер", "Здравствуйте, Анна. Однокомнатную ищете для себя?"],
      ["Клиент", "Да. А торг возможен?"],
      ["Менеджер", "По одному варианту собственник готов обсуждать цену."],
      ["Клиент", "Хорошо, подумаем дома."],
      ["Менеджер", "Конечно, я на связи.", "Нет следующего шага"]
    ],
    advice: "Тот же пропуск, что у Игоря в 11:47: «подумаю» без даты. Это системная точка роста команды." };

  var selected = 2, filter = "all", analyzed = false;
  var $ = function (s) { return document.querySelector(s); };
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function activeSteps(){ return steps.filter(function(s){ return enabled[s.id]; }); }
  function score(call){
    var act = activeSteps();
    var done = act.filter(function(s){ return call.done.indexOf(s.id) > -1; }).length;
    return { done: done, total: act.length };
  }
  function badge(call){
    return call.outcome === "next"
      ? '<span class="badge badge-success"><span class="dot"></span>Следующий шаг</span>'
      : '<span class="badge badge-danger"><span class="dot"></span>Отказ</span>';
  }

  function renderList(){
    var list = $("[data-call-list]");
    var shown = calls.filter(function(c){ return filter === "all" || c.outcome === filter; });
    list.innerHTML = shown.map(function(c){
      var sc = score(c);
      return '<button class="call-row" type="button" role="option" aria-current="' + (c.id === selected) + '" data-call="' + c.id + '">' +
        '<span class="avatar" aria-hidden="true">' + esc(c.manager[0]) + '</span>' +
        '<span class="meta"><strong>' + esc(c.manager) + ' · ' + esc(c.client) + '</strong>' +
        '<span>' + c.time + ' · ' + c.dur + ' · ' + esc(c.reason) + '</span></span>' +
        '<span class="score">' + sc.done + '<small>/' + sc.total + '</small></span></button>';
    }).join("") || '<p class="muted">Звонков с таким исходом сегодня нет.</p>';
    $("[data-calls-count]").textContent = calls.length;
  }

  function renderDetail(){
    var c = calls.filter(function(x){ return x.id === selected; })[0] || calls[0];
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
        '<div><strong>' + esc(s.title) + ' — ' + (ok ? "выполнен" : "пропущен") + '</strong><span>' + esc(c.evidence[s.id] || "") + '</span></div></li>';
    }).join("");
    $("[data-call-detail]").innerHTML =
      '<div class="card-head"><div><div class="card-title">' + esc(c.manager) + ' · ' + esc(c.client) + '</div>' +
      '<div class="card-sub">' + c.time + ' · длительность ' + c.dur + ' · расшифровка готова</div></div>' + badge(c) + '</div>' +
      '<div class="wave" aria-hidden="true">' + wave + '</div>' +
      '<hr class="divider"><div class="transcript">' + lines + '</div>' +
      '<hr class="divider"><div class="card-title" style="margin-bottom:var(--space-2)">Сверка со скриптом: ' + sc.done + ' из ' + sc.total + '</div>' +
      '<div class="meter" role="img" aria-label="Выполнено ' + sc.done + ' из ' + sc.total + ' этапов скрипта" style="margin-bottom:var(--space-4)"><span style="width:' + pct + '%"></span></div>' +
      '<ul class="check-list">' + checks + '</ul>' +
      '<hr class="divider"><p style="font-size:var(--text-sm)"><strong>Исход:</strong> ' + esc(c.reason) + '.</p>' +
      '<p class="muted" style="font-size:var(--text-sm);margin-top:var(--space-2)"><strong>Рекомендация:</strong> ' + esc(c.advice) + '</p>';
  }

  function reportText(){
    var lost = calls.filter(function(c){ return c.outcome === "lost"; });
    var next = calls.filter(function(c){ return c.outcome === "next"; });
    var reasons = {};
    lost.forEach(function(c){ reasons[c.reason] = (reasons[c.reason] || 0) + 1; });
    var top = Object.keys(reasons).sort(function(a,b){ return reasons[b]-reasons[a]; })
      .map(function(r){ return "— " + r + ": " + reasons[r]; }).join("\n");
    return "Вечерний отчёт отдела продаж (демо-данные)\n" +
      "Звонков разобрано: " + calls.length + ". Следующий шаг: " + next.length + ". Отказы: " + lost.length + ".\n" +
      "Причины отказов:\n" + top + "\n" +
      "Главный вывод: команда теряет сделки на возражении о цене и на «подумаю» без даты следующего шага.";
  }

  function renderReport(){
    var lost = calls.filter(function(c){ return c.outcome === "lost"; });
    var next = calls.filter(function(c){ return c.outcome === "next"; });
    var avg = calls.reduce(function(a,c){ var s = score(c); return a + (s.total ? s.done/s.total : 0); }, 0) / calls.length;
    $("[data-stat='total']").textContent = calls.length;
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
    $("[data-report-insight]").textContent = "Главный вывод дня: сделки теряются не на презентации, а в конце — возражение о цене и «подумаю» без назначенной даты. Завтра на планёрке разобрать звонки 10:05 и 11:47.";
    var managers = {};
    calls.forEach(function(c){
      managers[c.manager] = managers[c.manager] || { n:0, sum:0, next:0 };
      var s = score(c);
      managers[c.manager].n++; managers[c.manager].sum += s.total ? s.done/s.total : 0;
      if (c.outcome === "next") managers[c.manager].next++;
    });
    $("[data-managers]").innerHTML = Object.keys(managers).map(function(m){
      var d = managers[m];
      return '<tr><td class="cell-strong">' + esc(m) + '</td><td class="num">' + d.n + '</td><td class="num">' +
        Math.round(d.sum/d.n*100) + '%</td><td class="num">' + d.next + '</td></tr>';
    }).join("");
  }

  function renderScript(){
    $("[data-script-steps]").innerHTML = steps.map(function(s){
      return '<div class="check-item"><div style="flex:1"><strong>' + esc(s.title) + '</strong><span>' + esc(s.hint) + '</span></div>' +
        '<span class="switch" role="switch" tabindex="0" aria-checked="' + enabled[s.id] + '" aria-label="Этап: ' + esc(s.title) + '" data-step="' + s.id + '"></span></div>';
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
    if (e.target.closest("[data-send-report]")){ window.toast("Демо: отчёт ушёл бы руководителю в мессенджер или на почту"); return; }
    if (e.target.closest("[data-copy-report]")){
      var text = reportText();
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(text).then(function(){ window.toast("Отчёт скопирован"); }, function(){ window.toast("Не удалось скопировать"); });
      else window.toast("Буфер обмена недоступен в этом браузере");
      return;
    }
    if (e.target.closest("[data-analyze]")){
      if (analyzed){ window.toast("Демо: новый звонок уже разобран — он в списке выше"); return; }
      analyzed = true;
      var btn = e.target.closest("[data-analyze]");
      btn.disabled = true;
      var detail = $("[data-call-detail]");
      detail.innerHTML = '<div class="processing" role="status"><strong style="color:var(--text)">Разбираем звонок 17:40…</strong>' +
        '<span data-stage>Расшифровка записи…</span><div class="skeleton" style="height:14px"></div><div class="skeleton" style="height:14px;width:72%"></div><div class="skeleton" style="height:14px;width:54%"></div></div>';
      var stages = ["Расшифровка записи…", "Сверка со скриптом по этапам…", "Определение причины исхода…"];
      stages.forEach(function(s, i){
        setTimeout(function(){ var el = $("[data-stage]"); if (el) el.textContent = s; }, i * 650);
      });
      setTimeout(function(){
        calls.push(extraCall); selected = extraCall.id; filter = "all";
        document.querySelectorAll("[data-filter]").forEach(function(t){
          t.setAttribute("aria-selected", String(t.getAttribute("data-filter") === "all"));
        });
        btn.disabled = false;
        renderAll();
        window.toast("Звонок разобран и добавлен в вечерний отчёт");
      }, stages.length * 650 + 250);
    }
  });
  document.addEventListener("keydown", function(e){
    var sw = e.target.closest && e.target.closest("[data-step]");
    if (sw && (e.key === " " || e.key === "Enter")){
      var id = sw.getAttribute("data-step");
      setTimeout(function(){ enabled[id] = sw.getAttribute("aria-checked") === "true"; renderAll(); }, 0);
    }
  });

  renderAll();
})();
