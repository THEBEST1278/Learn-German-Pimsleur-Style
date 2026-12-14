// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [German, pronunciation (null: made from the spelling), meaning]   gender marks {m|f} and {>m|f} as in course.js
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['guten Morgen, wie geht es Ihnen?', null, 'Good morning, how are you?'],
    ['guten Abend, gut, danke', null, 'Good evening, fine, thanks.'],
    ['hallo, ich heiße Lena', null, 'Hello, my name is Lena.'],
    ['danke schön und auf Wiedersehen', null, 'Thank you very much and goodbye.'],
  ] },
  { unit: 'getting-by', items: [
    ['ich spreche nicht Deutsch', null, "I don't speak German."],
    ['sprechen Sie ein bisschen Englisch?', null, 'Do you speak a little English?'],
    ['ich verstehe ein bisschen', null, 'I understand a little.'],
    ['Entschuldigung, ich weiß das nicht', null, "Sorry, I don't know that."],
  ] },
  { unit: 'numbers', items: [
    ['zwei und drei', null, 'Two and three.'],
    ['zehn, elf, zwölf', null, 'Ten, eleven, twelve.'],
    ['sieben oder acht?', null, 'Seven or eight?'],
    ['einundzwanzig, nicht zwanzig', null, 'Twenty-one, not twenty.'],
  ] },
  { unit: 'money', items: [
    ['das kostet zwölf Euro', null, 'That costs twelve euros.'],
    ['das ist nicht teuer', null, "That's not expensive."],
    ['kann ich bar zahlen?', null, 'Can I pay cash?'],
    ['die Rechnung ist zu teuer', null, 'The bill is too expensive.'],
  ] },
  { unit: 'want-have-can', items: [
    ['ich möchte Wasser', null, "I'd like water."],
    ['haben Sie eine Frage?', null, 'Do you have a question?'],
    ['ich brauche WLAN', null, 'I need wifi.'],
    ['kann ich Ihnen helfen?', null, 'Can I help you?'],
  ] },
  { unit: 'question-words', items: [
    ['wo ist das Wasser?', null, 'Where is the water?'],
    ['wer ist das?', null, 'Who is that?'],
    ['warum nicht?', null, 'Why not?'],
    ['wann kommst du?', null, 'When are you coming?'],
  ] },
  { unit: 'cafe', items: [
    ['einen Tee ohne Milch, bitte', null, 'A tea without milk, please.'],
    ['ein Glas Bier, bitte', null, 'A glass of beer, please.'],
    ['einen Kaffee zum Mitnehmen', null, 'A coffee to go.'],
    ['Kuchen mit Zucker', null, 'Cake with sugar.'],
  ] },
  { unit: 'food', items: [
    ['ich habe keinen Hunger', null, "I'm not hungry."],
    ['das Brot schmeckt gut', null, 'The bread is delicious.'],
    ['Fisch mit Kartoffeln, bitte', null, 'Fish with potatoes, please.'],
    ['ich esse kein Fleisch', null, "I don't eat meat."],
  ] },
  { unit: 'shopping', items: [
    ['die Jacke ist zu klein', null, 'The jacket is too small.'],
    ['ich suche den Supermarkt', null, "I'm looking for the supermarket."],
    ['die Bäckerei ist geschlossen', null, 'The bakery is closed.'],
    ['ich nehme die Jacke', null, "I'll take the jacket."],
  ] },
  { unit: 'directions', items: [
    ['die Toilette ist links', null, 'The toilet is on the left.'],
    ['der Bahnhof ist nicht weit', null, "The station isn't far."],
    ['ist die Straße hier?', null, 'Is the street here?'],
    ['geradeaus, dann rechts', null, 'Straight ahead, then right.'],
  ] },
  { unit: 'transport', items: [
    ['der Bus hat Verspätung', null, 'The bus is late.'],
    ['wann fährt der Bus?', null, 'When does the bus leave?'],
    ['eine Fahrkarte, einfach', null, 'A ticket, one way.'],
    ['ein Taxi zum Bahnhof, bitte', null, 'A taxi to the station, please.'],
  ] },
  { unit: 'airport', items: [
    ['mein Flug hat Verspätung', null, 'My flight is late.'],
    ['wo ist mein Koffer?', null, 'Where is my suitcase?'],
    ['ich bin für zwei Wochen hier', null, "I'm here for two weeks."],
    ['wann ist der Abflug?', null, 'When is the departure?'],
  ] },
  { unit: 'hotel', items: [
    ['ein Zimmer für eine Nacht', null, 'A room for one night.'],
    ['der Schlüssel funktioniert nicht', null, "The key doesn't work."],
    ['haben Sie WLAN?', null, 'Do you have wifi?'],
    ['das Frühstück ist um acht', null, 'Breakfast is at eight.'],
  ] },
  { unit: 'about-you', items: [
    ['ich wohne in Amerika', null, 'I live in America.'],
    ['ich bin {Student|Studentin} in Berlin', null, "I'm a student in Berlin."],
    ['wo wohnst du jetzt?', null, 'Where do you live now?'],
    ['bist du {>Amerikaner|Amerikanerin}?', null, 'Are you American?'],
  ] },
  { unit: 'family', items: [
    ['mein Bruder hat zwei Kinder', null, 'My brother has two children.'],
    ['meine Schwester ist verheiratet', null, 'My sister is married.'],
    ['meine Eltern wohnen in Berlin', null, 'My parents live in Berlin.'],
    ['das ist mein Sohn', null, 'That is my son.'],
  ] },
  { unit: 'free-time', items: [
    ['ich spiele gern Fußball', null, 'I like to play football.'],
    ['gehen wir ins Kino?', null, 'Shall we go to the cinema?'],
    ['am Wochenende koche ich', null, 'On the weekend I cook.'],
    ['ich lese gern am Wochenende', null, 'I like to read on the weekend.'],
  ] },
  { unit: 'days', items: [
    ['heute ist Freitag', null, 'Today is Friday.'],
    ['am Sonntag habe ich Zeit', null, 'On Sunday I have time.'],
    ['morgen ist Samstag', null, 'Tomorrow is Saturday.'],
    ['gestern war Donnerstag', null, 'Yesterday was Thursday.'],
  ] },
  { unit: 'telling-time', items: [
    ['es ist acht Uhr', null, "It's eight o'clock."],
    ['um halb neun', null, 'At half past eight.'],
    ['am Abend um zehn', null, 'In the evening at ten.'],
    ['jetzt ist es Viertel nach drei', null, "Now it's quarter past three."],
  ] },
  { unit: 'weather', items: [
    ['heute ist es kalt', null, "Today it's cold."],
    ['im Sommer ist es heiß', null, "In summer it's hot."],
    ['im Winter schneit es', null, 'In winter it snows.'],
    ['morgen regnet es', null, "Tomorrow it's raining."],
  ] },
  { unit: 'feelings', items: [
    ['ich bin nicht müde', null, "I'm not tired."],
    ['bist du glücklich?', null, 'Are you happy?'],
    ['ich bin ein bisschen nervös', null, "I'm a little nervous."],
    ['heute bin ich traurig', null, "Today I'm sad."],
  ] },
  { unit: 'health', items: [
    ['mein Sohn hat Fieber', null, 'My son has a fever.'],
    ['wo ist das Krankenhaus?', null, 'Where is the hospital?'],
    ['ich brauche eine Apotheke', null, 'I need a pharmacy.'],
    ['ich habe keine Kopfschmerzen', null, "I don't have a headache."],
  ] },
  { unit: 'phone', items: [
    ['ich rufe morgen zurück', null, "I'll call back tomorrow."],
    ['wer ist da?', null, "Who's there?"],
    ['schreib mir später', null, 'Write to me later.'],
    ['mein Handy ist leer', null, 'My phone is dead.'],
  ] },
  { unit: 'holidays', items: [
    ['frohe Weihnachten und viel Glück', null, 'Merry Christmas and good luck.'],
    ['ein Geschenk für meine Mutter', null, 'A present for my mother.'],
    ['viel Spaß am Wochenende!', null, 'Have fun on the weekend!'],
    ['alles Gute, mein Freund!', null, 'All the best, my friend!'],
  ] },
  { unit: 'faith', items: [
    ['ich gehe am Sonntag in die Kirche', null, "On Sunday I'm going to church."],
    ['Gott liebt dich', null, 'God loves you.'],
    ['ich lese die Bibel', null, 'I read the Bible.'],
    ['wir beten zusammen', null, 'We pray together.'],
  ] },
  { unit: 'reactions', items: [
    ['wirklich? das ist toll!', null, "Really? That's great!"],
    ['nein, das stimmt nicht', null, "No, that's not right."],
    ['ja, genau!', null, 'Yes, exactly!'],
    ['vielleicht morgen', null, 'Maybe tomorrow.'],
  ] },
  { unit: 'places', items: [
    ['die Bank ist neben der Post', null, 'The bank is next to the post office.'],
    ['ich gehe in den Park', null, "I'm going to the park."],
    ['das Museum ist in der Altstadt', null, 'The museum is in the old town.'],
    ['meine Schule ist in der Nähe', null, 'My school is nearby.'],
  ] },
  { unit: 'problems', items: [
    ['mein Koffer ist kaputt', null, 'My suitcase is broken.'],
    ['ich habe den Bus verpasst', null, 'I missed the bus.'],
    ['das ist kein Problem', null, "That's not a problem."],
    ['ich habe meinen Schlüssel verloren', null, "I've lost my key."],
  ] },
  { unit: 'opinions', items: [
    ['der Film gefällt mir', null, 'I like the film.'],
    ['ich finde das langweilig', null, 'I find that boring.'],
    ['das ist sehr interessant', null, "That's very interesting."],
    ['Berlin gefällt mir nicht', null, "I don't like Berlin."],
  ] },
  { unit: 'past-1', items: [
    ['ich habe Fisch gegessen', null, 'I ate fish.'],
    ['wir haben Tee getrunken', null, 'We drank tea.'],
    ['hast du gut geschlafen?', null, 'Did you sleep well?'],
    ['ich habe eine Jacke gekauft', null, 'I bought a jacket.'],
  ] },
  { unit: 'past-2', items: [
    ['wir sind nach Wien gefahren', null, 'We went to Vienna.'],
    ['wann bist du gekommen?', null, 'When did you come?'],
    ['ich war gestern zu Hause', null, 'I was at home yesterday.'],
    ['letztes Jahr war ich in Berlin', null, 'Last year I was in Berlin.'],
  ] },
  { unit: 'future', items: [
    ['morgen fahre ich nach Berlin', null, "Tomorrow I'm going to Berlin."],
    ['ich werde dich bald besuchen', null, "I'll visit you soon."],
    ['nächstes Jahr lerne ich Deutsch', null, "Next year I'll learn German."],
    ['morgen wird es kalt', null, 'Tomorrow it will be cold.'],
  ] },
  { unit: 'infinitives', items: [
    ['ich muss heute arbeiten', null, 'I have to work today.'],
    ['kannst du mir helfen?', null, 'Can you help me?'],
    ['ich will nach Hause gehen', null, 'I want to go home.'],
    ['darf ich hier rauchen?', null, 'May I smoke here?'],
  ] },
  { unit: 'connectors', items: [
    ['ich komme, aber nur heute', null, "I'm coming, but only today."],
    ['Kaffee oder Tee?', null, 'Coffee or tea?'],
    ['ich bleibe, weil es regnet', null, "I'm staying, because it's raining."],
    ['wenn du willst, dann gehen wir', null, "If you want, then we'll go."],
  ] },
  { unit: 'story', items: [
    ['zuerst habe ich gegessen', null, 'First I ate.'],
    ['danach sind wir nach Hause gefahren', null, 'After that we went home.'],
    ['plötzlich hat es geregnet', null, 'Suddenly it rained.'],
    ['endlich bin ich zu Hause', null, "At last I'm home."],
  ] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
