(() => {
  const destinations = [
    ["неделю на озере Комо", "a week on Lake Como"],
    ["выходные вдвоём в Париже", "a weekend in Paris for two"],
    ["две недели в Японии", "two weeks in Japan"],
    ["Рождество в Куршевеле", "Christmas in Courchevel"],
    ["поездку на финал Уимблдона", "a trip to the Wimbledon final"],
    ["ужин в Сан-Себастьяне", "dinner in San Sebastián"],
    ["завтрак с видом на Босфор", "breakfast overlooking the Bosphorus"],
    ["сафари в дельте Окаванго", "a safari in the Okavango Delta"],
    ["день под парусом у Сардинии", "a day sailing off Sardinia"],
    ["свадьбу в Тоскане", "a wedding in Tuscany"],
    ["Новый год в Сиднее", "New Year’s Eve in Sydney"],
    ["вечер в Венской опере", "a night at the Vienna State Opera"],
    ["первый урок горных лыж для детей", "your children’s first ski lesson"],
    ["поездку на Гран-при Монако", "a trip to the Monaco Grand Prix"],
    ["прогулку по Киото на рассвете", "a sunrise walk through Kyoto"],
    ["пару дней вдвоём у океана", "a seaside getaway for two"],
    ["ужин под звёздами в Вади-Рам", "dinner under the stars in Wadi Rum"],
    ["путешествие на поезде через Альпы", "a train journey through the Alps"],
    ["осенние каникулы в Нью-Йорке", "an autumn break in New York"],
    ["май на Капри", "May on Capri"],
    ["три встречи за день в Гонконге", "three meetings in one day in Hong Kong"],
    ["день рождения на яхте", "a birthday celebration on a yacht"],
    ["встречу с друзьями в Лиссабоне", "a reunion with friends in Lisbon"],
    ["утро на кортах Монте-Карло", "a morning on the courts in Monte Carlo"],
    ["погружение с мантами на Мальдивах", "a dive with manta rays in the Maldives"],
    ["неделю тишины на Бали", "a quiet week in Bali"],
    ["поездку за северным сиянием", "a trip to see the Northern Lights"],
    ["поход по Патагонии", "a trek through Patagonia"],
    ["полёт на шаре над Каппадокией", "a balloon ride over Cappadocia"],
    ["неделю без планов", "a week with no plans"]
  ];
  const items = destinations.map(([ru, en]) => Object.freeze({
    ru: 'Вы запланировали ' + ru + '.',
    en: 'You’ve planned ' + en + '.'
  }));
  const closing = {
    ru: 'Мы позаботимся об остальном.',
    en: 'We’ll take care of the rest.'
  };
  window.conciergeJourneys = Object.freeze({
    items: Object.freeze(items), closing: Object.freeze(closing)
  });
})();
