/* ============================================================
   Runic Oracle — i18n (8 languages) + rune book renderer
   ============================================================ */

/* ---------------- переводы ---------------- */
const I18N = {
  ru: {
    logo: "Оракул",
    nav_about: "О боте", nav_free: "Бесплатно", nav_spreads: "Расклады",
    nav_wyrd: "Код Судьбы", nav_talismans: "Талисманы", nav_open: "Открыть",
    hero_eyebrow: "БОТ В TELEGRAM",
    hero_title1: "Рунический", hero_title2: "Оракул",
    hero_sub: "Древние руны Старшего Футарка отвечают на твои вопросы через мудрость Норн. Мгновенно, красиво и бесплатно — каждый день.",
    hero_cta: "Открыть бота", hero_cta2: "Что получаю бесплатно?",
    stat1: "руны Футарка", stat2: "сакральных раскладов", stat3: "бесплатный старт",
    about_eyebrow: "О БОТЕ",
    about_h2: "Не машина для гаданий, а живая сила",
    about_p: "«Рунический Оракул» — Telegram-бот, который погружает в северную традицию: ты стоишь у источника Урд под сенью Иггдрасиль и задаёшь вопрос рунам. Без клише и «магической воды» — только толкования, советы и сакральные формулы.",
    f1_t: "Канонические значения", f1_d: "24 руны Старшего Футарка с аутентичными толкованиями, стихиями и покровителями из скандинавской традиции.",
    f2_t: "Красивые карточки", f2_d: "Каждая руна — оформленная карточка. Перевёрнутые руны отображаются физически перевёрнутыми.",
    f3_t: "8 языков", f3_d: "Полная русификация, английский, испанский, немецкий, шведский, португальский, японский и китайский.",
    free_eyebrow: "БЕСПЛАТНО КАЖДЫЙ ДЕНЬ",
    free_h2: "Ежедневные дары Норн",
    free_sub: "Приходи каждое утро — Совет дня и Оракул Да/Нет всегда бесплатны.",
    free1_t: "Совет Руны",
    free1_d: "Карта дня — один священный совет каждые сутки. Что сегодня важно, на чём сосредоточиться, какую силу проявить.",
    free1_l1: "1 раз в календарные сутки", free1_l2: "Сброс ровно в полночь (UTC+3)", free1_l3: "Символическая карточка руны",
    free2_t: "Оракул Да / Нет",
    free2_d: "Быстрый честный ответ на вопрос. Каноническая оценка: прямые руны — «да», перевёрнутые — «нет», симметричные — по сакральной природе.",
    free2_l1: "2 вопроса в сутки", free2_l2: "Показывает остаток вопросов", free2_l3: "Полночь UTC+3 — сброс лимита",
    sp_eyebrow: "РАСКЛАДЫ ЗА ЗВЁЗДЫ",
    sp_h2: "Сакральные расклады судьбы",
    sp_sub: "Глубокие расклады открываются за Telegram Stars — встроенную валюту Telegram. Никаких карт, никаких внешних платежей.",
    s1_t: "Три Норны", s1_d: "Прошлое, настоящее, будущее — нити судьбы от Урд, Верданди и Скульд.",
    s2_t: "Узел Любви", s2_d: "Твои ожидания, чувства партнёра, скрытые вызовы и исход союза.",
    s3_t: "Золотой Поток", s3_d: "Финансы и дело: ресурсы, утечки, точка прорыва и результат предприятия.",
    s4_t: "Скандинавский Крест", s4_d: "Суть, преграда, основа, совет Богов и итог — глубокий разбор ситуации.",
    s5_t: "Девять Миров Иггдрасиль", s5_d: "Грандиозный аудит всех 9 сфер жизни: дух, здоровье, карма, деньги, любовь.",
    s6_t: "Колесо Года", s6_d: "Сакральный прогноз на 12 месяцев — помесячный путеводитель по энергиям года.",
    wy_eyebrow: "КОД СУДЬБЫ",
    wy_h2: "Триада Норн по дате рождения",
    wy_p: "Твой личный рунический код — как натальная карта:",
    wy_l1_t: "Руна Истока", wy_l1_d: "дар предков и врождённая сила",
    wy_l2_t: "Солнечный чертог", wy_l2_d: "руна-покровитель по сезону рождения",
    wy_l3_t: "Руна Вершины", wy_l3_d: "духовное предназначение по нумерологии даты",
    wy_note: "Первый расчёт — 100% бесплатно навсегда. Повторные расчёты (для друзей, партнёров) — 50 ⭐ или 1 бонусный расклад.",
    wy_caption: "Пример триады · Феху · Соулу · Одал",
    ta_eyebrow: "ТАЛИСМАНЫ",
    ta_h2: "Сакральные рунескрипты",
    ta_sub: "Освящённые формулы Старшего Футарка с оговорами (висами) и ритуалами активации. Первый талисман — бесплатно.",
    t1_t: "Золотой Поток", t1_d: "Богатство и процветание",
    t2_t: "Щит Валькирии", t2_d: "Защита и несокрушимость",
    t3_t: "Узел Любви", t3_d: "Гармония и союз",
    t4_t: "Открытие Дорог", t4_d: "Прорыв и победа",
    t5_t: "Древо Жизни", t5_d: "Исцеление и сила",
    ref_h2: "Пригласи друга — получи расклад в дар",
    ref_p: "За каждого друга, который запустит бота по твоей ссылке, ты получаешь",
    ref_p2: "+1 бесплатный полный расклад",
    ref_p3: "Ссылка — внутри бота.",
    nav_history: "История",
    hist_eyebrow: "ИСТОРИЯ РУН",
    hist_h2: "Древняя магия Севера",
    hist_sub: "Руны — это не просто древний алфавит. Это магические символы, которые тысячелетиями служили людям для письма, гаданий и духовной практики.",
    hist_origin_t: "Происхождение",
    hist_origin_d: "Руны Старшего Футарка появились в Скандинавии и германских землях около II века н.э. По преданию, бог Один провисел девять дней и ночей на мировом древе Иггдрасиль, пронзённый собственным копьём, чтобы обрести знание рун. Руны высекали на камне, дереве и металле — они были оберегами, надписями на оружии и святилищах, инструментом предсказаний. Каждый символ — одновременно буква, слог и целый образ мира.",
    hist_impact_t: "Влияние на человека",
    hist_impact_d: "Работа с рунами — это практика сосредоточения. Символ помогает собрать внимание, задать намерение и увидеть ситуацию со стороны. Многие отмечают успокаивающий эффект медитации над руной: образ «оживает», резонирует с внутренним состоянием, подсказывает путь. Руны не предсказывают рок заранее — они отражают энергию момента и помогают выбрать осознанное действие.",
    bk_eyebrow: "КНИГА РУН",
    bk_h2: "Энциклопедия 24 рун",
    bk_p: "Интерактивная книга с пагинацией: символ, имя, стихия, покровитель, сакральный смысл, наказ Эриля и значение перевёрнутого положения. Всё внутри бота.",
    cta_h2: "Спроси руны прямо сейчас",
    cta_p: "Бот уже ждёт тебя у источника Урд. Первый совет — бесплатно, уже сегодня.",
    cta_btn: "Открыть @my_runic_oracle_bot",
    cta_note: "Работает в Telegram на всех устройствах. Оплата раскладов — только Telegram Stars.",
    footer_tag: "Рунический Оракул — руны Старшего Футарка в Telegram.",
    footer_top: "Наверх",
    footer_copy: "Рунический Оракул. Сделано с уважением к северной традиции."
  },

  en: {
    logo: "Oracle",
    nav_about: "About", nav_free: "Free", nav_spreads: "Spreads",
    nav_wyrd: "Wyrd Code", nav_talismans: "Talismans", nav_open: "Open",
    hero_eyebrow: "TELEGRAM BOT",
    hero_title1: "Runic", hero_title2: "Oracle",
    hero_sub: "Ancient Elder Futhark runes answer your questions through the wisdom of the Norns. Instantly, beautifully, and free — every day.",
    hero_cta: "Open the bot", hero_cta2: "What do I get for free?",
    stat1: "Elder Futhark runes", stat2: "sacred spreads", stat3: "free to start",
    about_eyebrow: "ABOUT THE BOT",
    about_h2: "Not a fortune-telling machine, but a living force",
    about_p: "Runic Oracle is a Telegram bot that immerses you in the Norse tradition: you stand at the Well of Urd beneath the boughs of Yggdrasil and cast the runes. No clichés or 'magic water' — only interpretations, counsel, and sacred formulas.",
    f1_t: "Canonical meanings", f1_d: "24 Elder Futhark runes with authentic interpretations, elements, and patron deities from Norse tradition.",
    f2_t: "Beautiful cards", f2_d: "Every rune is a designed card. Reversed runes are physically displayed upside down.",
    f3_t: "8 languages", f3_d: "Full Russian, English, Spanish, German, Swedish, Portuguese, Japanese, and Chinese.",
    free_eyebrow: "FREE EVERY DAY",
    free_h2: "Daily gifts of the Norns",
    free_sub: "Come every morning — the Daily Counsel and Yes/No Oracle are always free.",
    free1_t: "Rune Counsel",
    free1_d: "The card of the day — one sacred counsel every 24 hours. What matters today, where to focus, which strength to awaken.",
    free1_l1: "Once per calendar day", free1_l2: "Resets at midnight (UTC+3)", free1_l3: "A symbolic rune card",
    free2_t: "Yes / No Oracle",
    free2_d: "A quick honest answer. Canonical evaluation: upright runes — yes, reversed — no, symmetrical — by their sacred nature.",
    free2_l1: "2 questions per day", free2_l2: "Shows remaining questions", free2_l3: "Midnight UTC+3 resets the limit",
    sp_eyebrow: "SPREADS FOR STARS",
    sp_h2: "Sacred spreads of destiny",
    sp_sub: "Deep spreads unlock for Telegram Stars — Telegram's built-in currency. No cards, no external payments.",
    s1_t: "The Three Norns", s1_d: "Past, present, future — threads of fate from Urd, Verdandi, and Skuld.",
    s2_t: "Knot of Love", s2_d: "Your expectations, partner's feelings, hidden challenges, and the outcome of the union.",
    s3_t: "Golden Flow", s3_d: "Finances and career: resources, leaks, the breakthrough point, and the result.",
    s4_t: "Norse Cross", s4_d: "Core, obstacle, foundation, divine counsel, and outcome — a deep analysis.",
    s5_t: "Nine Worlds of Yggdrasil", s5_d: "A grand audit of all 9 spheres of life: spirit, health, karma, money, love.",
    s6_t: "Wheel of the Year", s6_d: "A sacred 12-month forecast — a month-by-month guide to the year's energies.",
    wy_eyebrow: "WYRD BIRTH CODE",
    wy_h2: "Triad of Norns by birth date",
    wy_p: "Your personal runic code — like a natal chart:",
    wy_l1_t: "Origin Rune", wy_l1_d: "ancestral gift and inborn strength",
    wy_l2_t: "Solar Hall", wy_l2_d: "patron rune of your birth season",
    wy_l3_t: "Peak Rune", wy_l3_d: "spiritual destiny by date numerology",
    wy_note: "The first calculation is 100% free forever. Recalculations (for friends, partners) — 50 ⭐ or 1 bonus cast.",
    wy_caption: "Example triad · Fehu · Sowilo · Othala",
    ta_eyebrow: "TALISMANS",
    ta_h2: "Sacred runescripts",
    ta_sub: "Consecrated formulas of the Elder Futhark with invocations (visas) and activation rituals. The first talisman is free.",
    t1_t: "Golden Flow", t1_d: "Wealth & abundance",
    t2_t: "Valkyrie's Shield", t2_d: "Protection & inviolability",
    t3_t: "Knot of Love", t3_d: "Harmony & union",
    t4_t: "Opening of Roads", t4_d: "Breakthrough & victory",
    t5_t: "Tree of Life", t5_d: "Healing & vitality",
    ref_h2: "Invite a friend — receive a cast as a gift",
    ref_p: "For every friend who starts the bot via your link, you get",
    ref_p2: "+1 free full spread",
    ref_p3: "The link is inside the bot.",
    nav_history: "History",
    hist_eyebrow: "THE HISTORY OF RUNES",
    hist_h2: "Ancient magic of the North",
    hist_sub: "Runes are not just an ancient alphabet. They are magical symbols that for millennia served people for writing, divination, and spiritual practice.",
    hist_origin_t: "Origins",
    hist_origin_d: "Elder Futhark runes appeared in Scandinavia and Germanic lands around the 2nd century AD. According to legend, the god Odin hung nine days and nights on the world tree Yggdrasil, pierced by his own spear, to gain the knowledge of runes. Runes were carved in stone, wood and metal — they were amulets, inscriptions on weapons and sanctuaries, and tools of divination. Each symbol is at once a letter, a syllable, and a whole image of the world.",
    hist_impact_t: "Effect on a person",
    hist_impact_d: "Working with runes is a practice of focus. The symbol helps gather attention, set an intention, and see a situation from the outside. Many note the calming effect of meditating on a rune: the image 'comes alive', resonates with the inner state, and hints at a path. Runes do not predict doom in advance — they reflect the energy of the moment and help you choose a conscious action.",
    bk_eyebrow: "BOOK OF RUNES",
    bk_h2: "Encyclopedia of 24 runes",
    bk_p: "An interactive book with pagination: symbol, name, element, deity, sacred meaning, sage counsel, and reversed meaning. All inside the bot.",
    cta_h2: "Ask the runes right now",
    cta_p: "The bot is waiting for you at the Well of Urd. The first counsel is free — today.",
    cta_btn: "Open @my_runic_oracle_bot",
    cta_note: "Works in Telegram on all devices. Spreads are paid only with Telegram Stars.",
    footer_tag: "Runic Oracle — Elder Futhark runes in Telegram.",
    footer_top: "Top",
    footer_copy: "Runic Oracle. Crafted with respect for the Norse tradition."
  },

  es: {
    logo: "Oráculo",
    nav_about: "Acerca", nav_free: "Gratis", nav_spreads: "Tiradas",
    nav_wyrd: "Código Wyrd", nav_talismans: "Talismanes", nav_open: "Abrir",
    hero_eyebrow: "BOT DE TELEGRAM",
    hero_title1: "Órúnico", hero_title2: "Oráculo",
    hero_sub: "Las runas del Futhark Antiguo responden a tus preguntas a través de la sabiduría de las Nornas. Al instante, hermoso y gratis — cada día.",
    hero_cta: "Abrir el bot", hero_cta2: "¿Qué recibo gratis?",
    stat1: "runas del Futhark", stat2: "tiradas sagradas", stat3: "inicio gratis",
    about_eyebrow: "SOBRE EL BOT",
    about_h2: "No una máquina de adivinación, sino una fuerza viva",
    about_p: "Oráculo Rúnico es un bot de Telegram que te sumerge en la tradición nórdica: junto al pozo de Urd, bajo las ramas de Yggdrasil, haces tu pregunta a las runas. Sin clichés ni 'agua mágica' — solo interpretaciones, consejo y fórmulas sagradas.",
    f1_t: "Significados canónicos", f1_d: "24 runas del Futhark Antiguo con interpretaciones auténticas, elementos y deidades patronas.",
    f2_t: "Tarjetas hermosas", f2_d: "Cada runa es una tarjeta diseñada. Las runas invertidas se muestran físicamente al revés.",
    f3_t: "8 idiomas", f3_d: "Ruso, inglés, español, alemán, sueco, portugués, japonés y chino.",
    free_eyebrow: "GRATIS CADA DÍA",
    free_h2: "Regalos diarios de las Nornas",
    free_sub: "Ven cada mañana — el Consejo del Día y el Oráculo Sí/No siempre son gratis.",
    free1_t: "Consejo de la Runa",
    free1_d: "La carta del día: un consejo sagrado cada 24 horas. Qué importa hoy, dónde concentrarte, qué fuerza despertar.",
    free1_l1: "Una vez por día calendario", free1_l2: "Se reinicia a medianoche (UTC+3)", free1_l3: "Una tarjeta simbólica de runa",
    free2_t: "Oráculo Sí / No",
    free2_d: "Una respuesta rápida y honesta. Evaluación canónica: runas directas — sí, invertidas — no, simétricas — por su naturaleza sagrada.",
    free2_l1: "2 preguntas al día", free2_l2: "Muestra las preguntas restantes", free2_l3: "Medianoche UTC+3 reinicia el límite",
    sp_eyebrow: "TIRADAS POR ESTRELLAS",
    sp_h2: "Tiradas sagradas del destino",
    sp_sub: "Las tiradas profundas se desbloquean con Telegram Stars, la moneda integrada de Telegram. Sin tarjetas, sin pagos externos.",
    s1_t: "Las Tres Nornas", s1_d: "Pasado, presente, futuro — hilos del destino de Urd, Verdandi y Skuld.",
    s2_t: "Nudo de Amor", s2_d: "Tus expectativas, los sentimientos de la pareja, desafíos ocultos y el resultado.",
    s3_t: "Flujo Dorado", s3_d: "Finanzas y carrera: recursos, fugas, el punto de avance y el resultado.",
    s4_t: "Cruz Nórdica", s4_d: "Esencia, obstáculo, base, consejo divino y desenlace.",
    s5_t: "Nueve Mundos de Yggdrasil", s5_d: "Una auditoría de las 9 esferas: espíritu, salud, karma, dinero, amor.",
    s6_t: "Rueda del Año", s6_d: "Pronóstico sagrado de 12 meses, mes a mes.",
    wy_eyebrow: "CÓDIGO WYRD",
    wy_h2: "Tríada de Nornas por fecha de nacimiento",
    wy_p: "Tu código rúnico personal — como una carta natal:",
    wy_l1_t: "Runa de Origen", wy_l1_d: "don ancestral y fuerza innata",
    wy_l2_t: "Salón Solar", wy_l2_d: "runa patrona de tu estación de nacimiento",
    wy_l3_t: "Runa Cumbre", wy_l3_d: "destino espiritual por numerología de la fecha",
    wy_note: "El primer cálculo es 100% gratis para siempre. Recalcular (para amigos, pareja) — 50 ⭐ o 1 tirada de bonificación.",
    wy_caption: "Ejemplo de tríada · Fehu · Sowilo · Othala",
    ta_eyebrow: "TALISMANES",
    ta_h2: "Runescritos sagrados",
    ta_sub: "Fórmulas consagradas del Futhark Antiguo con invocaciones (visas) y rituales de activación. El primer talismán es gratis.",
    t1_t: "Flujo Dorado", t1_d: "Riqueza y abundancia",
    t2_t: "Escudo de la Valquiria", t2_d: "Protección e inviolabilidad",
    t3_t: "Nudo de Amor", t3_d: "Armonía y unión",
    t4_t: "Apertura de Caminos", t4_d: "Avance y victoria",
    t5_t: "Árbol de la Vida", t5_d: "Sanación y vitalidad",
    ref_h2: "Invita a un amigo — recibe una tirada de regalo",
    ref_p: "Por cada amigo que inicie el bot con tu enlace, recibes",
    ref_p2: "+1 tirada completa gratis",
    ref_p3: "El enlace está dentro del bot.",
    nav_history: "Historia",
    hist_eyebrow: "LA HISTORIA DE LAS RUNAS",
    hist_h2: "Magia antigua del Norte",
    hist_sub: "Las runas no son solo un alfabeto antiguo. Son símbolos mágicos que durante milenios sirvieron a las personas para escribir, adivinar y practicar la espiritualidad.",
    hist_origin_t: "Orígenes",
    hist_origin_d: "Las runas del Futhark Antiguo aparecieron en Escandinavia y tierras germánicas alrededor del siglo II d.C. Según la leyenda, el dios Odín colgó nueve días y noches del árbol del mundo Yggdrasil, atravesado por su propia lanza, para obtener el conocimiento de las runas. Las runas se tallaban en piedra, madera y metal: eran amuletos, inscripciones en armas y santuarios, y herramientas de adivinación. Cada símbolo es a la vez una letra, una sílaba y toda una imagen del mundo.",
    hist_impact_t: "Efecto en la persona",
    hist_impact_d: "Trabajar con runas es una práctica de concentración. El símbolo ayuda a reunir la atención, fijar una intención y ver la situación desde fuera. Muchos notan el efecto calmante de meditar sobre una runa: la imagen «cobra vida», resuena con el estado interno y sugiere un camino. Las runas no predicen el destino de antemano: reflejan la energía del momento y ayudan a elegir una acción consciente.",
    bk_eyebrow: "LIBRO DE RUNAS",
    bk_h2: "Enciclopedia de 24 runas",
    bk_p: "Un libro interactivo con paginación: símbolo, nombre, elemento, deidad, significado sagrado, consejo y significado invertido. Todo dentro del bot.",
    cta_h2: "Pregunta a las runas ahora",
    cta_p: "El bot te espera junto al pozo de Urd. El primer consejo es gratis — hoy.",
    cta_btn: "Abrir @my_runic_oracle_bot",
    cta_note: "Funciona en Telegram en todos los dispositivos. Las tiradas se pagan solo con Telegram Stars.",
    footer_tag: "Oráculo Rúnico — runas del Futhark Antiguo en Telegram.",
    footer_top: "Arriba",
    footer_copy: "Oráculo Rúnico. Hecho con respeto por la tradición nórdica."
  },

  de: {
    logo: "Orakel",
    nav_about: "Über", nav_free: "Kostenlos", nav_spreads: "Legungen",
    nav_wyrd: "Wyrd-Code", nav_talismans: "Talismane", nav_open: "Öffnen",
    hero_eyebrow: "TELEGRAM-BOT",
    hero_title1: "Runen-", hero_title2: "Orakel",
    hero_sub: "Alte Runen des Elder Futhark beantworten deine Fragen durch die Weisheit der Nornen. Sofort, schön und kostenlos — jeden Tag.",
    hero_cta: "Bot öffnen", hero_cta2: "Was bekomme ich kostenlos?",
    stat1: "Elder-Futhark-Runen", stat2: "sakrale Legungen", stat3: "kostenloser Start",
    about_eyebrow: "ÜBER DEN BOT",
    about_h2: "Keine Wahrsagemaschine, sondern eine lebendige Kraft",
    about_p: "Runen-Orakel ist ein Telegram-Bot, der dich in die nordische Tradition eintaucht: du stehst am Brunnen Urd unter den Zweigen von Yggdrasil und stellst den Runen deine Frage. Ohne Klischees und 'magisches Wasser' — nur Deutungen, Rat und heilige Formeln.",
    f1_t: "Kanonische Bedeutungen", f1_d: "24 Elder-Futhark-Runen mit authentischen Deutungen, Elementen und Schutzgottheiten.",
    f2_t: "Schöne Karten", f2_d: "Jede Rune ist eine gestaltete Karte. Umgekehrte Runen werden physisch auf dem Kopf angezeigt.",
    f3_t: "8 Sprachen", f3_d: "Russisch, Englisch, Spanisch, Deutsch, Schwedisch, Portugiesisch, Japanisch und Chinesisch.",
    free_eyebrow: "KOSTENLOS JEDEN TAG",
    free_h2: "Tägliche Gaben der Nornen",
    free_sub: "Komm jeden Morgen — der Tagesrat und das Ja/Nein-Orakel sind immer kostenlos.",
    free1_t: "Runenrat",
    free1_d: "Die Karte des Tages — ein heiliger Rat alle 24 Stunden. Was heute zählt, worauf du dich konzentrieren solltest, welche Kraft du wecken sollst.",
    free1_l1: "Einmal pro Kalendertag", free1_l2: "Setzt um Mitternacht zurück (UTC+3)", free1_l3: "Eine symbolische Runenkarte",
    free2_t: "Ja / Nein-Orakel",
    free2_d: "Eine schnelle ehrliche Antwort. Kanonische Bewertung: aufrechte Runen — ja, umgekehrte — nein, symmetrische — ihrer heiligen Natur nach.",
    free2_l1: "2 Fragen pro Tag", free2_l2: "Zeigt verbleibende Fragen", free2_l3: "Mitternacht UTC+3 setzt das Limit zurück",
    sp_eyebrow: "LEGUNGEN GEGEN STERNE",
    sp_h2: "Sakrale Legungen des Schicksals",
    sp_sub: "Tiefe Legungen werden für Telegram Stars freigeschaltet — die integrierte Währung von Telegram. Keine Karten, keine externen Zahlungen.",
    s1_t: "Die drei Nornen", s1_d: "Vergangenheit, Gegenwart, Zukunft — Schicksalsfäden von Urd, Verdandi und Skuld.",
    s2_t: "Knoten der Liebe", s2_d: "Deine Erwartungen, Gefühle des Partners, verborgene Herausforderungen und Ausgang.",
    s3_t: "Goldener Fluss", s3_d: "Finanzen und Beruf: Ressourcen, Lecks, der Durchbruchspunkt und das Ergebnis.",
    s4_t: "Nordisches Kreuz", s4_d: "Kern, Hindernis, Fundament, göttlicher Rat und Ausgang.",
    s5_t: "Neun Welten von Yggdrasil", s5_d: "Ein großes Audit aller 9 Lebenssphären: Geist, Gesundheit, Karma, Geld, Liebe.",
    s6_t: "Rad des Jahres", s6_d: "Heilige 12-Monats-Prognose — Monat für Monat.",
    wy_eyebrow: "WYRD-GEBURTSCODE",
    wy_h2: "Triade der Nornen nach Geburtsdatum",
    wy_p: "Dein persönlicher Runencode — wie eine Geburtskarte:",
    wy_l1_t: "Ursprungsrune", wy_l1_d: "Ahnengabe und angeborene Stärke",
    wy_l2_t: "Sonnensaal", wy_l2_d: "Schutzrune deiner Geburtssaison",
    wy_l3_t: "Gipfelrune", wy_l3_d: "spirituelles Schicksal nach Datumsnumerologie",
    wy_note: "Die erste Berechnung ist zu 100% dauerhaft kostenlos. Wiederholungen (für Freunde, Partner) — 50 ⭐ oder 1 Bonuslegung.",
    wy_caption: "Beispiel-Triade · Fehu · Sowilo · Othala",
    ta_eyebrow: "TALISMANE",
    ta_h2: "Sakrale Runenskripte",
    ta_sub: "Geweihte Formeln des Elder Futhark mit Beschwörungen (Visas) und Aktivierungsritualen. Der erste Talisman ist kostenlos.",
    t1_t: "Goldener Fluss", t1_d: "Reichtum & Fülle",
    t2_t: "Walkürenschild", t2_d: "Schutz & Unantastbarkeit",
    t3_t: "Knoten der Liebe", t3_d: "Harmonie & Vereinigung",
    t4_t: "Öffnung der Wege", t4_d: "Durchbruch & Sieg",
    t5_t: "Lebensbaum", t5_d: "Heilung & Vitalität",
    ref_h2: "Lade einen Freund ein — erhalte eine Legung als Geschenk",
    ref_p: "Für jeden Freund, der den Bot über deinen Link startet, erhältst du",
    ref_p2: "+1 kostenlose volle Legung",
    ref_p3: "Der Link befindet sich im Bot.",
    nav_history: "Geschichte",
    hist_eyebrow: "DIE GESCHICHTE DER RUNEN",
    hist_h2: "Alte Magie des Nordens",
    hist_sub: "Runen sind nicht nur ein altes Alphabet. Sie sind magische Symbole, die den Menschen seit Jahrtausenden zum Schreiben, Wahrsagen und für spirituelle Praxis dienten.",
    hist_origin_t: "Ursprung",
    hist_origin_d: "Runen des Elder Futhark erschienen in Skandinavien und germanischen Ländern etwa im 2. Jahrhundert n. Chr. Der Legende nach hing der Gott Odin neun Tage und Nächte am Weltbaum Yggdrasil, von seinem eigenen Speer durchbohrt, um das Wissen der Runen zu erlangen. Runen wurden in Stein, Holz und Metall geritzt: Amulette, Inschriften auf Waffen und Heiligtümern sowie Werkzeuge der Weissagung. Jedes Symbol ist zugleich Buchstabe, Silbe und ein ganzes Weltbild.",
    hist_impact_t: "Wirkung auf den Menschen",
    hist_impact_d: "Die Arbeit mit Runen ist eine Praxis der Konzentration. Das Symbol hilft, Aufmerksamkeit zu bündeln, eine Absicht zu setzen und die Situation von außen zu sehen. Viele spüren die beruhigende Wirkung der Meditation über einer Rune: das Bild «erwacht», schwingt mit dem inneren Zustand und deutet einen Weg an. Runen sagen kein Schicksal voraus — sie spiegeln die Energie des Augenblicks und helfen, bewusst zu handeln.",
    bk_eyebrow: "BUCH DER RUNEN",
    bk_h2: "Enzyklopädie der 24 Runen",
    bk_p: "Ein interaktives Buch mit Paginierung: Symbol, Name, Element, Gottheit, heilige Bedeutung, Rat und umgekehrte Bedeutung. Alles im Bot.",
    cta_h2: "Frag die Runen jetzt",
    cta_p: "Der Bot wartet am Brunnen Urd auf dich. Der erste Rat ist kostenlos — heute.",
    cta_btn: "@my_runic_oracle_bot öffnen",
    cta_note: "Funktioniert in Telegram auf allen Geräten. Legungen werden nur mit Telegram Stars bezahlt.",
    footer_tag: "Runen-Orakel — Elder-Futhark-Runen in Telegram.",
    footer_top: "Nach oben",
    footer_copy: "Runen-Orakel. Mit Respekt für die nordische Tradition geschaffen."
  },

  sv: {
    logo: "Orakel",
    nav_about: "Om", nav_free: "Gratis", nav_spreads: "Utlägg",
    nav_wyrd: "Wyrd-kod", nav_talismans: "Talismaner", nav_open: "Öppna",
    hero_eyebrow: "TELEGRAM-BOT",
    hero_title1: "Run-", hero_title2: "Orakel",
    hero_sub: "Forntida runor från Elder Futhark svarar på dina frågor genom nornornas visdom. Direkt, vackert och gratis — varje dag.",
    hero_cta: "Öppna boten", hero_cta2: "Vad får jag gratis?",
    stat1: "Elder Futhark-runor", stat2: "sakrala utlägg", stat3: "gratis start",
    about_eyebrow: "OM BOTEN",
    about_h2: "Inte en spåmaskin, utan en levande kraft",
    about_p: "Run-Oraklet är en Telegram-bot som fördjupar dig i den nordiska traditionen: du står vid Urdkällan under Yggdrasils grenar och ställer din fråga till runorna. Utan klichéer och 'magiskt vatten' — endast tolkningar, råd och heliga formler.",
    f1_t: "Kanoniska betydelser", f1_d: "24 Elder Futhark-runor med autentiska tolkningar, element och skyddsgudomar.",
    f2_t: "Vackra kort", f2_d: "Varje runa är ett designat kort. Omvända runor visas fysiskt upp och ner.",
    f3_t: "8 språk", f3_d: "Ryska, engelska, spanska, tyska, svenska, portugisiska, japanska och kinesiska.",
    free_eyebrow: "GRATIS VARJE DAG",
    free_h2: "Nornornas dagliga gåvor",
    free_sub: "Kom varje morgon — Dagens råd och Ja/Nej-oraklet är alltid gratis.",
    free1_t: "Runråd",
    free1_d: "Dagens kort — ett heligt råd var 24:e timme. Vad som är viktigt idag, var du ska fokusera, vilken kraft du ska väcka.",
    free1_l1: "En gång per kalenderdag", free1_l2: "Återställs vid midnatt (UTC+3)", free1_l3: "Ett symboliskt runkort",
    free2_t: "Ja / Nej-orakel",
    free2_d: "Ett snabbt ärligt svar. Kanonisk bedömning: upprätta runor — ja, omvända — nej, symmetriska — enligt sin heliga natur.",
    free2_l1: "2 frågor per dag", free2_l2: "Visar återstående frågor", free2_l3: "Midnatt UTC+3 återställer gränsen",
    sp_eyebrow: "UTLÄGG FÖR STJÄRNOR",
    sp_h2: "Ödets sakrala utlägg",
    sp_sub: "Djupa utlägg låses upp med Telegram Stars — Telegrams inbyggda valuta. Inga kort, inga externa betalningar.",
    s1_t: "De tre nornorna", s1_d: "Dåtid, nutid, framtid — ödesöden från Urd, Verdandi och Skuld.",
    s2_t: "Kärlekens knut", s2_d: "Dina förväntningar, partnerns känslor, dolda utmaningar och utgång.",
    s3_t: "Gyllene flöde", s3_d: "Ekonomi och karriär: resurser, läckor, genombrottspunkten och resultatet.",
    s4_t: "Nordiskt kors", s4_d: "Kärna, hinder, grund, gudomligt råd och utgång.",
    s5_t: "Nio världar av Yggdrasil", s5_d: "En stor revision av alla 9 livssfärer: ande, hälsa, karma, pengar, kärlek.",
    s6_t: "Årets hjul", s6_d: "Helig 12-månadersprognos — månad för månad.",
    wy_eyebrow: "WYRD-FÖDELSEKOD",
    wy_h2: "Nornornas triad efter födelsedatum",
    wy_p: "Din personliga runkod — som ett födelsehoroskop:",
    wy_l1_t: "Ursprungsrunan", wy_l1_d: "förfäders gåva och medfödd styrka",
    wy_l2_t: "Solens sal", wy_l2_d: "skyddsruna för din födelsesäsong",
    wy_l3_t: "Topprunan", wy_l3_d: "andligt öde enligt datumets numerologi",
    wy_note: "Första beräkningen är 100% gratis för alltid. Upprepningar (för vänner, partner) — 50 ⭐ eller 1 bonusutlägg.",
    wy_caption: "Exempel på triad · Fehu · Sowilo · Othala",
    ta_eyebrow: "TALISMANER",
    ta_h2: "Sakrala runskript",
    ta_sub: "Vigda formler från Elder Futhark med besvärjelser (visor) och aktiveringsritualer. Den första talismanen är gratis.",
    t1_t: "Gyllene flöde", t1_d: "Rikedom & överflöd",
    t2_t: "Valkyriasköld", t2_d: "Skydd & okränkbarhet",
    t3_t: "Kärlekens knut", t3_d: "Harmoni & förening",
    t4_t: "Vägarnas öppnande", t4_d: "Genombrott & seger",
    t5_t: "Livets träd", t5_d: "Läkning & vitalitet",
    ref_h2: "Bjud in en vän — få ett utlägg i gåva",
    ref_p: "För varje vän som startar boten via din länk får du",
    ref_p2: "+1 gratis fullt utlägg",
    ref_p3: "Länken finns inne i boten.",
    nav_history: "Historia",
    hist_eyebrow: "RUNORNAS HISTORIA",
    hist_h2: "Nordens uråldriga magi",
    hist_sub: "Runor är inte bara ett gammalt alfabet. De är magiska symboler som i årtusenden tjänat människor för skrift, spådom och andlig praktik.",
    hist_origin_t: "Ursprung",
    hist_origin_d: "Elder Futhark-runor uppstod i Skandinavien och germaniska länder omkring 200-talet e.Kr. Enligt legenden hängde guden Oden i nio dagar och nätter i världsträdet Yggdrasil, genomborrad av sitt eget spjut, för att vinna kunskapen om runorna. Runor ristades i sten, trä och metall: de var amuletter, inskrifter på vapen och helgedomar samt verktyg för spådom. Varje symbol är på en gång en bokstav, en stavelse och en hel världsbild.",
    hist_impact_t: "Inverkan på människan",
    hist_impact_d: "Att arbeta med runor är en koncentrationsövning. Symbolen hjälper att samla uppmärksamheten, sätta en avsikt och se situationen utifrån. Många upplever lugnet i meditation över en runa: bilden «vaknar», resonerar med det inre tillståndet och antyder en väg. Runor förutsäger inget öde i förväg — de speglar ögonblickets energi och hjälper dig välja ett medvetet agerande.",
    bk_eyebrow: "RUNORNAS BOK",
    bk_h2: "Encyklopedi över 24 runor",
    bk_p: "En interaktiv bok med paginering: symbol, namn, element, gudom, helig betydelse, råd och omvänd betydelse. Allt inne i boten.",
    cta_h2: "Fråga runorna just nu",
    cta_p: "Boten väntar på dig vid Urdkällan. Första rådet är gratis — idag.",
    cta_btn: "Öppna @my_runic_oracle_bot",
    cta_note: "Fungerar i Telegram på alla enheter. Utlägg betalas endast med Telegram Stars.",
    footer_tag: "Run-Oraklet — Elder Futhark-runor i Telegram.",
    footer_top: "Upp",
    footer_copy: "Run-Oraklet. Skapat med respekt för den nordiska traditionen."
  },

  pt: {
    logo: "Oráculo",
    nav_about: "Sobre", nav_free: "Grátis", nav_spreads: "Tiragens",
    nav_wyrd: "Código Wyrd", nav_talismans: "Talismãs", nav_open: "Abrir",
    hero_eyebrow: "BOT DO TELEGRAM",
    hero_title1: "Rúnico", hero_title2: "Oráculo",
    hero_sub: "As runas do Futhark Antigo respondem às suas perguntas através da sabedoria das Nornas. Instantaneamente, lindamente e grátis — todos os dias.",
    hero_cta: "Abrir o bot", hero_cta2: "O que recebo grátis?",
    stat1: "runas do Futhark", stat2: "tiragens sagradas", stat3: "início grátis",
    about_eyebrow: "SOBRE O BOT",
    about_h2: "Não uma máquina de adivinhação, mas uma força viva",
    about_p: "Oráculo Rúnico é um bot de Telegram que o mergulha na tradição nórdica: você está junto ao poço de Urd, sob os galhos de Yggdrasil, e faz sua pergunta às runas. Sem clichês e 'água mágica' — apenas interpretações, conselhos e fórmulas sagradas.",
    f1_t: "Significados canônicos", f1_d: "24 runas do Futhark Antigo com interpretações autênticas, elementos e divindades protetoras.",
    f2_t: "Cartões bonitos", f2_d: "Cada runa é um cartão desenhado. Runas invertidas são mostradas fisicamente de cabeça para baixo.",
    f3_t: "8 idiomas", f3_d: "Russo, inglês, espanhol, alemão, sueco, português, japonês e chinês.",
    free_eyebrow: "GRÁTIS TODOS OS DIAS",
    free_h2: "Presentes diários das Nornas",
    free_sub: "Venha toda manhã — o Conselho do Dia e o Oráculo Sim/Não são sempre grátis.",
    free1_t: "Conselho da Runa",
    free1_d: "A carta do dia — um conselho sagrado a cada 24 horas. O que importa hoje, onde focar, que força despertar.",
    free1_l1: "Uma vez por dia calendário", free1_l2: "Reinicia à meia-noite (UTC+3)", free1_l3: "Um cartão simbólico de runa",
    free2_t: "Oráculo Sim / Não",
    free2_d: "Uma resposta rápida e honesta. Avaliação canônica: runas diretas — sim, invertidas — não, simétricas — pela natureza sagrada.",
    free2_l1: "2 perguntas por dia", free2_l2: "Mostra perguntas restantes", free2_l3: "Meia-noite UTC+3 reinicia o limite",
    sp_eyebrow: "TIRAGENS POR ESTRELAS",
    sp_h2: "Tiragens sagradas do destino",
    sp_sub: "Tiragens profundas são desbloqueadas com Telegram Stars — a moeda integrada do Telegram. Sem cartões, sem pagamentos externos.",
    s1_t: "As Três Nornas", s1_d: "Passado, presente, futuro — fios do destino de Urd, Verdandi e Skuld.",
    s2_t: "Nó do Amor", s2_d: "Suas expectativas, sentimentos do parceiro, desafios ocultos e o resultado.",
    s3_t: "Fluxo Dourado", s3_d: "Finanças e carreira: recursos, vazamentos, o ponto de avanço e o resultado.",
    s4_t: "Cruz Nórdica", s4_d: "Essência, obstáculo, base, conselho divino e desfecho.",
    s5_t: "Nove Mundos de Yggdrasil", s5_d: "Uma auditoria grandiosa de todas as 9 esferas: espírito, saúde, karma, dinheiro, amor.",
    s6_t: "Roda do Ano", s6_d: "Prognóstico sagrado de 12 meses — mês a mês.",
    wy_eyebrow: "CÓDIGO WYRD",
    wy_h2: "Tríada de Nornas por data de nascimento",
    wy_p: "Seu código rúnico pessoal — como um mapa natal:",
    wy_l1_t: "Runa de Origem", wy_l1_d: "dom ancestral e força inata",
    wy_l2_t: "Salão Solar", wy_l2_d: "runa protetora da estação do nascimento",
    wy_l3_t: "Runa do Pico", wy_l3_d: "destino espiritual pela numerologia da data",
    wy_note: "O primeiro cálculo é 100% grátis para sempre. Recalcular (para amigos, parceiros) — 50 ⭐ ou 1 tiragem bônus.",
    wy_caption: "Exemplo de tríada · Fehu · Sowilo · Othala",
    ta_eyebrow: "TALISMÃS",
    ta_h2: "Runescritos sagrados",
    ta_sub: "Fórmulas consagradas do Futhark Antigo com invocações (visas) e rituais de ativação. O primeiro talismã é grátis.",
    t1_t: "Fluxo Dourado", t1_d: "Riqueza & abundância",
    t2_t: "Escudo da Valquíria", t2_d: "Proteção & inviolabilidade",
    t3_t: "Nó do Amor", t3_d: "Harmonia & união",
    t4_t: "Abertura de Caminhos", t4_d: "Avanço & vitória",
    t5_t: "Árvore da Vida", t5_d: "Cura & vitalidade",
    ref_h2: "Convide um amigo — receba uma tiragem de presente",
    ref_p: "Por cada amigo que iniciar o bot pelo seu link, você recebe",
    ref_p2: "+1 tiragem completa grátis",
    ref_p3: "O link está dentro do bot.",
    nav_history: "História",
    hist_eyebrow: "A HISTÓRIA DAS RUNAS",
    hist_h2: "Magia antiga do Norte",
    hist_sub: "As runas não são apenas um alfabeto antigo. São símbolos mágicos que, por milênios, serviram às pessoas para escrita, adivinhação e prática espiritual.",
    hist_origin_t: "Origens",
    hist_origin_d: "As runas do Futhark Antigo surgiram na Escandinávia e em terras germânicas por volta do século II d.C. Segundo a lenda, o deus Odin ficou pendurado nove dias e noites na árvore do mundo Yggdrasil, transpassado pela própria lança, para obter o conhecimento das runas. As runas eram gravadas em pedra, madeira e metal: eram amuletos, inscrições em armas e santuários e ferramentas de adivinhação. Cada símbolo é ao mesmo tempo uma letra, uma sílaba e toda uma imagem do mundo.",
    hist_impact_t: "Efeito sobre a pessoa",
    hist_impact_d: "Trabalhar com runas é uma prática de concentração. O símbolo ajuda a reunir a atenção, definir uma intenção e ver a situação de fora. Muitos notam o efeito calmante de meditar sobre uma runa: a imagem «ganha vida», ressoa com o estado interno e sugere um caminho. As runas não preveem o destino com antecedência — refletem a energia do momento e ajudam a escolher uma ação consciente.",
    bk_eyebrow: "LIVRO DAS RUNAS",
    bk_h2: "Enciclopédia de 24 runas",
    bk_p: "Um livro interativo com paginação: símbolo, nome, elemento, divindade, significado sagrado, conselho e significado invertido. Tudo dentro do bot.",
    cta_h2: "Pergunte às runas agora",
    cta_p: "O bot espera por você junto ao poço de Urd. O primeiro conselho é grátis — hoje.",
    cta_btn: "Abrir @my_runic_oracle_bot",
    cta_note: "Funciona no Telegram em todos os dispositivos. Tiragens são pagas apenas com Telegram Stars.",
    footer_tag: "Oráculo Rúnico — runas do Futhark Antigo no Telegram.",
    footer_top: "Topo",
    footer_copy: "Oráculo Rúnico. Feito com respeito pela tradição nórdica."
  },

  ja: {
    logo: "オラクル",
    nav_about: "ボットについて", nav_free: "無料", nav_spreads: "スプレッド",
    nav_wyrd: "運命コード", nav_talismans: "タリスマン", nav_open: "開く",
    hero_eyebrow: "TELEGRAM ボット",
    hero_title1: "ルーン", hero_title2: "オラクル",
    hero_sub: "エルダー・フサルクの古代ルーンが、ノルンの叡智を通してあなたの問いに答えます。即座に、美しく、毎日無料で。",
    hero_cta: "ボットを開く", hero_cta2: "無料で何がもらえる？",
    stat1: "フサルクのルーン", stat2: "神聖なスプレッド", stat3: "無料で開始",
    about_eyebrow: "ボットについて",
    about_h2: "占いマシンではなく、生きた力",
    about_p: "ルーン・オラクルは、北欧の伝統に浸る Telegram ボットです。ウルドの泉のほとり、ユグドラシルの枝の下であなたはルーンに問いかけます。決まり文句も「魔法の水」もなく、ただ解釈、助言、神聖な公式だけ。",
    f1_t: "正統な意味", f1_d: "北欧の伝統に基づく、24のエルダー・フサルク・ルーンと本物の解釈、元素、守護神。",
    f2_t: "美しいカード", f2_d: "各ルーンはデザインされたカード。逆位置のルーンは物理的に上下逆で表示されます。",
    f3_t: "8言語", f3_d: "ロシア語、英語、スペイン語、ドイツ語、スウェーデン語、ポルトガル語、日本語、中国語。",
    free_eyebrow: "毎日無料",
    free_h2: "ノルンの日々の贈り物",
    free_sub: "毎朝どうぞ。今日の助言とイエス/ノー・オラクルは常に無料です。",
    free1_t: "ルーンの助言",
    free1_d: "今日のカード — 24時間ごとに1つの神聖な助言。今日大切なこと、集中すべきこと、目覚めさせるべき力。",
    free1_l1: "暦日に1回", free1_l2: "真夜中（UTC+3）にリセット", free1_l3: "象徴的なルーンカード",
    free2_t: "イエス / ノー・オラクル",
    free2_d: "迅速で誠実な答え。正統な評価：正位置は「はい」、逆位置は「いいえ」、対称ルーンは神聖な本質による。",
    free2_l1: "1日2問", free2_l2: "残り質問数を表示", free2_l3: "UTC+3の真夜中にリセット",
    sp_eyebrow: "スターで開くスプレッド",
    sp_h2: "運命の神聖なスプレッド",
    sp_sub: "深いスプレッドはTelegramの内蔵通貨「Telegram Stars」で解放されます。カードも外部決済も不要。",
    s1_t: "三人のノルン", s1_d: "過去・現在・未来 — ウルド、ヴェルザンディ、スクルドの運命の糸。",
    s2_t: "愛の結び目", s2_d: "あなたの期待、相手の感情、隠れた試練、そして結果。",
    s3_t: "黄金の流れ", s3_d: "経済と仕事：資源、漏れ、突破口、結果。",
    s4_t: "北欧十字", s4_d: "本質、障害、基盤、神の助言、結末。",
    s5_t: "ユグドラシルの九つの世界", s5_d: "精神、健康、カルマ、金、愛の9領域すべての大監査。",
    s6_t: "年の輪", s6_d: "12ヶ月の神聖な予言 — 月ごとの案内。",
    wy_eyebrow: "運命の生誕コード",
    wy_h2: "誕生日によるノルンの三つ組",
    wy_p: "あなただけのルーンコード — 出生図のように：",
    wy_l1_t: "起源のルーン", wy_l1_d: "祖先の贈り物と生来の力",
    wy_l2_t: "太陽の間", wy_l2_d: "誕生季節の守護ルーン",
    wy_l3_t: "頂点のルーン", wy_l3_d: "日付数秘術による精神的な運命",
    wy_note: "最初の計算は永久に100%無料。再計算（友人・パートナーのため）— 50 ⭐ またはボーナススプレッド1回。",
    wy_caption: "三つ組の例 · フェフ · ソーウィロ · オザラ",
    ta_eyebrow: "タリスマン",
    ta_h2: "神聖なルーンスクリプト",
    ta_sub: "エルダー・フサルクの奉献された公式と、詠唱（ヴィーサ）と活性化の儀式。最初のタリスマンは無料。",
    t1_t: "黄金の流れ", t1_d: "富と豊かさ",
    t2_t: "ワルキューレの盾", t2_d: "保護と不可侵",
    t3_t: "愛の結び目", t3_d: "調和と結合",
    t4_t: "道の開拓", t4_d: "突破口と勝利",
    t5_t: "生命の樹", t5_d: "治癒と活力",
    ref_h2: "友人を招待してスプレッドをプレゼント",
    ref_p: "あなたのリンクからボットを開始した友人ごとに、",
    ref_p2: "+1 無料の本スプレッド",
    ref_p3: "リンクはボット内にあります。",
    nav_history: "歴史",
    hist_eyebrow: "ルーンの歴史",
    hist_h2: "北方の古代魔術",
    hist_sub: "ルーンは単なる古代のアルファベットではありません。何千年もの間、人々に書き言葉・占い・霊的実践として仕えてきた魔法のシンボルです。",
    hist_origin_t: "起源",
    hist_origin_d: "エルダー・フサルクのルーンは、西暦2世紀頃、スカンディナヴィアとゲルマン諸国で生まれました。伝説によれば、神オーディンは世界樹ユグドラシルに自らの槍で貫かれ、九日九晩ぶら下がってルーンの知識を得たといいます。ルーンは石・木・金属に刻まれ、護符、武器や聖所の銘文、占いの道具として使われました。各シンボルは文字であり音節であり、世界の全体像でもあります。",
    hist_impact_t: "人への影響",
    hist_impact_d: "ルーンと向き合うことは集中の修練です。シンボルは注意を集め、意図を定め、状況を外側から見る助けになります。多くの人がルーンへの瞑想に安らぎを見いだします：形象が「目覚め」、内なる状態と共鳴し、道を示すのです。ルーンは宿命を前もって予言するのではなく、瞬間のエネルギーを映し、意識的な選択を後押しします。",
    bk_eyebrow: "ルーンの書",
    bk_h2: "24ルーンの百科事典",
    bk_p: "シンボル、名前、元素、神、神聖な意味、助言、逆位置の意味を収めたインタラクティブな本。すべてボット内に。",
    cta_h2: "今すぐルーンに問いかける",
    cta_p: "ボットはウルドの泉であなたを待っています。最初の助言は今日、無料です。",
    cta_btn: "@my_runic_oracle_bot を開く",
    cta_note: "Telegramで全デバイス対応。スプレッドはTelegram Starsでのみ支払い可能。",
    footer_tag: "ルーン・オラクル — Telegramのエルダー・フサルク・ルーン。",
    footer_top: "上へ",
    footer_copy: "ルーン・オラクル。北欧の伝統への敬意を込めて。"
  },

  zh: {
    logo: "神谕",
    nav_about: "关于", nav_free: "免费", nav_spreads: "牌阵",
    nav_wyrd: "命运代码", nav_talismans: "护符", nav_open: "打开",
    hero_eyebrow: "TELEGRAM 机器人",
    hero_title1: "如尼", hero_title2: "神谕",
    hero_sub: "上古弗萨克如尼符文，通过诺恩三女神的智慧回答你的问题。即时、美丽，而且每天免费。",
    hero_cta: "打开机器人", hero_cta2: "我能免费得到什么？",
    stat1: "弗萨克如尼符文", stat2: "神圣牌阵", stat3: "免费开始",
    about_eyebrow: "关于机器人",
    about_h2: "不是占卜机器，而是活的力量",
    about_p: "如尼神谕是一款 Telegram 机器人，带你沉浸于北欧传统：你站在乌尔德之泉旁、世界树伊格德拉西尔的树荫下，向符文发问。没有陈词滥调和“魔法水”——只有阐释、指引与神圣公式。",
    f1_t: "正统含义", f1_d: "24个上古弗萨克如尼符文，附北欧传统的真实阐释、元素与守护神。",
    f2_t: "精美卡面", f2_d: "每个符文都是一张设计卡片。逆位符文会以物理倒置的方式显示。",
    f3_t: "8种语言", f3_d: "俄语、英语、西班牙语、德语、瑞典语、葡萄牙语、日语和中文。",
    free_eyebrow: "每天免费",
    free_h2: "诺恩女神的每日馈赠",
    free_sub: "每天早晨光临——今日指引与是/否神谕始终免费。",
    free1_t: "如尼指引",
    free1_d: "今日之牌——每24小时一次神圣指引。今天什么重要、该专注什么、该唤醒什么力量。",
    free1_l1: "每个自然日一次", free1_l2: "午夜（UTC+3）重置", free1_l3: "一张象征性符文卡",
    free2_t: "是 / 否神谕",
    free2_d: "快速而诚实的回答。正统评判：正向符文——是，逆位——否，对称符文——依其神圣本质。",
    free2_l1: "每天2个问题", free2_l2: "显示剩余问题数", free2_l3: "UTC+3午夜重置限制",
    sp_eyebrow: "用星星解锁牌阵",
    sp_h2: "命运的神圣牌阵",
    sp_sub: "深层牌阵用 Telegram Stars（Telegram 内置货币）解锁。无需银行卡，无需外部支付。",
    s1_t: "三位诺恩", s1_d: "过去、现在、未来——来自乌尔德、维尔丹蒂、斯库尔德命运之线。",
    s2_t: "爱之结", s2_d: "你的期待、对方的情感、隐藏的挑战与结局。",
    s3_t: "金色之流", s3_d: "财务与事业：资源、漏洞、突破点与结果。",
    s4_t: "北欧十字", s4_d: "本质、障碍、根基、神谕与结局。",
    s5_t: "伊格德拉西尔九界", s5_d: "对生命九个领域的宏大审计：精神、健康、业力、金钱、爱。",
    s6_t: "年轮", s6_d: "12个月的神圣预言——逐月指南。",
    wy_eyebrow: "命运出生码",
    wy_h2: "按出生日期的诺恩三位组",
    wy_p: "你的个人如尼代码——如同出生星图：",
    wy_l1_t: "起源符文", wy_l1_d: "祖先的馈赠与天生之力",
    wy_l2_t: "太阳殿堂", wy_l2_d: "出生季节的守护符文",
    wy_l3_t: "巅峰符文", wy_l3_d: "按日期数秘学的精神命运",
    wy_note: "首次计算永久100%免费。再次计算（为朋友、伴侣）—— 50 ⭐ 或 1 次奖励牌阵。",
    wy_caption: "三位组示例 · 费胡 · 索维洛 · 奥萨拉",
    ta_eyebrow: "护符",
    ta_h2: "神圣如尼刻文",
    ta_sub: "上古弗萨克的奉献公式，附咒语（维萨）与激活仪式。第一个护符免费。",
    t1_t: "金色之流", t1_d: "财富与丰盛",
    t2_t: "瓦尔基里之盾", t2_d: "保护与不可侵犯",
    t3_t: "爱之结", t3_d: "和谐与结合",
    t4_t: "开辟道路", t4_d: "突破与胜利",
    t5_t: "生命之树", t5_d: "疗愈与活力",
    ref_h2: "邀请朋友——获赠牌阵",
    ref_p: "每有朋友通过你的链接启动机器人，你获得",
    ref_p2: "+1 次免费完整牌阵",
    ref_p3: "链接在机器人内部。",
    nav_history: "历史",
    hist_eyebrow: "如尼符文的历史",
    hist_h2: "北方的古老魔法",
    hist_sub: "如尼符文不只是古老的字母表，更是神奇的符号——数千年来服务于人类的书写、占卜与灵性实践。",
    hist_origin_t: "起源",
    hist_origin_d: "上古弗萨克如尼符文约在公元2世纪出现于斯堪的纳维亚与日耳曼地区。相传众神之父奥丁以自身长矛贯穿，在世界树伊格德拉西尔上倒吊九天九夜，才获得如尼符文的知识。符文被刻于石、木与金属之上：作为护符、武器与圣所的铭文，以及占卜工具。每个符号同时是字母、音节，也是完整的世界图景。",
    hist_impact_t: "对人的影响",
    hist_impact_d: "与符文相处是一种专注的修行。符号帮助凝聚注意力、确立意图并从外部观察处境。许多人在对符文的冥想中获得安宁：形象“苏醒”，与内心状态共振，暗示道路。符文并非预先预言命运——它们映照当下的能量，帮助你做出有意识的选择。",
    bk_eyebrow: "如尼之书",
    bk_h2: "24符文百科全书",
    bk_p: "交互式图书，带分页：符号、名称、元素、神明、神圣含义、指引与逆位含义。都在机器人内。",
    cta_h2: "现在就问如尼",
    cta_p: "机器人已在乌尔德之泉旁等你。第一次指引今天免费。",
    cta_btn: "打开 @my_runic_oracle_bot",
    cta_note: "在 Telegram 全设备可用。牌阵仅用 Telegram Stars 支付。",
    footer_tag: "如尼神谕——Telegram 中的上古弗萨克如尼符文。",
    footer_top: "回到顶部",
    footer_copy: "如尼神谕。怀着对北欧传统的敬意而作。"
  }
};

