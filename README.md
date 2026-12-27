# Learn German by Ear

*Deutsch lernen mit den Ohren*

A free, audio-first course in **German** for English speakers. It works like Pimsleur and Anki
combined: **you learn by listening and speaking, with no reading required at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear: the same method and engine, adapted for German.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From week two: Letters.** Five minutes on how German says the letters.
4. **When you have spare minutes: Listen.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (German → English, trains the ear) and *How do you say…?* (English →
  German, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Jonas and Lena
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from its
  end, saying the line before you hear it, lines coming back at growing intervals, and the conversation
  again at the end.
- **Letters** teaches how German says the alphabet you already know ([app/letters.js](app/letters.js)):
  the vowels, the vowel teams (*ei*, *ie*, *au*, *eu*), the umlauts (*ä*, *ö*, *ü*), and the spellings
  that sound different from English (*w*, *v*, *z*, *j*, *sch*, *sp*, *st*, *ch*, *ß*, the *r*).
  **Read** shows phrases you already know by ear, written, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: who a phrase is said to, sound
  pairs (*schon* / *schön*, *Wein* / *wie*, *Kirche* / *Kirsche*), and new sentences made only of words
  you know.
- **Patterns** (Words › Patterns): German and English are sisters. English *th* is German *d*
  (*danke*, *drei*), English *t* is *z* or *ss* (*zehn*, *Wasser*), English *p* is *f* (*Apfel*,
  *helfen*): learn the change and guess the word.
- **Songs:** traditional German songs, taught line by line: *Bruder Jakob*, *Alle meine Entchen*,
  *O Tannenbaum*, *Stille Nacht* and Psalm 23.
- **Follow along:** while German plays, the text and its pronunciation guide are shown with the word
  being spoken lit up. Tap a word to hear it on its own and see what it means.

### The pronunciation guide

German spelling is regular, so the guide is made from it (`LANG.romanize` in [app/lang.js](app/lang.js)),
split into syllables with the stressed one in capitals: *danke* is *DAHN-kuh*, *verstehe* is
*fehr-SHTAY-uh*. *ei* is *eye*, *ie* is *ee*, *eu* is *oy*, *au* is *ow*, *ö* is *ur*, *ü* is *ew*,
*ch* is *kh* (as in Scottish loch), *sch* is *sh*, *w* is *v*, *z* is *ts*, an unstressed *e* is *uh*
and a final *-er* is *uh*. Words the rules get wrong have their guide written out in `EXCEPT` in
`app/lang.js`.

### Him or her

Some German words change with who is speaking and who is being spoken to. "I'm a student" is *ich bin
Student* from a man and *ich bin Studentin* from a woman; "are you a student?" is *bist du Student?* to a
man and *bist du Studentin?* to a woman. The app asks two things and fills in every phrase to match:

- **I speak as** a man or a woman: your own forms.
- **I'm talking to** a man or a woman: the listener's forms.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html).

## Status

- **The engine** works for German: computer voices (Microsoft's Conrad and Katja, from Germany, called
  Jonas and Lena in the app), follow-along text with the pronunciation guide, both gender settings,
  native speaker audio, sync between devices.
- **A1, Units 1 to 28:** greetings, getting by, numbers, money, want / have / can, questions, the café,
  food, shopping, directions, trains and buses, the airport, the hotel, about you, family, free time,
  days, time, weather, feelings, health, the phone, holidays, faith, reactions, around town, problems,
  opinions.
- **A2, Units 29 to 34:** the past (with haben and with sein), the future, want to / have to / can,
  but / because / if, telling a story.
- **Letters**, Sounds and Read, a printable chart; **Listen** (12 sound pairs, new sentences in 34 sets);
  9 word patterns; five songs.

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md).

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about German the engine needs: codes, voices, gender forms, the pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          spelling and sounds, for the Letters tab
app/tones.js            the sound pairs for Listen › Tricky sounds (German has no tones)
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories, and the word patterns (Words › Patterns)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`:

```js
{ id: 'want-coffee', en: "I'd like a coffee", th: 'ich möchte einen Kaffee' },
```

`{male|female}` is the speaker's form, `{>to a man|to a woman}` the listener's. The pronunciation guide is made from the spelling. Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: gender marks, missing meanings
python tools/generate_audio.py      # computer voices for every new phrase and form
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
