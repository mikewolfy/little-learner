/* Grade 4 Math bonus banks (multiplication & division methods). Numbers come from seeded templates, so every answer is computed. */
(function () {
  "use strict";
  const B = window.BONUS, T = B.T, ri = T.ri, pick = T.pick;
  const f = (n) => n.toLocaleString("en-US");
  const K = (u) => "4/math/" + u;
  const A = (u, t) => B.add(K(u), t.split("\n").filter((x) => x.trim()).join("\n"));
  const mc = (r, right, wrongs, fmt) => { fmt = fmt || f; return T.mc(r, fmt(right), wrongs.filter((x) => x > 0 && x !== right).map(fmt), (rr) => fmt(Math.max(1, right + ri(rr, -9, 9) * 10 + ri(rr, 1, 4)))); };
  const tens = (n) => Math.floor(n / 10) * 10;
  const rq = (r, q, rem, b) => { const ans = rem ? `${q} R${rem}` : String(q); return T.mc(r, ans, [rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q - 1} R${rem}` : String(q - 1), `${q + 10}${rem ? ` R${rem}` : ""}`]); };

  const BX = K("mult-box");
  B.tpl(BX, (r) => { const a = ri(r, 12, 89), b = ri(r, 3, 9); if (!(a % 10)) return null; const p = a * b; return [`What is ${a} × ${b}? (Use a box model with ${tens(a)} + ${a % 10}.)`, mc(r, p, [p + 10, p - 10, p + 100, tens(a) * b + a % 10]), 0, `${f(tens(a) * b)} + ${f((a % 10) * b)} = ${f(p)}.`]; }, 12);
  B.tpl(BX, (r) => { const a = ri(r, 12, 69), b = ri(r, 11, 49); if (!(a % 10) || !(b % 10)) return null; const ta = tens(a), tb = tens(b), oa = a % 10, ob = b % 10, p = a * b; return [`What is ${a} × ${b}? (Boxes: ${ta} + ${oa} and ${tb} + ${ob}.)`, mc(r, p, [p + 10, p - 10, p + 100, ta * tb + oa * ob]), 0, `${f(ta * tb)} + ${f(ta * ob)} + ${f(oa * tb)} + ${f(oa * ob)} = ${f(p)}.`]; }, 12);
  B.tpl(BX, (r) => { const a = ri(r, 12, 69), b = ri(r, 11, 49); if (!(a % 10) || !(b % 10)) return null; const ta = tens(a), tb = tens(b), oa = a % 10, ob = b % 10; const w = ri(r, 0, 3); const lab = [`${ta} × ${tb}`, `${ta} × ${ob}`, `${oa} × ${tb}`, `${oa} × ${ob}`][w], v = [ta * tb, ta * ob, oa * tb, oa * ob][w]; return [`In a box model for ${a} × ${b}, what goes in the box for ${lab}?`, mc(r, v, [v * 10, v + ta, v + 10, Math.round(v / 10)]), 0, `${lab} = ${f(v)}.`]; }, 10);
  B.tpl(BX, (r) => { const a = ri(r, 101, 899), b = ri(r, 3, 9); if (!(a % 10) || a % 100 < 10) return null; const h = Math.floor(a / 100) * 100, t = tens(a % 100), o = a % 10, p = a * b; return [`Use partial products to find ${a} × ${b}.`, mc(r, p, [p + 10 * b, p - 100, h * b + t * b, p + b]), 0, `${f(h * b)} + ${f(t * b)} + ${f(o * b)} = ${f(p)}.`]; }, 8);
  A("mult-box", `
How many boxes does a 2-digit × 1-digit box model have?|2|1|3|4|=>2 parts × 1 part = 2 boxes.
How many boxes does a 2-digit × 2-digit box model have?|4|2|3|6|=>2 parts × 2 parts = 4 boxes.
Another name for the box model is the ___ model.|area|circle|number line|fraction|=>The boxes are like pieces of a rectangle's area.
True or false: In the box model you add all the boxes at the end.|true|false|=>The sum of the boxes is the product.
Which shows 73 in expanded form?|70 + 3|7 + 3|700 + 30|73 + 0|=>7 tens and 3 ones.
`);

  const MM = K("mult-methods");
  B.tpl(MM, (r) => { const a = ri(r, 123, 987), b = ri(r, 3, 9), p = a * b; return [`${f(a)} × ${b} = ?`, mc(r, p, [p + 10, p - 100, p + 100, p - 10]), 0, `Multiply one place at a time and carry. ${f(a)} × ${b} = ${f(p)}.`]; }, 10);
  B.tpl(MM, (r) => { const a = ri(r, 23, 99), b = ri(r, 12, 49), p = a * b; return [`${a} × ${b} = ?`, mc(r, p, [p + 10, p - 100, p + 100, a * (b % 10) + a * tens(b) / 10]), 0, `${a} × ${b % 10} = ${f(a * (b % 10))} and ${a} × ${tens(b)} = ${f(a * tens(b))}. Add: ${f(p)}.`]; }, 12);
  B.tpl(MM, (r) => { const a = ri(r, 23, 99), b = ri(r, 12, 49), t = a * tens(b); return [`In ${a} × ${b}, what is the second row (for the tens digit, with its placeholder 0)?`, mc(r, t, [t / 10, t * 10, a * (b % 10), t + a]), 0, `${a} × ${tens(b)} = ${f(t)}.`]; }, 8);
  B.tpl(MM, (r) => { const x = ri(r, 3, 9), y = ri(r, 3, 9), p = x * y; return [`In a lattice box for ${x} × ${y}, which digit goes BELOW the diagonal?`, mc(r, p % 10, [Math.floor(p / 10), p, p % 10 + 1, y], String), 0, `${x} × ${y} = ${p}: tens digit above, ones digit (${p % 10}) below.`]; }, 5);
  B.tpl(MM, (r) => { const a = ri(r, 4, 9), b = ri(r, 12, 19), p = a * b; return [`Break apart ${b} to find ${a} × ${b}.`, mc(r, p, [p + a, p - 10, a * 10 + (b - 10), p + 10]), 0, `(${a} × 10) + (${a} × ${b - 10}) = ${a * 10} + ${a * (b - 10)} = ${p}.`]; }, 8);
  B.tpl(MM, (r) => { const a = ri(r, 3, 9), b = pick(r, [9, 19, 29]), p = a * b; return [`Use compensation to find ${a} × ${b}. (Think ${a} × ${b + 1} − ${a}.)`, mc(r, p, [a * (b + 1), p + a, p - 10, p + 10]), 0, `${a * (b + 1)} − ${a} = ${p}.`]; }, 6);
  B.tpl(MM, (r) => { const n = ri(r, 11, 99), k = pick(r, [10, 100]); return [`What is ${n} × ${k}?`, mc(r, n * k, [n * k * 10, n * k / 10, n + k, n * 1000]), 0, `Shift the digits left: ${f(n * k)}.`]; }, 5);
  A("mult-methods", `
In the standard algorithm, which digit do you multiply first?|the ones digit|the tens digit|the leftmost digit|any digit|=>Start at the ones place.
What is the carry when 7 × 8 = 56?|5|6|56|7|=>Write 6, carry 5.
In lattice multiplication, you add along ___.|diagonals|columns|rows|the outside edge|=>Each diagonal is one place value.
Skip counting by 6: 6, 12, 18, 24, ___|30|28|32|36|=>Add 6 each time.
Which is the distributive property?|8 × 14 = 8 × 10 + 8 × 4|8 × 14 = 14 × 8|8 × 14 = 8 + 14|8 × 14 = 8 × 1 × 4|=>Break apart one factor and add the pieces.
`);

  const DM = K("div-methods");
  B.tpl(DM, (r) => { const b = ri(r, 3, 9), q = ri(r, 12, 59), rem = ri(r, 0, b - 1), a = b * q + rem; return [`Use partial quotients to find ${a} ÷ ${b}.`, rq(r, q, rem, b), 0, `${b} × ${tens(q)} = ${b * tens(q)}, then ${b} × ${q - tens(q)} = ${b * (q - tens(q))}. ${tens(q)} + ${q - tens(q)} = ${q}${rem ? `, with ${rem} left over` : ""}.`]; }, 12);
  B.tpl(DM, (r) => { const b = ri(r, 3, 9), q1 = ri(r, 1, 9) * 10, q2 = ri(r, 2, 9), a = b * (q1 + q2); return [`In an area model for ${f(a)} ÷ ${b}, the first box is ${b} × ${q1} = ${b * q1}. How much is left to divide?`, mc(r, a - b * q1, [b * q1, a, a - q1, a - b * q2]), 0, `${f(a)} − ${f(b * q1)} = ${f(a - b * q1)}.`]; }, 8);
  B.tpl(DM, (r) => { const x = ri(r, 3, 9), y = ri(r, 3, 9), p = x * y; if (x === y) return null; return [`${x} × ${y} = ${p}. What is ${p} ÷ ${x}?`, mc(r, y, [x, p - x, y + 1, y - 1], String), 0, `Division undoes multiplication: ${p} ÷ ${x} = ${y}.`]; }, 6);
  B.tpl(DM, (r) => { const b = ri(r, 4, 9), q = ri(r, 4, 9), a = b * q; return [`Use repeated subtraction. How many times can you subtract ${b} from ${a} to reach 0?`, mc(r, q, [q + 1, q - 1, b, a - b], String), 0, `${a} ÷ ${b} = ${q}.`]; }, 5);
  A("div-methods", `
In 48 ÷ 6, 48 is the ___.|dividend|divisor|quotient|remainder|=>The dividend is the number being divided.
In 48 ÷ 6, 6 is the ___.|divisor|dividend|quotient|remainder|=>The divisor is the number you divide by.
In 48 ÷ 6 = 8, 8 is the ___.|quotient|dividend|divisor|remainder|=>The quotient is the answer.
Which fact is in the same fact family as 9 × 7 = 63?|63 ÷ 9 = 7|63 − 9 = 7|9 + 7 = 63|7 ÷ 63 = 9|=>Division undoes multiplication.
True or false: In partial quotients you can use different chunks and still get the same answer.|true|false|=>Any chunks that add up to the full quotient work.
`);

  const LD = K("div-long");
  B.tpl(LD, (r) => { const b = ri(r, 2, 9), q = ri(r, 105, 989), rem = ri(r, 0, b - 1), a = b * q + rem; return [`${f(a)} ÷ ${b} = ?`, rq(r, q, rem, b), 0, `${b} × ${q} = ${f(b * q)}${rem ? `, with ${rem} left over` : ""}. Check: ${b} × ${q} + ${rem} = ${f(a)}.`]; }, 14);
  B.tpl(LD, (r) => { const b = ri(r, 3, 9), q = ri(r, 12, 60), rem = ri(r, 1, b - 1), a = b * q + rem; return [`Which check proves ${a} ÷ ${b} = ${q} R${rem}?`, T.mc(r, `${b} × ${q} + ${rem} = ${a}`, [`${b} × ${q} − ${rem} = ${a}`, `${b} × ${rem} + ${q} = ${a}`, `${q} × ${rem} = ${a}`]), 0, `${b} × ${q} = ${b * q}, plus ${rem} is ${a}.`]; }, 6);
  B.tpl(LD, (r) => { const per = ri(r, 4, 9), full = ri(r, 5, 12), rem = ri(r, 1, per - 1), n = per * full + rem; const item = pick(r, ["cookies", "stickers", "pencils", "marbles"]), cont = pick(r, ["box", "bag", "pack"]); return ri(r, 0, 1) ? [`${n} ${item} go ${per} to a ${cont}. How many ${cont}s are needed to hold ALL of them?`, mc(r, full + 1, [full, rem, full + 2], String), 0, `${n} ÷ ${per} = ${full} R${rem}. The ${rem} extras need one more ${cont}: ${full + 1}.`] : [`${n} ${item} go ${per} to a ${cont}. How many FULL ${cont}s are there?`, mc(r, full, [full + 1, rem, full - 1], String), 0, `${n} ÷ ${per} = ${full} R${rem}. Only full ones count: ${full}.`]; }, 8);
  A("div-long", `
In long division, what do you do after you multiply?|subtract|add|bring up|divide again|=>Divide, Multiply, Subtract, Bring down.
What do you do after you subtract in long division?|bring down the next digit|multiply|add the remainder|stop|=>Then repeat the steps.
When the divisor does not go into a number, what do you write in the quotient?|0|1|the divisor|nothing|=>Write a 0, then bring down the next digit.
True or false: The remainder can be larger than the divisor.|false|true|=>If it were larger, another group would fit.
24 ÷ 5 = 4 R4. How could you check?|5 × 4 + 4 = 24|5 × 4 − 4 = 24|4 × 4 + 5 = 24|5 + 4 + 4 = 24|=>Quotient × divisor + remainder = dividend.
`);
})();