/* ---------------- имена рун (ru/en; остальные берут en) ---------------- */
const RUNE_NAMES = {
  ru: {
    fehu: "Феху", uruz: "Уруз", thurisaz: "Турисаз", ansuz: "Ансуз",
    raidho: "Райдо", kenaz: "Кеназ", gebo: "Гебо", wunjo: "Вуньо",
    hagalaz: "Хагалаз", nauthiz: "Наутиз", isa: "Иса", jera: "Йера",
    eihwaz: "Эйваз", perthro: "Перт", algiz: "Альгиз", sowilo: "Соуло",
    tiwaz: "Тейваз", berkana: "Беркана", ehwaz: "Эваз", mannaz: "Манназ",
    laguz: "Лагуз", ingwaz: "Ингваз", dagaz: "Дагаз", othala: "Одал"
  },
  en: {
    fehu: "Fehu", uruz: "Uruz", thurisaz: "Thurisaz", ansuz: "Ansuz",
    raidho: "Raidho", kenaz: "Kenaz", gebo: "Gebo", wunjo: "Wunjo",
    hagalaz: "Hagalaz", nauthiz: "Nauthiz", isa: "Isa", jera: "Jera",
    eihwaz: "Eihwaz", perthro: "Perthro", algiz: "Algiz", sowilo: "Sowilo",
    tiwaz: "Tiwaz", berkana: "Berkana", ehwaz: "Ehwaz", mannaz: "Mannaz",
    laguz: "Laguz", ingwaz: "Ingwaz", dagaz: "Dagaz", othala: "Othala"
  }
};

