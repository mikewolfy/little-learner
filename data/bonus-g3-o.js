/* Grade 3 Reading Unit 1: bonus questions for Short O and Long O. Word-list driven. */
(function () {
  "use strict";
  const B = window.BONUS, W = (s) => s.trim().split(/\s+/);
  const line = (q, right, wrongs, e) => [q, right].concat(wrongs).join("|") + (e ? "|=>" + e : "");
  function pickK(arr, k, seed, ex) { const r = B.rngFrom(B.hash(seed)); const out = []; let g = 0; ex = ex || []; while (out.length < k && g++ < 500) { const v = arr[Math.floor(r() * arr.length)]; if (!out.includes(v) && !ex.includes(v)) out.push(v); } return out; }
  const SH = W("hop pot mop dog fox box lock clock rock frog log stop shop block sock hot spot plot knot drop top job cot dot jog fog hog");
  const LG = W("home nose rope stone bone boat coat road soap toast snow grow slow bowl toe hope note robe rode code slope float goat throw yellow window hole pole");
  const PAIRS = [["hop", "hope"], ["not", "note"], ["rob", "robe"], ["rod", "rode"], ["cod", "code"], ["slop", "slope"], ["cop", "cope"], ["mop", "mope"]];
  const S = "short o, like hot", L = "long o, like hope", out = [];
  SH.forEach((w) => out.push(line("Which word has the short o sound, like hot?", w, pickK(LG, 3, "a" + w), `${w} has short o.`)));
  LG.forEach((w) => out.push(line("Which word has the long o sound, like hope?", w, pickK(SH, 3, "b" + w), `${w} has long o.`)));
  SH.forEach((w) => out.push(line(`Does '${w}' have short o (hot) or long o (hope)?`, S, [L], `${w} has short o.`)));
  LG.forEach((w) => out.push(line(`Does '${w}' have short o (hot) or long o (hope)?`, L, [S], `${w} has long o.`)));
  PAIRS.forEach(([a, b]) => {
    out.push(line(`Add a silent e to '${a}'. Which word do you make?`, b, [a + "ee", a + a[a.length - 1], a.replace("o", "oa")], `${a} → ${b}.`));
    out.push(line(`Which word has the SHORT o sound? (${a} / ${b})`, a, [b], `${a} is short o; ${b} is long o.`));
    out.push(line(`Which word has the LONG o sound? (${a} / ${b})`, b, [a], `${b} has silent e, so o is long.`));
  });
  SH.forEach((w) => out.push(line(`Which word does NOT belong with the others? ${pickK(LG, 3, "c" + w).concat([w]).sort().join(", ")}`, w, pickK(LG, 3, "c" + w), `${w} has short o; the rest have long o.`)));
  out.push(
    "Which word is spelled correctly?|clock|cloke|cloack|=>Short o with ck: clock.",
    "Which word is spelled correctly?|stone|stoan|stown|=>Silent e: stone.",
    "Which word is spelled correctly?|toast|tost|towst|=>Long o spelled oa: toast.",
    "Which word is spelled correctly?|snow|sno|snoa|=>Long o at the end is often ow.",
    "True or false: A short o word has a silent e at the end.|False|True|=>Silent e makes the vowel long.",
    "True or false: The word 'go' has the long o sound.|True|False|=>Go says its name.",
    "True or false: The word 'not' has the long o sound.|False|True|=>Not has short o; note has long o.",
    "What does adding silent e to a word like 'hop' do?|makes the o long|makes the o silent|makes the word shorter|=>hop → hope."
  );
  BONUS.add("3/unit1/o-short-long", out.join("\n"));
})();
