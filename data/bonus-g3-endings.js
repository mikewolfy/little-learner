/* Grade 3 Reading Unit 1: bonus questions for adding -ing / -ed and for abstract nouns. Word-list driven. */
(function () {
  "use strict";
  const B = window.BONUS, W = (s) => s.trim().split(/\s+/);
  const line = (q, right, wrongs, e) => [q, right].concat(wrongs).join("|") + (e ? "|=>" + e : "");
  function pickK(arr, k, seed, ex) { const r = B.rngFrom(B.hash(seed)); const out = []; let g = 0; ex = ex || []; while (out.length < k && g++ < 500) { const v = arr[Math.floor(r() * arr.length)]; if (!out.includes(v) && !ex.includes(v)) out.push(v); } return out; }
  // [base, ing, ed]
  const E = [["bake", "baking", "baked"], ["hope", "hoping", "hoped"], ["smile", "smiling", "smiled"], ["use", "using", "used"], ["race", "racing", "raced"], ["love", "loving", "loved"], ["dance", "dancing", "danced"], ["close", "closing", "closed"], ["share", "sharing", "shared"], ["name", "naming", "named"]];
  const D = [["hop", "hopping", "hopped"], ["stop", "stopping", "stopped"], ["plan", "planning", "planned"], ["clap", "clapping", "clapped"], ["grab", "grabbing", "grabbed"], ["skip", "skipping", "skipped"], ["drip", "dripping", "dripped"], ["nod", "nodding", "nodded"], ["hug", "hugging", "hugged"], ["rub", "rubbing", "rubbed"], ["trip", "tripping", "tripped"], ["shop", "shopping", "shopped"]];
  const J = [["jump", "jumping", "jumped"], ["help", "helping", "helped"], ["walk", "walking", "walked"], ["play", "playing", "played"], ["snow", "snowing", "snowed"], ["fix", "fixing", "fixed"], ["rain", "raining", "rained"], ["paint", "painting", "painted"], ["look", "looking", "looked"], ["stay", "staying", "stayed"], ["enjoy", "enjoying", "enjoyed"], ["call", "calling", "called"]];
  const Y = [["carry", "carrying", "carried"], ["cry", "crying", "cried"], ["try", "trying", "tried"], ["hurry", "hurrying", "hurried"], ["marry", "marrying", "married"], ["worry", "worrying", "worried"], ["copy", "copying", "copied"], ["study", "studying", "studied"]];
  const out = [];
  E.forEach(([b, i, e]) => { out.push(line(`Add -ing to '${b}'.`, i, [b + "ing", b + "eing"], `Drop the silent e: ${b} → ${i}.`)); out.push(line(`Add -ed to '${b}'.`, e, [b + "ed", b + "d" + "d"], `Drop the silent e (or just add d): ${b} → ${e}.`)); });
  D.forEach(([b, i, e]) => { const l = b[b.length - 1]; out.push(line(`Add -ing to '${b}'.`, i, [b + "ing", b + "eing"], `Double the ${l}: ${b} → ${i}.`)); out.push(line(`Add -ed to '${b}'.`, e, [b + "ed", b + "d"], `Double the ${l}: ${b} → ${e}.`)); });
  J.forEach(([b, i, e]) => { out.push(line(`Add -ing to '${b}'.`, i, [b + b[b.length - 1] + "ing", b.slice(0, -1) + "ing"], `Just add -ing: ${b} → ${i}.`)); out.push(line(`Add -ed to '${b}'.`, e, [b + b[b.length - 1] + "ed", b.slice(0, -1) + "ed"], `Just add -ed: ${b} → ${e}.`)); });
  Y.forEach(([b, i, e]) => { out.push(line(`Add -ing to '${b}'.`, i, [b.slice(0, -1) + "ing", b.slice(0, -1) + "ieing"], `Keep the y: ${b} → ${i}.`)); out.push(line(`Add -ed to '${b}'.`, e, [b + "ed", b.slice(0, -1) + "ed"], `Change y to i: ${b} → ${e}.`)); });
  const sp = (b, e, wrongs) => out.push(line("Which word is spelled correctly?", e, wrongs, `${e} is the past tense of ${b}.`));
  E.forEach(([b, i, e]) => sp(b, e, [b + "ed", b.slice(0, -1) + "t"]));
  D.forEach(([b, i, e]) => sp(b, e, [b + "ed", b + b[b.length - 1] + b[b.length - 1] + "ed"]));
  J.forEach(([b, i, e]) => sp(b, e, [b + b[b.length - 1] + "ed", b + "t"]));
  Y.forEach(([b, i, e]) => sp(b, e, [b + "ed", b.slice(0, -1) + "ed"]));
  ["wanted", "needed", "planted", "painted", "waited"].forEach((w) => out.push(line(`What sound does -ed make in '${w}'?`, "/ed/ (its own syllable)", ["/t/", "/d/"], "After t or d, -ed says /ed/.")));
  ["jumped", "walked", "helped", "looked", "talked"].forEach((w) => out.push(line(`What sound does -ed make in '${w}'?`, "/t/", ["/ed/", "/d/"], "After a soft sound, -ed says /t/.")));
  ["played", "called", "rained", "cleaned", "opened"].forEach((w) => out.push(line(`What sound does -ed make in '${w}'?`, "/d/", ["/ed/", "/t/"], "After a voiced sound, -ed says /d/.")));
  out.push(
    "Which rule do you use to change 'bake' to 'baking'?|drop the silent e|double the last letter|change y to i|=>Drop the e before -ing.",
    "Which rule do you use to change 'hop' to 'hopped'?|double the last letter|drop the silent e|change y to i|=>Short vowel + one consonant: double it.",
    "Which rule do you use to change 'carry' to 'carried'?|change y to i|drop the silent e|double the last letter|=>Consonant + y: y → i before -ed.",
    "True or false: You double the w in 'snow' before adding -ing.|False|True|=>Never double w, x, or y.",
    "True or false: You change the y to i in 'play' before adding -ed.|False|True|=>Vowel + y just adds -ed: played."
  );
  BONUS.add("3/unit1/ing-ed", out.join("\n"));

  // ---- abstract nouns ----
  const A = W("kindness courage freedom love honesty bravery friendship happiness hope trust excitement sadness peace teamwork pride fear patience loyalty beauty wisdom danger anger joy truth");
  const C = W("table dog apple teacher river pencil school bicycle cookie mountain window shoe chair book lamp bridge truck banana");
  const o2 = [];
  A.forEach((w) => o2.push(line("Which word is an ABSTRACT noun?", w, pickK(C, 3, "a" + w), `${w} names an idea or feeling you can't touch.`)));
  C.forEach((w) => o2.push(line("Which word is a CONCRETE noun?", w, pickK(A, 3, "c" + w), `You can see and touch a ${w}.`)));
  A.forEach((w) => o2.push(line(`Is '${w}' a concrete or an abstract noun?`, "abstract noun", ["concrete noun"], `${w} is an idea, feeling, or quality.`)));
  C.forEach((w) => o2.push(line(`Is '${w}' a concrete or an abstract noun?`, "concrete noun", ["abstract noun"], `You can touch a ${w}.`)));
  [["kind", "kindness"], ["brave", "bravery"], ["friend", "friendship"], ["free", "freedom"], ["happy", "happiness"], ["sad", "sadness"], ["honest", "honesty"], ["excited", "excitement"], ["loyal", "loyalty"], ["wise", "wisdom"]].forEach(([b, n]) => o2.push(line(`Which abstract noun comes from the word '${b}'?`, n, pickK(A, 3, "d" + n, [n]), `${b} → ${n}.`)));
  o2.push(
    "What is an abstract noun?|a noun that names an idea or feeling|a noun you can touch|a verb ending in -ing|=>Think kindness, courage, hope.",
    "What is a concrete noun?|a noun you can see or touch|a noun that names a feeling|a describing word|=>Think apple or teacher.",
    "Which ending often makes an abstract noun?|-ness|-ing|-ed|=>kind → kindness.",
    "Which ending often makes an abstract noun?|-ship|-ly|-ed|=>friend → friendship.",
    "Which ending often makes an abstract noun?|-dom|-ing|-s|=>free → freedom."
  );
  BONUS.add("3/unit1/abstract-nouns", o2.join("\n"));
})();
