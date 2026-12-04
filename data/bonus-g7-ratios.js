/* Grade 7 Math bonus banks for the ratio and proportional-reasoning units. Numbers come from seeded templates. */
(function () {
  "use strict";
  const B = window.BONUS, T = B.T, ri = T.ri, K = (u) => "7/math/" + u;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const A = (u, t) => B.add(K(u), t.split("\n").filter((x) => x.trim()).join("\n"));
  const d2 = (x) => String(Math.round(x * 100) / 100);
  const money = (x) => "$" + (Math.round(x * 100) / 100).toFixed(2).replace(/\.00$/, "");
  const num = (r, right, ds, fmt) => { fmt = fmt || d2; const set = ds.map((d) => right + d).filter((x) => x !== right && x > 0).map(fmt); return T.mc(r, fmt(right), set, (rr) => fmt(right + ri(rr, 1, 9) * (ri(rr, 0, 1) ? 1 : -1) || right + 11)); };
  const coprime = (a, b) => a !== b && gcd(a, b) === 1;

  /* ---------- ratio basics ---------- */
  const RB = K("ratio-basics");
  B.tpl(RB, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9), k = ri(r, 2, 9); if (!coprime(a, b)) return null; return [`Write ${a * k}:${b * k} in simplest form.`, T.mc(r, `${a}:${b}`, [`${b}:${a}`, `${a * k}:${b}`, `${a}:${b * k}`], (rr) => `${ri(rr, 1, 9)}:${ri(rr, 10, 19)}`), 0, `Divide both terms by ${k}.`]; }, 14);
  B.tpl(RB, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9), k = ri(r, 2, 6); if (!coprime(a, b)) return null; const tot = (a + b) * k; return [`In a group of ${tot}, the ratio of cats to dogs is ${a}:${b}. How many dogs are there?`, num(r, b * k, [-k, k, a * k - b * k, tot - b]), 0, `${a + b} parts; ${tot} ÷ ${a + b} = ${k} each; ${b} × ${k} = ${b * k} dogs.`]; }, 12);
  B.tpl(RB, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9); if (!coprime(a, b)) return null; return [`The ratio of red to blue marbles is ${a}:${b}. What fraction of the marbles are red?`, T.mc(r, `${a}/${a + b}`, [`${a}/${b}`, `${b}/${a + b}`, `${b}/${a}`], (rr) => `${ri(rr, 1, 9)}/${ri(rr, 10, 19)}`), 0, `Part-to-whole: ${a} out of ${a} + ${b} = ${a + b}.`]; }, 10);
  B.tpl(RB, (r) => { const m = ri(r, 1, 4) * 15, h = ri(r, 1, 3); const g = gcd(m, h * 60); return [`What is the ratio of ${m} minutes to ${h} hour${h > 1 ? "s" : ""} in simplest form?`, T.mc(r, `${m / g}:${h * 60 / g}`, [`${m}:${h}`, `${h * 60 / g}:${m / g}`, `${m / g}:${h}`], (rr) => `${ri(rr, 1, 5)}:${ri(rr, 6, 19)}`), 0, `Convert ${h} hour${h > 1 ? "s" : ""} to ${h * 60} minutes, then simplify ${m}:${h * 60}.`]; }, 8);
  A("ratio-basics", `
What are three ways to write the ratio 4 to 9?|4:9, 4/9, 4 to 9|4+9, 4−9, 4×9|9:4, 9/4, 9 to 4|=>All describe the same order.
Which compares one group to another group?|part-to-part ratio|part-to-whole ratio|unit rate|=>Boys to girls is part-to-part.
Which compares one group to the total?|part-to-whole ratio|part-to-part ratio|a proportion|=>Boys to all students is part-to-whole.
True or false: 3:5 and 5:3 mean the same thing.|False|True|=>Order matters.
Ratio of red to blue is 1:3. What fraction is red?|1/4|1/3|3/4|=>1 out of 1 + 3 = 4.
What do you divide both terms by to simplify 18:30?|6|3|9|=>6 is the GCF.
The ratio of 5 pens to 3 pencils. What is pencils to pens?|3:5|5:3|8:5|=>Reverse the order.
What do you need before comparing 45 minutes to 2 hours?|the same units|a calculator|a unit rate|=>Convert hours to minutes first.
True or false: 12:18 is in simplest form.|False|True|=>Both divide by 6 to give 2:3.
`);

  /* ---------- equivalent ratios ---------- */
  const EQ = K("equivalent-ratios");
  B.tpl(EQ, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9), k = ri(r, 2, 9); if (!coprime(a, b)) return null; return [`${a}:${b} = ${a * k}:?`, num(r, b * k, [-k, k, a, b, -1]), 0, `Scale factor ${k}; ${b} × ${k} = ${b * k}.`]; }, 14);
  B.tpl(EQ, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9), k = ri(r, 2, 9); if (!coprime(a, b)) return null; return [`${a}:${b} = ?:${b * k}`, num(r, a * k, [-k, k, b, 1, -1]), 0, `Scale factor ${k}; ${a} × ${k} = ${a * k}.`]; }, 12);
  B.tpl(EQ, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9), k = ri(r, 2, 6); if (!coprime(a, b)) return null; return [`Which ratio is equivalent to ${a}:${b}?`, T.mc(r, `${a * k}:${b * k}`, [`${a + k}:${b + k}`, `${a * k}:${b + k}`, `${b * k}:${a * k}`], (rr) => `${ri(rr, 10, 40)}:${ri(rr, 10, 40)}`), 0, `Multiply both terms by ${k}.`]; }, 12);
  B.tpl(EQ, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9), k = ri(r, 2, 6); if (!coprime(a, b)) return null; const x = ri(r, 2, 5); return [`A recipe uses ${a} cups of oats for every ${b} cups of milk. How many cups of milk go with ${a * k} cups of oats?`, num(r, b * k, [-k, k, a, b * k - a]), 0, `Multiply both by ${k}: ${b} × ${k} = ${b * k}.`]; }, 12);
  A("equivalent-ratios", `
How do you make an equivalent ratio?|multiply or divide both terms by the same number|add the same number to both terms|subtract from one term|=>Scale by multiplication.
True or false: 2:3 and 4:5 are equivalent.|False|True|=>4:5 is not 2:3 scaled.
True or false: 6:8 and 9:12 are equivalent.|True|False|=>Both simplify to 3:4.
What is a ratio table?|a table of equivalent ratios|a table of percents|a table of units|=>Each column is the same ratio.
What is the scale factor from 3:4 to 15:20?|5|12|4|=>3 × 5 = 15 and 4 × 5 = 20.
Cross products for 2/3 = 6/9 are…|2 × 9 and 3 × 6 (both 18)|2 × 6 and 3 × 9|2 + 9 and 3 + 6|=>Equal cross products mean equivalent ratios.
Which is equivalent to 5:8?|10:16|10:13|7:10|=>Doubled.
`);

  /* ---------- unit rates ---------- */
  const UR = K("unit-rates");
  B.tpl(UR, (r) => { const v = ri(r, 3, 16) * 5, t = ri(r, 2, 8); return [`A car travels ${v * t} miles in ${t} hours. What is the speed?`, num(r, v, [-5, 5, t, v * t - v], (x) => d2(x) + " mph"), 0, `${v * t} ÷ ${t} = ${v} miles per hour.`]; }, 12);
  B.tpl(UR, (r) => { const n = ri(r, 3, 12), c = ri(r, 2, 9) * 0.25 + 0.25; const tot = c * n; return [`${n} notebooks cost ${money(tot)}. What is the price of one notebook?`, num(r, c, [-0.25, 0.25, 0.5, -0.5, 1], money), 0, `${money(tot)} ÷ ${n} = ${money(c)}.`]; }, 12);
  B.tpl(UR, (r) => { const a = ri(r, 3, 9), pa = ri(r, 2, 8) * 0.25 + 1, extra = ri(r, 2, 6), pb = pa * (a + extra) * (ri(r, 0, 1) ? 0.92 : 1.12); const ua = pa, ub = pb / (a + extra); const tA = pa * a; const better = ua < ub ? "A" : "B"; if (Math.abs(ua - ub) < 0.01) return null; return [`Option A: ${a} cans for ${money(tA)}. Option B: ${a + extra} cans for ${money(pb)}. Which is the better buy?`, T.mc(r, `Option ${better}`, [`Option ${better === "A" ? "B" : "A"}`, "They are the same", "Cannot tell"], () => "Neither can be known"), 0, `A is ${money(ua)} per can; B is ${money(ub)} per can. The lower unit price wins.`]; }, 12);
  B.tpl(UR, (r) => { const rate = ri(r, 7, 18), h = ri(r, 3, 12); return [`You earn ${money(rate)} per hour. How much do you earn in ${h} hours?`, num(r, rate * h, [-rate, rate, h, 10, -10], money), 0, `${money(rate)} × ${h} = ${money(rate * h)}.`]; }, 10);
  B.tpl(UR, (r) => { const v = ri(r, 4, 14) * 5, t = ri(r, 2, 4), t2 = ri(r, 5, 9); return [`A bus goes ${v * t} miles in ${t} hours. How far will it go in ${t2} hours at the same speed?`, num(r, v * t2, [-v, v, t2, v * t, 10], (x) => d2(x) + " miles"), 0, `Speed = ${v} mph; ${v} × ${t2} = ${v * t2} miles.`]; }, 10);
  A("unit-rates", `
What is a rate?|a ratio comparing different units|a ratio with the same units|a percent|=>Like miles per hour.
What is a unit rate?|a rate with 1 as the second quantity|a rate over 100|a ratio of 1:1|=>Per one unit.
How do you find a unit price?|divide the cost by the number of units|multiply cost by units|add them|=>Cost ÷ units.
Which is the better buy?|the one with the lower unit price|the larger package|the cheaper total|=>Compare price per unit.
What does 'miles per gallon' mean as division?|miles ÷ gallons|gallons ÷ miles|miles × gallons|=>The first over the second.
Speed × time =|distance|rate|price|=>d = r × t.
60 mph is how many miles in 2.5 hours?|150|120|62.5|=>60 × 2.5.
Which unit rate is faster: 5 miles in 1/2 hour, or 8 miles in 1 hour?|10 mph (5 in 1/2 hour)|8 mph|They are equal|=>5 ÷ 0.5 = 10 mph.
`);

  /* ---------- solve proportions ---------- */
  const SP = K("solve-proportions");
  B.tpl(SP, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9), k = ri(r, 2, 9); if (!coprime(a, b)) return null; return [`Solve: ${a}/${b} = x/${b * k}`, num(r, a * k, [-k, k, a, 1, b]), 0, `Scale factor ${k}: x = ${a} × ${k} = ${a * k}.`]; }, 12);
  B.tpl(SP, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9), k = ri(r, 2, 9); if (!coprime(a, b)) return null; return [`Solve: ${a}/${b} = ${a * k}/x`, num(r, b * k, [-k, k, a, b, 1]), 0, `Scale factor ${k}: x = ${b} × ${k} = ${b * k}.`]; }, 12);
  B.tpl(SP, (r) => { const a = ri(r, 2, 8), u = ri(r, 2, 9), q = ri(r, 9, 20); return [`${a} tickets cost $${a * u}. How much do ${q} tickets cost?`, num(r, q * u, [-u, u, a, 10, -10], (x) => "$" + x), 0, `Unit price $${u}; ${q} × $${u} = $${q * u}.`]; }, 12);
  B.tpl(SP, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9), c = ri(r, 2, 9); if (!coprime(a, b)) return null; const x = a * c / b; if (!Number.isInteger(x) || a * c % b !== 0) return null; return [`Solve by cross multiplying: ${a}/${b} = x/${c}`, num(r, x, [-1, 1, 2, a]), 0, `${a} × ${c} = ${b}x, so x = ${a * c} ÷ ${b} = ${x}.`]; }, 8);
  B.tpl(SP, (r) => { const k = ri(r, 2, 9); const xs = [1, 2, 3, 4]; const mk = ri(r, 0, 1); const ys = xs.map((x) => (mk ? k * x : k * x + 2)); return [`A table has x = 1, 2, 3, 4 and y = ${ys.join(", ")}. Is y proportional to x?`, T.mc(r, mk ? "Yes, y/x is constant" : "No, y/x is not constant", [mk ? "No, y/x is not constant" : "Yes, y/x is constant", "Cannot tell"], () => "Only if x is even"), 0, mk ? `y ÷ x = ${k} every time.` : `y ÷ x is ${ys[0]}, ${ys[1] / 2}, ${d2(ys[2] / 3)}… which are not equal.`]; }, 8);
  A("solve-proportions", `
What is a proportion?|an equation saying two ratios are equal|a single ratio|a percent|=>Like 2/3 = 4/6.
How do you cross multiply a/b = c/d?|a × d = b × c|a × c = b × d|a + d = b + c|=>Multiply diagonally.
What is the constant of proportionality in y = 5x?|5|x|1/5|=>y/x = 5.
In a proportional relationship, y/x is…|always the same|always changing|always 1|=>Constant.
Does the graph of a proportional relationship pass through (0, 0)?|yes|no|only sometimes|=>y = kx.
True or false: Age and height are proportional.|False|True|=>Height doesn't grow at a constant ratio to age.
If 3 pencils cost $1.50, what does 1 pencil cost?|$0.50|$4.50|$1.50|=>1.50 ÷ 3.
`);

  /* ---------- ratio applications ---------- */
  const RA = K("ratio-applications");
  B.tpl(RA, (r) => { const s = T.pick(r, [5, 10, 20, 25, 50]), d = ri(r, 2, 9); return [`A map uses 1 inch = ${s} miles. Two towns are ${d} inches apart on the map. What is the real distance?`, num(r, d * s, [-s, s, d, 10, -10], (x) => x + " miles"), 0, `${d} × ${s} = ${d * s} miles.`]; }, 12);
  B.tpl(RA, (r) => { const s = T.pick(r, [5, 10, 20, 25]), d = ri(r, 2, 9); return [`A map uses 1 cm = ${s} km. A road is ${s * d} km long. How long is it on the map?`, num(r, d, [-1, 1, 2, s]), 0, `${s * d} ÷ ${s} = ${d} cm.`]; }, 10);
  B.tpl(RA, (r) => { const a = ri(r, 1, 6), b = ri(r, 2, 8), k = ri(r, 3, 12) * 2; if (a === b) return null; const t = (a + b) * k; return [`Share $${t} in the ratio ${a}:${b}. What is the larger share?`, num(r, Math.max(a, b) * k, [-k, k, t / 2, a * k], (x) => "$" + x), 0, `${a + b} parts; $${t} ÷ ${a + b} = $${k}; ${Math.max(a, b)} × $${k} = $${Math.max(a, b) * k}.`]; }, 12);
  B.tpl(RA, (r) => { const a = ri(r, 2, 7), b = ri(r, 2, 7), k = ri(r, 2, 7); if (!coprime(a, b)) return null; return [`Red and blue paint mix ${a}:${b}. How much blue goes with ${a * k} cups of red?`, num(r, b * k, [-k, k, a, b]), 0, `${a * k} ÷ ${a} = ${k} per part; ${b} × ${k} = ${b * k} cups.`]; }, 10);
  B.tpl(RA, (r) => { const f = T.pick(r, [10, 20, 25, 50, 100]), c = ri(r, 3, 15); return [`A model is built at a 1:${f} scale. The model is ${c} cm long. How long is the real object?`, num(r, c * f, [-f, f, c, 10], (x) => x + " cm"), 0, `${c} × ${f} = ${c * f} cm.`]; }, 10);
  A("ratio-applications", `
What is a scale drawing?|a drawing in proportion to the real object|a drawing with no numbers|a unit rate|=>Every length is scaled.
How do you share a total in a ratio?|add the parts, divide, then multiply|subtract the parts|multiply the parts|=>Find the value of one part.
Ratio 3:2 shared among 50 items. How many parts in all?|5|3|2|=>3 + 2.
A scale factor below 1 makes a drawing…|smaller than the real object|larger|the same size|=>Shrinks it.
Similar figures have corresponding sides that are…|in the same ratio|equal|perpendicular|=>Scaled by one factor.
To scale a recipe, you multiply…|every ingredient by the same number|only the main ingredient|nothing|=>Keep the ratios.
`);

  /* ---------- percent problems ---------- */
  const PC = K("percent-problems");
  B.tpl(PC, (r) => { const p = T.pick(r, [10, 20, 25, 40, 50, 60, 75]), w = ri(r, 2, 40) * 10, v = p * w / 100; return [`${d2(v)} is ${p}% of what number?`, num(r, w, [-10, 10, v, 20]), 0, `${d2(v)} ÷ ${p / 100} = ${w}.`]; }, 12);
  B.tpl(PC, (r) => { const w = T.pick(r, [20, 25, 40, 50, 80, 200]), p = T.pick(r, [10, 20, 25, 30, 40, 50, 60, 75]); const v = w * p / 100; if (!Number.isInteger(v)) return null; return [`${v} is what percent of ${w}?`, num(r, p, [-10, 10, 5, -5], (x) => x + "%"), 0, `${v} ÷ ${w} = ${p / 100} = ${p}%.`]; }, 12);
  B.tpl(PC, (r) => { const old = ri(r, 4, 40) * 5, p = T.pick(r, [10, 20, 25, 40, 50]), up = ri(r, 0, 1), nw = up ? old * (1 + p / 100) : old * (1 - p / 100); return [`A price goes from $${d2(old)} to $${d2(nw)}. What is the percent ${up ? "increase" : "decrease"}?`, num(r, p, [-5, 5, 10, 25 - p], (x) => x + "%"), 0, `Change ÷ original = ${d2(Math.abs(nw - old))} ÷ ${d2(old)} = ${p / 100} = ${p}%.`]; }, 12);
  B.tpl(PC, (r) => { const price = ri(r, 4, 40) * 5, p = T.pick(r, [10, 15, 20, 25, 30]); return [`A $${price} item is ${p}% off, then 8% tax is added to the sale price. What is the total?`, num(r, price * (1 - p / 100) * 1.08, [-2, 2, 3, price * p / 100 * 1.08], money), 0, `Sale: ${price} × ${1 - p / 100} = ${d2(price * (1 - p / 100))}; with tax × 1.08 = ${money(price * (1 - p / 100) * 1.08)}.`]; }, 12);
  B.tpl(PC, (r) => { const P = ri(r, 2, 20) * 100, rt = ri(r, 2, 8), t = ri(r, 2, 5); return [`How much simple interest is earned on $${P} at ${rt}% per year for ${t} years?`, num(r, P * rt * t / 100, [-P / 100, P / 100, rt * t, P * rt / 100 + t], money), 0, `I = P × r × t = ${P} × ${rt / 100} × ${t} = ${money(P * rt * t / 100)}.`]; }, 10);
  B.tpl(PC, (r) => { const cost = ri(r, 4, 40) * 5, p = T.pick(r, [20, 25, 40, 50, 60]); return [`A store buys an item for $${cost} and marks it up ${p}%. What is the selling price?`, num(r, cost * (1 + p / 100), [-cost * p / 100, cost * p / 100 / 2, cost, p], money), 0, `${cost} × ${1 + p / 100} = ${money(cost * (1 + p / 100))}.`]; }, 10);
  A("percent-problems", `
What does percent mean?|per hundred, a ratio out of 100|out of 10|out of 1,000|=>Percent literally means per hundred.
Write 40% as a decimal.|0.4|4|0.04|=>40 ÷ 100.
Write 0.07 as a percent.|7%|70%|0.7%|=>Multiply by 100.
In percent change, you divide by the…|original amount|new amount|difference|=>Always the starting value.
A 25% discount means you pay…|75% of the price|25% of the price|125% of the price|=>100% − 25%.
To add 8% tax to a price, multiply by…|1.08|0.08|0.92|=>100% + 8% = 108%.
True or false: A 50% increase followed by a 50% decrease returns to the start.|False|True|=>100 → 150 → 75.
What does I = P × r × t stand for?|simple interest|compound interest|percent change|=>Principal × rate × time.
Percent × whole =|part|rate|total|=>Basic percent equation.
`);
})();