const RUNES = [
  { id: "fehu", sym: "ᚠ" }, { id: "uruz", sym: "ᚢ" }, { id: "thurisaz", sym: "ᚦ" },
  { id: "ansuz", sym: "ᚨ" }, { id: "raidho", sym: "ᚱ" }, { id: "kenaz", sym: "ᚲ" },
  { id: "gebo", sym: "ᚷ" }, { id: "wunjo", sym: "ᚹ" }, { id: "hagalaz", sym: "ᚺ" },
  { id: "nauthiz", sym: "ᚾ" }, { id: "isa", sym: "ᛁ" }, { id: "jera", sym: "ᛃ" },
  { id: "eihwaz", sym: "ᛇ" }, { id: "perthro", sym: "ᛈ" }, { id: "algiz", sym: "ᛉ" },
  { id: "sowilo", sym: "ᛋ" }, { id: "tiwaz", sym: "ᛏ" }, { id: "berkana", sym: "ᛒ" },
  { id: "ehwaz", sym: "ᛖ" }, { id: "mannaz", sym: "ᛗ" }, { id: "laguz", sym: "ᛚ" },
  { id: "ingwaz", sym: "ᛜ" }, { id: "dagaz", sym: "ᛞ" }, { id: "othala", sym: "ᛟ" }
];

