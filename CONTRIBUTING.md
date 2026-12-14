# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday German:** standard German as people in Germany say it today, in everyday situations. Use
  *du* with friends and family, *Sie* (*können Sie mir helfen?*) with strangers, in shops and hotels.
- **Capitals:** write nouns, names and the polite *Sie* with a capital, as German does, and everything
  else in lowercase, even at the start of a phrase, so a tapped word always finds its meaning in
  `app/lexicon.js`. *geht's* is one word, and the voices say it as one.
- **Pronunciation guide:** leave `rom` out: it is made from the spelling (`LANG.romanize` in
  `app/lang.js`). If the guide for a word is wrong, add the word to `EXCEPT` there.
- **Gender:** write both forms inline, `{male|female}` for the speaker and `{>to a man|to a woman}` for
  the listener (see `app/course.js`): `ich bin {Student|Studentin}`, `bist du {>Student|Studentin}?`.
- **Check your work:** `node tools/check_course.js` catches mismatches and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
