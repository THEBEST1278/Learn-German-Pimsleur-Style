// Spelling and sounds for the Letters tab. The Latin alphabet is already known: this is how German says
// it, grouped in the order the sounds are learned. German spelling is very regular: once these spellings
// are known, almost any word can be read aloud.
//
// Each item is one spelling and the sound it makes.
//   th      – the spelling, shown big on screen
//   name    – a key word with that sound, said by the voice (stands in for a letter's name)
//   rom     – the key word's pronunciation guide (null: made from the spelling, app/lang.js)
//   kind    – 'vowel', 'team' (two letters, one vowel sound), 'umlaut' (ä, ö, ü) or 'consonant' (a spelling)
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   also    – other spellings of the same sound, lit up in words too (äu for eu)
//   start   – true: only at the start of a word (sp, st)
//   note    – optional, shown and said
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom: null, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, rom: null, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Vowels',
        items: [
          S('vowel', 'a', 'Name', 'ah', 'a is ah, as in father, long or short', ex('Mann', 'man')),
          S('vowel', 'e', 'See', 'ay', 'a long e is ay, with no y at the end. Short, it is eh, as in bed. At the end of a word it is a soft uh', ex('danke', 'thank you')),
          S('vowel', 'i', 'Kino', 'ee', 'i is ee when long, and i as in sit when short', ex('Tisch', 'table')),
          S('vowel', 'o', 'Brot', 'oh', 'o is oh, with no w at the end. Short, it is o as in British hot', ex('Sonne', 'sun')),
          S('vowel', 'u', 'gut', 'oo', 'u is oo, as in food. Short, it is u as in put', ex('Hund', 'dog')),
        ],
      },
      {
        key: 'teams', title: 'Sounds 2 · Vowel teams',
        items: [
          S('team', 'ei', 'mein', 'eye', 'ei is eye, as in wine. Careful: it looks like ie, but it is not', ex('zwei', 'two'), { also: ['ai'] }),
          S('team', 'ie', 'Bier', 'ee', 'ie is ee, as in see. Remember: the second letter is the one you say', ex('vier', 'four')),
          S('team', 'au', 'Haus', 'ow', 'au is ow, as in house', ex('Frau', 'woman')),
          S('team', 'eu', 'neu', 'oy', 'eu is oy, as in boy', ex('heute', 'today'), { also: ['äu'] }),
        ],
      },
      {
        key: 'umlauts', title: 'Sounds 3 · Umlauts',
        items: [
          S('umlaut', 'ä', 'Käse', 'eh', 'ä is eh, as in bed, or ay when long', ex('Mädchen', 'girl')),
          S('umlaut', 'ö', 'schön', 'ur', 'ö is a new sound: say ay, then round your lips as if for oh. Close to the ur in British fur', ex('hören', 'to hear')),
          S('umlaut', 'ü', 'grün', 'ew', 'ü is a new sound: say ee, then round your lips as if for oo, and keep your tongue where it was', ex('fünf', 'five')),
        ],
      },
      {
        key: 'consonants-1', title: 'Sounds 4 · w, v, z, j, s',
        items: [
          S('consonant', 'w', 'Wasser', 'v', 'w is v, as in very', ex('wie', 'how')),
          S('consonant', 'v', 'Vater', 'f', 'v is usually f, as in father', ex('viel', 'a lot')),
          S('consonant', 'z', 'Zeit', 'ts', 'z is ts, as in cats, even at the start of a word', ex('zehn', 'ten'), { also: ['tz'] }),
          S('consonant', 'j', 'ja', 'y', 'j is y, as in yes', ex('Jahr', 'year')),
          S('consonant', 's', 'Sonne', 'z', 's before a vowel is z, as in zoo. At the end of a word it is s', ex('Suppe', 'soup')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sounds 5 · sch, sp, st, ch, ß, r',
        items: [
          S('consonant', 'sch', 'Schule', 'sh', 'sch is sh, as in shoe', ex('Fisch', 'fish')),
          S('consonant', 'sp', 'sprechen', 'shp', 'sp at the start of a word is shp', ex('spielen', 'to play'), { start: true }),
          S('consonant', 'st', 'Straße', 'sht', 'st at the start of a word is sht', ex('Stadt', 'city'), { start: true }),
          S('consonant', 'ch', 'Buch', 'kh', 'ch is a breathy sound at the back of the mouth, as in Scottish loch. After e or i it is softer, like a whispered h in huge', ex('ich', 'I')),
          S('consonant', 'ß', 'groß', 's', 'ß, sharp s, is a long s sound. It is written after a long vowel', ex('weiß', 'white; I know'), { also: ['ss'] }),
          S('consonant', 'r', 'rot', 'r', 'r is made at the back of the throat, a soft gargle. At the end of a word it is almost uh', ex('Vater', 'father')),
        ],
      },
    ],
  };

  // The pronunciation guide comes from the spelling (app/lang.js: romanize).
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