/* ---------------- краткие описания рун (значение) ---------------- */
const RUNE_DESC = {
  ru: {
    fehu: "Священное изобилие, плоды честного труда, накопленная сила, благословение новых начинаний.",
    uruz: "Первозданная дикая мощь тура, несокрушимое здоровье, физическая стойкость, прорыв сквозь преграды.",
    thurisaz: "Врата преображения, сокрушительный удар молота Мьёльнир, защита от зла, разрушение иллюзий.",
    ansuz: "Шепот Одина, божественное озарение, дар убеждения, пророческие знаки и мудрость предков.",
    raidho: "Путь судьбы, движение в согласии с миропорядком, верная дорога, духовное странствие.",
    kenaz: "Свет факела во тьме, озарение разума, кузнечное мастерство, чистая страсть, прозрение.",
    gebo: "Священный дар, нерушимый союз, равноценный обмен энергией, единство свободных душ.",
    wunjo: "Радость победы, душевный покой, братство клана, гармония и исполнение надежд.",
    hagalaz: "Град судьбы, очищающая буря, внезапный крах отжившего, испытание на крепость духа.",
    nauthiz: "Священная нужда, школа терпения, трение, рождающее огонь духа, закалка воли.",
    isa: "Лед Нифльхейма, великая пауза, хрустальный покой, сохранение семени под снегом.",
    jera: "Золотой урожай, торжество циклов природы, заслуженная награда за терпение и долгий труд.",
    eihwaz: "Мировое Древо Иггдрасиль, несокрушимый тис, связь миров, трансформация сквозь посвящение.",
    perthro: "Чаша жребия, тайные знания, глубинная интуиция, мистическое озарение, счастливый поворот судьбы.",
    algiz: "Щит Валькирии, божественное покровительство, чуткий слух стража, неприкосновенность духа.",
    sowilo: "Солнце Асгарда, безусловная победа, исцеление, ослепительная ясность и триумф света над тьмой.",
    tiwaz: "Копье Тюра, непоколебимая честь, готовность к благородной жертве ради победы, вождь и воин правды.",
    berkana: "Священная береза, мягкое исцеление, рождение новой жизни или замысла, материнская забота богинь.",
    ehwaz: "Верный конь Слейпнир, священный союз равных, стремительное и согласованное движение к цели.",
    mannaz: "Человек мыслящий, истинное «Я», самопознание, гармония разума и духа, поддержка общины.",
    laguz: "Живая вода потока, глубинная интуиция, пророческие сны, гибкость и следование течению судьбы.",
    ingwaz: "Золотое зерно в пашне, созревание великого замысла, триумфальное завершение этапа, покой силы.",
    dagaz: "Великий рассвет, мгновенный квантовый скачок сознания, рассеивание ночной мглы, прорыв.",
    othala: "Родовая твердыня, священный чертог, мудрость предков, защита крови и неприкосновенная собственность."
  },
  en: {
    fehu: "Abundance, vital wealth, earned victory, circulation of sacred energy.",
    uruz: "Raw untamed strength, primal health, physical endurance, breakthrough.",
    thurisaz: "Gateway, Mjölnir's defense, shattering hostile illusions, focused willpower.",
    ansuz: "Divine whisper, poetic inspiration (Óðr), wisdom of Odin, clear discernment.",
    raidho: "The sacred journey, alignment with cosmic order, moral compass, smooth transit.",
    kenaz: "The torch in the cave, clarity, creative genius, passionate mastery, revelation.",
    gebo: "Sacred gift, harmonious pact, divine reciprocity, equality of souls.",
    wunjo: "Triumph, fellowship, peaceful resolution, fulfillment of heart's true longing.",
    hagalaz: "The hail storm, unavoidable disruption, shattering of obsolete patterns.",
    nauthiz: "Constraint as teacher, sacred necessity, endurance that forges diamond will.",
    isa: "Ice, stillness, absolute preservation, deep freeze of outer movement.",
    jera: "The golden harvest, rightful compensation, patience rewarded by natural laws.",
    eihwaz: "The World Tree Yggdrasil, resilience against death, bridge between worlds.",
    perthro: "The cup of destiny, hidden occult knowledge, unexpected turning of the wheel.",
    algiz: "Divine sanctuary, Valkyrie's shield, spiritual radar, inviolable protection.",
    sowilo: "The Sun, absolute victory, solar health, radiating wholeness, undeniable triumph.",
    tiwaz: "Tyr's spear, unflinching integrity, noble sacrifice for victory, righteous leader.",
    berkana: "The sacred birch, gentle healing, gestation of dreams, nurturing feminine force.",
    ehwaz: "The sacred steed, symbiotic alliance, smooth rapid progress, unwavering loyalty.",
    mannaz: "The human collective, self-mastery, clarity of ego, kinship with ancestors.",
    laguz: "The living river, psychic flow, dream wisdom, effortless adaptation.",
    ingwaz: "The golden seed, gestation of greatness, successful closure, concentrated power.",
    dagaz: "Dawn, sudden quantum shift, total transformation, dark night turned to day.",
    othala: "Ancestral stronghold, sacred estate, root wisdom, protection of bloodline."
  }
};

