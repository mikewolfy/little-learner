/* Grade 5 Math bonus banks for the multiplication & division methods units.
   Numbers come from seeded templates, so every answer is computed. */
(function () {
  "use strict";
  const B = window.BONUS, T = B.T;
  const ri = T.ri, pick = T.pick;
  const f = (n) => n.toLocaleString("en-US");
  const K = (u) => "5/math/" + u;
  const A = (u, t) => B.add(K(u), t.split("\n").filter((x) => x.trim()).join("\n"));
  // right answer plus wrong answers (numbers, formatted), with a fallback so there are always 4 choices
  const mc = (r, right, wrongs, fmt) => {
    fmt = fmt || f;
    return T.mc(r, fmt(right), wrongs.filter((x) => x > 0 && x !== right).map(fmt), (rr) => fmt(Math.max(1, right + ri(rr, -9, 9) * 10 + ri(rr, 1, 4))));
  };
  const tens = (n) => Math.floor(n / 10) * 10;

  /* ---------- box (area) model & partial products ---------- */
  const BX = K("mult-box");
  B.tpl(BX, (r) => { const a = ri(r, 12, 89), b = ri(r, 11, 79); if (!(a % 10) || !(b % 10)) return null; const p = a * b; return [`What is ${a} × ${b}? (Use a box model with ${tens(a)} + ${a % 10} and ${tens(b)} + ${b % 10}.)`, mc(r, p, [p + 10, p - 10, p + 100, tens(a) * tens(b) + (a % 10) * (b % 10)]), 0, `${f(tens(a) * tens(b))} + ${f(tens(a) * (b % 10))} + ${f((a % 10) * tens(b))} + ${f((a % 10) * (b % 10))} = ${f(p)}.`]; }, 14);
  B.tpl(BX, (r) => { const a = ri(r, 12, 89), b = ri(r, 11, 79); if (!(a % 10) || !(b % 10)) return null; const ta = tens(a), tb = tens(b), oa = a % 10, ob = b % 10; const w = ri(r, 0, 3); const lab = [`${ta} × ${tb}`, `${ta} × ${ob}`, `${oa} × ${tb}`, `${oa} × ${ob}`][w], v = [ta * tb, ta * ob, oa * tb, oa * ob][w]; return [`In a box model for ${a} × ${b}, what is the box for ${lab}?`, mc(r, v, [v * 10, v + ta, v + 10, Math.round(v / 10)]), 0, `${lab} = ${f(v)}.`]; }, 12);
  B.tpl(BX, (r) => { const a = ri(r, 101, 899), b = ri(r, 3, 9); if (!(a % 10) || a % 100 < 10) return null; const h = Math.floor(a / 100) * 100, t = tens(a % 100), o = a % 10, p = a * b; return [`Use partial products to find ${a} × ${b}.`, mc(r, p, [p + 10 * b, p - 100, h * b + t * b, p + b]), 0, `${f(h * b)} + ${f(t * b)} + ${f(o * b)} = ${f(p)}.`]; }, 10);
  B.tpl(BX, (r) => { const a = ri(r, 12, 89), b = ri(r, 11, 79); if (!(a % 10) || !(b % 10)) return null; const ta = tens(a), tb = tens(b), oa = a % 10, ob = b % 10; const miss = ta * tb + ta * ob + oa * tb + oa * ob - oa * ob; return [`The boxes for ${a} × ${b} are ${f(ta * tb)}, ${f(ta * ob)}, ${f(oa * tb)}, and ?. What is the missing box?`, mc(r, oa * ob, [oa + ob, ta * ob, oa * ob * 10, oa * ob + 10]), 0, `The missing box is ${oa} × ${ob} = ${oa * ob}, so the product is ${f(a * b)}.`]; }, 8);
  B.tpl(BX, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9); return [`What is ${a * 10} × ${b * 10}?`, mc(r, a * b * 100, [a * b * 10, a * b * 1000, a * b, (a + b) * 100]), 0, `${a} × ${b} = ${a * b}, then add two zeros: ${f(a * b * 100)}.`]; }, 6);
  A("mult-box", `
How many boxes does a 2-digit × 2-digit box model have?|4|2|3|6|=>2 parts × 2 parts = 4 boxes.
How many boxes does a 3-digit × 1-digit box model have?|3|1|4|6|=>3 parts × 1 part = 3 boxes.
Another name for the box model is the ___ model.|area|circle|number line|fraction|=>The boxes are like pieces of a rectangle's area.
The box model is based on which idea?|the distributive property|the commutative property|rounding|skip counting|=>You multiply each part and add.
In 46 × 37, what is 6 × 7?|42|13|36|48|=>Ones times ones: 6 × 7 = 42.
Splitting a number into its place values like 300 + 40 + 6 is called ___ form.|expanded|standard|word|rounded|=>Expanded form shows each place value.
True or false: In the box model you add all the boxes at the end.|true|false|=>The sum of all the boxes is the product.
`);

  /* ---------- standard algorithm & lattice ---------- */
  const SA = K("mult-standard");
  B.tpl(SA, (r) => { const a = ri(r, 123, 987), b = ri(r, 12, 48), p = a * b; return [`${f(a)} × ${b} = ?`, mc(r, p, [p + 10, p - 100, p + 1000, a * (b % 10) + a * tens(b) / 10]), 0, `${f(a)} × ${b % 10} = ${f(a * (b % 10))} and ${f(a)} × ${tens(b)} = ${f(a * tens(b))}. Add: ${f(p)}.`]; }, 14);
  B.tpl(SA, (r) => { const a = ri(r, 1234, 4987), b = ri(r, 3, 9), p = a * b; return [`What is ${f(a)} × ${b}?`, mc(r, p, [p + 10, p - 100, p + 1000, p - 1000]), 0, `Multiply one place at a time and carry. ${f(a)} × ${b} = ${f(p)}.`]; }, 10);
  B.tpl(SA, (r) => { const a = ri(r, 123, 987), b = ri(r, 12, 48); const t = a * tens(b); return [`In ${f(a)} × ${b}, what is the second row (the row for the tens digit, with its placeholder 0)?`, mc(r, t, [t / 10, t * 10, a * (b % 10), t + a]), 0, `${f(a)} × ${tens(b)} = ${f(t)}.`]; }, 8);
  B.tpl(SA, (r) => { const x = ri(r, 3, 9), y = ri(r, 3, 9), p = x * y; return [`In a lattice box for ${x} × ${y}, which digit goes ABOVE the diagonal?`, mc(r, Math.floor(p / 10), [p % 10, p, Math.floor(p / 10) + 1, x], String), 0, `${x} × ${y} = ${p}: tens digit (${Math.floor(p / 10)}) above, ones digit (${p % 10}) below.`]; }, 6);
  B.tpl(SA, (r) => { const a = ri(r, 21, 89), b = ri(r, 21, 89); const e = Math.round(a / 10) * 10 * Math.round(b / 10) * 10; return [`Estimate ${a} × ${b} by rounding both numbers to the nearest ten.`, mc(r, e, [e / 10, e * 10, e + 100, e - 200]), 0, `${Math.round(a / 10) * 10} × ${Math.round(b / 10) * 10} = ${f(e)}.`]; }, 8);
  A("mult-standard", `
In the standard algorithm, which digit do you multiply first?|the ones digit|the tens digit|the leftmost digit|any digit|=>Start at the ones place and work left.
What is the carry when 7 × 8 = 56?|5|6|56|7|=>Write 6, carry 5.
What is the purpose of the 0 placeholder in the second row?|It shows you are multiplying by tens.|It makes the answer bigger by mistake.|It means the row is empty.|It is the carry.|=>The second row is shifted one place left.
In lattice multiplication, you add along ___.|diagonals|columns|rows|the outside edge|=>Each diagonal is one place value.
True or false: A lattice and the standard algorithm give the same product.|true|false|=>They use the same partial products in a different layout.
A 2-digit × 2-digit standard algorithm makes how many rows of partial products?|2|1|3|4|=>One row for the ones digit and one for the tens digit.
`);

  /* ---------- mental strategies ---------- */
  const MM = K("mult-mental");
  B.tpl(MM, (r) => { const n = pick(r, [12, 14, 16, 18, 20, 22, 24, 28, 32, 36, 44, 48]), p = n * 25; return [`Use double and halve (or think of quarters): ${n} × 25 = ?`, mc(r, p, [p / 5, p + 25, p - 50, n * 5]), 0, `${n} × 25 = ${n / 2} × 50 = ${f(p)}.`]; }, 8);
  B.tpl(MM, (r) => { const n = ri(r, 3, 9), p = n * 98; return [`Use compensation to find ${n} × 98.`, mc(r, p, [n * 100 + n * 2, p + n, n * 100 - 2, n * 100]), 0, `${n * 100} − ${n * 2} = ${p}.`]; }, 6);
  B.tpl(MM, (r) => { const n = ri(r, 12, 98), p = n * 5; return [`What is ${n} × 5? (Hint: ×10, then cut it in half.)`, mc(r, p, [n * 10, p + 5, n * 15, p - 10]), 0, `${n * 10} ÷ 2 = ${p}.`]; }, 8);
  B.tpl(MM, (r) => { const a = ri(r, 4, 9), b = ri(r, 12, 19), p = a * b; return [`Break apart ${b} to find ${a} × ${b}.`, mc(r, p, [p + a, p - 10, a * 10 + (b - 10), p + 10]), 0, `(${a} × 10) + (${a} × ${b - 10}) = ${a * 10} + ${a * (b - 10)} = ${p}.`]; }, 8);
  B.tpl(MM, (r) => { const a = ri(r, 3, 9), p = a * 99; return [`What is ${a} × 99?`, mc(r, p, [a * 100, p + a * 2, p + 100, a * 100 + a]), 0, `${a * 100} − ${a} = ${p}.`]; }, 5);
  B.tpl(MM, (r) => { const n = ri(r, 11, 99), k = pick(r, [10, 100, 1000]); return [`What is ${n} × ${f(k)}?`, mc(r, n * k, [n * k * 10, n * k / 10, n + k, n * 100]), 0, `Every zero in ${f(k)} shifts the digits one place left: ${f(n * k)}.`]; }, 6);
  B.tpl(MM, (r) => { const a = ri(r, 11, 99), b = ri(r, 11, 99); const e = Math.round(a / 10) * 10 * Math.round(b / 10) * 10; return [`Estimate ${a} × ${b} by rounding to the nearest ten.`, mc(r, e, [e / 10, e * 10, e + 100, e - 300]), 0, `${Math.round(a / 10) * 10} × ${Math.round(b / 10) * 10} = ${f(e)}.`]; }, 6);
  A("mult-mental", `
Skip counting by 6: 6, 12, 18, 24, ___|30|28|32|36|=>Add 6 each time.
Which shows 5 × 4 as an array?|5 rows of 4 objects|5 objects and 4 objects|9 objects|4 rows of 4 objects|=>An array shows rows and columns.
Which number is a friendly number for multiplying?|100|97|103|99|=>Friendly numbers like 10, 25, 50, 100 are easy to multiply.
Which is the distributive property?|8 × 14 = 8 × 10 + 8 × 4|8 × 14 = 14 × 8|8 × 14 = 8 + 14|8 × 14 = 8 × 1 × 4|=>Break apart one factor and add the pieces.
To multiply by 50, you can multiply by 100 and then ___.|divide by 2|multiply by 2|add 50|subtract 50|=>50 is half of 100.
Which makes 25 × 4 easy?|think of 4 quarters making $1|add 25 four times with carrying|multiply 20 × 4 only|guess|=>25 × 4 = 100.
`);

  /* ---------- division: partial quotients & area model ---------- */
  const DP = K("div-partial");
  B.tpl(DP, (r) => { const b = ri(r, 3, 9), q = ri(r, 12, 59), rem = ri(r, 0, b - 1), a = b * q + rem; const ans = rem ? `${q} R${rem}` : String(q); return [`Use partial quotients to find ${a} ÷ ${b}.`, T.mc(r, ans, [rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q - 1} R${rem}` : String(q - 1), `${q + 10}${rem ? ` R${rem}` : ""}`]), 0, `${b} × ${tens(q)} = ${b * tens(q)}, then ${b} × ${q - tens(q)} = ${b * (q - tens(q))}. ${tens(q)} + ${q - tens(q)} = ${q}${rem ? `, with ${rem} left over` : ""}.`]; }, 12);
  B.tpl(DP, (r) => { const b = ri(r, 11, 25), q1 = ri(r, 1, 4) * 10, q2 = ri(r, 3, 9), a = b * (q1 + q2); return [`In an area model for ${f(a)} ÷ ${b}, the first box is ${b} × ${q1} = ${b * q1}. How much is left to divide?`, mc(r, a - b * q1, [b * q1, a, a - q1, a - b * q2]), 0, `${f(a)} − ${f(b * q1)} = ${f(a - b * q1)}.`]; }, 8);
  B.tpl(DP, (r) => { const b = ri(r, 11, 25), q = ri(r, 12, 49), a = b * q; return [`What is ${f(a)} ÷ ${b}?`, mc(r, q, [q + 1, q - 1, q + 10, q - 10]), 0, `${b} × ${q} = ${f(a)}.`]; }, 8);
  B.tpl(DP, (r) => { const x = ri(r, 3, 9), y = ri(r, 3, 9), p = x * y; if (x === y) return null; return [`${x} × ${y} = ${p}. What is ${p} ÷ ${x}?`, mc(r, y, [x, p - x, y + 1, y - 1]), 0, `Division undoes multiplication: ${p} ÷ ${x} = ${y}.`]; }, 6);
  B.tpl(DP, (r) => { const b = ri(r, 4, 9), q = ri(r, 4, 9), a = b * q; return [`Use repeated subtraction. How many times can you subtract ${b} from ${a} to reach 0?`, mc(r, q, [q + 1, q - 1, b, a - b]), 0, `${a} ÷ ${b} = ${q}.`]; }, 5);
  A("div-partial", `
In 48 ÷ 6, 48 is the ___.|dividend|divisor|quotient|remainder|=>The dividend is the number being divided.
In 48 ÷ 6, 6 is the ___.|divisor|dividend|quotient|remainder|=>The divisor is the number you divide by.
In 48 ÷ 6 = 8, 8 is the ___.|quotient|dividend|divisor|remainder|=>The quotient is the answer.
Which fact is in the same fact family as 9 × 7 = 63?|63 ÷ 9 = 7|63 − 9 = 7|9 + 7 = 63|7 ÷ 63 = 9|=>Division undoes multiplication.
Which is a sharing division problem?|12 cookies are shared equally by 3 kids. How many each?|12 cookies are put in bags of 3. How many bags?|3 kids each get 12 cookies. How many cookies?|Kim eats 3 of 12 cookies.|=>Sharing asks how many in each group.
True or false: In partial quotients you can use different chunks and still get the same answer.|true|false|=>Any chunks that add up to the full quotient work.
`);

  /* ---------- long division & remainders ---------- */
  const LD = K("div-long");
  B.tpl(LD, (r) => { const b = ri(r, 2, 9), q = ri(r, 105, 989), rem = ri(r, 0, b - 1), a = b * q + rem; const ans = rem ? `${q} R${rem}` : String(q); return [`${f(a)} ÷ ${b} = ?`, T.mc(r, ans, [rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q - 1} R${rem}` : String(q - 1), `${q + 10}${rem ? ` R${rem}` : ""}`]), 0, `${b} × ${q} = ${f(b * q)}${rem ? `, with ${rem} left over` : ""}. Check: ${b} × ${q} + ${rem} = ${f(a)}.`]; }, 12);
  B.tpl(LD, (r) => { const b = ri(r, 11, 38), q = ri(r, 12, 89), rem = ri(r, 0, b - 1), a = b * q + rem; const ans = rem ? `${q} R${rem}` : String(q); return [`${f(a)} ÷ ${b} = ?`, T.mc(r, ans, [rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q - 1} R${rem}` : String(q - 1), `${q + 10}${rem ? ` R${rem}` : ""}`]), 0, `Divide, multiply, subtract, bring down. ${b} × ${q} = ${f(b * q)}${rem ? `, remainder ${rem}` : ""}.`]; }, 12);
  B.tpl(LD, (r) => { const b = ri(r, 3, 9), q = ri(r, 12, 60), rem = ri(r, 1, b - 1), a = b * q + rem; return [`Which check proves ${a} ÷ ${b} = ${q} R${rem}?`, T.mc(r, `${b} × ${q} + ${rem} = ${a}`, [`${b} × ${q} − ${rem} = ${a}`, `${b} × ${rem} + ${q} = ${a}`, `${q} × ${rem} = ${a}`]), 0, `${b} × ${q} = ${b * q}, plus ${rem} is ${a}.`]; }, 6);
  B.tpl(LD, (r) => { const per = ri(r, 4, 9), full = ri(r, 5, 12), rem = ri(r, 1, per - 1), n = per * full + rem; const item = pick(r, ["cookies", "stickers", "pencils", "marbles"]), cont = pick(r, ["box", "bag", "pack"]); const k = ri(r, 0, 1); return k ? [`${n} ${item} go ${per} to a ${cont}. How many ${cont}s are needed to hold ALL of them?`, mc(r, full + 1, [full, rem, full + 2], String), 0, `${n} ÷ ${per} = ${full} R${rem}. The ${rem} extras need one more ${cont}: ${full + 1}.`] : [`${n} ${item} go ${per} to a ${cont}. How many FULL ${cont}s are there?`, mc(r, full, [full + 1, rem, full - 1], String), 0, `${n} ÷ ${per} = ${full} R${rem}. Only full ones count: ${full}.`]; }, 8);
  B.tpl(LD, (r) => { const b = pick(r, [2, 4, 5, 8]), n = ri(r, 1, 30) * b + ri(r, 1, b - 1), dv = n / b; if (!Number.isFinite(dv) || String(dv).split(".")[1] === undefined || String(dv).split(".")[1].length > 3) return null; return [`Write ${n} ÷ ${b} as a decimal.`, T.mc(r, String(dv), [String(Math.floor(dv)), String(dv + 0.5), String(dv * 10)]), 0, `${n} ÷ ${b} = ${Math.floor(n / b)} R${n % b}, and the remainder becomes a decimal: ${dv}.`]; }, 6);
  A("div-long", `
In long division, what do you do after you multiply?|subtract|add|bring up|divide again|=>Divide, Multiply, Subtract, Bring down.
What do you do after you subtract in long division?|bring down the next digit|multiply|add the remainder|stop|=>Then repeat the steps.
When the divisor does not go into a number, what do you write in the quotient?|0|1|the divisor|nothing|=>Write a 0 as a placeholder, then bring down the next digit.
True or false: The remainder can be larger than the divisor.|false|true|=>If it were larger, another group would fit.
24 ÷ 5 = 4 R4. How could you check?|5 × 4 + 4 = 24|5 × 4 − 4 = 24|4 × 4 + 5 = 24|5 + 4 + 4 = 24|=>Quotient × divisor + remainder = dividend.
A bus holds 40 students. 130 students need a ride. How many buses are needed?|4|3|3 R10|5|=>130 ÷ 40 = 3 R10, and the extra 10 students need one more bus.
`);
})();
