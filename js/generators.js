/* Random math problem generators. Each returns [question, choices, answerIndex, explanation].
   The correct answer is always choices[0]; the quiz engine shuffles choices. */
(function () {
  "use strict";
  const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const pick = (arr) => arr[r(0, arr.length - 1)];
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const fmt = (n) => n.toLocaleString("en-US");
  const dec = (n, places = 2) => String(Number(n.toFixed(places)));

  // Builds a choice list from the answer plus distinct distractors.
  function choices(answer, distractors, fallback) {
    const out = [String(answer)];
    for (const d of distractors) {
      const s = String(d);
      if (!out.includes(s) && out.length < 4) out.push(s);
    }
    // Default distractor: nudge the last number in the answer up or down.
    fallback = fallback || (() => String(answer).replace(/\d+(?!.*\d)/, (m) => String(Math.max(0, Number(m) + pick([-2, -1, 1, 2, 3])))));
    let tries = 0;
    while (out.length < 4 && tries++ < 50) {
      const s = String(fallback());
      if (!out.includes(s)) out.push(s);
    }
    return out;
  }
  const near = (n, spread) => () => n + pick([-1, 1]) * r(1, spread);

  function frac(n, d) {
    const g = gcd(n, d);
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  }

  const G = {
    // ----- Grade 3 -----
    add3() {
      const a = r(100, 699), b = r(100, 299), s = a + b;
      return [`${a} + ${b} = ?`, choices(s, [s + 10, s - 10, s + 100, s - 1]), 0, `Line up the place values and add ones, tens, then hundreds. Regroup when a column is 10 or more.`];
    },
    sub3() {
      const a = r(400, 999), b = r(100, a - 50), d = a - b;
      return [`${a} − ${b} = ?`, choices(d, [d + 10, d - 10, d + 100, a + b]), 0, `Subtract each place value, starting with the ones. Regroup (borrow) when the top digit is smaller. Check: ${d} + ${b} = ${a}.`];
    },
    multFacts() {
      const a = r(0, 10), b = r(1, 10), p = a * b;
      return [`${a} × ${b} = ?`, choices(p, [p + a, p - b, a + b, p + 1].filter((x) => x >= 0), near(p, 6)), 0, `${a} × ${b} means ${b} groups of ${a}, or ${a} groups of ${b}. That's ${p}.`];
    },
    divFacts() {
      const b = r(1, 10), q = r(1, 10), a = b * q;
      return [`${a} ÷ ${b} = ?`, choices(q, [q + 1, q - 1, a - b, b].filter((x) => x >= 0), near(q, 4)), 0, `Think of the related multiplication fact: ${b} × ${q} = ${a}, so ${a} ÷ ${b} = ${q}.`];
    },
    round3() {
      const n = r(101, 9899);
      if (Math.random() < 0.5) {
        const ans = Math.round(n / 10) * 10;
        return [`Round ${fmt(n)} to the nearest ten.`, choices(fmt(ans), [fmt(Math.floor(n / 10) * 10 === ans ? ans + 10 : ans - 10), fmt(Math.round(n / 100) * 100), fmt(n), fmt(ans + 20), fmt(Math.max(ans - 20, 0))]), 0, `Look at the ones digit. 5 or more rounds up; 4 or less stays.`];
      }
      const ans = Math.round(n / 100) * 100;
      return [`Round ${fmt(n)} to the nearest hundred.`, choices(fmt(ans), [fmt(Math.floor(n / 100) * 100 === ans ? ans + 100 : ans - 100), fmt(Math.round(n / 10) * 10), fmt(Math.round(n / 1000) * 1000), fmt(ans + 200), fmt(Math.max(ans - 200, 0))]), 0, `Look at the tens digit. 5 or more rounds up; 4 or less stays.`];
    },
    placeValue3() {
      const n = r(1000, 99999), s = String(n), i = r(0, s.length - 1);
      const names = ["ones", "tens", "hundreds", "thousands", "ten thousands"];
      const place = s.length - 1 - i;
      const val = Number(s[i]) * Math.pow(10, place);
      return [`What is the value of the digit ${s[i]} in ${fmt(n)}?`, choices(fmt(val), [s[i], fmt(val * 10), fmt(val >= 10 ? val / 10 : val * 100)], () => fmt(r(1, 9) * 100)), 0, `The ${s[i]} is in the ${names[place]} place, so its value is ${fmt(val)}.`];
    },
    fracCompare3() {
      const d = pick([2, 3, 4, 6, 8, 10, 12]);
      let a = r(1, d - 1), b = r(1, d - 1);
      if (d === 2) { a = 1; b = 1; }
      if (Math.random() < 0.5 || d === 2) {
        // same numerator, different denominators
        const n = 1, d1 = pick([2, 3, 4, 6, 8]), d2 = pick([3, 4, 6, 8, 12].filter((x) => x !== d1));
        const big = d1 < d2 ? `${n}/${d1}` : `${n}/${d2}`;
        return [`Which fraction is greater: ${n}/${d1} or ${n}/${d2}?`, choices(big, [d1 < d2 ? `${n}/${d2}` : `${n}/${d1}`, "They are equal"]), 0, `When the numerators are the same, the fraction with the smaller denominator is greater. Fewer pieces means each piece is bigger.`];
      }
      if (a === b) b = a === d - 1 ? a - 1 : a + 1;
      const big = a > b ? `${a}/${d}` : `${b}/${d}`;
      const small = a > b ? `${b}/${d}` : `${a}/${d}`;
      return [`Which fraction is greater: ${a}/${d} or ${b}/${d}?`, choices(big, [small, "They are equal"]), 0, `When the denominators are the same, compare the numerators. More pieces of the same size is greater.`];
    },
    elapsed3() {
      const h = r(1, 10), m = pick([0, 5, 10, 15, 20, 30, 45]), add = pick([15, 20, 30, 45, 60, 75, 90, 120]);
      const tot = h * 60 + m + add;
      const t = (mins) => { let hh = Math.floor(mins / 60) % 12; if (hh === 0) hh = 12; return `${hh}:${String(mins % 60).padStart(2, "0")}`; };
      return [`A movie starts at ${t(h * 60 + m)}. It lasts ${add >= 60 ? `${Math.floor(add / 60)} hour${add >= 120 ? "s" : ""}${add % 60 ? ` and ${add % 60} minutes` : ""}` : `${add} minutes`}. What time does it end?`, choices(t(tot), [t(tot + 15), t(tot - 15), t(tot + 60)]), 0, `Count forward from the start time: first the hours, then the minutes.`];
    },
    perimeter3() {
      const l = r(2, 15), w = r(2, 12), p = 2 * (l + w);
      return [`A rectangle is ${l} cm long and ${w} cm wide. What is its perimeter?`, choices(`${p} cm`, [`${l * w} cm`, `${l + w} cm`, `${p + 2} cm`]), 0, `Perimeter is the distance around: ${l} + ${w} + ${l} + ${w} = ${p} cm.`];
    },
    area3() {
      const l = r(2, 10), w = r(2, 9), a = l * w;
      return [`A rectangle is ${l} units long and ${w} units wide. What is its area?`, choices(`${a} square units`, [`${2 * (l + w)} square units`, `${l + w} square units`, `${a + l} square units`]), 0, `Area = length × width = ${l} × ${w} = ${a} square units. You can count the unit squares too.`];
    },
    money3() {
      const cost = r(105, 975), paid = cost < 500 ? 500 : 1000, ch = paid - cost;
      const $ = (c) => `$${(c / 100).toFixed(2)}`;
      return [`Something costs ${$(cost)}. You pay with ${$(paid)}. How much change do you get?`, choices($(ch), [$(ch + 10), $(ch - 5 > 0 ? ch - 5 : ch + 25), $(ch + 100)]), 0, `Subtract: ${$(paid)} − ${$(cost)} = ${$(ch)}. You can also count up from ${$(cost)}.`];
    },
    pattern3() {
      const start = r(1, 30), step = r(2, 9), seq = [0, 1, 2, 3].map((k) => start + k * step), nxt = start + 4 * step;
      return [`What comes next? ${seq.join(", ")}, ___`, choices(nxt, [nxt + 1, nxt - step + 1, nxt + step]), 0, `The rule is "add ${step}." ${seq[3]} + ${step} = ${nxt}.`];
    },

    // ----- Grade 5 -----
    decAdd5() {
      const a = r(100, 9999) / 100, b = r(10, 999) / 100, s = a + b;
      return [`${dec(a)} + ${dec(b)} = ?`, choices(dec(s), [dec(s + 0.1), dec(s - 0.01), dec(s * 10)]), 0, `Line up the decimal points, then add like whole numbers.`];
    },
    decSub5() {
      const a = r(500, 9999) / 100, b = r(10, Math.floor(a * 100) - 10) / 100, d = a - b;
      return [`${dec(a)} − ${dec(b)} = ?`, choices(dec(d), [dec(d + 0.1), dec(d + 1), dec(Math.abs(d - 0.01))]), 0, `Line up the decimal points. Add zeros as placeholders if needed, then subtract.`];
    },
    decMult5() {
      const a = r(11, 99) / 10, b = r(2, 9), p = a * b;
      return [`${dec(a, 1)} × ${b} = ?`, choices(dec(p, 1), [dec(p * 10, 1), dec(p / 10, 2), dec(p + b, 1)]), 0, `Multiply ${Math.round(a * 10)} × ${b} = ${Math.round(p * 10)}, then place the decimal: one decimal place in the factors means one in the product.`];
    },
    fracAdd5() {
      const ds = pick([[2, 3], [2, 4], [3, 4], [2, 5], [3, 6], [4, 8], [2, 6], [3, 5], [4, 6]]);
      const a = r(1, ds[0] - 1), b = r(1, ds[1] - 1);
      const add = Math.random() < 0.6;
      const L = (ds[0] * ds[1]) / gcd(ds[0], ds[1]);
      const n = add ? a * (L / ds[0]) + b * (L / ds[1]) : a * (L / ds[0]) - b * (L / ds[1]);
      if (!add && n <= 0) return G.fracAdd5();
      const ans = frac(n, L);
      const wrong = frac(add ? a + b : Math.abs(a - b) || 1, add ? ds[0] + ds[1] : Math.abs(ds[0] - ds[1]) || 1);
      return [`${a}/${ds[0]} ${add ? "+" : "−"} ${b}/${ds[1]} = ? (simplest form)`, choices(ans, [wrong, frac(n + 1, L), frac(Math.max(n - 1, 1), L)]), 0, `Find a common denominator (${L}). ${a}/${ds[0]} = ${a * (L / ds[0])}/${L} and ${b}/${ds[1]} = ${b * (L / ds[1])}/${L}. Then ${add ? "add" : "subtract"} the numerators and simplify.`];
    },
    fracMult5() {
      const d = pick([2, 3, 4, 5, 6, 8]), n = r(1, d - 1), w = d * r(1, 6), ans = (w / d) * n;
      return [`What is ${n}/${d} of ${w}?`, choices(ans, [w / d, w * n, ans + n]), 0, `Divide ${w} by ${d} to get ${w / d}, then multiply by ${n}: ${ans}.`];
    },
    orderOps5() {
      const a = r(2, 9), b = r(2, 9), c = r(2, 6), d = r(1, 9);
      const forms = [
        [`${a} + ${b} × ${c}`, a + b * c, (a + b) * c, `Multiply first: ${b} × ${c} = ${b * c}. Then add ${a}.`],
        [`(${a} + ${b}) × ${c}`, (a + b) * c, a + b * c, `Parentheses first: ${a} + ${b} = ${a + b}. Then multiply by ${c}.`],
        [`${a * c} ÷ ${c} + ${d}`, a + d, (a * c) / (c + d), `Divide first: ${a * c} ÷ ${c} = ${a}. Then add ${d}.`],
        [`${b} × ${c} − ${d}`, b * c - d, b * (c - d), `Multiply first: ${b} × ${c} = ${b * c}. Then subtract ${d}.`],
      ];
      const [e, ans, w, ex] = pick(forms);
      return [`Simplify: ${e}`, choices(ans, [Number.isInteger(w) ? w : ans + c, ans + 1, ans - 2]), 0, ex];
    },
    volume5() {
      const l = r(2, 10), w = r(2, 8), h = r(2, 6), v = l * w * h;
      return [`A rectangular prism is ${l} cm long, ${w} cm wide, and ${h} cm tall. What is its volume?`, choices(`${v} cubic cm`, [`${l * w} cubic cm`, `${l + w + h} cubic cm`, `${2 * (l * w + l * h + w * h)} cubic cm`]), 0, `Volume = length × width × height = ${l} × ${w} × ${h} = ${v} cubic centimeters.`];
    },
    areaTri5() {
      const b = r(2, 14) * 2, h = r(2, 12), a = (b * h) / 2;
      return [`A triangle has a base of ${b} in. and a height of ${h} in. What is its area?`, choices(`${a} sq in.`, [`${b * h} sq in.`, `${b + h} sq in.`, `${a + h} sq in.`]), 0, `Area of a triangle = ½ × base × height = ½ × ${b} × ${h} = ${a} square inches.`];
    },
    mean5() {
      const n = r(4, 6), xs = Array.from({ length: n }, () => r(2, 20));
      const rem = xs.reduce((a, b) => a + b, 0) % n;
      xs[0] += rem ? n - rem : 0;
      const sum = xs.reduce((a, b) => a + b, 0), m = sum / n;
      const type = pick(["mean", "range", "median"]);
      if (type === "range") {
        const rg = Math.max(...xs) - Math.min(...xs);
        return [`What is the range of this data set? ${xs.join(", ")}`, choices(rg, [m, Math.max(...xs), rg + 1]), 0, `Range = greatest − least = ${Math.max(...xs)} − ${Math.min(...xs)} = ${rg}.`];
      }
      if (type === "median") {
        const s = xs.slice().sort((a, b) => a - b);
        const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
        return [`What is the median of this data set? ${xs.join(", ")}`, choices(med, [m === med ? med + 1 : m, s[0], s[n - 1]]), 0, `Put the numbers in order: ${s.join(", ")}. The median is the middle${n % 2 ? "" : " (average of the two middle numbers)"}: ${med}.`];
      }
      return [`What is the mean (average) of this data set? ${xs.join(", ")}`, choices(m, [m + 1, m - 1, sum]), 0, `Add them: ${sum}. Divide by how many (${n}): ${sum} ÷ ${n} = ${m}.`];
    },
    prime5() {
      const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
      const comps = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 21, 22, 25, 27, 33, 35, 39, 49, 51, 57, 63, 77, 81, 87, 91];
      const p = pick(primes);
      const cs = [];
      while (cs.length < 3) { const c = pick(comps); if (!cs.includes(c)) cs.push(c); }
      return [`Which number is prime?`, [String(p), ...cs.map(String)], 0, `${p} has exactly two factors: 1 and ${p}. The others have more than two factors.`];
    },
    longDiv5() {
      const b = r(2, 9), q = r(12, 99), rem = r(0, b - 1), a = b * q + rem;
      const ans = rem ? `${q} R${rem}` : String(q);
      return [`${a} ÷ ${b} = ?`, choices(ans, [rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q} R${rem + 1 < b ? rem + 1 : 0}` : `${q} R1`, String(q - 1)]), 0, `${b} × ${q} = ${b * q}${rem ? `, with ${rem} left over` : ""}. Check: ${b} × ${q} + ${rem} = ${a}.`];
    },

    // ----- Grade 5: multiplication & division methods -----
    boxMult5() {
      const a = r(12, 79), b = r(11, 59), ta = Math.floor(a / 10) * 10, oa = a % 10, tb = Math.floor(b / 10) * 10, ob = b % 10;
      if (!oa || !ob) return G.boxMult5();
      const parts = [ta * tb, ta * ob, oa * tb, oa * ob], p = a * b;
      if (Math.random() < 0.5) {
        const which = pick([0, 1, 2, 3]);
        const lab = [`${ta} × ${tb}`, `${ta} × ${ob}`, `${oa} × ${tb}`, `${oa} × ${ob}`][which];
        return [`You use a box (area) model for ${a} × ${b}. Split ${a} into ${ta} + ${oa} and ${b} into ${tb} + ${ob}. What is the box for ${lab}?`, choices(fmt(parts[which]), [fmt(parts[which] * 10), fmt(parts[which] / 10 >= 1 ? parts[which] / 10 : parts[which] + 10), fmt(parts[which] + ta)]), 0, `${lab} = ${fmt(parts[which])}. The four boxes are ${parts.map(fmt).join(", ")}.`];
      }
      return [`Box model for ${a} × ${b}: the four boxes are ${parts.map(fmt).join(", ")}. What is ${a} × ${b}?`, choices(fmt(p), [fmt(p + 10), fmt(p - 100 > 0 ? p - 100 : p + 100), fmt(parts[0] + parts[3])]), 0, `Add the boxes: ${parts.map(fmt).join(" + ")} = ${fmt(p)}.`];
    },
    partialProd5() {
      const a = r(112, 689), b = r(3, 9), h = Math.floor(a / 100) * 100, t = Math.floor((a % 100) / 10) * 10, o = a % 10, p = a * b;
      return [`Use partial products to find ${a} × ${b}. (${h} × ${b}) + (${t} × ${b}) + (${o} × ${b}) = ?`, choices(fmt(p), [fmt(p + 10 * b), fmt(p - 100), fmt(h * b + t + o)]), 0, `${fmt(h * b)} + ${fmt(t * b)} + ${fmt(o * b)} = ${fmt(p)}.`];
    },
    stdMult5() {
      const two = Math.random() < 0.5, a = two ? r(123, 987) : r(1234, 4987), b = two ? r(12, 48) : r(3, 9), p = a * b;
      const d = (x) => Math.max(0, x);
      return [`${fmt(a)} × ${b} = ?`, choices(fmt(p), [fmt(p + 10), fmt(d(p - 100)), fmt(p + 1000), fmt(d(p - 10))]), 0, `Multiply with the standard algorithm, one place at a time, and regroup (carry) when a digit product is 10 or more.${two ? ` Partial products: ${a} × ${b % 10} = ${fmt(a * (b % 10))} and ${a} × ${Math.floor(b / 10) * 10} = ${fmt(a * Math.floor(b / 10) * 10)}.` : ""} Estimate to check: about ${fmt(Math.round(a / 100) * 100 * b)}.`];
    },
    latticeCell5() {
      const x = r(3, 9), y = r(3, 9), p = x * y, t = Math.floor(p / 10), o = p % 10;
      return [`In lattice multiplication, you multiply ${x} × ${y} in one box. What goes above and below the diagonal?`, choices(`${t} above, ${o} below`, [`${o} above, ${t} below`, `${p} above, 0 below`, `0 above, ${p} below`]), 0, `${x} × ${y} = ${p}. Put the tens digit (${t}) above the diagonal and the ones digit (${o}) below it.`];
    },
    mentalMult5() {
      const k = r(0, 3);
      if (k === 0) { const n = pick([14, 16, 18, 22, 24, 32, 36, 44]); const p = n * 25; return [`Double and halve to find ${n} × 25. (Halve ${n}, double 25...)`, choices(fmt(p), [fmt(p / 5), fmt(p + 25), fmt(p - 50)]), 0, `${n} × 25 = ${n / 2} × 50 = ${n / 4 === Math.floor(n / 4) ? `${n / 4} × 100 = ` : ""}${fmt(p)}. Four 25s make 100, so think of money: quarters.`]; }
      if (k === 1) { const n = r(3, 9), p = n * 98; return [`Use compensation: ${n} × 98 = ${n} × 100 − ${n} × 2 = ?`, choices(fmt(p), [fmt(n * 100 + n * 2), fmt(p + n), fmt(n * 100 - 2)]), 0, `${n * 100} − ${n * 2} = ${p}.`]; }
      if (k === 2) { const n = r(12, 98), p = n * 5; return [`Multiply by 5 the quick way: ${n} × 5 = ${n} × 10 ÷ 2 = ?`, choices(fmt(p), [fmt(n * 10), fmt(n * 10 / 5), fmt(p + 5)]), 0, `${n} × 10 = ${n * 10}, half of that is ${p}.`]; }
      const a = r(4, 9), b = r(12, 19), p = a * b; return [`Break apart ${b} to find ${a} × ${b}: ${a} × 10 + ${a} × ${b - 10} = ?`, choices(fmt(p), [fmt(a * 10 + b - 10), fmt(p + a), fmt(p - 10)]), 0, `${a * 10} + ${a * (b - 10)} = ${p}. This is the distributive property.`];
    },
    areaDiv5() {
      const b = r(11, 25), q1 = r(1, 3) * 10, q2 = r(3, 9), a = b * (q1 + q2);
      return [`Area model for ${a} ÷ ${b}: ${b} × ${q1} = ${b * q1}, and ${a - b * q1} is left. What is ${a} ÷ ${b}?`, choices(q1 + q2, [q1, q2, q1 + q2 + 1, q1 + q2 - 1]), 0, `${a - b * q1} ÷ ${b} = ${q2}, so the quotient is ${q1} + ${q2} = ${q1 + q2}.`];
    },
    partialQuot5() {
      const b = r(3, 9), c1 = r(1, 3) * 10, c2 = r(2, 9), a = b * (c1 + c2) + r(0, b - 1), q = Math.floor(a / b), rem = a % b;
      return [`Partial quotients: ${a} ÷ ${b}. First take ${c1} groups of ${b} (${b * c1}). How many groups in all? Give the quotient.`, choices(rem ? `${q} R${rem}` : String(q), [String(c1), rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q - 1} R${rem}` : String(q - 1)]), 0, `${a} − ${b * c1} = ${a - b * c1}. Then ${q - c1} more groups of ${b} fit${rem ? `, with ${rem} left over` : ""}. ${c1} + ${q - c1} = ${q}${rem ? ` R${rem}` : ""}.`];
    },
    longDiv2d5() {
      const b = r(11, 38), q = r(12, 89), rem = r(0, b - 1), a = b * q + rem;
      const ans = rem ? `${q} R${rem}` : String(q);
      return [`${fmt(a)} ÷ ${b} = ?`, choices(ans, [rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q} R${rem + 1 < b ? rem + 1 : rem - 1}` : `${q} R1`, String(q - 1)]), 0, `Divide, multiply, subtract, bring down. ${b} × ${q} = ${fmt(b * q)}${rem ? `, and ${rem} is left over` : ""}. Check: ${b} × ${q} + ${rem} = ${fmt(a)}.`];
    },
    divCheck5() {
      const b = r(3, 9), q = r(12, 60), rem = r(1, b - 1), a = b * q + rem;
      return [`${a} ÷ ${b} = ${q} R${rem}. Which multiplication check proves it?`, choices(`${b} × ${q} + ${rem} = ${a}`, [`${b} × ${q} − ${rem} = ${a}`, `${b} × ${rem} + ${q} = ${a}`, `${q} × ${rem} = ${a}`]), 0, `Multiply the quotient by the divisor, then add the remainder: ${b * q} + ${rem} = ${a}.`];
    },
    remainder5() {
      const per = r(4, 9), n = per * r(5, 12) + r(1, per - 1), full = Math.floor(n / per), rem = n % per;
      const k = r(0, 2), item = pick(["cookies", "stickers", "pencils"]);
      if (k === 0) return [`${n} ${item} are packed ${per} to a box. How many boxes are needed to hold ALL of them?`, choices(full + 1, [full, rem, full + 2]), 0, `${n} ÷ ${per} = ${full} R${rem}. The ${rem} extras need one more box: ${full + 1}.`];
      if (k === 1) return [`${n} ${item} are packed ${per} to a box. How many FULL boxes can be filled?`, choices(full, [full + 1, rem, full - 1]), 0, `${n} ÷ ${per} = ${full} R${rem}. Only the whole boxes count: ${full}.`];
      return [`${n} ${item} are shared equally by ${per} friends. How many are left over?`, choices(rem, [full, rem + 1, 0].filter((x) => x !== rem), near(rem, 3)), 0, `${n} ÷ ${per} = ${full} R${rem}. The remainder is ${rem}.`];
    },

    // ----- Grade 4: multiplication & division methods (up to 2-digit × 2-digit and 4-digit ÷ 1-digit) -----
    boxMult4() {
      const two = Math.random() < 0.5, a = r(12, 79), b = two ? r(11, 49) : r(3, 9), ta = Math.floor(a / 10) * 10, oa = a % 10, p = a * b;
      if (!oa) return G.boxMult4();
      if (!two) return [`Box model for ${a} × ${b}: split ${a} into ${ta} + ${oa}. The boxes are ${ta * b} and ${oa * b}. What is ${a} × ${b}?`, choices(fmt(p), [fmt(p + 10), fmt(p - 10 > 0 ? p - 10 : p + 20), fmt(ta * b + oa)]), 0, `${fmt(ta * b)} + ${fmt(oa * b)} = ${fmt(p)}.`];
      const tb = Math.floor(b / 10) * 10, ob = b % 10;
      if (!ob) return G.boxMult4();
      const parts = [ta * tb, ta * ob, oa * tb, oa * ob], w = pick([0, 1, 2, 3]);
      const lab = [`${ta} × ${tb}`, `${ta} × ${ob}`, `${oa} × ${tb}`, `${oa} × ${ob}`][w];
      return [`Box model for ${a} × ${b} (${ta} + ${oa} and ${tb} + ${ob}). What goes in the box for ${lab}?`, choices(fmt(parts[w]), [fmt(parts[w] * 10), fmt(parts[w] + 10), fmt(parts[w] + ta)]), 0, `${lab} = ${fmt(parts[w])}. All four boxes: ${parts.map(fmt).join(", ")}, which total ${fmt(p)}.`];
    },
    stdMult4() {
      const k = r(0, 2), a = k === 2 ? r(12, 99) : k === 1 ? r(1234, 4987) : r(123, 987), b = k === 2 ? r(12, 49) : r(3, 9), p = a * b;
      return [`${fmt(a)} × ${b} = ?`, choices(fmt(p), [fmt(p + 10), fmt(Math.max(0, p - 100)), fmt(p + 100), fmt(Math.max(0, p - 10))]), 0, `Multiply one place at a time and regroup (carry) when a product is 10 or more.${k === 2 ? ` Partial products: ${a} × ${b % 10} = ${fmt(a * (b % 10))} and ${a} × ${Math.floor(b / 10) * 10} = ${fmt(a * Math.floor(b / 10) * 10)}.` : ""}`];
    },
    areaDiv4() {
      const b = r(3, 9), q1 = r(1, 9) * 10, q2 = r(2, 9), a = b * (q1 + q2);
      return [`Area model for ${fmt(a)} ÷ ${b}: ${b} × ${q1} = ${b * q1}, and ${fmt(a - b * q1)} is left. What is ${fmt(a)} ÷ ${b}?`, choices(q1 + q2, [q1, q2, q1 + q2 + 1, q1 + q2 - 1]), 0, `${a - b * q1} ÷ ${b} = ${q2}, so the quotient is ${q1} + ${q2} = ${q1 + q2}.`];
    },
    longDiv4() {
      const b = r(2, 9), q = r(105, 989), rem = r(0, b - 1), a = b * q + rem, ans = rem ? `${q} R${rem}` : String(q);
      return [`${fmt(a)} ÷ ${b} = ?`, choices(ans, [rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q - 1} R${rem}` : String(q - 1), `${q + 10}${rem ? ` R${rem}` : ""}`]), 0, `Divide, multiply, subtract, bring down. ${b} × ${q} = ${fmt(b * q)}${rem ? `, and ${rem} is left over` : ""}. Check: ${b} × ${q} + ${rem} = ${fmt(a)}.`];
    },

    // ----- Grade 6: multiplying and dividing with larger numbers and decimals; distributive property -----
    boxDec6() {
      const A = r(12, 49), B = r(11, 39);
      if (A % 10 === 0 || B % 10 === 0) return G.boxDec6();
      const d = (x) => String(Number((x / 100).toFixed(2)));
      const a1 = Math.floor(A / 10), a2 = A % 10, b1 = Math.floor(B / 10), b2 = B % 10;
      const parts = [a1 * b1 * 100, a1 * b2 * 10, a2 * b1 * 10, a2 * b2], p = A * B;
      const x = A / 10, y = B / 10;
      return [`Box model for ${x} × ${y}: the boxes are ${d(parts[0])}, ${d(parts[1])}, ${d(parts[2])}, and ${d(parts[3])}. What is ${x} × ${y}?`, choices(d(p), [d(p * 10), d(p / 10), d(p + 10), d(p - 10 > 0 ? p - 10 : p + 20)]), 0, `Add the boxes: ${d(parts[0])} + ${d(parts[1])} + ${d(parts[2])} + ${d(parts[3])} = ${d(p)}. Check the decimal places: ${x} has 1 and ${y} has 1, so the product has 2.`];
    },
    stdMult6() {
      const k = r(0, 1);
      if (k === 0) { const a = r(123, 987), b = r(12, 89), p = a * b; return [`${fmt(a)} × ${b} = ?`, choices(fmt(p), [fmt(p + 100), fmt(p - 10), fmt(p + 1000), fmt(p - 1000)]), 0, `Rows: ${fmt(a)} × ${b % 10} = ${fmt(a * (b % 10))} and ${fmt(a)} × ${Math.floor(b / 10) * 10} = ${fmt(a * Math.floor(b / 10) * 10)}. Add: ${fmt(p)}. Estimate: about ${fmt(Math.round(a / 100) * 100 * Math.round(b / 10) * 10)}.`]; }
      const a = r(12, 99) / 10, b = r(12, 49), p = a * b;
      return [`${a} × ${b} = ?`, choices(dec(p, 1), [dec(p * 10, 1), dec(p / 10, 2), dec(p + 1, 1), dec(p - 1, 1)]), 0, `Multiply ${Math.round(a * 10)} × ${b} = ${Math.round(a * 10) * b}, then place the decimal point: ${a} has 1 decimal place, so ${dec(p, 1)}.`];
    },
    longDiv6() {
      const b = r(12, 48), q = r(100, 399), rem = r(0, b - 1), a = b * q + rem, ans = rem ? `${q} R${rem}` : String(q);
      return [`${fmt(a)} ÷ ${b} = ?`, choices(ans, [rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q - 1} R${rem}` : String(q - 1), `${q + 10}${rem ? ` R${rem}` : ""}`]), 0, `Estimate each digit by rounding the divisor (${b} ≈ ${Math.round(b / 10) * 10}). ${b} × ${q} = ${fmt(b * q)}${rem ? `, with ${rem} left over` : ""}. Check: ${b} × ${q} + ${rem} = ${fmt(a)}.`];
    },
    decDiv6() {
      if (Math.random() < 0.5) {
        const b = pick([2, 4, 5, 8]), n = r(10, 300);
        if (n % b === 0) return G.decDiv6();
        const q = n / b;
        return [`${n} ÷ ${b} = ? (as a decimal)`, choices(String(q), [String(q * 10), String(Math.floor(q)), dec(q + 0.5, 3), dec(q / 10, 4)]), 0, `Keep dividing past the decimal point: ${n} ÷ ${b} = ${q}. Check: ${b} × ${q} = ${n}.`];
      }
      const d = r(2, 9), q = r(3, 40), n = (q * d) / 10;
      return [`${n} ÷ ${d / 10} = ?`, choices(String(q), [String(q * 10), String(q / 10), String(q + 1), String(q - 1)]), 0, `Multiply both numbers by 10: ${Math.round(n * 10)} ÷ ${d} = ${q}. Check: ${d / 10} × ${q} = ${n}.`];
    },
    distrib6() {
      const k = r(0, 2);
      if (k === 0) { const n = r(2, 9), m = r(2, 9); return [`Which expression equals ${n}(x + ${m})?`, choices(`${n}x + ${n * m}`, [`${n}x + ${m}`, `${n + 1}x + ${m}`, `${n}x + ${n + m}`]), 0, `Distribute: multiply ${n} by x and by ${m}. ${n} × x = ${n}x and ${n} × ${m} = ${n * m}.`]; }
      if (k === 1) { const g = pick([2, 3, 4, 5, 6, 7, 8, 9]), a = r(2, 9), b = r(2, 9); if (a === b || gcd(a, b) !== 1) return G.distrib6(); return [`Use the distributive property to rewrite ${g * a} + ${g * b} using the greatest common factor.`, choices(`${g}(${a} + ${b})`, [`${a}(${g} + ${b})`, `${g}(${a} × ${b})`, `${g + 1}(${a} + ${b})`]), 0, `The GCF of ${g * a} and ${g * b} is ${g}. ${g * a} = ${g} × ${a} and ${g * b} = ${g} × ${b}, so ${g}(${a} + ${b}) = ${g * a + g * b}.`]; }
      const n = r(3, 9), a = r(11, 29); return [`Use the distributive property to find ${n} × ${a} in your head: ${n} × (${a - (a % 10)} + ${a % 10}) = ?`, choices(String(n * a), [String(n * a + n), String(n * a - n), String(n * (a - (a % 10)) + a % 10)]), 0, `${n} × ${a - (a % 10)} = ${n * (a - (a % 10))} and ${n} × ${a % 10} = ${n * (a % 10)}. Add them: ${n * a}.`];
    },
    boxBinom6() {
      const a = r(2, 9), b = r(2, 9);
      return [`Use a box (area) model to multiply (x + ${a})(x + ${b}).`, choices(`x² + ${a + b}x + ${a * b}`, [`x² + ${a * b}x + ${a + b}`, `x² + ${a + b}`, `2x + ${a + b}`, `x² + ${a * b}`]), 0, `Boxes: x · x = x², x · ${b} = ${b}x, ${a} · x = ${a}x, ${a} · ${b} = ${a * b}. Add like terms: x² + ${a + b}x + ${a * b}.`];
    },

    // ----- Grade 5 Data Lab -----
    meanSet5() {
      const n = r(3, 6), m = r(4, 20), devs = [];
      let left = 0;
      for (let i = 0; i < n - 1; i++) { const d = r(-3, 3); devs.push(d); left += d; }
      devs.push(-left);
      const vals = devs.map((d) => m + d);
      if (vals.some((v) => v < 0) || new Set(vals).size < 2) return G.meanSet5();
      const tot = m * n;
      return [`What is the mean of ${vals.join(", ")}?`, choices(m, [tot, m + 1, m - 1, Math.max(...vals)]), 0, `Total = ${vals.join(" + ")} = ${tot}. Mean = ${tot} ÷ ${n} = ${m}.`];
    },
    missingMean5() {
      const n = r(3, 5), m = r(70, 92), vals = [];
      for (let i = 0; i < n - 1; i++) vals.push(m + r(-8, 8));
      const need = m * n - vals.reduce((a, b) => a + b, 0);
      if (need < 0 || need > 100) return G.missingMean5();
      return [`A student's first ${n - 1} scores are ${vals.join(", ")}. What score on test ${n} makes the mean ${m}?`, choices(need, [m, need + 5, need - 5, m * n]), 0, `Total needed = ${m} × ${n} = ${m * n}. Scores so far add to ${vals.reduce((a, b) => a + b, 0)}. ${m * n} − ${vals.reduce((a, b) => a + b, 0)} = ${need}.`];
    },
    meanTotal5() {
      const n = r(4, 12), m = r(5, 30);
      return [`The mean of ${n} numbers is ${m}. What is their total?`, choices(m * n, [m + n, m * n + m, m * (n - 1)]), 0, `Total = mean × count = ${m} × ${n} = ${m * n}.`];
    },
    medianSet5() {
      const n = pick([5, 6, 7, 8]), vals = [];
      while (vals.length < n) { const v = r(2, 60); if (!vals.includes(v)) vals.push(v); }
      const sorted = vals.slice().sort((a, b) => a - b), mid = n / 2;
      const med = n % 2 ? sorted[(n - 1) / 2] : (sorted[mid - 1] + sorted[mid]) / 2;
      const unordered = vals[Math.floor(n / 2)];
      return [`What is the median of ${vals.join(", ")}?`, choices(dec(med, 1), [dec(unordered, 1), dec(sorted[0] + (sorted[n - 1] - sorted[0]) / 2, 1), dec(sorted[n - 1], 1), dec(vals.reduce((a, b) => a + b, 0) / n, 1)]), 0, `Order first: ${sorted.join(", ")}. ${n % 2 ? `The middle value is ${med}.` : `The middle two are ${sorted[mid - 1]} and ${sorted[mid]}; their average is ${dec(med, 1)}.`}`];
    },
    rangeSet5() {
      const n = r(5, 8), vals = [];
      while (vals.length < n) { const v = r(3, 90); if (!vals.includes(v)) vals.push(v); }
      const hi = Math.max(...vals), lo = Math.min(...vals);
      return [`What is the range of ${vals.join(", ")}?`, choices(hi - lo, [hi, hi + lo, hi - lo + 10, hi - lo - 1]), 0, `Range = largest − smallest = ${hi} − ${lo} = ${hi - lo}.`];
    },
    modeSet5() {
      const m = r(2, 9), vals = [m, m, m];
      while (vals.length < 8) { const v = r(1, 12); if (v !== m && vals.filter((x) => x === v).length < 2) vals.push(v); }
      vals.sort(() => Math.random() - 0.5);
      return [`What is the mode of ${vals.join(", ")}?`, choices(m, [m + 1, Math.max(...vals), Math.min(...vals)]), 0, `${m} appears three times, more than any other value.`];
    },
    stemRead5() {
      const stem = r(1, 8), l1 = r(0, 4), l2 = r(5, 9);
      return [`In a stem-and-leaf plot (key: 3 | 7 = 37), the row ${stem} | ${l1} ${l2} shows which values?`, choices(`${stem}${l1} and ${stem}${l2}`, [`${stem}${l1}${l2}`, `${stem}, ${l1} and ${l2}`, `${l1}${stem} and ${l2}${stem}`]), 0, `Pair the stem with each leaf: ${stem}${l1} and ${stem}${l2}.`];
    },
    stemCount5() {
      const rows = [], counts = [];
      for (let i = 1; i <= 4; i++) { const c = r(1, 6); counts.push(c); rows.push(`${i} | ${Array.from({ length: c }, () => r(0, 9)).sort().join(" ")}`); }
      const tot = counts.reduce((a, b) => a + b, 0), best = counts.indexOf(Math.max(...counts)) + 1;
      if (counts.filter((c) => c === Math.max(...counts)).length > 1) return G.stemCount5();
      return [`A stem-and-leaf plot has the rows ${rows.join(",  ")}. How many values are in the data set?`, choices(tot, [tot + 1, tot - 1, 4, Math.max(...counts)]), 0, `Count the leaves in each row: ${counts.join(" + ")} = ${tot}. (Stem ${best} has the most.)`];
    },
    bestCenter5() {
      const sc = pick([
        ["find the most popular ice cream flavor in the class", "Mode", "a flavor is a category, and 'most popular' means most frequent"],
        ["share 48 cookies fairly among 6 students", "Mean", "a fair share is the total divided equally"],
        ["describe a typical home price when one mansion costs far more than the rest", "Median", "the mansion is an outlier that would pull the mean up"],
        ["decide which T-shirt size to order the most of", "Mode", "the size bought most often is the mode"],
        ["find the average number of books read per month when no month is unusual", "Mean", "it is an ordinary average without outliers"],
        ["describe a typical test score when one score is a zero from an absence", "Median", "the zero is an outlier that would pull the mean down"],
      ]);
      return [`Which measure of center is best to ${sc[0]}?`, choices(sc[1], ["Mean", "Median", "Mode", "Range"].filter((x) => x !== sc[1])), 0, `${sc[1]}, because ${sc[2]}.`];
    },
    outlierEffect5() {
      const a = r(10, 30), vals = [a, a + 1, a + 2, a + 3], big = pick([100, 150, 200]);
      const sum = vals.reduce((x, y) => x + y, 0), mean2 = (sum + big) / 5;
      return [`The data ${vals.join(", ")} gets a new value of ${big}. Which description is correct?`, choices("The mean rises a lot; the median changes only a little", ["The median rises a lot; the mean changes only a little", "Both change by the same amount", "Neither changes"]), 0, `The mean goes from ${dec(sum / 4, 2)} to ${dec(mean2, 2)}, but the median goes from ${dec(a + 1.5, 1)} to ${a + 2}.`];
    },
    oo3() {
      // The two OO sounds: long oo (moon) and short oo (book).
      const LONG = ["moon", "spoon", "pool", "cool", "zoo", "tooth", "school", "food", "boot", "balloon", "noon", "stool", "tool", "hoop", "scoop", "goose", "igloo", "mood", "shoot", "cartoon", "raccoon", "bamboo", "smooth", "spooky"];
      const SHORT = ["book", "look", "cook", "took", "hook", "shook", "good", "wood", "hood", "stood", "foot", "wool", "brook", "notebook", "football", "cookie"];
      const OTHER = ["cat", "boat", "bed", "ship", "road", "kite"];
      const some = (arr, n, ex) => { const a = arr.filter((x) => !ex.includes(x)).sort(() => Math.random() - 0.5); return a.slice(0, n); };
      const L = "long oo, like moon", S = "short oo, like book";
      const t = r(0, 4);
      if (t === 0) { const w = pick(LONG); return [`Does the word '${w}' have long oo (moon) or short oo (book)?`, choices(L, [S]), 0, `${w} has the long oo sound, like moon.`]; }
      if (t === 1) { const w = pick(SHORT); return [`Does the word '${w}' have long oo (moon) or short oo (book)?`, choices(S, [L]), 0, `${w} has the short oo sound, like book.`]; }
      if (t === 2) { const w = pick(LONG), ref = pick(LONG.filter((x) => x !== w)); return [`Which word has the SAME oo sound as '${ref}'?`, [w, ...some(SHORT, 2, []), ...some(OTHER, 1, [])], 0, `${w} has long oo, like ${ref}. The other choices have short oo or a different vowel sound.`]; }
      if (t === 3) { const w = pick(SHORT), ref = pick(SHORT.filter((x) => x !== w)); return [`Which word has the SAME oo sound as '${ref}'?`, [w, ...some(LONG, 2, []), ...some(OTHER, 1, [])], 0, `${w} has short oo, like ${ref}. The other choices have long oo or a different vowel sound.`]; }
      const w = pick(SHORT), rest = some(LONG, 3, []);
      return [`Which word does NOT belong with the others? ${[w, ...rest].sort(() => Math.random() - 0.5).join(", ")}`, [w, ...rest], 0, `${w} has short oo. The others have long oo.`];
    },
    o3() {
      // Short o (hop) vs. long o (hope).
      const SH = ["hop", "pot", "mop", "dog", "fox", "box", "lock", "clock", "rock", "frog", "log", "stop", "shop", "block", "sock", "hot", "spot", "plot", "knot", "drop", "top", "job"];
      const LG = ["home", "nose", "rope", "stone", "bone", "boat", "coat", "road", "soap", "toast", "snow", "grow", "slow", "bowl", "toe", "hope", "note", "robe", "rode", "code", "slope", "float"];
      const PAIRS = [["hop", "hope"], ["not", "note"], ["rob", "robe"], ["rod", "rode"], ["cod", "code"], ["slop", "slope"]];
      const some = (arr, n) => arr.slice().sort(() => Math.random() - 0.5).slice(0, n);
      const t = r(0, 3);
      if (t === 0) { const w = pick(SH); return [`Does '${w}' have the short o sound (hot) or the long o sound (hope)?`, choices("short o, like hot", ["long o, like hope"]), 0, `${w} has the short o sound.`]; }
      if (t === 1) { const w = pick(LG); return [`Does '${w}' have the short o sound (hot) or the long o sound (hope)?`, choices("long o, like hope", ["short o, like hot"]), 0, `${w} has the long o sound.`]; }
      if (t === 2) { const [a, b] = pick(PAIRS); return [`Add a silent e to '${a}'. Which word do you make?`, choices(b, [a + a[a.length - 1], a + "ee", a.slice(0, -1) + "oa" + a.slice(-1)]), 0, `Silent e makes the o say its name: ${a} → ${b}.`]; }
      const w = pick(SH), rest = some(LG, 3);
      return [`Which word does NOT belong with the others? ${[w, ...rest].sort(() => Math.random() - 0.5).join(", ")}`, [w, ...rest], 0, `${w} has short o. The others have long o.`];
    },
    ingEd3() {
      const bank = [
        ["bake", "baking", "baked", "e"], ["hope", "hoping", "hoped", "e"], ["smile", "smiling", "smiled", "e"], ["use", "using", "used", "e"], ["race", "racing", "raced", "e"], ["love", "loving", "loved", "e"], ["dance", "dancing", "danced", "e"],
        ["hop", "hopping", "hopped", "d"], ["stop", "stopping", "stopped", "d"], ["plan", "planning", "planned", "d"], ["clap", "clapping", "clapped", "d"], ["grab", "grabbing", "grabbed", "d"], ["skip", "skipping", "skipped", "d"], ["drip", "dripping", "dripped", "d"], ["nod", "nodding", "nodded", "d"],
        ["jump", "jumping", "jumped", "j"], ["help", "helping", "helped", "j"], ["walk", "walking", "walked", "j"], ["play", "playing", "played", "j"], ["snow", "snowing", "snowed", "j"], ["fix", "fixing", "fixed", "j"], ["rain", "raining", "rained", "j"],
        ["carry", "carrying", "carried", "y"], ["cry", "crying", "cried", "y"], ["try", "trying", "tried", "y"], ["hurry", "hurrying", "hurried", "y"], ["marry", "marrying", "married", "y"],
      ];
      const [base, ing, ed, kind] = pick(bank);
      const useIng = kind === "y" ? Math.random() < 0.3 : Math.random() < 0.5;
      const right = useIng ? ing : ed, suf = useIng ? "ing" : "ed";
      const bad1 = useIng ? (kind === "e" ? base + "ing" : kind === "d" ? base + "ing" : base + "ing") : (kind === "y" ? base + "ed" : kind === "d" ? base + "ed" : base + "ed");
      const bad2 = kind === "d" ? (useIng ? base + base[base.length - 1] + base[base.length - 1] + "ing" : base + base[base.length - 1] + base[base.length - 1] + "ed") : (kind === "y" ? (useIng ? base.slice(0, -1) + "ing" : base.slice(0, -1) + "ed") : (useIng ? base + "eing" : base + "d"));
      const why = { e: "Drop the silent e, then add the ending.", d: "Double the last consonant (1 syllable, 1 short vowel, 1 consonant).", j: "Just add the ending.", y: useIng ? "Keep the y when adding -ing." : "Change y to i before -ed." }[kind];
      return [`Add -${suf} to '${base}'.`, choices(right, [bad1, bad2, base + suf + "e"]), 0, `${base} → ${right}. ${why}`];
    },
    abstract3() {
      const A = ["kindness", "courage", "freedom", "love", "honesty", "bravery", "friendship", "happiness", "hope", "trust", "excitement", "sadness", "peace", "teamwork", "pride", "fear"];
      const C = ["table", "dog", "apple", "teacher", "river", "pencil", "school", "bicycle", "cookie", "mountain", "window", "shoe"];
      if (Math.random() < 0.5) { const w = pick(A); return ["Which word is an ABSTRACT noun?", [w, ...C.slice().sort(() => Math.random() - 0.5).slice(0, 2)], 0, `${w} names an idea or feeling you can't touch.`]; }
      const w = pick(C); return ["Which word is a CONCRETE noun?", [w, ...A.slice().sort(() => Math.random() - 0.5).slice(0, 2)], 0, `You can see and touch a ${w}.`];
    },
    fracUnit3() {
      const d = pick([2, 3, 4, 5, 6, 8, 10]), n = r(2, d - 1 > 2 ? d - 1 : 2);
      if (n >= d) return G.fracUnit3();
      const t = r(0, 2);
      if (t === 0) return [`Which sum of unit fractions equals ${n}/${d}?`, choices(Array(n).fill(`1/${d}`).join(" + "), [Array(n + 1).fill(`1/${d}`).join(" + "), Array(n).fill(`1/${d + 1}`).join(" + "), Array(Math.max(1, n - 1)).fill(`1/${d}`).join(" + ")]), 0, `${n}/${d} is ${n} copies of 1/${d}.`];
      if (t === 1) return [`${Array(n).fill(`1/${d}`).join(" + ")} = ?`, choices(`${n}/${d}`, [`${n}/${d * n}`, `1/${d * n}`, `${n + d}/${d}`]), 0, `Add the unit fractions: ${n} of them make ${n}/${d}. The denominator stays ${d}.`];
      return [`How many 1/${d} pieces make 1 whole?`, choices(d, [d + 1, d - 1, 1]), 0, `${d}/${d} = 1, so it takes ${d} pieces.`];
    },
    fracConvert3() {
      const d = pick([2, 3, 4, 5, 6, 8]), q = r(1, 4), rem = r(1, d - 1), n = q * d + rem;
      if (Math.random() < 0.5) return [`Write ${n}/${d} as a mixed number.`, choices(`${q} ${rem}/${d}`, [`${q + 1} ${rem}/${d}`, `${q} ${d - rem}/${d}`, `${rem} ${q}/${d}`]), 0, `${n} ÷ ${d} = ${q} R${rem}, so ${n}/${d} = ${q} ${rem}/${d}.`];
      return [`Write ${q} ${rem}/${d} as an improper fraction.`, choices(`${n}/${d}`, [`${q + rem}/${d}`, `${q * d}/${d}`, `${n + d}/${d}`]), 0, `${q} × ${d} + ${rem} = ${n}, so ${q} ${rem}/${d} = ${n}/${d}.`];
    },
    fracDecomp3() {
      const d = pick([3, 4, 5, 6, 8, 10]), n = r(3, d), a = r(1, n - 1), b = n - a;
      if (Math.random() < 0.5) return [`${n}/${d} = ${a}/${d} + ?`, choices(`${b}/${d}`, [`${b + 1}/${d}`, `${n}/${d}`, `${b}/${d * 2}`]), 0, `${n} − ${a} = ${b}, so the missing piece is ${b}/${d}.`];
      return [`Which is a way to decompose ${n}/${d}?`, choices(`${a}/${d} + ${b}/${d}`, [`${a}/${d} + ${b + 1}/${d}`, `${a}/${d} + ${Math.max(1, b - 1)}/${d}`, `${a + b}/${d * 2}`]), 0, `${a}/${d} + ${b}/${d} = ${n}/${d}.`];
    },
    // ----- Grade 7 ratios -----
    ratioSimplify7() {
      const a = r(2, 9), b = r(2, 9), k = r(2, 9);
      if (gcd(a, b) !== 1 || a === b) return G.ratioSimplify7();
      return [`Write the ratio ${a * k}:${b * k} in simplest form.`, choices(`${a}:${b}`, [`${b}:${a}`, `${a * k}:${b}`, `${a}:${b * k}`]), 0, `Divide both terms by their GCF, ${k}: ${a * k} ÷ ${k} = ${a} and ${b * k} ÷ ${k} = ${b}.`];
    },
    ratioPart7() {
      const a = r(2, 8), b = r(2, 8), k = r(2, 6);
      if (gcd(a, b) !== 1 || a === b) return G.ratioPart7();
      const tot = (a + b) * k;
      return [`A group of ${tot} has boys to girls in the ratio ${a}:${b}. How many are girls?`, choices(b * k, [a * k, tot - b, (b * k) + k]), 0, `${a} + ${b} = ${a + b} parts. ${tot} ÷ ${a + b} = ${k} per part. Girls: ${b} × ${k} = ${b * k}.`];
    },
    equivRatio7() {
      const a = r(2, 9), b = r(2, 9), k = r(2, 9), j = pick([2, 3, 4, 5, 10].filter((x) => x !== k));
      if (a === b || gcd(a, b) !== 1) return G.equivRatio7();
      return [`Find the missing number: ${a}:${b} = ${a * k}:?`, choices(b * k, [b + k, b * k + a, b * j]), 0, `The scale factor is ${a * k} ÷ ${a} = ${k}, so the missing number is ${b} × ${k} = ${b * k}.`];
    },
    ratioTable7() {
      const a = r(2, 9), b = r(2, 9), k = r(3, 9);
      if (a === b || gcd(a, b) !== 1) return G.ratioTable7();
      return [`A ratio table has the columns ${a} → ${b} and ${a * 2} → ${b * 2}. What goes with ${a * k} in the same table?`, choices(b * k, [b + a * (k - 1), b * k + 1, b * (k - 1)]), 0, `Each column is ${a}:${b} scaled. ${a * k} is ${a} × ${k}, so multiply ${b} by ${k}: ${b * k}.`];
    },
    unitPrice7() {
      const n = r(3, 12), c = r(2, 9) * 0.25 + 0.5, n2 = n + r(2, 6), c2 = c * (n2 / n) * pick([0.9, 1.1, 1.2]);
      const u1 = c / n, u2 = c2 / n2;
      if (Math.abs(u1 - u2) < 0.005) return G.unitPrice7();
      const cheap = u1 < u2 ? "A" : "B";
      return [`Pack A: ${n} items for $${c.toFixed(2)}. Pack B: ${n2} items for $${c2.toFixed(2)}. Which is the better buy?`, choices(`Pack ${cheap}`, [`Pack ${cheap === "A" ? "B" : "A"}`, "They cost the same per item", "Cannot tell"]), 0, `Pack A: $${c.toFixed(2)} ÷ ${n} = $${u1.toFixed(3)} per item. Pack B: $${c2.toFixed(2)} ÷ ${n2} = $${u2.toFixed(3)} per item. Pack ${cheap} is cheaper per item.`];
    },
    speedRate7() {
      const v = r(3, 16) * 5, t = r(2, 6), t2 = r(2, 8);
      return [`A train travels ${v * t} miles in ${t} hours. At the same speed, how far does it go in ${t + t2} hours?`, choices(`${v * (t + t2)} miles`, [`${v * t2} miles`, `${v * t + t2} miles`, `${v * t * (t + t2)} miles`]), 0, `Speed = ${v * t} ÷ ${t} = ${v} mph. Distance = ${v} × ${t + t2} = ${v * (t + t2)} miles.`];
    },
    propWord7() {
      const a = r(2, 8), u = r(2, 9), k = r(2, 7), w = pick([2, 3, 4, 5]);
      const q = a * k + w;
      return [`${a} tickets cost $${a * u}. How much do ${q} tickets cost at the same price?`, choices(`$${q * u}`, [`$${a * u + q}`, `$${(a * u) * k}`, `$${q * u + u}`]), 0, `Unit price = $${a * u} ÷ ${a} = $${u}. ${q} × $${u} = $${q * u}.`];
    },
    ratioShare7() {
      const a = r(1, 6), b = r(2, 8), k = r(3, 12) * 2;
      if (a === b) return G.ratioShare7();
      const tot = (a + b) * k;
      return [`Two friends share $${tot} in the ratio ${a}:${b}. How much does the one with the ${b} share get?`, choices(`$${b * k}`, [`$${a * k}`, `$${tot / 2}`, `$${tot - k}`]), 0, `${a} + ${b} = ${a + b} parts. $${tot} ÷ ${a + b} = $${k} per part. ${b} × $${k} = $${b * k}.`];
    },
    scaleMap7() {
      const s = pick([5, 10, 20, 25, 50]), d = r(2, 9) + pick([0, 0.5]);
      const real = d * s;
      return [`A map uses the scale 1 inch = ${s} miles. Two cities are ${d} inches apart on the map. What is the real distance?`, choices(`${dec(real)} miles`, [`${dec(d + s)} miles`, `${dec(s / d)} miles`, `${dec(real + s)} miles`]), 0, `Multiply the map distance by the scale: ${d} × ${s} = ${dec(real)} miles.`];
    },
    percentWhole7() {
      const p = pick([10, 20, 25, 40, 50, 60, 75]), w = pick([20, 40, 60, 80, 120, 200, 400]);
      const part = (p / 100) * w;
      return [`${dec(part)} is ${p}% of what number?`, choices(w, [dec(part * p), dec(part * (p / 100)), w + part]), 0, `part = percent × whole, so whole = ${dec(part)} ÷ ${p / 100} = ${w}.`];
    },
    percentChange7() {
      const old = r(4, 40) * 5, p = pick([10, 20, 25, 40, 50]), up = Math.random() < 0.5;
      const nw = up ? old * (1 + p / 100) : old * (1 - p / 100);
      return [`A price changes from $${dec(old)} to $${dec(nw)}. What is the percent ${up ? "increase" : "decrease"}?`, choices(`${p}%`, [`${p + 10}%`, `${Math.max(5, p - 5)}%`, `${dec(Math.abs(nw - old))}%`]), 0, `Change = $${dec(Math.abs(nw - old))}. Divide by the ORIGINAL price: ${dec(Math.abs(nw - old))} ÷ ${dec(old)} = ${p / 100} = ${p}%.`];
    },
    // ----- Grade 7 -----
    integers7() {
      const a = r(-15, 15), b = r(-15, 15) || 3;
      const op = pick(["+", "−", "×", "÷"]);
      let q, ans, ex;
      if (op === "+") { ans = a + b; q = `${a} + (${b})`; ex = `Same signs: add and keep the sign. Different signs: subtract and keep the sign of the larger absolute value.`; }
      if (op === "−") { ans = a - b; q = `${a} − (${b})`; ex = `Subtracting is adding the opposite: ${a} + (${-b}) = ${ans}.`; }
      if (op === "×") { ans = a * b; q = `${a} × (${b})`; ex = `Same signs give a positive product; different signs give a negative product.`; }
      if (op === "÷") { ans = a; q = `${a * b} ÷ (${b})`; ex = `Same signs give a positive quotient; different signs give a negative quotient.`; }
      return [`${q} = ?`, choices(ans, [-ans, ans + 2, ans - 1], near(ans, 5)), 0, ex];
    },
    percent7() {
      const p = pick([5, 10, 15, 20, 25, 30, 40, 50, 75]), n = pick([20, 40, 60, 80, 120, 200, 240, 360]), ans = (p / 100) * n;
      if (Math.random() < 0.5) {
        return [`What is ${p}% of ${n}?`, choices(dec(ans), [dec(ans * 10), dec(n - ans), dec(p + n)]), 0, `${p}% = ${p / 100}. Multiply: ${p / 100} × ${n} = ${dec(ans)}.`];
      }
      return [`A $${n} jacket is on sale for ${p}% off. What is the sale price?`, choices(`$${dec(n - ans)}`, [`$${dec(ans)}`, `$${dec(n - p)}`, `$${dec(n + ans)}`]), 0, `Discount = ${p}% of $${n} = $${dec(ans)}. Sale price = $${n} − $${dec(ans)} = $${dec(n - ans)}.`];
    },
    proportion7() {
      const a = r(2, 9), b = pick([2, 3, 4, 5, 6, 7, 8, 9].filter((n) => n !== a)), k = r(2, 8);
      const x = b * k;
      return [`Solve the proportion: ${a}/${b} = ${a * k}/x`, choices(x, [a * k + b, x + k, b + k]), 0, `Cross-multiply: ${a}x = ${b} × ${a * k} = ${b * a * k}. Divide by ${a}: x = ${x}. (Each part was multiplied by ${k}.)`];
    },
    unitRate7() {
      const u = r(2, 9), price = r(2, 12) * 0.25, total = price * u;
      return [`${u} notebooks cost $${total.toFixed(2)}. What is the cost per notebook?`, choices(`$${price.toFixed(2)}`, [`$${(price + 0.25).toFixed(2)}`, `$${(total * u).toFixed(2)}`, `$${(price - 0.25 > 0 ? price - 0.25 : price + 0.5).toFixed(2)}`]), 0, `Unit rate = total ÷ quantity = $${total.toFixed(2)} ÷ ${u} = $${price.toFixed(2)} per notebook.`];
    },
    twoStep7() {
      const a = pick([2, 3, 4, 5, 6, -2, -3]), x = r(-9, 12), b = r(-15, 15), c = a * x + b;
      const bs = b >= 0 ? `+ ${b}` : `− ${-b}`;
      return [`Solve for x: ${a}x ${bs} = ${c}`, choices(`x = ${x}`, [`x = ${-x}`, `x = ${x + 1}`, `x = ${(c + b) / a === x ? x + 2 : Number.isInteger((c + b) / a) ? (c + b) / a : x - 2}`]), 0, `${b >= 0 ? "Subtract" : "Add"} ${Math.abs(b)} on both sides: ${a}x = ${c - b}. Then divide by ${a}: x = ${x}.`];
    },
    slope7() {
      const m = pick([1, 2, 3, 4, 5, -1, -2, -3, 0.5]), x1 = r(-4, 4), y1 = r(-5, 5), dx = pick([2, 4]);
      const x2 = x1 + dx, y2 = y1 + m * dx;
      return [`What is the slope of the line through (${x1}, ${y1}) and (${x2}, ${y2})?`, choices(dec(m), [dec(-m), dec(1 / m), dec(m + 1)]), 0, `Slope = rise ÷ run = (${y2} − ${y1 < 0 ? `(${y1})` : y1}) ÷ (${x2} − ${x1 < 0 ? `(${x1})` : x1}) = ${y2 - y1} ÷ ${dx} = ${dec(m)}.`];
    },
    exponents7() {
      if (Math.random() < 0.5) {
        const n = r(1, 15), sq = n * n;
        return [`What is √${sq}?`, choices(n, [sq / 2, n + 1, n * 2]), 0, `${n} × ${n} = ${sq}, so the square root of ${sq} is ${n}.`];
      }
      const e = r(-4, 6), base = r(1, 9) + r(0, 9) / 10;
      const val = base * Math.pow(10, e);
      const std = e >= 0 ? fmt(Number(val.toFixed(Math.max(0, 1 - e)))) : val.toFixed(-e + 1).replace(/0+$/, "");
      return [`Write ${std} in scientific notation.`, choices(`${base} × 10^${e}`, [`${base} × 10^${-e || 1}`, `${base} × 10^${e + 1}`, `${(base * 10).toFixed(0)} × 10^${e - 1}`]), 0, `Move the decimal so there is one nonzero digit in front (${base}). You moved it ${Math.abs(e)} place${Math.abs(e) === 1 ? "" : "s"} ${e >= 0 ? "left, so the exponent is positive" : "right, so the exponent is negative"}.`];
    },
    cylinder7() {
      const rad = r(1, 6), h = r(2, 10);
      if (Math.random() < 0.5) {
        const v = Math.PI * rad * rad * h;
        return [`A cylinder has radius ${rad} cm and height ${h} cm. What is its volume? (Use π ≈ 3.14, rounded to the nearest whole number)`, choices(`${Math.round(3.14 * rad * rad * h)} cm³`, [`${Math.round(2 * 3.14 * rad * h)} cm³`, `${Math.round(3.14 * rad * h)} cm³`, `${Math.round(3.14 * 2 * rad * 2 * rad * h)} cm³`]), 0, `V = πr²h ≈ 3.14 × ${rad}² × ${h} ≈ ${Math.round(3.14 * rad * rad * h)} cm³.`];
      }
      const l = r(2, 9), w = r(2, 9), hh = r(2, 9), sa = 2 * (l * w + l * hh + w * hh);
      return [`What is the surface area of a rectangular prism ${l} in. × ${w} in. × ${hh} in.?`, choices(`${sa} in²`, [`${l * w * hh} in²`, `${l * w + l * hh + w * hh} in²`, `${sa + 2 * l} in²`]), 0, `SA = 2lw + 2lh + 2wh = 2(${l * w}) + 2(${l * hh}) + 2(${w * hh}) = ${sa} square inches.`];
    },
    probability7() {
      const red = r(1, 6), blue = r(1, 6), green = r(1, 6), tot = red + blue + green;
      const [name, cnt] = pick([["red", red], ["blue", blue], ["green", green]]);
      return [`A bag has ${red} red, ${blue} blue, and ${green} green marbles. What is P(${name})?`, choices(frac(cnt, tot), [frac(tot - cnt, tot), `${cnt}/${tot - cnt || 1}`, frac(1, 3)]), 0, `Probability = favorable ÷ total = ${cnt}/${tot}${gcd(cnt, tot) > 1 ? ` = ${frac(cnt, tot)}` : ""}.`];
    },
    inequality7() {
      const a = pick([2, 3, 4, 5]), x = r(-6, 10), b = r(1, 12), c = a * x + b, sym = pick(["<", ">", "≤", "≥"]);
      return [`Solve: ${a}x + ${b} ${sym} ${c}`, choices(`x ${sym} ${x}`, [`x ${sym} ${-x}`, `x ${{ "<": ">", ">": "<", "≤": "≥", "≥": "≤" }[sym]} ${x}`, `x ${sym} ${x + b}`]), 0, `Subtract ${b}: ${a}x ${sym} ${c - b}. Divide by ${a} (positive, so the sign stays): x ${sym} ${x}.`];
    },

    // ----- Gifted & Advanced -----
    mult2x1() {
      const a = r(12, 98), b = r(3, 9), p = a * b, t = Math.floor(a / 10) * 10, o = a % 10;
      return [`${a} × ${b} = ?`, choices(p, [p + b, p - 10, t * b + o, p + 10]), 0, `Break ${a} into ${t} + ${o}: ${t} × ${b} = ${t * b} and ${o} × ${b} = ${o * b}. Add: ${t * b} + ${o * b} = ${p}.`];
    },
    equivFrac3() {
      const d = pick([2, 3, 4, 5, 6]), n = r(1, d - 1), k = r(2, 4);
      return [`Which fraction is equivalent to ${n}/${d}?`, choices(`${n * k}/${d * k}`, [`${n + k}/${d + k}`, `${n * k}/${d}`, `${n}/${d * k}`]), 0, `Multiply the numerator AND denominator by the same number (${k}): ${n}×${k} = ${n * k}, ${d}×${k} = ${d * k}.`];
    },
    intAdd5() {
      const a = r(-12, 12), b = r(-12, 12) || 4, sub = Math.random() < 0.5;
      const ans = sub ? a - b : a + b;
      const q = sub ? `${a} − (${b})` : `${a} + (${b})`;
      return [`${q} = ?`, choices(ans, [-ans, ans + 2, ans - 2, sub ? a + b : a - b], near(ans, 5)), 0, sub ? `Subtracting is the same as adding the opposite: ${a} + (${-b}) = ${ans}. Picture moving on a number line.` : `Start at ${a} on the number line and move ${b >= 0 ? "right" : "left"} ${Math.abs(b)}: you land on ${ans}.`];
    },
    oneStep5() {
      const x = r(2, 15), k = r(2, 9), op = pick(["+", "−", "×", "÷"]);
      let q, ex;
      if (op === "+") { q = `x + ${k} = ${x + k}`; ex = `Subtract ${k} from both sides: x = ${x}.`; }
      if (op === "−") { q = `x − ${k} = ${x - k}`; ex = `Add ${k} to both sides: x = ${x}.`; }
      if (op === "×") { q = `${k}x = ${k * x}`; ex = `Divide both sides by ${k}: x = ${x}.`; }
      if (op === "÷") { q = `x ÷ ${k} = ${x}`; ex = `Multiply both sides by ${k}: x = ${x * k}.`; }
      const ans = op === "÷" ? x * k : x;
      return [`Solve: ${q}`, choices(`x = ${ans}`, [`x = ${ans + k}`, `x = ${Math.abs(ans - k) || ans + 1}`, `x = ${ans * 2}`]), 0, ex];
    },
    exponent5() {
      const b = r(2, 10), e = b <= 5 ? r(2, 4) : 2, v = Math.pow(b, e);
      return [`What is ${b}^${e}?`, choices(v, [b * e, b + e, v + b]), 0, `${b}^${e} means ${Array(e).fill(b).join(" × ")} = ${v}. It is NOT ${b} × ${e}.`];
    },
    quadrant5() {
      const x = r(-9, 9) || 3, y = r(-9, 9) || -2;
      const q = x > 0 && y > 0 ? "Quadrant I" : x < 0 && y > 0 ? "Quadrant II" : x < 0 && y < 0 ? "Quadrant III" : "Quadrant IV";
      return [`In which quadrant is the point (${x}, ${y})?`, ["Quadrant I", "Quadrant II", "Quadrant III", "Quadrant IV"].sort((a, b) => (a === q ? -1 : b === q ? 1 : 0)), 0, `x is ${x > 0 ? "positive (right)" : "negative (left)"} and y is ${y > 0 ? "positive (up)" : "negative (down)"}, so it's in ${q}.`];
    },
    multiStep7() {
      const a = pick([2, 3, 4, 5]), c = pick([1, 2, 3].filter((n) => n !== a)), x = r(-6, 9), b = r(-10, 10), d = (a - c) * x + b;
      const bs = b >= 0 ? `+ ${b}` : `− ${-b}`, ds = d;
      return [`Solve: ${a}x ${bs} = ${c}x + ${ds}`, choices(`x = ${x}`, [`x = ${-x}`, `x = ${x + 1}`, `x = ${x - 2}`]), 0, `Subtract ${c}x from both sides: ${a - c}x ${bs} = ${ds}. Then ${b >= 0 ? "subtract" : "add"} ${Math.abs(b)}: ${a - c}x = ${d - b}. Divide by ${a - c}: x = ${x}.`];
    },
    slopeInt7() {
      const m = pick([-3, -2, -1, 1, 2, 3, 4]), b = r(-6, 6);
      const eq = `y = ${m === 1 ? "" : m === -1 ? "−" : m}x ${b >= 0 ? "+ " + b : "− " + -b}`;
      if (Math.random() < 0.5) return [`What is the slope of ${eq}?`, choices(m, [b, -m, m + 1].filter((v) => v !== m)), 0, `In y = mx + b, m is the slope. Here m = ${m}.`];
      return [`What is the y-intercept of ${eq}?`, choices(b, [m, -b, b + 1].filter((v) => v !== b)), 0, `In y = mx + b, b is the y-intercept (where the line crosses the y-axis). Here b = ${b}.`];
    },
    expLaws7() {
      const b = pick(["x", "a", "n", "2"]), m = r(2, 7), n = r(2, 5), kind = pick(["product", "quotient", "power"]);
      if (kind === "product") return [`Simplify: ${b}^${m} · ${b}^${n}`, choices(`${b}^${m + n}`, [`${b}^${m * n}`, `${b}^${Math.abs(m - n) || 1}`, `${2}${b}^${m + n}`]), 0, `Product rule: same base, ADD the exponents. ${m} + ${n} = ${m + n}.`];
      if (kind === "quotient") { const big = m + n; return [`Simplify: ${b}^${big} ÷ ${b}^${n}`, choices(`${b}^${m}`, [`${b}^${big + n}`, `${b}^${big * n}`, `${b}^${n}`].filter((c) => c !== `${b}^${m}`)), 0, `Quotient rule: same base, SUBTRACT the exponents. ${big} − ${n} = ${m}.`]; }
      return [`Simplify: (${b}^${m})^${n}`, choices(`${b}^${m * n}`, [`${b}^${m + n}`, `${b}^${m}`, `${n}${b}^${m}`]), 0, `Power rule: MULTIPLY the exponents. ${m} × ${n} = ${m * n}.`];
    },
    system7() {
      const x = r(-4, 8), y = r(-4, 8), a = r(1, 3), sum = x + y, diff = a * x - y;
      return [`Solve the system:\nx + y = ${sum}\n${a === 1 ? "" : a}x − y = ${diff}`, choices(`(${x}, ${y})`, [`(${y}, ${x})`, `(${x + 1}, ${y - 1})`, `(${-x}, ${y})`]), 0, `Add the equations to eliminate y: ${a + 1}x = ${sum + diff}, so x = ${x}. Then ${x} + y = ${sum}, so y = ${y}. Check both equations!`];
    },

    // ----- Grade 3 Reading Unit 1: endless spelling and word-study practice -----
    ending3() {
      // Words ending with the /əl/ sound. Wrong choices swap in the other three endings.
      const bank = [
        ["The slow ___ crawled across the road.", "turtle"],
        ["Tom put a ___ of water on the shelf.", "bottle"], ["The baby began to ___.", "giggle"], ["Mom used a ___ to sew on a button.", "needle"],
        ["The knight lived in a ___.", "castle"], ["The ___ ate an acorn.", "squirrel"], ["We stayed in a ___ on vacation.", "hotel"],
        ["The ring has a green ___.", "jewel"], ["Dad will ___ to Ohio.", "travel"], ["I read a funny ___.", "novel"],
        ["I ate chicken ___ soup.", "noodle"], ["The water ___ in the pool is high.", "level"], ["The pirates kept treasure in a ___.", "barrel"],
        ["Mom used a ___ to pour the oil.", "funnel"], ["The train went through a ___.", "tunnel"], ["I dried off with a ___.", "towel"],
        ["The ___ lives in the desert.", "camel"], ["Read the ___ on the jar.", "label"], ["Ben won a gold ___.", "medal"],
        ["Push the ___ to make the bike go.", "pedal"], ["The traffic ___ turned red.", "signal"], ["A magnet sticks to ___.", "metal"],
        ["That naughty ___ ate all the cookies!", "rascal"], ["This is the ___ question.", "final"], ["The ___ raised her hand.", "pupil"],
        ["Wait ___ the bell rings.", "until"], ["We dug up a dinosaur ___.", "fossil"], ["I sharpened my ___.", "pencil"],
        ["Blow out the ___.", "candle"], ["Put your plate on the ___.", "table"], ["I ate a crunchy red ___.", "apple"],
        ["Grandma likes to do a jigsaw ___.", "puzzle"], ["Please ___ the puppy gently.", "handle"], ["She hurt her ___ when she fell.", "ankle"],
        ["The baby blew a soap ___.", "bubble"], ["My ___ gave me a gift.", "uncle"], ["I rolled a glass ___ across the floor.", "marble"],
        ["I like to ___ my toes in the sand.", "wiggle"], ["The dog sleeps in its ___.", "kennel"], ["The nurse works at the ___.", "hospital"],
      ];
      const [sentence, word] = pick(bank);
      const end = word.slice(-2), stem = word.slice(0, -2);
      const wrongs = ["le", "el", "al", "il"].filter((e) => e !== end).map((e) => stem + e);
      return [`Which word is spelled correctly? ${sentence}`, [word].concat(wrongs), 0, `${word} ends in -${end}. Say it slowly: the ending sounds like 'ul' but is spelled -${end}.`];
    },
    silent3() {
      // Silent letters: ph, mb, kn, wr, wh. Wrong choices drop or move the silent letter.
      const bank = [
        ["He cut the bread with a ___.", "knife", "kn"], ["Tie a ___ in the rope.", "knot", "kn"], ["The ___ rode a horse.", "knight", "kn"],
        ["Please ___ on the soft rug.", "kneel", "kn"], ["Turn the door ___.", "knob", "kn"], ["She hurt her ___ on the desk.", "knuckle", "kn"],
        ["I ___ the answer.", "knew", "kn"], ["Grandma will ___ a hat.", "knit", "kn"],
        ["Please ___ the gift.", "wrap", "wr"], ["My watch is on my ___.", "wrist", "wr"], ["A green ___ hung on the door.", "wreath", "wr"],
        ["The old ship was a ___.", "wreck", "wr"], ["She ___ a note.", "wrote", "wr"], ["That answer is ___.", "wrong", "wr"],
        ["My aunt is a ___.", "writer", "wr"], ["Please ___ your name.", "write", "wr"], ["Try not to ___ your shirt.", "wrinkle", "wr"],
        ["I combed my hair with a ___.", "comb", "mb"], ["A ___ fell on the floor.", "crumb", "mb"], ["A bird sat on the ___.", "limb", "mb"],
        ["My toes felt ___.", "numb", "mb"], ["The ___ followed the sheep.", "lamb", "mb"], ["Let's ___ the hill.", "climb", "mb"],
        ["I hurt my ___.", "thumb", "mb"], ["The ___ fixed the sink.", "plumber", "mb"],
        ["An ___ has a trunk.", "elephant", "ph"], ["Sing the ___ song.", "alphabet", "ph"], ["The winner got a ___.", "trophy", "ph"],
        ["The ___ shows our votes.", "graph", "ph"], ["My ___ is my brother's son.", "nephew", "ph"], ["Mom went to the ___.", "pharmacy", "ph"],
        ["Write one ___.", "paragraph", "ph"], ["The singer held a ___.", "microphone", "ph"], ["A ___ jumped from the water.", "dolphin", "ph"],
        ["Bread is made from ___ flour.", "wheat", "wh"], ["A cat has long ___.", "whiskers", "wh"], ["Mom will ___ the cream.", "whip", "wh"],
        ["The wind made the leaves ___.", "whirl", "wh"], ["A ___ is a big ocean animal.", "whale", "wh"], ["My bike has a flat ___.", "wheel", "wh"],
        ["The coach blew her ___.", "whistle", "wh"], ["Let's ___ so we don't wake the baby.", "whisper", "wh"], ["The snow is ___.", "white", "wh"],
      ];
      const [sentence, word, kind] = pick(bank);
      const swapEnd = word.length > 3 ? word.slice(0, -2) + word.slice(-1) + word.slice(-2, -1) : word + "e";
      let wrongs;
      if (kind === "kn") wrongs = [word.slice(1), "g" + word.slice(1), "k" + word.slice(2)];
      else if (kind === "wr") wrongs = [word.slice(1), "rw" + word.slice(2), "w" + word.slice(2)];
      else if (kind === "mb") wrongs = [word.replace("mb", "m"), word.replace("mb", "mm"), word.replace("mb", "bm")];
      else if (kind === "ph") wrongs = [word.replace("ph", "f"), word.replace("ph", "p"), word.replace("ph", "gh")];
      else wrongs = ["w" + word.slice(2), "hw" + word.slice(2), swapEnd];
      const hint = { kn: "kn says /n/ (the k is silent)", wr: "wr says /r/ (the w is silent)", mb: "mb says /m/ (the b is silent)", ph: "ph says /f/", wh: "wh says /w/" }[kind];
      return [`Which word is spelled correctly? ${sentence}`, [word].concat(wrongs), 0, `${word}: ${hint}.`];
    },
    plural3() {
      const cat = pick(["s", "es", "ies", "ys", "ves", "irregular"]);
      const pickFrom = (arr) => pick(arr);
      if (cat === "s") {
        const w = pickFrom(["cat", "dog", "book", "desk", "bird", "farm", "cloud", "hat", "window", "flower", "pencil", "garden", "drum", "cup", "road", "lamp", "frog", "sock"]);
        return [`One ${w}, two ___.`, [w + "s", w + "es", w + "ies", w + "'s"], 0, `Most words just add -s: ${w} → ${w}s. Don't add an apostrophe (${w}'s) to make a plural.`];
      }
      if (cat === "es") {
        const w = pickFrom(["bus", "box", "fox", "wish", "dish", "lunch", "brush", "glass", "watch", "church", "dress", "peach", "bench", "class", "sandwich", "beach", "patch", "ditch", "match"]);
        return [`One ${w}, two ___.`, [w + "es", w + "s", w + "ies", w + "'s"], 0, `Words ending in s, x, z, ch, or sh add -es: ${w} → ${w}es.`];
      }
      if (cat === "ies") {
        const w = pickFrom(["baby", "penny", "story", "party", "fly", "family", "cherry", "bunny", "candy", "pony", "daisy", "sky", "body", "hobby", "jelly", "lily", "diary", "puppy", "lady", "city", "berry"]);
        const stem = w.slice(0, -1);
        return [`One ${w}, two ___.`, [stem + "ies", w + "s", w + "es", stem + "is"], 0, `${w} ends in a consonant + y, so change the y to i and add -es: ${stem}ies.`];
      }
      if (cat === "ys") {
        const w = pickFrom(["monkey", "boy", "key", "day", "toy", "turkey", "donkey", "valley", "tray", "cowboy", "joy"]);
        const stem = w.endsWith("ey") ? w.slice(0, -2) : w.slice(0, -1);
        return [`One ${w}, two ___.`, [w + "s", stem + "ies", w + "es", w.slice(0, -1) + "is"], 0, `${w} ends in a vowel + y, so just add -s: ${w}s.`];
      }
      if (cat === "ves") {
        const w = pickFrom([["leaf", "leaves"], ["wolf", "wolves"], ["shelf", "shelves"], ["loaf", "loaves"], ["knife", "knives"], ["calf", "calves"], ["elf", "elves"], ["life", "lives"], ["half", "halves"], ["thief", "thieves"], ["wife", "wives"]]);
        return [`One ${w[0]}, two ___.`, [w[1], w[0] + "s", w[0] + "es", w[0] + "ves"], 0, `${w[0]}: change the f (or fe) to v and add -es: ${w[1]}.`];
      }
      const w = pickFrom([["child", "children", ["childs", "childrens", "childes"]], ["man", "men", ["mans", "manes", "mens"]], ["woman", "women", ["womans", "womanes", "womens"]],
        ["mouse", "mice", ["mouses", "mices", "mouse's"]], ["tooth", "teeth", ["tooths", "toothes", "teeths"]], ["foot", "feet", ["foots", "feets", "footes"]],
        ["goose", "geese", ["gooses", "geeses", "goosies"]], ["ox", "oxen", ["oxes", "oxs", "oxens"]], ["person", "people", ["persons", "peoples", "persones"]],
        ["sheep", "sheep", ["sheeps", "sheepes", "sheepen"]], ["deer", "deer", ["deers", "deeres", "deerz"]], ["moose", "moose", ["mooses", "meese", "mooces"]]]);
      return [`One ${w[0]}, two ___.`, [w[1]].concat(w[2]), 0, w[0] === w[1] ? `${w[0]} stays the same when there's more than one.` : `${w[0]} → ${w[1]} is an irregular plural. You just have to remember it!`];
    },
    compound3() {
      // [word, part1, part2, meaning]
      const bank = [
        ["sunflower", "sun", "flower", "a tall yellow flower that turns toward the sun"], ["rainbow", "rain", "bow", "a colorful arc in the sky after rain"],
        ["football", "foot", "ball", "a game played with an oval ball"], ["toothbrush", "tooth", "brush", "a brush for cleaning your teeth"],
        ["mailbox", "mail", "box", "a box where letters are delivered"], ["bookshelf", "book", "shelf", "a shelf that holds books"],
        ["snowman", "snow", "man", "a figure made of snow"], ["cupcake", "cup", "cake", "a small cake baked in a cup"],
        ["sandbox", "sand", "box", "a box filled with sand to play in"], ["seashell", "sea", "shell", "a shell found at the sea"],
        ["sailboat", "sail", "boat", "a boat that has sails"], ["doorbell", "door", "bell", "a bell you ring at a door"],
        ["raincoat", "rain", "coat", "a coat that keeps you dry in the rain"], ["bedroom", "bed", "room", "a room with a bed"],
        ["backpack", "back", "pack", "a bag you wear on your back"], ["fireplace", "fire", "place", "a place in a house for a fire"],
        ["flashlight", "flash", "light", "a light you carry in your hand"], ["goldfish", "gold", "fish", "a small orange pet fish"],
        ["popcorn", "pop", "corn", "corn that pops when it's heated"], ["notebook", "note", "book", "a book for writing notes"],
        ["playground", "play", "ground", "an outdoor area for playing"], ["lighthouse", "light", "house", "a tower with a bright light for ships"],
        ["snowflake", "snow", "flake", "one tiny piece of snow"], ["sunglasses", "sun", "glasses", "glasses that block the sun"],
        ["moonlight", "moon", "light", "light from the moon"], ["weekend", "week", "end", "Saturday and Sunday"],
        ["shoelace", "shoe", "lace", "a string used to tie a shoe"], ["hairbrush", "hair", "brush", "a brush for your hair"],
        ["haircut", "hair", "cut", "a trim at the barber or salon"], ["butterfly", "butter", "fly", "a colorful insect with big wings"],
        ["bathtub", "bath", "tub", "a tub you sit in to wash"], ["classroom", "class", "room", "a room where students learn"],
        ["campfire", "camp", "fire", "a fire made at a campsite"], ["cowboy", "cow", "boy", "a person who herds cattle"],
        ["fingernail", "finger", "nail", "the hard covering on the tip of a finger"], ["eyebrow", "eye", "brow", "the hair above your eye"],
      ];
      const notCompound = ["insect", "gather", "carpet", "button", "kitten", "answer", "farmer", "picture", "family", "pretend", "monster", "chicken", "problem", "pencil", "garden", "pillow"];
      const [word, a, b, meaning] = pick(bank);
      const type = r(1, 3);
      if (type === 1) {
        return ["Which word is a compound word?", [word].concat(shuffle3(notCompound, 3)), 0, `${word} = ${a} + ${b}. Both parts are words that help explain the meaning.`];
      }
      if (type === 2) {
        return [`Which word can join '${a}' to make a compound word?`, [b].concat(shuffle3(["happy", "quickly", "because", "never", "very"], 3)), 0, `${a} + ${b} = ${word}.`];
      }
      const others = shuffle3(bank.filter((x) => x[0] !== word && x[3] !== meaning).map((x) => x[0]), 3);
      return [`Which compound word means "${meaning}"?`, [word].concat(others), 0, `${word} = ${a} + ${b}: ${meaning}.`];
    },
    synAnt3() {
      // [word, synonym, antonym, unrelated words]
      const bank = [
        ["big", "large", "small", ["round", "quiet", "green"]], ["happy", "glad", "sad", ["tall", "wet", "loud"]], ["fast", "quick", "slow", ["red", "soft", "heavy"]],
        ["start", "begin", "finish", ["jump", "cold", "bright"]], ["shout", "yell", "whisper", ["spoon", "green", "heavy"]], ["loud", "noisy", "quiet", ["sweet", "round", "red"]],
        ["tiny", "little", "huge", ["soft", "cold", "fast"]], ["smart", "clever", "foolish", ["round", "cold", "sweet"]], ["easy", "simple", "hard", ["green", "wet", "tall"]],
        ["pretty", "lovely", "ugly", ["fast", "cold", "heavy"]], ["rich", "wealthy", "poor", ["round", "loud", "tall"]], ["brave", "fearless", "scared", ["cold", "green", "wet"]],
        ["close", "near", "far", ["green", "soft", "sweet"]], ["clean", "spotless", "dirty", ["round", "quick", "loud"]], ["laugh", "giggle", "cry", ["tall", "hard", "wet"]],
        ["under", "below", "above", ["sweet", "quick", "heavy"]], ["strong", "powerful", "weak", ["wet", "round", "loud"]], ["wet", "damp", "dry", ["tall", "loud", "quick"]],
        ["old", "ancient", "new", ["wet", "round", "loud"]], ["tired", "sleepy", "energetic", ["round", "green", "fast"]], ["buy", "purchase", "sell", ["round", "green", "soft"]],
        ["stop", "halt", "go", ["soft", "round", "sweet"]], ["shut", "close", "open", ["green", "tall", "sweet"]], ["right", "correct", "wrong", ["round", "soft", "tall"]],
        ["sick", "ill", "healthy", ["round", "loud", "green"]], ["dull", "boring", "exciting", ["round", "soft", "wet"]], ["thin", "slim", "thick", ["loud", "green", "sweet"]],
        ["always", "forever", "never", ["round", "soft", "wet"]],
      ];
      const [w, syn, ant, unrel] = pick(bank);
      const same = Math.random() < 0.5;
      const choices4 = [same ? ant : syn].concat(shuffle3(unrel, 2));
      return [same ? `Which word means the SAME as ${w}?` : `Which word means the OPPOSITE of ${w}?`, [same ? syn : ant].concat(choices4), 0,
        same ? `${w} and ${syn} are synonyms (they mean almost the same).` : `${w} and ${ant} are antonyms (they mean the opposite).`];
    },
    shades3() {
      // Words ordered weakest → strongest.
      const scales = [
        ["fear", ["uneasy", "nervous", "afraid", "terrified", "petrified"]], ["heat", ["warm", "hot", "scorching", "boiling"]],
        ["cold", ["cool", "chilly", "cold", "freezing"]], ["size", ["large", "huge", "enormous", "gigantic"]],
        ["anger", ["annoyed", "upset", "angry", "furious"]], ["happiness", ["pleased", "happy", "delighted", "overjoyed"]],
        ["loudness", ["whisper", "talk", "yell", "scream"]], ["speed", ["stroll", "walk", "jog", "run", "sprint"]],
        ["wetness", ["damp", "wet", "soaked", "drenched"]], ["tiredness", ["sleepy", "tired", "exhausted"]],
        ["force", ["tap", "knock", "bang", "pound"]], ["liking", ["like", "love", "adore"]], ["hunger", ["peckish", "hungry", "starving"]],
      ];
      const [name, words] = pick(scales);
      const idx = shuffle3(words.map((_, i) => i), 3).sort((x, y) => x - y);
      const most = Math.random() < 0.5;
      const picked = idx.map((i) => words[i]);
      const answer = most ? picked[picked.length - 1] : picked[0];
      return [`Which word shows the ${most ? "MOST" : "LEAST"} ${name}?`, [answer].concat(picked.filter((x) => x !== answer)), 0, `From weakest to strongest: ${words.join(" → ")}.`];
    },
  };

  function shuffle3(arr, n) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a.slice(0, n);
  }

  window.GENERATORS = G;
})();
