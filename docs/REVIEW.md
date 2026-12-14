# Checking the German: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would a German speaker actually say it this way?** The course teaches everyday spoken German, not
   textbook German. If people would say it differently, change it.
2. **Gender forms.** Some phrases have a male and a female version, written like `{Student|Studentin}`
   (the speaker) or `{>Student|Studentin}` (the person spoken to). Please check both.
3. **The pronunciation guide.** It is made from the spelling, with the stressed syllable in capitals:
   *DAHN-kuh*, *fehr-SHTAY-uh*. Does it give a fair idea of the sound? A wrong word can be fixed in
   `EXCEPT` in [app/lang.js](../app/lang.js).
4. **The English meaning** and the short notes the narrator reads.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `how-are-you`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **Spelling and sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*schon* / *schön*).
- **Word patterns** in [app/etymology.js](../app/etymology.js): English and German words that match.
- **Songs** in [app/songs.js](../app/songs.js): traditional lyrics, and their translations.

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `for-here` | *zum hier Essen*: natural, or *zum hier Trinken*, *für hier*? |
| `can-i` | *kann ich reinkommen?*: or *darf ich reinkommen?* |
| `check-out` | *wann muss ich auschecken?*: natural in a hotel? |
| `want` | *ich will nach Hause*: too blunt for beginners? |
| `stolen` | *mein Handy wurde gestohlen*: or *man hat mir mein Handy gestohlen*? |
| `what-work` | *was machst du beruflich?*: natural among young people? |
| `are-you-german` | *bist du Deutscher / Deutsche?*: the two forms sound almost the same; fine? |
| `half-three` | The note explains *halb drei* as 2:30. Clear enough? |
| Pronunciation | The guide writes *ö* as *ur*, *ü* as *ew* and *ch* as *kh*. Good defaults? |
