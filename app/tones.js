// German has no tones, so the engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that
// differ in one sound an English speaker easily mixes up, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[German, pronunciation, meaning], ...] }  (pronunciation null: made
//   from the spelling, app/lang.js)
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];
  const SOUNDS = [
    { key: 'umlaut-1', kind: 'umlaut', title: 'u or ü', words: [W('Mutter', 'mother'), W('Mütter', 'mothers')] },
    { key: 'umlaut-2', kind: 'umlaut', title: 'u or ü', words: [W('Bruder', 'brother'), W('Brüder', 'brothers')] },
    { key: 'umlaut-3', kind: 'umlaut', title: 'o or ö', words: [W('schon', 'already'), W('schön', 'beautiful')] },
    { key: 'umlaut-4', kind: 'umlaut', title: 'a or ä', words: [W('Mann', 'man'), W('Männer', 'men')] },
    { key: 'ei-1', kind: 'ei', title: 'ei or ie', words: [W('mein', 'my'), W('Miete', 'rent')] },
    { key: 'ei-2', kind: 'ei', title: 'ei or ie', words: [W('Bein', 'leg'), W('Biene', 'bee')] },
    { key: 'ei-3', kind: 'ei', title: 'ei or ie', words: [W('Wein', 'wine'), W('wie', 'how')] },
    { key: 'ei-4', kind: 'ei', title: 'ei or ie', words: [W('Reis', 'rice'), W('Riese', 'giant')] },
    { key: 'ch-1', kind: 'ch', title: 'ch or k', words: [W('Loch', 'hole'), W('Lok', 'train engine')] },
    { key: 'ch-2', kind: 'ch', title: 'ch or sch', words: [W('Kirche', 'church'), W('Kirsche', 'cherry')] },
    { key: 'ch-3', kind: 'ch', title: 'ch or sch', words: [W('mich', 'me'), W('misch', 'mix!')] },
    { key: 'ch-4', kind: 'ch', title: 'ch or k', words: [W('Nacht', 'night'), W('nackt', 'naked')] },
  ];
  const KINDS = { umlaut: 'With or without umlaut', ei: 'ei or ie', ch: 'The ch sound' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
