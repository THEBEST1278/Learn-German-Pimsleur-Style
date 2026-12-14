// Songs for the Song tab. Only songs whose words are free to use: traditional German songs (public
// domain) and a Bible verse from the Luther Bible of 1912. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary while the lyrics
// are read at the source.)
//   sections: lines of th (German; spaces mark the pieces used for reverse building), en (meaning),
//             gloss: [English, German] pairs in English order, so the meaning lights up word by word.
//             rom is left out: it is made from the spelling (app/lang.js: romanize).
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// Traditional songs are sung with small differences from place to place; these are common versions.
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const Ln = (th, en, gloss) => ({ th, en, gloss });
window.SONGS = [
  {
    id: 'bruder-jakob',
    title: 'Bruder Jakob',
    titleEn: 'Brother Jakob',
    artist: 'Traditional · a children\'s round',
    source: yt('Bruder Jakob Kinderlied'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'You already know the tune: Frère Jacques, Are you sleeping, Brother John? This is how German children sing it. The easiest place to start.',
    sections: [
      { name: 'Song', lines: [
        Ln('Bruder Jakob, Bruder Jakob', 'Brother Jakob, Brother Jakob', [['Brother', 'Bruder'], ['Jakob', 'Jakob']]),
        Ln('schläfst du noch? schläfst du noch?', 'are you still sleeping? are you still sleeping?', [['are', 'schläfst'], ['you', 'du'], ['still', 'noch'], ['sleeping', 'schläfst']]),
        Ln('hörst du nicht die Glocken?', "don't you hear the bells?", [["don't", 'nicht'], ['you', 'du'], ['hear', 'hörst'], ['the', 'die'], ['bells', 'Glocken']]),
        Ln('ding, dang, dong, ding, dang, dong', 'ding, dang, dong', [['ding', 'ding'], ['dang', 'dang'], ['dong', 'dong']]),
      ] },
    ],
    words: [
      { id: 'song-bruder', en: 'brother', th: 'der Bruder' },
      { id: 'song-schlaefst', en: 'are you sleeping? (du)', th: 'schläfst du?' },
      { id: 'song-noch', en: 'still', th: 'noch' },
      { id: 'song-glocken', en: 'the bells', th: 'die Glocken' },
    ],
  },
  {
    id: 'entchen',
    title: 'alle meine Entchen',
    titleEn: 'All My Little Ducks',
    artist: 'Traditional · 19th century',
    source: yt('Alle meine Entchen Kinderlied'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'All my little ducks swim on the lake, heads in the water, tails in the air. Usually the first song a German child learns.',
    sections: [
      { name: 'Song', lines: [
        Ln('alle meine Entchen', 'all my little ducks', [['all', 'alle'], ['my', 'meine'], ['little ducks', 'Entchen']]),
        Ln('schwimmen auf dem See, schwimmen auf dem See', 'swim on the lake, swim on the lake', [['swim', 'schwimmen'], ['on', 'auf'], ['the', 'dem'], ['lake', 'See']]),
        Ln('Köpfchen in das Wasser', 'little heads in the water', [['little heads', 'Köpfchen'], ['in', 'in'], ['the', 'das'], ['water', 'Wasser']]),
        Ln("Schwänzchen in die Höh'", 'little tails up high', [['little tails', 'Schwänzchen'], ['in', 'in'], ['the', 'die'], ['air', "Höh'"]]),
      ] },
    ],
    words: [
      { id: 'song-alle', en: 'all', th: 'alle' },
      { id: 'song-schwimmen', en: 'to swim', th: 'schwimmen' },
      { id: 'song-see', en: 'the lake', th: 'der See' },
      { id: 'song-ente', en: 'the duck', th: 'die Ente' },
    ],
  },
  {
    id: 'tannenbaum',
    title: 'O Tannenbaum',
    titleEn: 'O Christmas Tree',
    artist: 'Ernst Anschütz, 1824 · traditional tune',
    source: yt('O Tannenbaum Weihnachtslied'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'O fir tree, how faithful are your leaves: green not only in summer, but in winter too, when it snows. The tune you know as O Christmas Tree.',
    sections: [
      { name: 'Verse', lines: [
        Ln('o Tannenbaum, o Tannenbaum', 'o fir tree, o fir tree', [['o', 'o'], ['fir tree', 'Tannenbaum']]),
        Ln('wie treu sind deine Blätter!', 'how faithful are your leaves!', [['how', 'wie'], ['faithful', 'treu'], ['are', 'sind'], ['your', 'deine'], ['leaves', 'Blätter']]),
        Ln('du grünst nicht nur zur Sommerzeit', 'you are green not only in summertime', [['you', 'du'], ['are green', 'grünst'], ['not', 'nicht'], ['only', 'nur'], ['in', 'zur'], ['summertime', 'Sommerzeit']]),
        Ln('nein, auch im Winter, wenn es schneit', 'no, in winter too, when it snows', [['no', 'nein'], ['in', 'im'], ['winter', 'Winter'], ['too', 'auch'], ['when', 'wenn'], ['it', 'es'], ['snows', 'schneit']]),
      ] },
    ],
    words: [
      { id: 'song-tannenbaum', en: 'the fir tree; the Christmas tree', th: 'der Tannenbaum' },
      { id: 'song-treu', en: 'faithful, loyal', th: 'treu' },
      { id: 'song-blaetter', en: 'the leaves', th: 'die Blätter' },
      { id: 'song-gruen', en: 'green', th: 'grün' },
    ],
  },
  {
    id: 'stille-nacht',
    title: 'Stille Nacht',
    titleEn: 'Silent Night',
    artist: 'Joseph Mohr and Franz Xaver Gruber, 1818',
    source: yt('Stille Nacht heilige Nacht'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Silent Night was first sung in German, in a small church near Salzburg, on Christmas Eve 1818. This is the first verse.',
    sections: [
      { name: 'Verse', lines: [
        Ln('stille Nacht, heilige Nacht', 'silent night, holy night', [['silent', 'stille'], ['night', 'Nacht'], ['holy', 'heilige']]),
        Ln('alles schläft, einsam wacht', 'all is asleep, alone awake', [['all', 'alles'], ['is asleep', 'schläft'], ['alone', 'einsam'], ['awake', 'wacht']]),
        Ln('nur das traute hochheilige Paar', 'only the dear, most holy couple', [['only', 'nur'], ['the', 'das'], ['dear', 'traute'], ['most holy', 'hochheilige'], ['couple', 'Paar']]),
        Ln('holder Knabe im lockigen Haar', 'lovely boy with curly hair', [['lovely', 'holder'], ['boy', 'Knabe'], ['with', 'im'], ['curly', 'lockigen'], ['hair', 'Haar']]),
        Ln('schlaf in himmlischer Ruh', 'sleep in heavenly peace', [['sleep', 'schlaf'], ['in', 'in'], ['heavenly', 'himmlischer'], ['peace', 'Ruh']]),
        Ln('schlaf in himmlischer Ruh', 'sleep in heavenly peace', [['sleep', 'schlaf'], ['in', 'in'], ['heavenly', 'himmlischer'], ['peace', 'Ruh']]),
      ] },
    ],
    words: [
      { id: 'song-still', en: 'silent, quiet', th: 'still' },
      { id: 'song-heilig', en: 'holy', th: 'heilig' },
      { id: 'song-schlafen', en: 'to sleep', th: 'schlafen' },
      { id: 'song-himmel', en: 'heaven; the sky', th: 'der Himmel' },
    ],
  },
  {
    id: 'psalm-23',
    title: 'der Herr ist mein Hirte',
    titleEn: 'The Lord Is My Shepherd',
    artist: 'Psalm 23 · Luther Bible, 1912',
    source: yt('Der Herr ist mein Hirte Lied'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Psalm 23:1: the Lord is my shepherd, I shall not want, in the words of Martin Luther\'s Bible.',
    sections: [
      { name: 'Song', lines: [
        Ln('der Herr ist mein Hirte', 'the Lord is my shepherd', [['the', 'der'], ['Lord', 'Herr'], ['is', 'ist'], ['my', 'mein'], ['shepherd', 'Hirte']]),
        Ln('mir wird nichts mangeln', 'I shall lack nothing', [['I', 'mir'], ['shall', 'wird'], ['lack', 'mangeln'], ['nothing', 'nichts']]),
      ] },
    ],
    words: [
      { id: 'song-herr', en: 'the Lord; Mr', th: 'der Herr' },
      { id: 'song-hirte', en: 'the shepherd', th: 'der Hirte' },
      { id: 'song-nichts', en: 'nothing', th: 'nichts' },
    ],
  },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections) for (const l of sec.lines) if (!l.rom) l.rom = window.LANG.romanize(l.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
