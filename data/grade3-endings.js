/* Grade 3 Reading Unit 1: spelling words with -ing and -ed endings, and abstract nouns.
   Question format: [question, [choices...], indexOfCorrectChoice, explanation] */
(function () {
  const unit1 = window.CURRICULUM[3].subjects.find((s) => s.id === "unit1");
  const units = [
    {
      id: "ing-ed", group: "endings", title: "Adding -ing and -ed (drop the e, double the letter, change the y)", sol: "Phonics",
      summary: "Learn the four spelling rules for adding -ing and -ed to a base word, and the three sounds of -ed.",
      points: [
        "-ing and -ed are suffixes. -ing means the action is happening now (jumping). -ed means it already happened (jumped).",
        "Rule 1: Most words just add the ending. jump → jumping, jumped. help → helping, helped. play → playing, played.",
        "Rule 2: Silent e. Drop the e, then add the ending. bake → baking, baked. hope → hoping, hoped. smile → smiling, smiled. use → using, used.",
        "Rule 3: Doubling (1-1-1). If a word has 1 syllable, 1 short vowel, and 1 consonant at the end, double that last consonant. hop → hopping, hopped. stop → stopping, stopped. plan → planning, planned. clap → clapping, clapped.",
        "Do not double if there are two consonants at the end (jump, help, walk) or a long vowel sound with a team (rain → raining, rained).",
        "Never double w, x, or y: snow → snowing, snowed. fix → fixing, fixed. play → playing, played.",
        "Rule 4: Words ending in a consonant plus y. -ing: keep the y (carry → carrying). -ed: change y to i (carry → carried, cry → cried, try → tried, hurry → hurried).",
        "Words ending in a vowel plus y just add the ending: play → played, enjoy → enjoyed, stay → stayed.",
        "-ed has three sounds: /t/ after soft sounds (jumped, walked, helped), /d/ after most others (played, called, rained), and /ed/ after t or d (wanted, needed, planted).",
      ],
      example: "jump → jumping, jumped (just add)\nbake → baking, baked (drop the e)\nhop → hopping, hopped (double the p)\ncarry → carrying, carried (keep y for -ing; y → i for -ed)\nwant → wanted (/ed/ sound)\n\nNOT bakeing, NOT hoping for hop, NOT carryed",
      vocab: [["suffix", "A word part added to the end of a base word."], ["base word", "A word before any ending is added."], ["doubling rule", "Double the last consonant of a short one-syllable word before adding -ing or -ed."], ["silent e", "An e at the end of a word that you don't hear. Drop it before -ing or -ed."], ["past tense", "A verb form that tells about something that already happened."]],
      questions: [
        ["Add -ing to 'bake'.", ["baking", "bakeing", "bakking"], 0, "Drop the silent e, then add -ing."],
        ["Add -ed to 'hope'.", ["hoped", "hopeed", "hopped"], 0, "Drop the e and add -ed. Hopped comes from hop."],
        ["Add -ing to 'hop'.", ["hopping", "hoping", "hoppeing"], 0, "One syllable, one short vowel, one ending consonant: double the p."],
        ["Add -ed to 'stop'.", ["stopped", "stoped", "stopt"], 0, "Double the p: stop → stopped."],
        ["Add -ing to 'jump'.", ["jumping", "jummping", "jumpeing"], 0, "Jump ends in two consonants, so just add -ing."],
        ["Add -ed to 'carry'.", ["carried", "carryed", "carred"], 0, "Consonant + y: change y to i, then add -ed."],
        ["Add -ing to 'carry'.", ["carrying", "carring", "carrieing"], 0, "Keep the y when adding -ing."],
        ["Add -ed to 'play'.", ["played", "plaied", "plad"], 0, "Vowel + y: just add -ed."],
        ["Add -ing to 'snow'.", ["snowing", "snowwing", "snoing"], 0, "Never double the letter w."],
        ["Add -ed to 'plan'.", ["planned", "planed", "plannd"], 0, "Short vowel, one consonant at the end: double the n."],
        ["Add -ing to 'use'.", ["using", "useing", "ussing"], 0, "Drop the silent e: use → using."],
        ["Which word is spelled correctly?", ["clapping", "claping", "clappping"], 0, "Clap is a short one-syllable word: double the p."],
        ["Which word is spelled correctly?", ["tried", "tryed", "tred"], 0, "Change y to i before -ed: try → tried."],
        ["Which word is spelled correctly?", ["smiling", "smileing", "smilling"], 0, "Drop the e: smile → smiling."],
        ["What sound does -ed make in 'wanted'?", ["/ed/", "/t/", "/d/"], 0, "After t or d, -ed makes its own syllable: want-ed."],
        ["What sound does -ed make in 'jumped'?", ["/t/", "/ed/", "/d/"], 0, "After a soft sound like p, -ed says /t/."],
        ["What sound does -ed make in 'played'?", ["/d/", "/ed/", "/t/"], 0, "After y, -ed says /d/."],
        ["Which word does NOT double the last letter before -ing?", ["help", "hop", "run"], 0, "Help ends in two consonants (lp), so just add -ing."],
      ],
      gen: ["ingEd3"],
    },
    {
      id: "abstract-nouns", title: "Abstract Nouns (ideas and feelings you can't touch)", sol: "Grammar",
      summary: "A concrete noun is something you can see or touch. An abstract noun names an idea, feeling, or quality, like kindness or courage.",
      points: [
        "A noun names a person, place, thing, or idea.",
        "Concrete nouns can be seen, touched, heard, smelled, or tasted: dog, apple, teacher, school, music.",
        "Abstract nouns name ideas, feelings, qualities, or things you cannot touch: kindness, courage, freedom, love, honesty, bravery, friendship, happiness.",
        "Test: Can you hold it, see it, or take a picture of it? If not, it is probably abstract.",
        "Many abstract nouns come from describing words (adjectives) or verbs: kind → kindness, brave → bravery, happy → happiness, friend → friendship, free → freedom, honest → honesty.",
        "Common endings that make abstract nouns: -ness, -ship, -dom, -ty, -ment, -ion (sadness, friendship, freedom, honesty, excitement, imagination).",
        "Abstract nouns are common in stories: they tell a story's feelings and lessons, like courage, trust, and hope.",
      ],
      example: "Concrete: dog, ball, cake, teacher, river\nAbstract: kindness, courage, freedom, love, honesty\n\nHer kindness made everyone smile. (abstract)\nShe held a puppy. (puppy = concrete)\n\nkind → kindness    brave → bravery    friend → friendship",
      vocab: [["abstract noun", "A noun that names an idea, feeling, or quality that you can't touch."], ["concrete noun", "A noun you can see, hear, smell, taste, or touch."], ["noun", "A word that names a person, place, thing, or idea."], ["quality", "A trait or feature, like honesty."]],
      questions: [
        ["Which word is an abstract noun?", ["courage", "table", "river"], 0, "You can't touch courage. It is a quality."],
        ["Which word is a concrete noun?", ["apple", "freedom", "love"], 0, "You can see and touch an apple."],
        ["Which sentence has an abstract noun?", ["Her kindness made me smile.", "The dog ran fast.", "I ate a sandwich."], 0, "Kindness is a quality, not a thing you can touch."],
        ["Which abstract noun belongs in the blank? 'It takes ___ to speak in front of the class.'", ["courage", "chair", "pencil"], 0, "Courage is a feeling or quality."],
        ["Which word is NOT an abstract noun?", ["bridge", "bravery", "honesty"], 0, "A bridge is a thing you can touch."],
        ["Which abstract noun comes from the word 'kind'?", ["kindness", "kinder", "kindly"], 0, "kind + ness = kindness."],
        ["Which abstract noun comes from the word 'friend'?", ["friendship", "friendly", "friends"], 0, "friend + ship = friendship."],
        ["Which abstract noun comes from the word 'happy'?", ["happiness", "happily", "happier"], 0, "Change y to i, then add -ness: happiness."],
        ["Which abstract noun comes from the word 'free'?", ["freedom", "freely", "freer"], 0, "free + dom = freedom."],
        ["Which is a test for an abstract noun?", ["You can't see or touch it.", "It is a person.", "It ends in -ing."], 0, "Abstract nouns name ideas and feelings."],
        ["What is the abstract noun in this sentence? 'Their friendship grew over the years.'", ["friendship", "years", "grew"], 0, "Friendship is a relationship, not a thing you can touch."],
        ["What is the abstract noun in this sentence? 'The team celebrated its victory.'", ["victory", "team", "celebrated"], 0, "Victory is an idea. Team is a concrete group of people."],
        ["Which word is a CONCRETE noun?", ["teacher", "honesty", "bravery"], 0, "A teacher is a person you can see."],
        ["Which group has only abstract nouns?", ["love, hope, freedom", "dog, cat, bird", "table, chair, desk"], 0, "You can't touch love, hope, or freedom."],
        ["Which group has only concrete nouns?", ["book, desk, pencil", "joy, trust, peace", "honesty, bravery, hope"], 0, "You can touch all of them."],
        ["Which abstract noun best finishes the sentence? 'The ___ of winning made her jump.'", ["excitement", "ball", "shoe"], 0, "Excitement is a feeling."],
      ],
      gen: ["abstract3"],
    },
  ];
  const at = unit1.units.findIndex((u) => u.id === "silent-letters") + 1;
  unit1.units.splice(at, 0, units[0]);
  unit1.units.push(units[1]);
  const sp = unit1.mixes.find((m) => m.id === "spelling"); if (sp) sp.units = sp.units.concat(["ing-ed"]);
  const wd = unit1.mixes.find((m) => m.id === "words"); if (wd) wd.units = wd.units.concat(["abstract-nouns"]);
  unit1.mixes.push({ id: "week-dec14", label: "📅 This Week: oo sounds, -ing/-ed & abstract nouns (20)", size: 20, units: ["oo-long", "oo-short", "oo-sort", "ing-ed", "abstract-nouns"],
    about: "The two oo sounds, adding -ing and -ed to words, and abstract nouns." });
})();
