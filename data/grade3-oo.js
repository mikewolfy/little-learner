/* Grade 3 Reading Unit 1: the two OO sounds.
   Long oo /ū/ as in moon, short oo /ʊ/ as in book, and a sorting section for telling them apart.
   Added to the Phonics unit after the long-vowel sections. Question format: [question, [choices...], indexOfCorrect, explanation] */
(function () {
  const unit1 = window.CURRICULUM[3].subjects.find((s) => s.id === "unit1");
  const units = [
    {
      id: "oo-long", group: "oo-sounds", title: "Long OO as in moon (oo, ew, ue, ui)", sol: "Phonics",
      summary: "The letters oo often say the long /oo/ sound, like the oo in moon. Learn the oo spelling and the other ways to spell the same sound.",
      points: [
        "Long oo is the sound in moon, food, and cool. Your lips make a small round shape and the sound is long: ooooo.",
        "The most common spelling is oo: moon, spoon, pool, cool, zoo, tooth, school, food, boot, balloon.",
        "oo at the END of a word usually says long oo: zoo, too, shampoo, igloo, kangaroo, bamboo.",
        "oo before n, l, t, d, p is very often long oo: moon, noon, pool, stool, boot, root, food, mood, hoop, scoop.",
        "The same sound has other spellings: ew (new, flew, chew), ue (blue, glue, true), ui (fruit, juice, suit), and u_e (rule, flute, tune).",
        "A few words are said two ways by different people: room, broom, roof, root. Both sounds are fine, so don't worry about them.",
        "Spelling trick: if you hear long oo in the MIDDLE of a short word, try oo first (moon, pool, food).",
      ],
      example: "moon → long oo → spelled oo\nzoo → long oo at the END → oo\nblue → long oo at the end → ue\nflew → long oo at the end → ew\nfruit → long oo in the middle → ui\n\nNOT mune, NOT blew for the color, NOT froot",
      vocab: [["long oo", "The /ū/ sound in moon, food, and cool."], ["vowel team", "Two letters that work together to make one vowel sound, like oo."], ["spelling pattern", "A way a sound is usually written, like oo, ew, ue, or ui for long oo."], ["rhyme", "Words that end with the same sound, like moon, spoon, and soon."]],
      questions: [
        ["We saw a lion at the ___.", ["zoo", "zu", "zoe"], 0, "Long oo at the end of a word is spelled oo: zoo."],
        ["The ___ was bright in the night sky.", ["moon", "mune", "moan"], 0, "Long oo in the middle: moon, noon, spoon."],
        ["I ate my soup with a ___.", ["spoon", "spune", "spone"], 0, "Long oo spelled oo: spoon."],
        ["Let's go swimming in the ___.", ["pool", "pol", "pole"], 0, "Pool has the oo team. A 'pole' has a long o sound."],
        ["I lost a baby ___ and the tooth fairy came.", ["tooth", "tuth", "toth"], 0, "Tooth has the oo team: t-oo-th."],
        ["Which word has the long oo sound, like moon?", ["cool", "cot", "coat"], 0, "Cool has the oo team that says /ū/."],
        ["Which word rhymes with 'moon'?", ["spoon", "man", "mine"], 0, "Moon and spoon both end in oon."],
        ["Which word rhymes with 'pool'?", ["school", "pull", "pale"], 0, "Pool and school both end in ool with long oo."],
        ["She popped a red ___ at the party.", ["balloon", "baloon", "ballune"], 0, "bal-loon has two l's and oo."],
        ["Which word has the long oo sound spelled ue?", ["blue", "boot", "fruit"], 0, "Blue ends in ue. Boot is oo and fruit is ui."],
        ["Which word has the long oo sound spelled ew?", ["flew", "food", "clue"], 0, "Flew ends in ew."],
        ["I ate a juicy ___.", ["fruit", "froot", "frewt"], 0, "Long oo spelled ui: fruit, juice, suit."],
        ["Which word does NOT have the long oo sound?", ["cat", "cool", "zoo"], 0, "Cat has a short a."],
        ["The word 'food' has which vowel team?", ["oo", "ew", "ui"], 0, "f-oo-d: oo makes the long oo sound."],
        ["Which word is spelled correctly?", ["school", "skool", "scool"], 0, "S-c-h-o-o-l. The /k/ sound is spelled ch."],
        ["A ___ jumps and has a pouch.", ["kangaroo", "kangaru", "kangeroo"], 0, "Kangaroo ends in oo for long oo."],
      ],
    },
    {
      id: "oo-short", group: "oo-sounds", title: "Short OO as in book (oo, u, ould)", sol: "Phonics",
      summary: "The letters oo can also say a short sound, like the oo in book. Learn the words that use it and other spellings of the same sound.",
      points: [
        "Short oo is the sound in book, foot, and good. It is quick and your lips are only a little round.",
        "It is spelled oo in these common words: book, look, cook, took, hook, shook, good, wood, hood, stood, foot, wool.",
        "Many short oo words end in -k (book, look, cook, took, hook, shook, brook) or -d (good, wood, hood, stood).",
        "Short oo can also be spelled u: put, push, pull, full, bush, bull, sugar.",
        "Short oo can be spelled ould: could, would, should. The l is silent.",
        "Compound words use short oo too: football, notebook, cookbook, woodpecker, neighborhood, understood.",
        "Memory trick: 'Mom took a good look at the cook's book.' Every oo there is short.",
      ],
      example: "book → short oo → oo\nlook, cook, took, hook → all end in -ook\ngood, wood, hood, stood → -ood\nput, push, pull → u says short oo\ncould, would, should → ould\n\nNOT buk, NOT gud, NOT wud",
      vocab: [["short oo", "The /ʊ/ sound in book, foot, and good."], ["compound word", "A word made from two smaller words, like notebook or football."], ["silent letter", "A letter you see but don't hear, like the l in could."], ["rhyme", "Words that end with the same sound, like book, look, and cook."]],
      questions: [
        ["I read a good ___ before bed.", ["book", "buk", "boock"], 0, "Short oo spelled oo: book, look, cook."],
        ["Please ___ at the picture.", ["look", "luk", "loak"], 0, "Look has short oo, like book."],
        ["Dad will ___ dinner tonight.", ["cook", "cuk", "coak"], 0, "Cook ends in -ook with the short oo sound."],
        ["A chair is made of ___.", ["wood", "wud", "woud"], 0, "Short oo spelled oo: wood, good, hood."],
        ["I kicked the ball with my ___.", ["foot", "fut", "fote"], 0, "Foot has short oo, unlike boot, which has long oo."],
        ["Which word has the short oo sound, like book?", ["hook", "hoop", "hope"], 0, "Hook has short oo. Hoop has long oo."],
        ["Which word rhymes with 'look'?", ["took", "lock", "like"], 0, "Look and took both end in ook."],
        ["Which word rhymes with 'good'?", ["stood", "food", "gold"], 0, "Good and stood have the short oo sound. Food has long oo."],
        ["I ___ like to go to the park.", ["would", "wood", "wud"], 0, "Would and wood sound the same, but would means 'was willing to.'"],
        ["You ___ wear a helmet on your bike.", ["should", "shood", "shud"], 0, "Should has the silent l: sh-ould."],
        ["Which word has the short oo sound spelled u?", ["put", "pet", "pat"], 0, "Put says short oo, like book."],
        ["Please ___ the door open.", ["push", "poosh", "pish"], 0, "Push has the short oo sound spelled u."],
        ["Which word is a compound word with short oo?", ["notebook", "cartoon", "balloon"], 0, "Note + book. Book has the short oo."],
        ["Which word does NOT have the short oo sound?", ["moon", "book", "wood"], 0, "Moon has the long oo sound."],
        ["A ___ pecks at the tree.", ["woodpecker", "woodpeker", "wudpecker"], 0, "Wood + pecker. Wood has the short oo sound."],
        ["Which letters are silent in 'could'?", ["l", "c", "d"], 0, "The l is silent in could, would, and should."],
      ],
    },
    {
      id: "oo-sort", group: "oo-sounds", title: "Sorting the Two OO Sounds (moon or book?)", sol: "Phonics",
      summary: "Practice telling long oo (moon) from short oo (book), including tricky look-alike words.",
      points: [
        "oo makes two sounds. Long oo is moon. Short oo is book. Say the word out loud to decide.",
        "Look at the LAST letters. Words ending in -k are almost always short oo (book, look, cook). Words ending in -n, -l, or -p are almost always long oo (moon, pool, hoop).",
        "Pairs that look alike but sound different: food / good, boot / foot, hoop / hook, pool / wool, stool / stood, tool / took.",
        "Four tricky words: blood and flood say short u (like 'bud'). Door and floor say /ôr/ (like 'more'). They are exceptions, so just memorize them.",
        "To check yourself, say the word both ways and listen for the one that sounds like a real word. 'Book' with the moon sound would be 'boook,' which is not a word.",
        "Rhyming helps: if a word rhymes with moon, it has long oo; if it rhymes with book, it has short oo.",
      ],
      example: "Long oo (moon): food, pool, boot, school, spoon, zoo\nShort oo (book): good, wool, foot, stood, took, hook\n\nPairs:\nfood / good   boot / foot   pool / wool   tool / took\n\nTricky: blood, flood (say 'bud', 'flud') and door, floor (say 'dor', 'flor')",
      vocab: [["long oo", "The /ū/ sound in moon."], ["short oo", "The /ʊ/ sound in book."], ["exception", "A word that does not follow the usual pattern, like blood or door."], ["minimal pair", "Two words that differ by one sound, like boot and foot."]],
      questions: [
        ["Which word has the SAME oo sound as 'moon'?", ["food", "good", "book"], 0, "Moon and food both have long oo. Good and book are short."],
        ["Which word has the SAME oo sound as 'book'?", ["foot", "boot", "pool"], 0, "Book and foot are short oo. Boot and pool are long."],
        ["Which pair of words has DIFFERENT oo sounds?", ["food / good", "moon / spoon", "look / took"], 0, "Food is long oo and good is short oo."],
        ["Which pair of words has the SAME oo sound?", ["cook / hook", "boot / foot", "pool / wool"], 0, "Cook and hook both have short oo. The other pairs differ."],
        ["Which word has a long oo sound?", ["tool", "took", "stood"], 0, "Tool rhymes with pool. Took and stood have short oo."],
        ["Which word has a short oo sound?", ["wool", "pool", "cool"], 0, "Wool has short oo. Pool and cool are long."],
        ["Words that end in -k, like book and look, usually have…", ["short oo", "long oo", "no oo"], 0, "Look at the endings: -ook is short oo."],
        ["Words that end in -n, like moon and noon, usually have…", ["long oo", "short oo", "short u"], 0, "-oon is long oo."],
        ["How does 'flood' sound?", ["like 'bud' (short u)", "like 'food' (long oo)", "like 'foot' (short oo)"], 0, "Flood and blood are exceptions that say short u."],
        ["How does 'door' sound?", ["like 'more' (/ôr/)", "like 'moon' (long oo)", "like 'book' (short oo)"], 0, "Door and floor have the /ôr/ sound."],
        ["Which word does NOT have the long oo sound?", ["foot", "boot", "moon"], 0, "Foot has short oo. Boot and moon have long oo."],
        ["Which sentence has short oo in EVERY oo word?", ["The cook took a good look.", "The cool moon is in the pool.", "A goose is at the zoo."], 0, "Cook, took, good, and look are all short oo."],
        ["Which sentence has long oo in EVERY oo word?", ["The cool moon is in the pool.", "The cook took a book.", "He stood on wood."], 0, "Cool, moon, and pool are all long oo."],
        ["Which word rhymes with 'hook'?", ["brook", "hoop", "hope"], 0, "Hook and brook both end in ook."],
        ["Which word rhymes with 'boot'?", ["shoot", "foot", "bat"], 0, "Boot and shoot have long oo. Foot has short oo."],
        ["Which word does NOT belong? food, pool, spoon, book", ["book", "pool", "spoon"], 0, "Book has short oo. The others have long oo."],
      ],
    },
  ];
  const at = unit1.units.findIndex((u) => u.id === "long-u") + 1;
  unit1.units.splice(at, 0, ...units);
  unit1.mixes = (unit1.mixes || []).concat([
    { id: "oo", label: "🌙 OO Sounds Test: moon or book? (20)", size: 20, units: ["oo-long", "oo-short", "oo-sort"],
      about: "Long oo (moon), short oo (book), other spellings of the same sounds, rhymes, and telling look-alike words apart." },
  ]);
  const sp = unit1.mixes.find((m) => m.id === "spelling");
  if (sp) sp.units = sp.units.concat(["oo-long", "oo-short"]);
  const fc = unit1.mixes.find((m) => m.id === "focus");
  if (fc) fc.units = fc.units.concat(["oo-sort"]);
  unit1.units.filter((u) => u.group === "oo-sounds").forEach((u) => { u.gen = ["oo3"]; });
})();