/* ---------------- i18n engine ---------------- */
const LS_KEY = "ro-lang";
window.RUNES = RUNES;
window.RUNE_NAMES = RUNE_NAMES;
window.RUNE_DESC = RUNE_DESC;
const URL_LANG = new URLSearchParams(window.location.search).get("lang");
let currentLang = (URL_LANG && I18N[URL_LANG]) ? URL_LANG : (localStorage.getItem(LS_KEY) || "en");
if (!I18N[currentLang]) currentLang = "en";
if (URL_LANG && I18N[URL_LANG]) {
  try { localStorage.setItem(LS_KEY, URL_LANG); } catch (_) {}
}

function runeName(id, lang) {
  const table = RUNE_NAMES[lang] || RUNE_NAMES.en;
  return table[id] || RUNE_NAMES.en[id] || id;
}

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
  const langCur = document.getElementById("langCurrent");
  if (langCur) langCur.textContent = lang.toUpperCase();
  document.querySelectorAll('a[href^="book.html"], a[href^="index.html"]').forEach(a => {
    const raw = a.getAttribute("href");
    const [base, hash] = raw.split("#");
    const cleanBase = base.split("?")[0];
    a.setAttribute("href", `${cleanBase}?lang=${lang}${hash ? "#" + hash : ""}`);
  });
  renderBook();
  if (typeof updateOracleCardLang === "function") updateOracleCardLang();
}

