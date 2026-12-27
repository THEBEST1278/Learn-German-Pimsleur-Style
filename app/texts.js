// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [German, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["geöffnet", null, "Open"],
    ["heute geschlossen", null, "Closed today"],
    ["Ausgang", null, "Exit"],
    ["Toilette", null, "Toilet"],
    ["Apotheke", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Anna introduces herself", kind: "An introduction", lines: [
    ["hallo! ich heiße Anna.", null, "Hello! My name is Anna."],
    ["ich wohne in Berlin.", null, "I live in Berlin."],
    ["ich bin dreißig, und ich bin Lehrerin.", null, "I'm thirty, and I'm a teacher."],
    ["ich bin verheiratet und habe zwei Kinder.", null, "I'm married and I have two children."],
    ["ich mag Musik.", null, "I like music."],
  ], questions: [
    ["How old is Anna?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["hallo! Entschuldigung, ich komme zu spät.", null, "Hi! Sorry, I'm late."],
    ["es regnet sehr viel.", null, "It's raining a lot."],
    ["ich bin im Bus.", null, "I'm on the bus."],
    ["in zehn Minuten bin ich im Café.", null, "I'll be at the café in ten minutes."],
    ["ich habe großen Hunger! bis später!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["geh bitte zum Markt.", null, "Please go to the market."],
    ["wir brauchen Brot, Milch und Eier.", null, "We need bread, milk and eggs."],
    ["und ein Kilo Tomaten.", null, "And a kilo of tomatoes."],
    ["kauf keinen Fisch: das ist zu teuer.", null, "Don't buy fish: it's too expensive."],
    ["danke! bis heute Abend.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Munich", kind: "A message", lines: [
    ["hallo! ich bin jetzt in München.", null, "Hi! I'm in Munich now."],
    ["ich bin zum ersten Mal hier, und es ist sehr schön.", null, "This is my first time here, and it's very beautiful."],
    ["gestern war ich im Museum.", null, "Yesterday I went to the museum."],
    ["das Essen ist sehr gut, und es ist billig.", null, "The food is very good, and it's cheap."],
    ["morgen regnet es, also bleibe ich im Hotel.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["ich vermisse dich!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["hallo, mein Schatz! wie geht es dir heute?", null, "Hello, my dear! How are you today?"],
    ["deine Mutter sagt, du hast Fieber.", null, "Your mum says you have a fever."],
    ["trink Tee und schlaf viel.", null, "Drink tea and sleep a lot."],
    ["geh morgen nicht zur Arbeit.", null, "Don't go to work tomorrow."],
    ["ich bete für dich.", null, "I'm praying for you."],
    ["gute Besserung! Gott segne dich!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["eines Tages ging Julia zum Markt.", null, "One day Julia went to the market."],
    ["plötzlich sagte sie: \"wo ist mein Portemonnaie?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["sie war sehr besorgt.", null, "She was very worried."],
    ["ein Mann sagte: \"ist das Ihr Portemonnaie?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ja! danke!\", sagte Julia.", null, "“Yes! Thank you!” said Julia."],
    ["am Ende war sie glücklich. \"Gott sei Dank!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Julia go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
