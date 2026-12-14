/* Grade 3 Reading Unit 1: Short O and Long O together (cot vs. cone), including silent-e pairs like hop / hope.
   Question format: [question, [choices...], indexOfCorrectChoice, explanation] */
(function () {
  const unit1 = window.CURRICULUM[3].subjects.find((s) => s.id === "unit1");
  const unit = {
    id: "o-short-long", group: "o-sounds", title: "Short O and Long O (hop or hope?)", sol: "Phonics",
    summary: "Compare the short o sound in hop with the long o sound in hope, and learn how silent e, oa, and ow change the sound.",
    points: [
      "Short o says /ŏ/, the sound in hot, dog, and box. Your mouth opens wide, like at the doctor: ahh.",
      "Short o is usually a single o between consonants (a CVC word): hop, pot, mop, dog, fox, lock, frog, stop.",
      "Long o says its own name, /ō/, the sound in hope, boat, and snow.",
      "Silent e changes short o into long o: hop → hope, not → note, rob → robe, rod → rode, cod → code, slop → slope.",
      "Long o can also be spelled oa (boat, coat, road), ow (snow, grow, slow), and oe (toe).",
      "If there is no silent e and no team, a single o between consonants is usually short: pot, not, top, clock.",
      "A few words with o say long o even without a team: go, no, so, hello, cold, gold, told, most, ghost.",
      "Spelling check: say the word. If the o says its name, look for silent e, oa, or ow. If it says /ŏ/, it is probably a plain o.",
    ],
    example: "hop (short o) → add silent e → hope (long o)\nnot (short o) → note (long o)\nrob → robe    rod → rode    cod → code\n\nShort o: dog, box, clock, frog, stop\nLong o: bone, boat, snow, toe, go",
    vocab: [["short o", "The /ŏ/ sound in hot, dog, and box."], ["long o", "The /ō/ sound where o says its name, as in hope and boat."], ["silent e", "An e at the end of a word that you don't hear but that makes the vowel before it long."], ["CVC word", "A word with a consonant, a vowel, then a consonant, like hop or pot."], ["vowel team", "Two letters working together to make one vowel sound, like oa."]],
    questions: [
      ["Which word has the SHORT o sound?", ["hop", "hope", "home"], 0, "Hop is a CVC word with a short o. Hope has silent e."],
      ["Which word has the LONG o sound?", ["note", "not", "nod"], 0, "Note has silent e, so the o says its name."],
      ["Add a silent e to 'hop'. What new word do you make?", ["hope", "hoop", "hopp"], 0, "Silent e makes the o long: hop → hope."],
      ["Add a silent e to 'rob'. What new word do you make?", ["robe", "robb", "roab"], 0, "Rob → robe. The o changes from short to long."],
      ["The ___ jumped from lily pad to lily pad.", ["frog", "froge", "froag"], 0, "Frog is a short o word with no silent e."],
      ["I live in a ___ with a red door.", ["home", "hom", "hoam"], 0, "Home uses silent e for long o."],
      ["Please ___ the light when you leave.", ["stop", "stope", "stoap"], 0, "Short o: stop. (Stope is not a word.)"],
      ["Mom wrote me a ___ for lunch.", ["note", "not", "noat"], 0, "Silent e makes the o say its name: note."],
      ["The ___ has a bushy tail.", ["fox", "foxe", "foax"], 0, "Fox has a short o."],
      ["A ___ floats on the water.", ["boat", "bot", "bote"], 0, "Long o spelled oa: boat."],
      ["We built a ___ man.", ["snow", "sno", "snoa"], 0, "Long o at the end of a word is often ow: snow."],
      ["Which word has the same vowel sound as 'dog'?", ["clock", "cone", "road"], 0, "Dog and clock have short o."],
      ["Which word has the same vowel sound as 'bone'?", ["rope", "rock", "pot"], 0, "Bone and rope have long o with silent e."],
      ["Which pair has DIFFERENT o sounds?", ["pop / pope", "hot / not", "dog / log"], 0, "Pop has short o. Pope has long o."],
      ["Which pair has the SAME o sound?", ["hot / not", "rod / rode", "cod / code"], 0, "Hot and not both have short o. The other pairs change from short to long."],
      ["Which word does NOT have a short o sound?", ["boat", "box", "sock"], 0, "Boat has the long o sound spelled oa."],
      ["Which word does NOT have a long o sound?", ["block", "bone", "bowl"], 0, "Block has a short o."],
      ["Which word is spelled correctly?", ["clock", "cloke", "cloack"], 0, "Short o with ck: clock."],
    ],
    gen: ["o3"],
  };
  const at = unit1.units.findIndex((u) => u.id === "long-o") + 1;
  unit1.units.splice(at, 0, unit);
  const sp = unit1.mixes && unit1.mixes.find((m) => m.id === "spelling");
  if (sp) sp.units = sp.units.concat(["o-short-long"]);
  const fc = unit1.mixes && unit1.mixes.find((m) => m.id === "focus");
  if (fc) fc.units = fc.units.concat(["o-short-long"]);
})();
