/* Grade 3 bonus banks: fractions (unit fractions, improper/mixed, composing/decomposing), ecosystems, story elements. */
(function () {
  "use strict";
  const B = window.BONUS, T = B.T, ri = T.ri, pick = T.pick;
  const A = (k, t) => B.add(k, t.split("\n").filter((x) => x.trim()).join("\n"));
  const uniq = (r, right, wrongs) => T.mc(r, right, wrongs.filter((x, i) => x !== right && wrongs.indexOf(x) === i), (rr) => `${ri(rr, 1, 9)}/${ri(rr, 10, 12)}`);

  /* ---- fractions ---- */
  const FU = "3/math/frac-unit";
  B.tpl(FU, (r) => { const d = pick(r, [3, 4, 5, 6, 8, 10]), n = ri(r, 2, d - 1); return [`${Array(n).fill("1/" + d).join(" + ")} = ?`, uniq(r, `${n}/${d}`, [`${n}/${d * n}`, `1/${d * n}`, `${n + d}/${d}`, `${n}/${n + d}`]), 0, `${n} copies of 1/${d} make ${n}/${d}.`]; }, 14);
  B.tpl(FU, (r) => { const d = pick(r, [3, 4, 5, 6, 8, 10]), n = ri(r, 2, d - 1); return [`${n}/${d} is made of how many unit fractions of size 1/${d}?`, T.mc(r, String(n), [String(d), String(n + 1), "1"].filter((x) => x !== String(n)), () => String(ri(r, 10, 20))), 0, `The numerator (${n}) counts the unit fractions.`]; }, 10);
  B.tpl(FU, (r) => { const d = pick(r, [2, 3, 4, 5, 6, 8, 10, 12]); return [`How many pieces of size 1/${d} make 1 whole?`, T.mc(r, String(d), [String(d + 1), String(d - 1), "1"], () => String(d + 2)), 0, `${d}/${d} = 1.`]; }, 8);
  B.tpl(FU, (r) => { const a = pick(r, [2, 3, 4, 5, 6]), b = a + pick(r, [1, 2, 3]); return [`Which is bigger, 1/${a} or 1/${b}?`, T.mc(r, `1/${a}`, [`1/${b}`, "They are equal"], () => "Cannot tell"), 0, `Fewer equal parts means each part is bigger. 1/${a} > 1/${b}.`]; }, 8);
  A(FU, `
What is a unit fraction?|a fraction with 1 as the numerator|a fraction with 1 as the denominator|any fraction|=>1/4 is a unit fraction.
What does the numerator count?|how many unit fractions|how many wholes|the size of each part|=>3/4 is three 1/4 pieces.
3/4 is the same as which sum?|1/4 + 1/4 + 1/4|3 + 4|1/3 + 1/3 + 1/3 + 1/3|=>Three copies of 1/4.
True or false: 4/4 equals 1 whole.|True|False|=>All four parts make the whole.
True or false: 1/8 is bigger than 1/4.|False|True|=>More parts means smaller pieces.
`);

  const FI = "3/math/frac-improper-mixed";
  B.tpl(FI, (r) => { const d = pick(r, [2, 3, 4, 5, 6, 8]), q = ri(r, 1, 4), rem = ri(r, 1, d - 1), n = q * d + rem; return [`Write ${n}/${d} as a mixed number.`, T.mc(r, `${q} ${rem}/${d}`, [`${q + 1} ${rem}/${d}`, `${q} ${d - rem}/${d}`, `${rem} ${q}/${d}`].filter((x) => x !== `${q} ${rem}/${d}`), () => `${q} ${rem}/${d + 1}`), 0, `${n} ÷ ${d} = ${q} R${rem}, so ${q} ${rem}/${d}.`]; }, 16);
  B.tpl(FI, (r) => { const d = pick(r, [2, 3, 4, 5, 6, 8]), q = ri(r, 1, 4), rem = ri(r, 1, d - 1), n = q * d + rem; return [`Write ${q} ${rem}/${d} as an improper fraction.`, T.mc(r, `${n}/${d}`, [`${q + rem}/${d}`, `${q * d}/${d}`, `${n + d}/${d}`], () => `${n + 2}/${d}`), 0, `${q} × ${d} + ${rem} = ${n}, so ${n}/${d}.`]; }, 14);
  B.tpl(FI, (r) => { const d = pick(r, [3, 4, 5, 6, 8]), n = ri(r, 1, d * 2); const kind = n < d ? "proper" : "improper"; return [`Is ${n}/${d} a proper or an improper fraction?`, T.mc(r, kind, ["proper", "improper"].filter((x) => x !== kind), () => "mixed"), 0, n < d ? `${n} is less than ${d}, so it is less than 1: proper.` : `${n} is equal to or bigger than ${d}, so it is 1 or more: improper.`]; }, 10);
  A(FI, `
What is a proper fraction?|a fraction less than 1|a fraction of 1 or more|a whole number and a fraction|=>The numerator is smaller than the denominator.
What is an improper fraction?|a fraction equal to or greater than 1|a fraction less than 1|a unit fraction|=>The numerator is equal to or bigger than the denominator.
What is a mixed number?|a whole number and a fraction together|a fraction less than 1|a fraction with 1 on top|=>Like 2 1/3.
5/5 equals…|1 whole|5|0|=>Five fifths fill one whole.
How do you change an improper fraction to a mixed number?|divide the numerator by the denominator|add the numerator and denominator|multiply them|=>The quotient is the whole number.
How do you change a mixed number to an improper fraction?|whole × denominator + numerator|add the whole to the denominator|multiply the numerator by the whole|=>2 1/3 → 2 × 3 + 1 = 7/3.
True or false: 7/4 is greater than 1.|True|False|=>7 fourths is more than 4 fourths.
`);

  const FC = "3/math/frac-compose";
  B.tpl(FC, (r) => { const d = pick(r, [3, 4, 5, 6, 8, 10]), n = ri(r, 3, d), a = ri(r, 1, n - 1), b = n - a; return [`${n}/${d} = ${a}/${d} + ?`, uniq(r, `${b}/${d}`, [`${b + 1}/${d}`, `${n}/${d}`, `${b}/${d * 2}`, `${Math.max(1, b - 1)}/${d}`]), 0, `${n} − ${a} = ${b}.`]; }, 14);
  B.tpl(FC, (r) => { const d = pick(r, [3, 4, 5, 6, 8, 10]), a = ri(r, 1, d - 2), b = ri(r, 1, d - a - 1); return [`${a}/${d} + ${b}/${d} = ?`, uniq(r, `${a + b}/${d}`, [`${a + b}/${d * 2}`, `${a * b}/${d}`, `${a + b + 1}/${d}`, `${a + b}/${d + d}`]), 0, `Add the numerators; the denominator stays ${d}.`]; }, 12);
  B.tpl(FC, (r) => { const d = pick(r, [3, 4, 5, 6, 8]), a = ri(r, 1, d - 1); return [`${a}/${d} + ? = 1`, uniq(r, `${d - a}/${d}`, [`${d}/${d}`, `${a}/${d}`, `${d - a + 1}/${d}`]), 0, `1 = ${d}/${d}, and ${d} − ${a} = ${d - a}.`]; }, 10);
  B.tpl(FC, (r) => { const d = pick(r, [2, 3, 4, 5, 6, 8]), w = ri(r, 1, 3), n = ri(r, 1, d - 1); return [`Which shows ${w} ${n}/${d} decomposed into wholes and a fraction?`, T.mc(r, `${Array(w).fill("1").join(" + ")} + ${n}/${d}`, [`${w} + ${n}`, `${n}/${d} + ${n}/${d}`, `${w}/${d} + ${n}/${d}`], () => `${w} × ${n}/${d}`), 0, `${w} wholes plus ${n}/${d}.`]; }, 8);
  A(FC, `
What does decompose mean?|break into smaller parts|put together|round off|=>Decompose 5/6 as 2/6 + 3/6.
What does compose mean?|put parts together|break apart|compare|=>2/6 + 3/6 composes 5/6.
When adding fractions with the same denominator, the denominator…|stays the same|doubles|is added|=>The pieces are the same size.
True or false: A fraction can be decomposed in more than one way.|True|False|=>5/6 = 1/6 + 4/6 = 2/6 + 3/6.
Which equals 1 whole?|3/3|1/3|3/1|=>Same numerator and denominator.
Which fraction is equivalent to 1/2?|2/4|2/3|1/4|=>2 of 4 equal parts is half.
`);

  /* ---- ecosystems ---- */
  const living = "oak-tree fern frog beetle mushroom algae cattail owl rabbit moss".split(" "), non = "sunlight water soil rocks air temperature sand mud wind snow".split(" ");
  const out = [];
  const line = (q, r, w, e) => [q, r].concat(w).join("|") + "|=>" + e;
  const pk = (arr, k, seed) => { const rr = B.rngFrom(B.hash(seed)); const o = []; let g = 0; while (o.length < k && g++ < 99) { const v = arr[Math.floor(rr() * arr.length)]; if (!o.includes(v)) o.push(v); } return o; };
  living.forEach((w) => out.push(line("Which is a LIVING part of an ecosystem?", w.replace("-", " "), pk(non, 3, "a" + w), `${w.replace("-", " ")} is alive.`)));
  non.forEach((w) => out.push(line("Which is a NONLIVING part of an ecosystem?", w, pk(living.map((x) => x.replace("-", " ")), 3, "b" + w), `${w} is not alive.`)));
  [["pond", "aquatic"], ["river", "aquatic"], ["ocean", "aquatic"], ["lake", "aquatic"], ["coral reef", "aquatic"], ["stream", "aquatic"], ["forest", "terrestrial"], ["desert", "terrestrial"], ["grassland", "terrestrial"], ["tundra", "terrestrial"], ["mountain", "terrestrial"], ["meadow", "terrestrial"]].forEach(([w, k]) => out.push(line(`Is a ${w} an aquatic or a terrestrial ecosystem?`, k, [k === "aquatic" ? "terrestrial" : "aquatic"], `${w} is ${k === "aquatic" ? "in water" : "on land"}.`)));
  [["owl", "mouse", "predator"], ["hawk", "rabbit", "predator"], ["fox", "squirrel", "predator"], ["frog", "fly", "predator"]].forEach(([a, b]) => { out.push(line(`A ${a} hunts a ${b}. Which is the predator?`, a, [b], `The hunter is the predator.`)); out.push(line(`A ${a} hunts a ${b}. Which is the prey?`, b, [a], `The hunted animal is the prey.`)); });
  out.push(
    "What is an ecosystem?|all the living and nonliving things in an area|only the animals in an area|only the plants in an area|=>It includes living and nonliving parts.",
    "What is a habitat?|the place where an organism lives|a kind of food|a group of animals|=>It meets the organism's needs.",
    "What is a population?|a group of the same kind of organism in an area|all living things in an area|the weather|=>Like all the rabbits in a meadow.",
    "What is a community?|all the populations in an ecosystem|one animal|the soil|=>Different populations living together.",
    "What do producers do?|make their own food|eat other animals|break down dead things|=>Plants use sunlight.",
    "What do decomposers do?|break down dead plants and animals|hunt prey|make food from sunlight|=>Fungi and bacteria.",
    "Bees pollinate flowers and get nectar. This relationship…|helps both|harms both|helps neither|=>Both benefit.",
    "Two plants compete for sunlight, water, and space. This is…|competition|pollination|decomposition|=>They need the same resources.",
    "Which is a freshwater ecosystem?|a pond|the ocean|a coral reef|=>Ponds have little salt.",
    "If a drought dries up a pond, the animals that live there…|lose their habitat|are not affected|become plants|=>Changes in nonliving parts affect living things."
  );
  B.add("3/science/eco-parts", out.join("\n"));

  /* ---- story elements ---- */
  A("3/english/story-plot", `
What are characters?|the people or animals in a story|where a story happens|the lesson|=>They do the actions.
What is the setting?|where and when a story happens|the main problem|the lesson|=>Place and time.
What is the plot?|the events in a story|the author's name|the title|=>What happens, in order.
What is the problem (conflict)?|the trouble the character must solve|the ending|the setting|=>It drives the plot.
What is the resolution?|how the problem is solved|how the story begins|the setting|=>The solution.
What is the climax?|the most exciting moment|the title|the first sentence|=>The high point of the story.
What is a narrative?|a story, real or made up|a list|a poem about weather|=>It has characters, setting, and plot.
What does dialogue show?|the words characters say|the setting|the title|=>It uses quotation marks.
Which is a sequence word?|first|because|green|=>First, next, then, finally.
Which sentence SHOWS instead of tells?|Her hands shook and she hid.|She was scared.|She felt scared.|=>It uses actions.
Which sentence uses dialogue correctly?|"Let's go," said Mia.|Let's go said Mia.|Let's go, said "Mia."|=>Quotation marks around the spoken words.
'On a snowy night in a small town…' tells the…|setting|problem|theme|=>When and where.
'Sam was shy at first but spoke to the whole class at the end.' This shows the character…|changed|stayed the same|moved away|=>Characters can grow.
When a new person speaks in a story, you should…|start a new line|keep it on the same line|skip quotation marks|=>A new speaker gets a new line.
Which detail uses the sense of smell?|the cinnamon scent filled the kitchen|the kitchen was big|she walked in|=>It describes a smell.
`);
})();
