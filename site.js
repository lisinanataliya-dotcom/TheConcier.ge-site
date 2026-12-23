(() => {
  const copy = {
    ru: {
      title: 'TheConcierge — Индивидуальные путешествия',
      meta: 'Вы запланировали неделю на озере Комо. Мы позаботимся об остальном. TheConcierge организует индивидуальные путешествия по всему миру.',
      heading: ['Путешествия', 'в деталях.'],
      flights: ['Авиабилеты', 'Билеты', 'Подберём удобные рейсы и стыковки, поможем выбрать места в салоне. Если планы изменятся, переоформим билеты.'],
      hotels: ['Отели', 'Отели', 'Найдём отель в нужном районе, уточним вид из окна и передадим ваши пожелания до заезда.'],
      experiences: ['Впечатления', 'Впечатления', 'Организуем прогулку с местным гидом, найдём билеты на финал турнира или забронируем яхту на день.'],
      jets: ['Частные джеты', 'Джеты', 'Подберём самолёт и аэропорт вылета, согласуем расписание, меню и трансфер к борту.'],
      concierge: ['Консьерж', 'Консьерж', 'Встретим в аэропорту, закажем машину и забронируем столик. Если рейс задержится, перенесём встречу и ужин.']
    },
    en: {
      title: 'TheConcierge — Boutique Travel Services',
      meta: 'You’ve planned a week on Lake Como. We’ll take care of the rest. TheConcierge arranges private travel worldwide.',
      heading: ['Travel,', 'thoughtfully arranged.'],
      flights: ['Flights', 'Flights', 'We find flights with comfortable connections, help you choose your seats and rebook if your plans change.'],
      hotels: ['Hotels', 'Hotels', 'We find a hotel in the right neighbourhood, check the view from your room and arrange the details before you arrive.'],
      experiences: ['Experiences', 'Experiences', 'A private walk with a local guide, seats at the final or a day on the water. We make the arrangements for you.'],
      jets: ['Private jets', 'Jets', 'We match the aircraft to your route and schedule, arrange the onboard menu and organise your airport transfers.'],
      concierge: ['Concierge', 'Concierge', 'We arrange airport pickups, drivers and dinner reservations, and adjust the timing if your flight is delayed.']
    }
  };
  const page = document.documentElement;
  const languages = document.querySelectorAll('[data-language]');
  const choices = document.querySelectorAll('[data-service]');
  const detail = document.querySelector('#detail');
  const shortLabels = matchMedia('(max-width: 47rem), (orientation: landscape) and (max-width: 62rem)');
  const { items, closing } = window.conciergeJourneys;
  const journey = chooseJourney();
  let selected = null;

  // A review link pins a pair without using up an entry in the visitor’s rotation.
  function chooseJourney() {
    const pinned = Number(new URLSearchParams(location.search).get('trip'));
    if (Number.isInteger(pinned) && pinned >= 1 && pinned <= items.length) return items[pinned - 1];

    const key = 'theconcierJourneys:v1';
    const valid = id => Number.isInteger(id) && id >= 0 && id < items.length;
    for (const storageName of ['localStorage', 'sessionStorage']) {
      try {
        const storage = window[storageName];
        let saved;
        try { saved = JSON.parse(storage.getItem(key)) } catch {}
        const last = saved?.last;
        let remaining = saved?.remaining;
        if (!Array.isArray(remaining) || !remaining.length || !remaining.every(valid)
            || new Set(remaining).size !== remaining.length || remaining.includes(last)) {
          remaining = items.map((_, i) => i);
        }
        // At the boundary, the previous choice can appear anywhere except first.
        const pool = remaining.length > 1 ? remaining.filter(id => id !== last) : remaining;
        const id = pool[Math.floor(Math.random() * pool.length)];
        remaining.splice(remaining.indexOf(id), 1);
        storage.setItem(key, JSON.stringify({ last: id, remaining }));
        return items[id];
      } catch { /* The browser may block persistent storage or all storage. */ }
    }
    return items[Math.floor(Math.random() * items.length)];
  }

  function labels() {
    const t = copy[page.lang];
    choices.forEach(button => {
      const [full, short] = t[button.dataset.service];
      button.querySelector('span').textContent = shortLabels.matches ? short : full;
      button.setAttribute('aria-label', full);
    });
  }

  function show(key, animate = true) {
    selected = key;
    const t = copy[page.lang];
    choices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.service === key)));
    if (key) {
      detail.textContent = t[key][2];
    } else {
      const plan = document.createElement('span');
      const promise = document.createElement('span');
      plan.className = 'plan';
      promise.className = 'promise';
      plan.textContent = journey[page.lang];
      promise.textContent = closing[page.lang];
      detail.replaceChildren(plan, ' ', promise);
    }
    if (animate && detail.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      detail.animate([{opacity:.32, transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:245,easing:'ease-out'});
    }
  }

  function applyLanguage(lang, remember = false) {
    const t = copy[lang];
    page.lang = lang;
    document.title = t.title;
    document.querySelector('meta[name=description]').content = t.meta;
    document.querySelector('.languages').setAttribute('aria-label',lang === 'ru' ? 'Язык' : 'Language');
    document.querySelector('.services').setAttribute('aria-label',lang === 'ru' ? 'Услуги' : 'Services');
    languages.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.language === lang)));
    document.querySelector('#headline span').textContent = t.heading[0];
    document.querySelector('#headline em').textContent = t.heading[1];
    labels();
    show(selected, remember);
    if (remember) {
      try { localStorage.setItem('theconcierLang', lang) } catch {}
      try {
        const url = new URL(location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.set('lang', lang);
          history.replaceState(null, '', url.href);
        }
      } catch {}
    }
  }
  languages.forEach(b => b.addEventListener('click', () => applyLanguage(b.dataset.language, true)));
  choices.forEach(b => b.addEventListener('click', () => show(selected === b.dataset.service ? null : b.dataset.service)));
  document.addEventListener('keydown', e => { if (selected && e.key === 'Escape') show(null) });
  if (shortLabels.addEventListener) shortLabels.addEventListener('change',labels);
  else shortLabels.addListener(labels);
  applyLanguage(page.lang);
})();