/* ---------------- книга рун ---------------- */
function renderBook() {
  const grid = document.getElementById("bookGrid");
  if (!grid) return;
  grid.innerHTML = "";
  RUNES.forEach(r => {
    const fig = document.createElement("figure");
    fig.className = "book-item";
    fig.tabIndex = 0;
    const img = document.createElement("img");
    img.src = "assets/cards/" + r.id + ".jpg";
    img.alt = runeName(r.id, "en");
    img.loading = "lazy";
    const cap = document.createElement("figcaption");
    cap.innerHTML = '<span class="book-sym">' + r.sym + '</span> ' + runeName(r.id, currentLang);
    fig.appendChild(img);
    fig.appendChild(cap);

    const desc = (RUNE_DESC[currentLang] || RUNE_DESC.en)[r.id] || RUNE_DESC.en[r.id];
    const name = runeName(r.id, currentLang);
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) {
      fig.addEventListener("click", (e) => {
        e.preventDefault();
        const tip = document.getElementById("runeTip");
        const alreadyOpen = tip && tip.classList.contains("show") && tip.dataset.for === r.id;
        if (alreadyOpen) {
          hideRuneTip();
        } else {
          showRuneTip(fig, r.sym, name, desc, r.id);
        }
      });
      fig.addEventListener("touchstart", () => {}, { passive: true });
    } else {
      fig.addEventListener("mouseenter", () => showRuneTip(fig, r.sym, name, desc, r.id));
      fig.addEventListener("mouseleave", hideRuneTip);
      fig.addEventListener("focus", () => showRuneTip(fig, r.sym, name, desc, r.id));
      fig.addEventListener("blur", hideRuneTip);
    }

    grid.appendChild(fig);
  });
}

