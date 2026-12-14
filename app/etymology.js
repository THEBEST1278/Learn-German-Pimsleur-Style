// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [German, pronunciation (null: made from the spelling), meaning of the piece]
//   note:  optional; the story behind it, or other words built the same way
// German loves to build long words out of short ones, so many entries are simply their pieces.
window.ETYMOLOGY = {
  'Wiedersehen': { en: 'seeing again', parts: [['wieder', null, 'again'], ['sehen', null, 'to see']], note: 'Auf Wiedersehen: until seeing again. On the phone it is auf Wiederhören, until hearing again.' },
  'Bahnhof': { en: 'train station', parts: [['Bahn', null, 'track, railway'], ['Hof', null, 'yard, court']], note: 'The railway yard.' },
  'Flughafen': { en: 'airport', parts: [['Flug', null, 'flight'], ['Hafen', null, 'harbour, port']], note: 'A harbour for flights: an air port, just like English.' },
  'Frühstück': { en: 'breakfast', parts: [['früh', null, 'early'], ['Stück', null, 'piece']], note: 'The early piece of bread.' },
  'Krankenhaus': { en: 'hospital', parts: [['Kranken', null, 'of the sick'], ['Haus', null, 'house']], note: 'House of the sick.' },
  'Kopfschmerzen': { en: 'a headache', parts: [['Kopf', null, 'head'], ['Schmerzen', null, 'pains']], note: 'Head pains. Bauchschmerzen are belly pains: a stomach ache.' },
  'Bauchschmerzen': { en: 'a stomach ache', parts: [['Bauch', null, 'belly'], ['Schmerzen', null, 'pains']] },
  'Regenschirm': { en: 'umbrella', parts: [['Regen', null, 'rain'], ['Schirm', null, 'screen, shade']], note: 'A rain screen. A Sonnenschirm is a sun screen: a parasol.' },
  'Handy': { en: 'mobile phone', parts: [['Handy', null, 'from English handy']], note: 'It looks English, but English speakers don\'t call a phone a handy. Germans invented the word in the 1990s.' },
  'Wochenende': { en: 'weekend', parts: [['Woche', null, 'week'], ['Ende', null, 'end']], note: 'Week end, word for word.' },
  'Mittwoch': { en: 'Wednesday', parts: [['Mitt', null, 'mid'], ['Woche', null, 'week']], note: 'Mid-week. Most other days are like English: Montag moon day, Sonntag sun day, Freitag the goddess Frigg\'s day.' },
  'Donnerstag': { en: 'Thursday', parts: [['Donner', null, 'thunder'], ['Tag', null, 'day']], note: 'Thunder day: the day of the thunder god, Thor in English Thursday.' },
  'Weihnachten': { en: 'Christmas', parts: [['weih', null, 'holy, blessed'], ['Nachten', null, 'nights']], note: 'The holy nights.' },
  'Weihnachtsmarkt': { en: 'Christmas market', parts: [['Weihnachts', null, 'Christmas'], ['Markt', null, 'market']], note: 'Germany\'s Christmas markets go back to the Middle Ages: Dresden\'s Striezelmarkt has run since 1434.' },
  'Glühwein': { en: 'mulled wine', parts: [['glüh', null, 'glowing'], ['Wein', null, 'wine']], note: 'Glowing wine: once heated with a red-hot iron.' },
  'Kindergarten': { en: 'kindergarten', parts: [['Kinder', null, 'children'], ['Garten', null, 'garden']], note: 'A garden of children, named by Friedrich Fröbel in 1840. English borrowed the word whole.' },
  'Gesundheit': { en: 'health; bless you!', parts: [['gesund', null, 'healthy'], ['-heit', null, '-ness, -hood']], note: 'Health! said after a sneeze. English borrowed it too.' },
  'Lieblingsessen': { en: 'favourite food', parts: [['Lieblings', null, 'favourite (from lieb, dear)'], ['Essen', null, 'food, eating']], note: 'Liebling is darling. Put it in front of any word: Lieblingsfarbe, favourite colour.' },
  'Speisekarte': { en: 'menu', parts: [['Speise', null, 'dish, food'], ['Karte', null, 'card']], note: 'The food card. Fahrkarte is the travel card: a ticket.' },
  'Fahrkarte': { en: 'ticket', parts: [['Fahr', null, 'travel, ride'], ['Karte', null, 'card']] },
  'Gottesdienst': { en: 'church service', parts: [['Gottes', null, "God's"], ['Dienst', null, 'service']], note: 'Service of God.' },
  'Kino': { en: 'cinema', parts: [['Kino', null, 'short for Kinematograph']], note: 'From Greek kinema, movement: moving pictures.' },
  'Portemonnaie': { en: 'wallet', parts: [['porte', null, 'carries (French)'], ['monnaie', null, 'money (French)']], note: 'Borrowed from French: it carries the money.' },
};

// Word patterns: German and English are sisters, and many words differ by one regular sound change.
// Learn the change and you can guess the word.
window.ROOTS = [
  { root: 'd = th', en: 'English th', note: 'Where English has th, German often has d.', words: [['danke', null, 'thank you'], ['drei', null, 'three'], ['Ding', null, 'thing'], ['Bruder', null, 'brother'], ['du', null, 'you (thou)']] },
  { root: 't = d', en: 'English d', note: 'Where English has d, German often has t.', words: [['Tag', null, 'day'], ['trinken', null, 'to drink'], ['tanzen', null, 'to dance'], ['Tochter', null, 'daughter'], ['gut', null, 'good']] },
  { root: 'z, ss = t', en: 'English t', note: 'Where English has t, German often has z or ss.', words: [['zehn', null, 'ten'], ['zwei', null, 'two'], ['Zunge', null, 'tongue'], ['Wasser', null, 'water'], ['besser', null, 'better']] },
  { root: 'f, pf = p', en: 'English p', note: 'Where English has p, German often has f or pf.', words: [['Apfel', null, 'apple'], ['Pfeffer', null, 'pepper'], ['helfen', null, 'to help'], ['schlafen', null, 'to sleep'], ['Schiff', null, 'ship']] },
  { root: 'ch = k', en: 'English k', note: 'Where English has k or gh, German often has ch.', words: [['machen', null, 'to make, to do'], ['Buch', null, 'book'], ['ich', null, 'I'], ['Nacht', null, 'night'], ['acht', null, 'eight']] },
  { root: 'g = y', en: 'English y', note: 'Where English has y, German sometimes kept a g.', words: [['gestern', null, 'yesterday'], ['sagen', null, 'to say'], ['legen', null, 'to lay'], ['Weg', null, 'way']] },
  { root: 'v = f', en: 'English f', note: 'German v is said f, and many German v words are English f words.', words: [['Vater', null, 'father'], ['vier', null, 'four'], ['voll', null, 'full'], ['vergessen', null, 'to forget']] },
  { root: '-ung', en: 'English -ing, -ion', note: 'Words ending in -ung are always die.', words: [['Wohnung', null, 'flat, apartment'], ['Rechnung', null, 'bill'], ['Reservierung', null, 'reservation'], ['Zeitung', null, 'newspaper'], ['Entschuldigung', null, 'apology; excuse me']] },
  { root: '-lich', en: 'English -ly, -like', words: [['freundlich', null, 'friendly'], ['natürlich', null, 'naturally, of course'], ['wirklich', null, 'really'], ['glücklich', null, 'happy, lucky']] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0].replace(/^-|-$/g, ''));
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
