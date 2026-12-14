/* Grade 3 Reading Unit 1: bonus questions for the two OO sounds (long oo as in moon, short oo as in book).
   Word-list driven, so every answer is computed from the lists below. */
(function () {
  "use strict";
  const B = window.BONUS;
  const W = (s) => s.trim().split(/\s+/);
  const line = (q, right, wrongs, e) => [q, right].concat(wrongs).join("|") + (e ? "|=>" + e : "");
  function pickK(arr, k, seed, ex) {
    const r = B.rngFrom(B.hash(seed)); const out = []; let g = 0; ex = ex || [];
    while (out.length < k && g++ < 500) { const v = arr[Math.floor(r() * arr.length)]; if (!out.includes(v) && !ex.includes(v)) out.push(v); }
    return out;
  }
  const LONG = W("moon spoon pool cool zoo tooth school food boot balloon noon stool tool hoop scoop goose igloo mood shoot cartoon raccoon bamboo smooth spooky soon fool");
  const SHORT = W("book look cook took hook shook good wood hood foot wool brook notebook football cookie nook crook");
  const OTHER = W("cat boat bed ship road kite cup bone");
  const FAM_L = [W("moon spoon soon noon balloon raccoon cartoon"), W("pool cool stool school tool fool"), W("boot shoot scoot hoot"), W("hoop scoop loop troop"), W("food mood")];
  const FAM_S = [W("book look cook took hook shook brook nook crook"), W("good wood hood stood")];
  const LS = "long oo, like moon", SS = "short oo, like book";

  // ---- long oo ----
  const L = [];
  LONG.forEach((w) => L.push(line("Which word has the long oo sound, like moon?", w, pickK(SHORT, 2, "l1" + w).concat(pickK(OTHER, 1, "lo" + w)), `${w} has the long oo sound, like moon.`)));
  LONG.forEach((w) => L.push(line(`Does '${w}' have long oo (moon) or short oo (book)?`, LS, [SS], `${w} has long oo.`)));
  LONG.forEach((w) => L.push(line("Which word is spelled correctly?", w, [w.replace("oo", "ue"), w.replace("oo", "ew")], `Long oo is spelled oo in ${w}.`)));
  FAM_L.forEach((fam, fi) => fam.forEach((w) => {
    const rest = fam.filter((x) => x !== w), others = [].concat(...FAM_L.filter((_, i) => i !== fi)).concat(SHORT);
    L.push(line(`Which word rhymes with '${rest[0]}'?`, w, pickK(others, 3, "lr" + w), `${w} and ${rest[0]} end with the same sounds.`));
  }));
  L.push(
    "Which words have the long oo sound spelled ue or ew?|blue and flew|book and look|cat and hat|=>Blue is ue and flew is ew. Both say long oo.",
    "Which word has the long oo sound spelled ui?|fruit|foot|fit|=>Fruit has ui.",
    "Which spelling of long oo is at the END of zoo?|oo|ew|ui|=>Zoo ends in oo.",
    "Which spelling of long oo is at the END of new?|ew|oo|ue|=>New ends in ew.",
    "Which spelling of long oo is at the END of blue?|ue|ew|ui|=>Blue ends in ue.",
    "True or false: The word 'moon' has the long oo sound.|True|False|=>It does. The oo says /ū/.",
    "How many oo teams are in 'balloon'?|1|2|0|=>Balloon has one oo; the double l is separate.",
    "Which word has long oo spelled with oo?|noon|none|nine|=>Noon has oo.",
    "What sound does oo usually make in words that end in -n, -l, or -p?|long oo|short oo|short a|=>Think of moon, pool, and hoop."
  );
  BONUS.add("3/unit1/oo-long", L.join("\n"));

  // ---- short oo ----
  const S = [];
  SHORT.forEach((w) => S.push(line("Which word has the short oo sound, like book?", w, pickK(LONG, 2, "s1" + w).concat(pickK(OTHER, 1, "so" + w)), `${w} has the short oo sound, like book.`)));
  SHORT.forEach((w) => S.push(line(`Does '${w}' have long oo (moon) or short oo (book)?`, SS, [LS], `${w} has short oo.`)));
  SHORT.forEach((w) => S.push(line("Which word is spelled correctly?", w, [w.replace("oo", "u"), w.replace("oo", "ou")], `Short oo is spelled oo in ${w}.`)));
  FAM_S.forEach((fam, fi) => fam.forEach((w) => {
    const rest = fam.filter((x) => x !== w), others = [].concat(...FAM_S.filter((_, i) => i !== fi)).concat(LONG);
    S.push(line(`Which word rhymes with '${rest[0]}'?`, w, pickK(others, 3, "sr" + w), `${w} and ${rest[0]} end with the same sounds.`));
  }));
  S.push(
    "Which word has the short oo sound spelled u?|put|pet|pot|=>Put says short oo.",
    "Which word has the short oo sound spelled u?|push|posh|puck|=>Push says short oo.",
    "Which word has the short oo sound spelled u?|pull|pill|pal|=>Pull says short oo.",
    "Which word has a silent l?|could|cold|cool|=>Could, would, and should have a silent l.",
    "Which word has the same sound as 'wood'?|would|word|wad|=>Would and wood sound alike.",
    "Which word has the same sound as 'should'?|good|shoot|shed|=>Should has the short oo sound, like good.",
    "Which word is a compound word with short oo?|notebook|cartoon|balloon|=>Note + book.",
    "Which word is a compound word with short oo?|football|raincoat|moonlight|=>Foot + ball.",
    "True or false: The word 'foot' has the short oo sound.|True|False|=>It does, like book.",
    "True or false: Words ending in -ook, like book and look, usually have short oo.|True|False|=>They do.",
    "Which memory sentence has short oo in every oo word?|Mom took a good look at the cook's book.|The cool moon is in the pool.|A goose is at the zoo.|=>Took, good, look, cook, and book all have short oo."
  );
  BONUS.add("3/unit1/oo-short", S.join("\n"));

  // ---- sorting the two sounds ----
  const T = [];
  LONG.forEach((w) => T.push(line(`Which word has the SAME oo sound as '${w}'?`, pickK(LONG, 1, "t1" + w, [w])[0], pickK(SHORT, 2, "t2" + w).concat(pickK(OTHER, 1, "t3" + w)), `Both have long oo.`)));
  SHORT.forEach((w) => T.push(line(`Which word has the SAME oo sound as '${w}'?`, pickK(SHORT, 1, "t4" + w, [w])[0], pickK(LONG, 2, "t5" + w).concat(pickK(OTHER, 1, "t6" + w)), `Both have short oo.`)));
  LONG.forEach((w) => T.push(line(`Which word does NOT belong with the others? ${pickK(SHORT, 3, "t7" + w).concat([w]).sort().join(", ")}`, w, pickK(SHORT, 3, "t7" + w), `${w} has long oo. The rest have short oo.`)));
  SHORT.forEach((w) => T.push(line(`Which word does NOT belong with the others? ${pickK(LONG, 3, "t8" + w).concat([w]).sort().join(", ")}`, w, pickK(LONG, 3, "t8" + w), `${w} has short oo. The rest have long oo.`)));
  [["food", "good"], ["boot", "foot"], ["pool", "wool"], ["tool", "took"], ["hoop", "hook"], ["stool", "stood"], ["moon", "book"], ["cool", "cook"]].forEach(([a, b]) => {
    T.push(line(`Which pair of words has DIFFERENT oo sounds? (${a} / ${b})`, `${a} and ${b}`, ["moon and spoon", "look and took"], `${a} is long oo and ${b} is short oo, or the other way around.`));
  });
  T.push(
    "How does 'blood' sound?|like 'bud'|like 'food'|like 'book'|=>Blood and flood say short u.",
    "How does 'flood' sound?|like 'bud'|like 'food'|like 'book'|=>Flood and blood say short u.",
    "How does 'door' sound?|like 'more'|like 'moon'|like 'book'|=>Door and floor have the /ôr/ sound.",
    "How does 'floor' sound?|like 'more'|like 'moon'|like 'book'|=>Floor and door have the /ôr/ sound.",
    "Which word does NOT have the long oo sound?|blood|pool|spoon|=>Blood says short u.",
    "Which word does NOT have the short oo sound?|moon|look|good|=>Moon has long oo.",
    "Words that end in -k, like cook, usually have…|short oo|long oo|short a|=>-ook is short oo.",
    "Words that end in -n, like noon, usually have…|long oo|short oo|short a|=>-oon is long oo.",
    "To decide which oo sound a word has, you can…|say it out loud and compare it to moon and book|count the letters|look at the first letter|=>Rhyming and saying it aloud helps."
  );
  BONUS.add("3/unit1/oo-sort", T.join("\n"));
})();