const PLAIN_RUNE_SITE = {
  fehu: { ru: "Деньги и ресурсы приходят через активный оборот, а не через накопление.", en: "Money and resources grow through active circulation, not hoarding." },
  uruz: { ru: "Есть запас сил для смелого рывка — берись за самую трудную задачу.", en: "Strong stamina for a bold push — tackle the hardest task." },
  thurisaz: { ru: "Обозначь чёткие границы и прими одно твёрдое решение после паузы.", en: "Set firm boundaries and make one clear decision after pausing." },
  ansuz: { ru: "Ключ к делу — прямой разговор, обучение или вовремя услышанный совет.", en: "Success comes through honest dialogue, learning, or wise advice." },
  raidho: { ru: "Составь график и двигайся по плану шаг за шагом; удачны поездки.", en: "Stick to a clear schedule and step-by-step plan; good for travel." },
  kenaz: { ru: "Придёт ясность в деталях и рабочая идея для технической или творческой задачи.", en: "Clarity in details and insight will unlock the problem." },
  gebo: { ru: "Честное партнёрство 50/50, справедливая сделка и взаимная поддержка.", en: "Fair 50/50 partnership, balanced deal, or mutual support." },
  wunjo: { ru: "Заслуженный результат, согласие в команде или семье — можно выдохнуть.", en: "Earned satisfaction, harmony, and team alignment." },
  hagalaz: { ru: "Резкая встряска сломает то, что и так держалось на честном слове.", en: "Sudden disruption clears fragile things so you can rebuild solidly." },
  nauthiz: { ru: "Жёсткие рамки по деньгам или времени: убери лишнее и делай главное.", en: "Tight limits require discipline: cut extras and focus on essentials." },
  isa: { ru: "Осознанная пауза: сейчас нельзя давить силой, время наблюдать и ждать.", en: "Deliberate pause: stop forcing outcomes and wait for clarity." },
  jera: { ru: "Закономерный итог прошлых месяцев: урожай созрел, продолжай системно.", en: "Earned harvest from past months of steady work." },
  eihwaz: { ru: "Долгая дистанция, где побеждает выдержка и гибкость, а не скорость.", en: "Long-term endurance wins over speed — stay steady." },
  perthro: { ru: "Есть скрытый фактор или элемент случайности — проверь мелкий шрифт.", en: "A hidden variable is in play — check the fine print." },
  algiz: { ru: "Ситуация защищена, но слушай интуицию и проверяй безопасность сделок.", en: "You are protected, but trust your gut and verify safety." },
  sowilo: { ru: "Полная ясность, прилив сил и уверенный успех в делах.", en: "Full clarity, vitality, and clear victory." },
  tiwaz: { ru: "Выбери одну главную цель, держи слово и действуй принципиально.", en: "Pick one top priority, keep your word, and lead with integrity." },
  berkana: { ru: "Спокойный, бережный рост проекта или отношений без давления.", en: "Gentle, organic growth — nurture the process without pressure." },
  ehwaz: { ru: "Быстрый прогресс в паре с надёжным партнёром или командой.", en: "Smooth progress through teamwork, partnership, or relocation." },
  mannaz: { ru: "Посмотри на задачу глазами других людей и попроси совета у опытных.", en: "Seek honest feedback and collaborate with others." },
  laguz: { ru: "Обойди препятствие гибко вместо лобовой атаки; доверяй чутью.", en: "Adapt and flow around obstacles instead of forcing them." },
  ingwaz: { ru: "Заверши старый этап до конца, чтобы открыть дорогу новому масштабу.", en: "Finish the current chapter cleanly before starting the next." },
  dagaz: { ru: "Момент качественного скачка и обновления — смело выходи из старого.", en: "Turning point and breakthrough — step into the new phase." },
  othala: { ru: "Укрепляй базу: дом, капитал, репутацию и проверенные стандарты.", en: "Strengthen your foundation: home, equity, and proven standards." }
};

function showRuneTip(anchor, sym, name, desc, id) {
  const tip = document.getElementById("runeTip");
  if (!tip || !desc) return;
  const dict = EXTRA_I18N[currentLang] || EXTRA_I18N.en;
  const isSym = id && SYMMETRIC_RUNES.has(id);
  const symTag = isSym ? ' <small style="opacity:.75;font-weight:500;">(' + dict.pos_sym + ')</small>' : '';
  const plainObj = id && PLAIN_RUNE_SITE[id];
  const plainTxt = plainObj ? (currentLang === "ru" ? plainObj.ru : plainObj.en) : "";
  const plainHtml = plainTxt ? '<div style="margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,176,102,.2);font-size:.82em;color:#ffb066;">' + plainTxt + '</div>' : '';
  tip.innerHTML = '<span class="tip-name"><span class="tip-sym">' + sym + '</span>' + name + symTag + '</span>' + desc + plainHtml;
  if (id) tip.dataset.for = id;
  tip.classList.add("show");
  const r = anchor.getBoundingClientRect();
  const tw = tip.offsetWidth;
  const th = tip.offsetHeight;
  let left = r.left + r.width / 2 - tw / 2;
  left = Math.max(8, Math.min(left, window.innerWidth - tw - 8));
  let top = r.top - th - 10;
  if (top < 8) top = r.bottom + 10;
  tip.style.left = left + "px";
  tip.style.top = top + "px";
}

function hideRuneTip() {
  const tip = document.getElementById("runeTip");
  if (tip) { tip.classList.remove("show"); delete tip.dataset.for; }
}

document.addEventListener("scroll", () => {
  if (window.matchMedia("(hover: none)").matches) hideRuneTip();
}, { passive: true });

/* ---------------- события ---------------- */
const langDropdown = document.getElementById("langDropdown");
const langTrigger = document.getElementById("langTrigger");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (langTrigger && langDropdown) {
  langTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = langDropdown.classList.toggle("open");
    langTrigger.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", (e) => {
    if (!langDropdown.contains(e.target)) {
      langDropdown.classList.remove("open");
      langTrigger.setAttribute("aria-expanded", "false");
    }
  });
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const lang = btn.getAttribute("data-lang");
    applyLang(lang);
    localStorage.setItem(LS_KEY, lang);
    if (langDropdown) {
      langDropdown.classList.remove("open");
      if (langTrigger) langTrigger.setAttribute("aria-expanded", "false");
    }
  });
});

/* ---------------- интерактивный пробник руны дня ---------------- */
const SYMMETRIC_RUNES = new Set(["gebo", "hagalaz", "isa", "sowilo", "ingwaz", "dagaz", "eihwaz", "jera"]);
const EXTRA_I18N = {
  ru: {
    nav_try: "Руна дня", nav_book: "Книга рун", hero_cta_try: "Попробовать руну",
    demo_eyebrow: "ДЕМО-ПРОБНИК (1 ПОПЫТКА)", demo_h2: "Посмотри, как работает Оракул",
    demo_p: "Это лишь короткий пример оформления карт (доступен 1 раз на сайте). Настоящий ежедневный Совет Руны с глубоким толкованием, учётом стихий и полноценные расклады — только в Telegram-боте.",
    demo_btn: "Вытянуть пробную руну (1 раз)", demo_btn_used: "Пробная руна уже вытянута",
    demo_bot: "Настоящий расклад в Telegram", demo_tap: "Нажми, чтобы открыть пример",
    pos_up: "Прямая", pos_rev: "Перевёрнутая", pos_sym: "Симметричная",
    sp_sub: "Глубокие расклады открываются за Telegram Stars — встроенную валюту Telegram. Нажми на любой расклад, чтобы открыть его сразу в боте.",
    sp_open: "Открыть в Telegram →", ref_btn: "Получить ссылку в боте", bk_read: "Читать полную книгу рун →"
  },
  en: {
    nav_try: "Daily Rune", nav_book: "Rune Book", hero_cta_try: "Try a Rune",
    demo_eyebrow: "DEMO PREVIEW (1 TRY)", demo_h2: "See How the Oracle Works",
    demo_p: "This is just a 1-time visual preview of the cards on the website. Your real daily Rune Advice with deep interpretation and full spreads live in the Telegram bot.",
    demo_btn: "Draw Preview Rune (1 try)", demo_btn_used: "Preview Rune Already Drawn",
    demo_bot: "Full Reading in Telegram", demo_tap: "Tap to reveal preview",
    pos_up: "Upright", pos_rev: "Reversed", pos_sym: "Symmetric",
    sp_sub: "Deep spreads unlock with Telegram Stars — built right into Telegram. Tap any spread to open it directly in the bot.",
    sp_open: "Open in Telegram →", ref_btn: "Get Referral Link in Bot", bk_read: "Read the Full Rune Book →"
  },
  es: {
    nav_try: "Runa del día", nav_book: "Libro de Runas", hero_cta_try: "Probar una runa",
    demo_eyebrow: "VISTA PREVIA (1 INTENTO)", demo_h2: "Mira cómo funciona el Oráculo",
    demo_p: "Esto es solo un ejemplo visual disponible 1 vez en la web. El Consejo Diario real con interpretación profunda y las tiradas completas están en el bot de Telegram.",
    demo_btn: "Sacar runa de prueba (1 vez)", demo_btn_used: "Prueba ya utilizada",
    demo_bot: "Tirada completa en Telegram", demo_tap: "Toca para ver el ejemplo",
    pos_up: "Derecha", pos_rev: "Invertida", pos_sym: "Simétrica",
    sp_sub: "Las tiradas profundas se desbloquean con Telegram Stars. Toca cualquier tirada para abrirla directamente en el bot.",
    sp_open: "Abrir en Telegram →", ref_btn: "Obtener enlace en el bot", bk_read: "Leer el libro completo →"
  },
  de: {
    nav_try: "Tagesrune", nav_book: "Runenbuch", hero_cta_try: "Rune testen",
    demo_eyebrow: "DEMO-VORSCHAU (1 VERSUCH)", demo_h2: "Sieh, wie das Orakel funktioniert",
    demo_p: "Dies ist nur ein einmaliges visuelles Beispiel auf der Website. Der echte tägliche Runenrat mit tiefer Deutung und vollständige Legungen sind nur im Telegram-Bot verfügbar.",
    demo_btn: "Test-Rune ziehen (1×)", demo_btn_used: "Testversuch bereits genutzt",
    demo_bot: "Vollständige Legung in Telegram", demo_tap: "Tippen für Vorschau",
    pos_up: "Aufrecht", pos_rev: "Umgekehrt", pos_sym: "Symmetrisch",
    sp_sub: "Tiefe Legungen werden mit Telegram Stars freigeschaltet. Tippe auf eine Legung, um sie direkt im Bot zu öffnen.",
    sp_open: "In Telegram öffnen →", ref_btn: "Empfehlungslink im Bot holen", bk_read: "Vollständiges Runenbuch lesen →"
  },
  sv: {
    nav_try: "Dagens runa", nav_book: "Runbok", hero_cta_try: "Prova en runa",
    demo_eyebrow: "DEMOFÖRHANDSVISNING (1 FÖRSÖK)", demo_h2: "Se hur Oraklet fungerar",
    demo_p: "Detta är endast ett visuellt smakprov (1 gång på webbplatsen). Ditt riktiga dagliga runråd med djup tolkning och fullständiga läggningar finns i Telegram-boten.",
    demo_btn: "Dra testruna (1 gång)", demo_btn_used: "Testförsöket är använt",
    demo_bot: "Fullständig läggning i Telegram", demo_tap: "Tryck för förhandsvisning",
    pos_up: "Rättvänd", pos_rev: "Omvänd", pos_sym: "Symmetrisk",
    sp_sub: "Djupa läggningar låses upp med Telegram Stars. Tryck på valfri läggning för att öppna den direkt i boten.",
    sp_open: "Öppna i Telegram →", ref_btn: "Hämta inbjudningslänk i boten", bk_read: "Läs hela runboken →"
  },
  pt: {
    nav_try: "Runa do dia", nav_book: "Livro das Runas", hero_cta_try: "Testar uma runa",
    demo_eyebrow: "PRÉVIA DEMO (1 TENTATIVA)", demo_h2: "Veja como o Oráculo funciona",
    demo_p: "Este é apenas um exemplo visual único no site. O Conselho Diário real com interpretação profunda e as tiragens completas estão no bot do Telegram.",
    demo_btn: "Tirar runa de teste (1×)", demo_btn_used: "Prévia já utilizada",
    demo_bot: "Tiragem completa no Telegram", demo_tap: "Toque para ver o exemplo",
    pos_up: "Normal", pos_rev: "Invertida", pos_sym: "Simétrica",
    sp_sub: "Tiragens profundas são desbloqueadas com Telegram Stars. Toque em qualquer tiragem para abrir diretamente no bot.",
    sp_open: "Abrir no Telegram →", ref_btn: "Pegar link no bot", bk_read: "Ler o livro completo →"
  },
  ja: {
    nav_try: "今日のルーン", nav_book: "ルーンの書", hero_cta_try: "ルーンを試す",
    demo_eyebrow: "デモ体験（1回限り）", demo_h2: "オラクルの仕組みを体験",
    demo_p: "こちらはサイト上で1回だけ試せるカード演出のサンプルです。本格的な「今日のルーン」と深い解釈・スプレッドはTelegramボットでご利用いただけます。",
    demo_btn: "お試しルーンを引く（1回）", demo_btn_used: "お試し回数は使用済みです",
    demo_bot: "Telegramで本格鑑定を受ける", demo_tap: "タップしてサンプルを見る",
    pos_up: "正位置", pos_rev: "逆位置", pos_sym: "対称",
    sp_sub: "深いスプレッドはTelegram Starsで解放できます。各スプレッドをタップするとボットで直接開きます。",
    sp_open: "Telegramで開く →", ref_btn: "ボットで紹介リンクを取得", bk_read: "完全版ルーンの書を読む →"
  },
  zh: {
    nav_try: "每日卢恩", nav_book: "卢恩之书", hero_cta_try: "体验抽牌",
    demo_eyebrow: "演示体验（限1次）", demo_h2: "体验神谕卡牌效果",
    demo_p: "这仅是网页上的单次卡牌效果演示。真正的每日卢恩指引、深度解析与完整牌阵均在 Telegram 机器人中进行。",
    demo_btn: "试抽一张（限1次）", demo_btn_used: "演示次数已用完",
    demo_bot: "前往 Telegram 获取完整占卜", demo_tap: "点击查看演示",
    pos_up: "正位", pos_rev: "逆位", pos_sym: "对称",
    sp_sub: "深度牌阵可通过 Telegram Stars 解锁。点击任意牌阵即可直接在机器人中打开。",
    sp_open: "在 Telegram 打开 →", ref_btn: "在机器人获取邀请链接", bk_read: "阅读完整卢恩之书 →"
  }
};
const DEMO_LS_KEY = "runic_oracle_demo_v1";
const TODAY_STR = new Date().toISOString().slice(0, 10);
let drawnRune = RUNES[0];
let drawnReversed = false;
let demoUsed = false;

