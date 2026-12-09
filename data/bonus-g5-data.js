/* Grade 5 Math bonus banks for the Data Lab units. Numbers come from seeded templates. */
(function () {
  "use strict";
  const B = window.BONUS, T = B.T, ri = T.ri, pick = T.pick;
  const K = (u) => "5/math/" + u;
  const A = (u, t) => B.add(K(u), t.split("\n").filter((x) => x.trim()).join("\n"));
  const d1 = (x) => String(Math.round(x * 10) / 10);
  const num = (r, right, ds, fmt) => { fmt = fmt || d1; const set = ds.map((d) => right + d).filter((x) => x !== right && x >= 0).map(fmt); return T.mc(r, fmt(right), set, (rr) => fmt(right + ri(rr, 1, 12))); };
  const uniq = (r, n, lo, hi) => { const v = []; let g = 0; while (v.length < n && g++ < 200) { const x = ri(r, lo, hi); if (!v.includes(x)) v.push(x); } return v; };
  const med = (a) => { const s = a.slice().sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };

  /* ---------- mean ---------- */
  const MB = K("mean-balance");
  B.tpl(MB, (r) => { const n = ri(r, 3, 6), m = ri(r, 4, 25); const dev = []; let left = 0; for (let i = 0; i < n - 1; i++) { const d = ri(r, -3, 3); dev.push(d); left += d; } dev.push(-left); const v = dev.map((d) => m + d); if (v.some((x) => x < 0) || new Set(v).size < 2) return null; return [`What is the mean of ${v.join(", ")}?`, num(r, m, [-2, -1, 1, 2, Math.max(...v) - m]), 0, `Total ${m * n} ÷ ${n} values = ${m}.`]; }, 16);
  B.tpl(MB, (r) => { const n = ri(r, 3, 8), m = ri(r, 4, 30); return [`The mean of ${n} numbers is ${m}. What is their total?`, num(r, m * n, [-m, m, n, 10, -n]), 0, `Total = ${m} × ${n} = ${m * n}.`]; }, 10);
  B.tpl(MB, (r) => { const n = ri(r, 3, 5), m = ri(r, 70, 92), v = []; for (let i = 0; i < n - 1; i++) v.push(m + ri(r, -8, 8)); const need = m * n - v.reduce((a, b) => a + b, 0); if (need < 40 || need > 100) return null; return [`Scores so far: ${v.join(", ")}. What score on the next test makes the mean ${m} over ${n} tests?`, num(r, need, [-5, 5, 10, -10]), 0, `${m} × ${n} = ${m * n} needed; ${m * n} − ${v.reduce((a, b) => a + b, 0)} = ${need}.`]; }, 12);
  B.tpl(MB, (r) => { const n = ri(r, 3, 6), each = ri(r, 3, 12); const stacks = []; let left = 0; for (let i = 0; i < n - 1; i++) { const d = ri(r, -2, 3); stacks.push(each + d); left += d; } stacks.push(each - left); if (stacks.some((x) => x < 1)) return null; return [`Stacks of ${stacks.join(", ")} blocks are leveled out so all stacks are equal. How tall is each stack?`, num(r, each, [-1, 1, 2, -2]), 0, `Total ${each * n} ÷ ${n} stacks = ${each}.`]; }, 10);
  A("mean-balance", `
What is another name for the mean?|the average, or fair share|the middle|the most common value|=>Mean = total ÷ count.
How do you find the mean?|add the values, then divide by how many there are|find the middle value|subtract smallest from largest|=>Total ÷ count.
On a line plot the mean is the…|balance point|tallest column|largest value|=>The see-saw balances there.
True or false: The mean must be one of the values in the data.|False|True|=>The mean of 1 and 2 is 1.5.
If you know the mean and count, the total is…|mean × count|mean + count|mean ÷ count|=>Total = mean × count.
True or false: Adding a value equal to the mean changes the mean.|False|True|=>It stays the same.
Adding a very large value to a data set makes the mean…|go up|go down|stay the same|=>It is pulled toward the large value.
What does 'leveling out' stacks show?|the mean|the mode|the range|=>Equal stacks are the fair share.
`);

  /* ---------- median, mode, range ---------- */
  const MM = K("median-mode-range");
  B.tpl(MM, (r) => { const n = ri(r, 3, 4) * 2 - 1, v = uniq(r, n, 2, 60); return [`What is the median of ${v.join(", ")}?`, num(r, med(v), [-3, 3, 5, -5, 1]), 0, `In order: ${v.slice().sort((a, b) => a - b).join(", ")}. The middle value is ${med(v)}.`]; }, 14);
  B.tpl(MM, (r) => { const n = ri(r, 2, 4) * 2, v = uniq(r, n, 2, 60); const s = v.slice().sort((a, b) => a - b); return [`What is the median of ${v.join(", ")}?`, num(r, med(v), [-2, 2, 0.5, -0.5, 4]), 0, `In order: ${s.join(", ")}. Average the middle two: (${s[n / 2 - 1]} + ${s[n / 2]}) ÷ 2 = ${med(v)}.`]; }, 12);
  B.tpl(MM, (r) => { const n = ri(r, 5, 8), v = uniq(r, n, 3, 95); const hi = Math.max(...v), lo = Math.min(...v); return [`What is the range of ${v.join(", ")}?`, num(r, hi - lo, [-2, 2, 10, -10, lo]), 0, `${hi} − ${lo} = ${hi - lo}.`]; }, 12);
  B.tpl(MM, (r) => { const m = ri(r, 2, 9), v = [m, m, m]; let g = 0; while (v.length < 8 && g++ < 100) { const x = ri(r, 1, 12); if (x !== m && v.filter((y) => y === x).length < 2) v.push(x); } v.sort((a, b) => ((a * 7 + b) % 5) - ((b * 7 + a) % 5)); return [`What is the mode of ${v.join(", ")}?`, num(r, m, [-1, 1, 2, -2]), 0, `${m} appears three times, the most.`]; }, 10);
  A("median-mode-range", `
What do you do FIRST when finding the median?|put the numbers in order|add them|find the range|=>Always order the data.
With an even number of values, the median is…|the average of the two middle values|the larger middle value|the mean|=>Average the middle two.
The mode is the value that…|appears most often|is in the middle|is largest|=>Most frequent.
True or false: A data set can have no mode.|True|False|=>If nothing repeats, there is no mode.
True or false: A data set can have two modes.|True|False|=>It is called bimodal.
What is the range?|largest minus smallest|the middle|the average|=>A measure of variation.
Which measure tells how spread out data is?|range|mean|mode|=>Variation.
Which measure is always a value from the data set?|mode|mean|median|=>The mode is counted from the data.
`);

  /* ---------- stem-and-leaf and line plots ---------- */
  const SL = K("stem-line-plots");
  B.tpl(SL, (r) => { const s = ri(r, 1, 8), a = ri(r, 0, 4), b = ri(r, 5, 9); return [`The row ${s} | ${a} ${b} appears in a stem-and-leaf plot (key: 3 | 7 = 37). Which values does it show?`, T.mc(r, `${s}${a} and ${s}${b}`, [`${s}${a}${b}`, `${s}, ${a} and ${b}`, `${a}${s} and ${b}${s}`], (rr) => `${ri(rr, 1, 9)}${ri(rr, 1, 9)} and ${ri(rr, 1, 9)}${ri(rr, 1, 9)}`), 0, `Pair the stem with each leaf.`]; }, 12);
  B.tpl(SL, (r) => { const c = [ri(r, 1, 6), ri(r, 1, 6), ri(r, 1, 6), ri(r, 1, 6)]; const rows = c.map((n, i) => `${i + 1} | ${Array.from({ length: n }, () => ri(r, 0, 9)).sort().join(" ")}`); const tot = c.reduce((a, b) => a + b, 0); return [`A stem-and-leaf plot has the rows ${rows.join(",  ")}. How many values are in the data set?`, num(r, tot, [-1, 1, 2, -2, c[0]]), 0, `Count the leaves: ${c.join(" + ")} = ${tot}.`]; }, 12);
  B.tpl(SL, (r) => { const lo = ri(r, 1, 4), hi = ri(r, 5, 8), lf = ri(r, 0, 9), hl = ri(r, 0, 9); return [`The first row is ${lo} | ${lf} and the last row is ${hi} | ${hl} (key: 3 | 7 = 37). What is the range?`, num(r, hi * 10 + hl - lo * 10 - lf, [-10, 10, 1, -1, hl]), 0, `Largest ${hi}${hl} − smallest ${lo}${lf} = ${hi * 10 + hl - lo * 10 - lf} (assuming those are the smallest and largest values).`]; }, 10);
  B.tpl(SL, (r) => { const k = ri(r, 2, 6), x = pick(r, [2, 3, 4, 5, 6, 7]); return [`A line plot has ${k} X's above ${x}. What does this mean?`, T.mc(r, `The value ${x} appears ${k} times`, [`The value ${k} appears ${x} times`, `The mean is ${x}`, `The range is ${k}`], () => "The mode is 0"), 0, `Each X is one data value.`]; }, 8);
  A("stem-line-plots", `
In a stem-and-leaf plot, the stem is the…|leading digit(s), such as the tens|ones digit|total|=>Stem = tens.
In a stem-and-leaf plot, the leaf is the…|last digit|first digit|the mean|=>Leaf = ones.
An empty stem row means…|no values have that stem|an error|a mode|=>Nothing in that range.
Where is the smallest value in a stem-and-leaf plot?|first leaf of the first row|last leaf of the last row|the middle|=>Sorted from top.
What does a key tell you?|how to read the plot|the median|the range|=>Like 3 | 7 = 37.
Repeated leaves in a row show…|repeated values|a mistake|ranges|=>3 | 4 4 is 34 twice.
A statement about when data was collected, but the plot does not say. Choose…|Can't Tell|True|False|=>Use only the evidence in the data.
True or false: A leaf alone is a value in the data set.|False|True|=>A value needs both its stem and leaf.
`);

  /* ---------- best measure ---------- */
  const BC = K("best-center");
  B.tpl(BC, (r) => { const sc = [["find the most popular pizza topping", "Mode"], ["share 36 stickers equally among 9 students", "Mean"], ["describe a typical home price when one mansion costs far more than the others", "Median"], ["decide which lunch item sold most often", "Mode"], ["find the average number of pages read per day with no unusual days", "Mean"], ["find the typical score when one score is a 0 from an absence", "Median"], ["choose the most common shoe size to stock", "Mode"], ["decide a fair price per item when everything is shared equally", "Mean"]]; const s = pick(r, sc); return [`Which measure of center is best to ${s[0]}?`, T.mc(r, s[1], ["Mean", "Median", "Mode", "Range"].filter((x) => x !== s[1]), () => "Total"), 0, `${s[1]} fits this situation.`]; }, 16);
  B.tpl(BC, (r) => { const a = ri(r, 10, 30), big = pick(r, [100, 150, 200]); const v = [a, a + 1, a + 2, a + 3]; return [`The data ${v.join(", ")} gets a new value of ${big}. Which measure changes MORE?`, T.mc(r, "The mean", ["The median", "They change equally", "Neither changes"], () => "Cannot tell"), 0, `The outlier ${big} pulls the mean up a lot; the median only shifts by a little.`]; }, 8);
  A("best-center", `
Which measure is best for the most popular choice?|mode|mean|median|=>Most frequent.
Which measure is best for a fair share?|mean|mode|median|=>Total ÷ count.
Which measure is best when there is an outlier?|median|mean|range|=>The median resists extreme values.
What is an outlier?|a value much larger or smaller than the rest|the most common value|the middle value|=>It is far from the others.
Which measure is MOST affected by an outlier?|mean|median|mode|=>It uses every value.
Which measure works for categories like flavors?|mode|mean|median|=>You can count categories but not add them.
Salaries: a few very high pay checks make the mean…|higher than a typical salary|lower than a typical salary|equal to the median|=>Median is a better typical value.
True or false: Mean, median and mode are always different.|False|True|=>For 7, 7, 7 all are 7.
`);
})();
