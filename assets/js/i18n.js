/* TR is authored in index.html (works without JS). EN lives here.
   Language: ?lang=en|tr in the URL, otherwise the browser language. Nothing is stored. */
(function () {
  var EN = {
    'meta.title': 'FitWinner: Calorie tracking, training and recovery',
    'meta.desc': 'FitWinner works out your daily calorie target and form score on your phone, from your own data; you plan your training week. For iPhone and Apple Watch. Coming soon.',
    skip: 'Skip to content',
    'nav.how': 'How it works', 'nav.privacy': 'Privacy', 'nav.faq': 'FAQ',
    soon: 'Coming soon to the App Store',
    igbtn: 'Follow on Instagram',
    'hero.eyebrow': 'For iPhone and Apple Watch',
    'hero.t1': 'Calories, training,', 'hero.t2': 'recovery.', 'hero.t3': 'One app,', 'hero.t4': 'with AI insights.',
    'hero.lede': 'FitWinner calculates your daily calorie target and a form score that reflects your recovery directly on your phone, using the information you share during setup and your daily logs. These calculations aren\'t guesses; they rely on methods used in sports science and nutrition research. You plan your training week; the app marks the days before a match or race. With Premium, you can tap for an AI comment that explains these results in plain language (not offered in Türkiye).',
    'hero.how': 'How it works',
    'hero.f1': 'No account required', 'hero.f2': 'Works offline', 'hero.f3': 'Your targets are calculated on your phone',
    'hero.sample': 'Sample data',
    'm.target': 'Daily target', 'm.protein': 'Protein', 'm.carbs': 'Carbs', 'm.fat': 'Fat',
    'm.form': 'Form', 'm.good': 'good', 'm.calories': 'Calories', 'm.calendar': 'Calendar',
    'm.week': '4 sessions planned this week · match on Saturday',
    'shot.home': 'assets/img/shots/en/home.webp', 'shot.calorie': 'assets/img/shots/en/calorie.webp', 'shot.form': 'assets/img/shots/en/form.webp', 'shot.calendar': 'assets/img/shots/en/calendar.webp?v=20270102a', 'shot.food': 'assets/img/shots/en/food.webp',
    'nav.sports': 'Sports',
    'sp.football': 'Football', 'sp.running': 'Running', 'sp.basketball': 'Basketball', 'sp.swimming': 'Swimming',
    'sp.tennis': 'Tennis', 'sp.cycling': 'Cycling', 'sp.boxing': 'Boxing', 'sp.volleyball': 'Volleyball',
    'sp.crossfit': 'CrossFit', 'sp.handball': 'Handball', 'sp.climbing': 'Climbing', 'sp.fitness': 'Gym',
    'sp.yoga': 'Yoga', 'sp.hiit': 'HIIT', 'sp.rowing': 'Rowing', 'sp.pilates': 'Pilates',
    'sp.martial': 'Martial arts', 'sp.hiking': 'Hiking', 'sp.dance': 'Dance', 'sp.badminton': 'Badminton',
    'sp.skiing': 'Skiing', 'sp.mobility': 'Mobility',
    'sx.eyebrow': 'From football to yoga',
    'sx.title': 'Every workout you do is added to that day\'s calorie target.',
    'sx.lede': 'Whether it\'s football, running, yoga or a session at the gym, every workout you complete or add to your calendar updates that day\'s calorie target. On training days you see the energy your body needs, and on rest days a more balanced target. Once notifications are on, the app sends these reminders around your training time: a carb-focused, low-fat meal idea about two hours before the session; a reminder of the day\'s plan as early as you chose; fluid and electrolyte reminders for sessions longer than 60 minutes; a recovery meal with protein and carbs afterwards; and a carb-loading reminder the evening before a match. With your body measurements consent, the gram amounts in these notifications are calculated from your weight; in protective mode and for some health declarations, gram-based suggestions are not shown.',
    'cx.t': 'Workout → calorie target',
    'cx.p': 'The energy a workout uses is calculated from the type of sport, how long it lasted and how hard you pushed yourself. If your Apple Watch measured your heart rate during the session, that measurement is used. Active calories your watch has already recorded are never added a second time, so the same activity doesn\'t count toward your target twice.',
    'cx.sport': 'Sport', 'cx.dur': 'Duration', 'cx.min': 'min', 'cx.rpe': 'Effort',
    'cx.session': 'This workout', 'cx.base': 'Rest-day target', 'cx.today': 'Today\u2019s target',
    'cx.note': 'The values in this calculator are an example for someone weighing 75 kg. The app uses the same formula with your own weight: (MET × effort factor − 1) × weight × hours.',
    'nx.t': 'A timely reminder for every workout',
    'nx.p': 'Once you turn on workout reminders in the Calendar, you can choose whether they arrive 30, 60, 90 or 120 minutes before a workout. The workout time comes from the time you entered for that day when adding it to the calendar, or from your general training time if you didn\'t. Nutrition reminders are set around the same time: a light meal about two hours before training, fluids at the start of workouts longer than 60 minutes, a recovery meal half an hour after you finish and a carb-loading reminder the evening before a match. You can choose to receive electrolyte reminders in the summer months, always or never. Skipped workouts don\'t get notifications, and when your plan changes the reminders are rearranged automatically.',
    'nx.day': 'Friday',
    'nx.1t': 'Pre-training meal', 'nx.1p': 'A low-fat meal with ~113 g carbs about 2 hours before your session.',
    'nx.3t': 'Training in 1 hour', 'nx.3p': 'Today\'s plan: Tennis, 60 min. Time to fuel up and get ready.',
    'nx.4t': 'Recovery', 'nx.4p': 'After your session: ~23 g protein + ~75 g carbs.',
    'nx.5t': 'Fluids & electrolytes', 'nx.5p': '0.4–0.8 L fluid + sodium per hour; ~40 g/h carbs on long sessions.',
    'nx.note': 'Examples of the notifications the app sends; gram amounts are calculated for someone weighing 75 kg. They are all scheduled on your phone; nothing is sent from a server.',
    'how.eyebrow': 'How it works', 'how.title': 'You can see where every number comes from.',
    's1.t': 'Calories that fit your day',
    's1.p': 'Your daily calorie target is calculated from your age, weight, height, occupation and training load using widely used formulas. Active calories and workouts measured by your Apple Watch are added automatically, and you can clearly see every line of the calculation, from your basal metabolism to the contribution of your training.',
    's2.nav': 'Food log', 's3.nav': 'Form score', 's4.nav': 'Weekly plan',
    's1.scr': 'Energy breakdown', 's1.bmr': 'Basal metabolism', 's1.job': 'Job and daily movement', 's1.train': 'Planned training', 's1.goal': 'Goal adjustment',
    's2.t': 'Food logging that knows Turkish cuisine',
    's2.p': 'You can search thousands of foods from Turkish and international cuisines and choose your portion in bowls, pieces or grams. When you add the ingredients of a recipe you\'ve made at home, total calories and macros are calculated from the values in the database. Values that aren\'t exact are marked as estimates in the app.',
    's2.scr': 'Today', 's2.q': 'lentil', 's2.p1': '1 bowl · 250 g', 's2.p2': '4 pieces · 120 g', 's2.p3': '1 serving · 150 g', 's2.p4': '1 glass · 200 ml',
    's3.t': 'Recovery and form score',
    's3.p': 'Each day, a short check-in lets you note your sleep duration and quality, fatigue, muscle soreness and stress; if you connect Apple Health with its separate consent, your resting heart rate and HRV are taken into account too. Today\'s values are compared with your own values from the last 28 days rather than with other people\'s, the balance of your training load over the past week is added with a smaller weight, and the result becomes a form score between 0 and 100. Your first score appears after at least seven days of check-ins and is shown with lower confidence during the first two weeks. When the score is low, the app suggests easing the volume or resting that day; your plan doesn\'t change by itself, you decide.',
    's3.band': 'Good · steady', 's3.c1': 'Sleep', 's3.c2': 'Fatigue', 's3.c3': 'Soreness',
    's4.t': 'Plan your week around match day',
    's4.p': 'Your training calendar, weekly plan and training load sit together on a single screen. The days before a match or race you\'ve added to your calendar are marked in your plan; you decide your sessions and their length. Meal ideas also adapt to that day\'s workout and your remaining calories.',
    's4.scr': 'This week', 's4.d1': 'Mon', 's4.d2': 'Tue', 's4.d3': 'Wed', 's4.d4': 'Thu', 's4.d5': 'Fri', 's4.d6': 'Sat',
    's4.x1': 'Strength', 's4.x2': 'Sport-specific', 's4.x3': 'Active recovery', 's4.x4': 'Plyometric', 's4.x5': 'Taper · light', 's4.x6': 'Match',
    'su.eyebrow': 'Quick setup', 'su.title': 'Eight short steps, no account required.',
    'su.lede': 'Every piece of information you share during setup is used to calculate your daily target, and none of it is tied to an account. In the final step, the summary shows line by line which information your target is based on and how it was put together.',
    'su.1t': 'Basics', 'su.1p': 'Your birth year; nothing is preselected. The app is for people aged 18 and over.',
    'su.2t': 'Privacy and permissions', 'su.2p': 'You read the documents and accept the terms of use. You can grant or decline permission separately for the health screening, body measurements, the daily wellness check-in and AI (AI isn\'t offered in Türkiye); boxes start unticked. The Apple Health permission is asked when you connect. You can change these choices later in Profile.',
    'su.3t': 'Body', 'su.3p': 'With your body measurements consent, your biological sex, height and weight (kg/cm or lb/ft-in); without it, you enter your daily calorie target yourself.',
    'su.4t': 'Goal', 'su.4p': 'Fat loss, maintaining your weight, building muscle, performance or general health. When losing weight, the weekly target is limited to at most 1% of your body weight.',
    'su.5t': 'Job', 'su.5p': 'Which days and how many hours you work. Working at a desk, in the field or on a building site changes your daily energy needs.',
    'su.6t': 'Training', 'su.6p': 'The sports you do, how often and for how long. Your calorie target takes this into account; you build your weekly plan yourself.',
    'su.7t': 'Food and health', 'su.7p': 'Foods you don\'t eat and, if you wish, a short health screening.',
    'su.8t': 'Summary', 'su.8p': 'Your daily target and how it was worked out, line by line.',
    'ai.eyebrow': 'AI insights · Premium', 'ai.title': 'It explains what\'s affecting you and your next step, in plain language.',
    'ai.lede': 'Your form score is built from several components, such as sleep, fatigue, muscle soreness, stress and training load, and these numbers aren\'t always easy to interpret one by one. The AI identifies what is affecting your form most and explains, in a few sentences, what you might focus on over the next one to three days. “How your week is going” in the Calendar summarises your weekly plan in the same way.',
    'ai.l1': 'Your calorie target, macros, form score and safety limits are calculated by the engines on your phone; the AI doesn\'t change these numbers, it only explains them. AI food estimates are marked “estimated” and you confirm them before saving.',
    'ai.l2': 'It interprets your form and describes what is in the week you planned. When you enter a food that isn\'t in the database, it estimates the nutritional values and the app clearly marks them as estimates.',
    'ai.l3': 'Everything it writes passes an automatic safety review before it reaches you; text with medical advice or calorie, diet or weight talk is not shown.',
    'ai.free': 'On-phone comments · Premium', 'ai.pro': 'Detailed AI comments · optional, Premium',
    'ai.card': 'AI commentary', 'ai.load': 'Training load',
    'ai.sample': 'You\'ve slept less than usual for the past three days. It may help to rest a little before adding more training.',
    'ai.p1t': 'What\'s affecting you?', 'ai.p1v': 'Sleep, the most noticeable factor',
    'ai.p2t': 'Your next step', 'ai.p2v': 'Next 1–3 days: mobility and lighter training',
    'ai.week': 'How your week is going', 'ai.weekSample': 'This week has 3 workouts and 1 light day planned; your match is on Saturday.',
    'ch.1': 'How many calories do I have left today?', 'ch.2': 'How is my form — what’s today’s suggestion?', 'ch.3': 'What’s my next session?',
    'ch.4': 'How much water have I had today?', 'ch.5': 'How is my week going?', 'ch.6': 'Any meal ideas for today?', 'ch.7': 'How did I sleep?',
    'ch.8': 'How are my macros today?', 'ch.9': 'How is my weight trending?', 'ch.10': 'About supplements',
    'co.card': 'Coach', 'co.where': 'Home ▸ top right', 'co.eyebrow': 'Coach', 'co.title': 'Ask the Coach about your day.',
    'co.lede': 'You ask the Coach with preset question buttons; there is no free-text box. The Coach summarises how your day is going and, when you ask about your remaining calories, your sleep, your next workout or how your week is going, answers based on your own data. You can log the water you drink and the food you eat without leaving the chat. The Coach\'s answers are prepared directly on your phone, without being sent online. The free version includes 3 questions a week; Premium has no limit.',
    'co.reply': 'Here are a few foods that fit today; tap one to choose a portion.',
    'co.f1': 'Chicken & rice', 'co.f2': 'Oatmeal', 'co.f3': 'Greek yogurt', 'co.q2': 'Add 250 ml water', 'co.r2': 'Added. 1,750 ml today, 70% of your target.',
    'mo.eyebrow': 'And more', 'mo.title': 'Features that support you beyond your workouts.',
    'mo.m.t': 'Meal ideas around your training', 'mo.meal1': 'Chicken & rice bowl', 'mo.meal2': 'Salmon & potatoes', 'mo.meal3': 'Oatmeal with banana',
    'mo.kcal1': '480 kcal', 'mo.kcal2': '520 kcal', 'mo.kcal3': '310 kcal', 'mo.refresh': 'Show new ideas',
    'mo.m.p': 'These ideas change with your workout and remaining calories and are general information. They are all chosen from the food database, and foods whose name contains a word you\'ve said you avoid are left out (this is not an allergen filter). Refresh the list to see different examples.',
    'mo.f.t': 'Fluid tracking', 'mo.d1': 'Water', 'mo.d2': 'Tea', 'mo.d3': 'Coffee', 'mo.d4': 'Milk',
    'mo.f.p': 'Log water, tea, coffee, mineral water and drinks with calories. Drinks such as milk, juice or smoothies are added to your food log as well.',
    'mo.h.t': 'Works with Apple Health', 'mo.h1': 'Workouts', 'mo.h2': 'Steps & active energy', 'mo.h4': 'Heart rate & HRV', 'mo.h5': 'Weight',
    'mo.h.p': 'With the separate Apple Health consent you give when connecting, your workouts, steps, sleep and heart rate are brought in automatically; weight only with your body measurements consent. FitWinner only reads this data, and you choose which types to share, one by one.',
    'mo.k.t': 'A neutral supplement catalogue', 'mo.k1': 'Performance supplements', 'mo.ev1': 'Short summary', 'mo.ev2': 'General dose range', 'mo.no': 'Risks',
    'mo.k.p': 'The knowledge base is the same general catalogue for everyone: each supplement has a short summary of the research, a general dose range and its risks. The app gives no personal supplement recommendations and calculates no doses; items that may not suit your health declaration are marked. We recommend talking to a healthcare professional before using any supplement.',
    'mo.a.t': '“Done” or “Snooze” from the notification', 'mo.n1': 'Training in 1 hour', 'mo.n1b': 'Today\'s plan: Football, 60 min. Time to fuel up and get ready.',
    'mo.done': 'Done', 'mo.snooze': 'Snooze 15 min', 'mo.n2': 'Weekly weigh-in', 'mo.n2b': 'Update your weight to keep your targets accurate.',
    'mo.a.p': 'When you press and hold a workout reminder, the options “Done” and “Snooze 15 min” appear. Tapping “Done” logs the planned workout and updates your daily target; snoozing brings the same reminder back 15 minutes later. Weigh-in reminders offer a direct “Weigh in now” option.',
    'mo.p.t': 'Your own programs', 'mo.p3': 'Pull-up',
    'mo.p.p': 'Create your own training programs with sets and reps, and add exercises easily from the exercise list.',
    'mo.s.t': 'Health screening, free in every version',
    'mo.s.p': 'It never makes a diagnosis. Your answers are only used to make your goals safer; for example, no calorie deficit is applied during pregnancy. When appropriate, it refers you to a specialist.',
    'pv.eyebrow': 'Your privacy comes first',
    'pv.title': 'Your health screening stays on your phone; only with your separate AI consent is the data needed for AI comments sent, without your name or identifiers.',
    'pv.a.t': 'No account required', 'pv.a.p': 'You don\'t need to create an account or share your email address to use the app. The information you enter and your logs are stored on your phone. Only if you turn on AI comments (outside Türkiye) are your form scores, your training and calendar summary (event titles are never sent) and the food text you type sent, without your name, email or identifiers, to an AI service in the US (Anthropic).',
    'pv.b.t': 'Consistent, transparent calculations', 'pv.b.p': 'Your calorie target, macros and form score are determined by the calculation engines on your phone. Because these calculations follow the same rules every time, entering the same information always gives the same result, and you can see how that result was reached.',
    'pv.c.t': 'AI only with your permission', 'pv.c.p': 'AI comments are prepared only with your permission, from data that carries no name or identifying details. You can withdraw permission at any time, and the AI comments on your phone are deleted too. AI isn\'t offered in Türkiye; there, comments are written on your phone.',
    'faq.eyebrow': 'Frequently asked questions', 'faq.title': 'Questions you may have.',
    q1: 'When will FitWinner be available?', a1: 'FitWinner is currently in closed beta. We\'ll announce it on this page when it becomes available on the App Store.',
    q2: 'Do I need an Apple Watch?', a2: 'No, it isn\'t required. Calorie tracking, food logging and your training plan all work without one. If you connect Apple Health with its separate consent, your resting heart rate, HRV and sleep are included in your form score.',
    q3: 'What does the AI do?', a3: 'Only with Premium and your permission: when you tap the button, it comments on your form score and the week you planned in short notes. It also estimates the values of foods that aren\'t in the database, marking them “estimated”. The AI doesn\'t calculate your calorie target, macros or form score; those come from calculations on your phone. Premium also includes form and week comments written on your phone, without AI.',
    q4: 'Does it give medical advice?', a4: 'No. FitWinner is for people aged 18 and over. It isn\'t a medical device; it doesn\'t diagnose or recommend treatment. If you have a health condition, we recommend discussing your goals with your doctor.',
    q5: 'Which languages are available?', a5: 'The app is available in 12 languages: Turkish, English, German, French, Dutch, Spanish, Italian, Portuguese, Polish, Greek, Czech and Estonian. This site is currently available in Turkish and English.',
    'ai.l4': 'When the available information isn\'t enough to reach a conclusion, it says so clearly, and the app also shows you that the comment is uncertain.',
    'ai.l5': 'It doesn\'t invent sources or name specific studies, and everything it writes passes an automatic safety review before it reaches you; text with medical advice or calorie, diet or weight talk is not shown.',
    'ai.l6': 'Your name, email address and identifiers are never shared with the AI, your health screening never leaves your phone, and the daily check-in has no free-text field. It works only with your permission, from what it needs for the comment: your form scores, your training and calendar summary (event titles are never sent) and the food text you type. AI isn\'t offered in Türkiye.',
    'q6': 'What information is shared with the AI?',
    'a6': 'Your name, email address and account details are never shared, and the app doesn\'t use accounts at all. Your health screening is not sent either; the check-in and the Coach have no free-text field. With your permission, your form scores, your training and calendar summary (event titles are never sent) and the food text you type are sent for the comment. If you withdraw permission, the AI comments on your phone are deleted too. AI isn\'t offered in Türkiye.',
    'q7': 'What\'s in the free version?',
    'a7': 'Your calorie and macro targets, form score, calendar and reminders are free, and the health screening and safety warnings are free in every version. The free version lets you log up to 2 workouts a week and ask the Coach 3 questions a week. Form and week comments, unlimited workout logging and Coach, your own programs, the monthly report and (outside Türkiye) optional AI comments are part of Premium.',
    'mo.k2': 'General health supplements', 'mo.k3': 'Common supplements',
    'cl.title': 'Set your goals based on your own data rather than guesses.',
    'ft.addr': 'Sepapaja tn 6, 15551 Tallinn, Estonia', 'ft.med1': 'Consumer mediator for consumers in France (Code de la consommation, Art. L.612-1): if a prior written complaint to us has not been resolved, you may refer the matter free of charge to', 'ft.med2': ' (within one year of your written complaint)',
    'ft.legal': 'Legal', 'ft.privacy': 'Privacy Policy', 'ft.terms': 'Terms of Use', 'ft.kvkk': 'KVKK Notice', 'ft.healthData': 'Consumer Health Data Privacy Policy', 'ft.contact': 'Contact',
    'ft.tm': 'Apple, iPhone, Apple Watch and App Store are trademarks of Apple Inc., registered in the U.S. and other countries. FitWinner is for general information and does not replace medical advice.'
  };

  var TR = {}; // captured from the DOM on first run
  var current = 'tr';

  function nodes() { return document.querySelectorAll('[data-i18n]'); }

  function capture() {
    nodes().forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (!(k in TR)) TR[k] = el.textContent;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      var p = el.getAttribute('data-i18n-attr').split(':');
      TR[p[1]] = el.getAttribute(p[0]);
    });
    TR['meta.title'] = document.title;
    TR['meta.desc'] = document.querySelector('meta[name="description"]').content;
  }

  function apply(lang) {
    var dict = lang === 'en' ? EN : TR;
    current = lang;
    document.documentElement.lang = lang;
    nodes().forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v == null) return;
      // Number nodes keep their own text; only the label around them changes.
      if (el.hasAttribute('data-count')) return;
      el.textContent = v;
    });
    // Language-specific links: the Turkish page links legal pages to the copy hosted in Türkiye
    // (tr.fitwinner.app) and support to destek@; English uses GitHub Pages and info@ (2026-12-23).
    document.querySelectorAll('[data-href-en]').forEach(function (el) {
      if (!el.hasAttribute('data-href-tr')) el.setAttribute('data-href-tr', el.getAttribute('href'));
      el.setAttribute('href', el.getAttribute(lang === 'en' ? 'data-href-en' : 'data-href-tr'));
    });
    document.querySelectorAll('[data-only]').forEach(function (el) {
      el.hidden = el.getAttribute('data-only') !== lang;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      var p = el.getAttribute('data-i18n-attr').split(':');
      if (dict[p[1]] != null) el.setAttribute(p[0], dict[p[1]]);
    });
    document.title = dict['meta.title'];
    document.querySelector('meta[name="description"]').content = dict['meta.desc'];
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    document.dispatchEvent(new CustomEvent('fw:lang', { detail: lang }));
  }

  // The English page (fitwinner.app/) is pre-translated (so link previews are English) and pins its
  // language; Turkish is on tr.fitwinner.app.
  var pinned = document.documentElement.getAttribute('data-lang');
  // tr.fitwinner.app (the Turkish page hosted in Türkiye) is Turkish only: no browser-language switch;
  // English means the English site (it describes the app outside Türkiye, where AI is offered).
  var trHost = location.hostname === 'tr.fitwinner.app';
  var enUrl = trHost ? 'https://fitwinner.app/?lang=en' : '/';

  function initial() {
    if (pinned) return pinned;
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'tr') return q;
    var langs = navigator.languages || [navigator.language || 'tr'];
    return /^tr\b/i.test(langs[0] || '') ? 'tr' : 'en';
  }

  window.FWI18n = {
    lang: function () { return current; },
    set: function (lang) {
      // Turkish lives on tr.fitwinner.app (hosted in Türkiye): the TR button on fitwinner.app goes there.
      if (!trHost && lang === 'tr') { location.href = 'https://tr.fitwinner.app/' + location.hash; return; }
      if (pinned && lang !== pinned) { location.href = '/'; return; }
      // English always lives at fitwinner.app/ so the address people copy has an English link preview.
      if (!pinned && lang === 'en') { location.href = enUrl + location.hash; return; }
      apply(lang);
      var url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
  };

  capture();
  var start = initial();
  // ?lang=en or an English browser on the Turkish page: go to /en/ (bots don't run JS, so only
  // /en/ can show an English preview; the address bar then holds the shareable English URL).
  if (!pinned && !trHost && start === 'en') { location.replace(enUrl + location.hash); return; }
  if (trHost) start = 'tr';
  if (start !== 'tr') apply(start);

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { window.FWI18n.set(b.getAttribute('data-lang')); });
  });
})();