try {
  const saved = JSON.parse(localStorage.getItem(DEMO_LS_KEY) || "null");
  if (saved && saved.id && saved.date === TODAY_STR) {
    const found = RUNES.find(r => r.id === saved.id);
    if (found) {
      drawnRune = found;
      drawnReversed = Boolean(saved.rev);
      demoUsed = true;
    }
  }
} catch (_) {}

function updateOracleCardLang() {
  const dict = EXTRA_I18N[currentLang] || EXTRA_I18N.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  const btnEl = document.getElementById("drawRuneBtn");
  const btnTextEl = btnEl ? btnEl.querySelector("[data-i18n]") : null;
  if (btnEl && demoUsed) {
    btnEl.disabled = true;
    if (btnTextEl) btnTextEl.textContent = dict.demo_btn_used;
  }
  const symEl = document.getElementById("oracleSym");
  const nameEl = document.getElementById("oracleName");
  const descEl = document.getElementById("oracleDesc");
  const posEl = document.getElementById("oraclePos");
  const imgEl = document.getElementById("oracleCardImg");
  const imgWrap = document.getElementById("oracleImgWrap");
  if (!symEl || !drawnRune) return;
  symEl.textContent = drawnRune.sym;
  nameEl.textContent = runeName(drawnRune.id, currentLang);
  const poetic = (RUNE_DESC[currentLang] || RUNE_DESC.en)[drawnRune.id] || RUNE_DESC.en[drawnRune.id];
  const pObj = PLAIN_RUNE_SITE[drawnRune.id];
  const pTxt = pObj ? (currentLang === "ru" ? pObj.ru : pObj.en) : "";
  descEl.innerHTML = pTxt ? `${poetic}<br><span style="display:inline-block;margin-top:6px;color:#ffb066;font-size:.82rem;">${pTxt}</span>` : poetic;
  if (imgEl) {
    imgEl.src = "assets/cards/" + drawnRune.id + ".jpg";
    imgEl.alt = runeName(drawnRune.id, "en");
  }
  if (imgWrap) imgWrap.classList.toggle("reversed", drawnReversed);
  if (posEl) {
    const isSym = SYMMETRIC_RUNES.has(drawnRune.id);
    posEl.textContent = isSym ? dict.pos_sym : (drawnReversed ? dict.pos_rev : dict.pos_up);
    posEl.classList.toggle("is-rev", !isSym && drawnReversed);
  }
}

function drawRandomRune() {
  const card = document.getElementById("oracleCard");
  if (!card || demoUsed) return;
  drawnRune = RUNES[Math.floor(Math.random() * RUNES.length)];
  drawnReversed = !SYMMETRIC_RUNES.has(drawnRune.id) && Math.random() < 0.28;
  demoUsed = true;
  try {
    localStorage.setItem(DEMO_LS_KEY, JSON.stringify({ id: drawnRune.id, rev: drawnReversed, date: TODAY_STR }));
  } catch (_) {}
  updateOracleCardLang();
  card.classList.add("flipped");
}

const drawBtn = document.getElementById("drawRuneBtn");
const oracleCardEl = document.getElementById("oracleCard");
if (demoUsed && oracleCardEl) {
  oracleCardEl.classList.add("flipped");
}
if (drawBtn) drawBtn.addEventListener("click", drawRandomRune);
if (oracleCardEl) {
  oracleCardEl.addEventListener("click", drawRandomRune);
  oracleCardEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); drawRandomRune(); }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  applyLang(currentLang);

  // плавный скролл по якорям
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // появление элементов при скролле
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("in-view");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".feature-card, .free-card, .spread-card, .talisman-card, .wyrd-card, .history-card, .book-item").forEach(el => {
    io.observe(el);
  });
});

/* ============================================================
   FX: летающие руны + золотые блики (лёгкий 2D-canvas)
   ============================================================ */
(function () {
  const RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛋᛏᛒᛖᛗᛚᛜᛞᛟ';
  const cv = document.getElementById('fxCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, parts = [], sparks = [];
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  addEventListener('resize', resize);

  function mkPart(fromBottom) {
    return {
      ch: RUNES[(Math.random() * 24) | 0],
      x: Math.random() * W,
      y: fromBottom ? H + 30 : Math.random() * H,
      vy: -(0.12 + Math.random() * 0.35),
      vx: (Math.random() - 0.5) * 0.12,
      r: 14 + Math.random() * 22,
      rot: (Math.random() - 0.5) * 0.4,
      vr: (Math.random() - 0.5) * 0.004,
      ph: Math.random() * Math.PI * 2,
      a: 0.10 + Math.random() * 0.20
    };
  }
  const N = Math.min(26, Math.max(14, Math.floor(W / 55)));
  for (let i = 0; i < N; i++) parts.push(mkPart(true));

  function mkSpark() {
    return { x: Math.random() * W, y: Math.random() * H, t: 0, life: 40 + Math.random() * 50, r: 1 + Math.random() * 2.2 };
  }
  for (let i = 0; i < 16; i++) sparks.push(mkSpark());

  let last = performance.now();
  let visible = true;
  // Пауза анимации, когда канвас не в зоне видимости (экономия CPU)
  try {
    new IntersectionObserver((entries) => {
      visible = entries[0] && entries[0].isIntersecting;
    }).observe(cv);
  } catch (e) {}
  function frame(t) {
    if (reduce || !visible) { requestAnimationFrame(frame); return; }
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    ctx.clearRect(0, 0, W, H);

    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      if (p.y < -60) Object.assign(p, mkPart(false));
      if (p.x < -40) p.x = W + 40; else if (p.x > W + 40) p.x = -40;
      const tw = 0.75 + 0.25 * Math.sin(t * 0.001 + p.ph);
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.shadowColor = 'rgba(230,203,143,' + (0.5 * p.a) + ')';
      ctx.shadowBlur = 18 * (1 + p.a * 2);
      ctx.globalAlpha = p.a * tw;
      ctx.fillStyle = '#e6cb8f';
      ctx.font = p.r + 'px "Segoe UI Historic","Noto Sans Runic",serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(p.ch, 0, 0);
      ctx.restore();
    }

    for (const s of sparks) {
      s.t++;
      const k = s.t / s.life;
      if (k >= 1) { Object.assign(s, mkSpark()); continue; }
      const rr = s.r * (1 - k * 0.6);
      ctx.save();
      ctx.globalAlpha = (1 - k) * 0.9;
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, rr * 4);
      g.addColorStop(0, 'rgba(255,224,160,0.9)');
      g.addColorStop(0.4, 'rgba(230,203,143,0.35)');
      g.addColorStop(1, 'rgba(230,203,143,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(s.x, s.y, rr * 4, 0, 7); ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  if (!reduce) requestAnimationFrame(frame);  // при reduced-motion цикл вообще не запускаем
})();

/* ============================================================
   Сайт-аналитика: анонимные события → сервер бота (/track)
   ============================================================ */
(function () {
  const EP = 'https://runic-oracle-bot.onrender.com/track';
  function track(action) {
    try {
      if (!navigator.onLine) return;
      fetch(EP, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: action, lang: (localStorage.getItem('ro-lang') || 'ru') }),
        keepalive: true
      }).catch(() => {});
    } catch (e) {}
  }
  track('page_view');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="t.me"]');
    if (a) track('open_bot');
  });
})();
