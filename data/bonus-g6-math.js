/* Grade 6 Math bonus banks (multiplication & division methods, distributive property). Seeded templates compute every answer. */
(function () {
  "use strict";
  const B = window.BONUS, T = B.T, ri = T.ri, pick = T.pick;
  const f = (n) => n.toLocaleString("en-US");
  const K = (u) => "6/math/" + u;
  const A = (u, t) => B.add(K(u), t.split("\n").filter((x) => x.trim()).join("\n"));
  const d2 = (x) => String(Number(x.toFixed(4)));
  const mc = (r, right, wrongs, fmt) => { fmt = fmt || f; return T.mc(r, fmt(right), wrongs.filter((x) => x > 0 && x !== right).map(fmt), (rr) => fmt(Math.max(1, right + ri(rr, -9, 9) * 10 + ri(rr, 1, 4)))); };
  const mcd = (r, right, wrongs) => T.mc(r, d2(right), wrongs.filter((x) => x > 0 && d2(x) !== d2(right)).map(d2), (rr) => d2(right + ri(rr, 1, 9) / 10));
  const tens = (n) => Math.floor(n / 10) * 10;

  const BX = K("mult-box");
  B.tpl(BX, (r) => { const a = ri(r, 112, 689), b = ri(r, 12, 89); if (a % 10 === 0 || b % 10 === 0) return null; const p = a * b; return [`What is ${a} × ${b}? (Use a box model.)`, mc(r, p, [p + 100, p - 10, p + 1000, p - 100]), 0, `Boxes: ${f(Math.floor(a / 100) * 100 * tens(b))}, ${f(tens(a % 100) * tens(b))}, ${f((a % 10) * tens(b))}, and the ones row. Total ${f(p)}.`]; }, 12);
  B.tpl(BX, (r) => { const A1 = ri(r, 12, 49), B1 = ri(r, 11, 39); if (A1 % 10 === 0 || B1 % 10 === 0) return null; const p = A1 * B1 / 100; return [`What is ${A1 / 10} × ${B1 / 10}?`, mcd(r, p, [p * 10, p / 10, p + 0.1, p - 0.1]), 0, `${A1} × ${B1} = ${f(A1 * B1)}; two decimal places gives ${d2(p)}.`]; }, 12);
  B.tpl(BX, (r) => { const A1 = ri(r, 12, 49), B1 = ri(r, 11, 39); if (A1 % 10 === 0 || B1 % 10 === 0) return null; const p = A1 * B1; const dp = A1 % 10 * (B1 % 10); return [`In a box model for ${A1 / 10} × ${B1 / 10}, what is the box for ${(A1 % 10) / 10} × ${(B1 % 10) / 10}?`, mcd(r, dp / 100, [dp / 10, dp, dp / 1000]), 0, `${A1 % 10} × ${B1 % 10} = ${dp}, with two decimal places: ${d2(dp / 100)}.`]; }, 8);
  B.tpl(BX, (r) => { const a = ri(r, 2, 9) / 10, b = ri(r, 2, 9) / 10; const p = a * b; return [`What is ${a} × ${b}?`, mcd(r, p, [p * 10, a + b, p / 10, p * 100]), 0, `${Math.round(a * 10)} × ${Math.round(b * 10)} = ${Math.round(a * 10) * Math.round(b * 10)}; two decimal places: ${d2(p)}.`]; }, 6);
  A("mult-box", `
How many boxes does a 3-digit × 2-digit box model have?|6|4|5|8|=>3 parts × 2 parts = 6 boxes.
How many boxes does a 2-digit × 2-digit box model have?|4|2|3|6|=>2 × 2 = 4 boxes.
In 2.4 × 1.3, how many decimal places will the product have?|2|1|3|0|=>1 + 1 = 2.
True or false: 0.5 × 8 is less than 8.|true|false|=>Multiplying by a number less than 1 makes it smaller.
Which is a reasonable estimate for 4.9 × 5.1?|25|2.5|250|10|=>5 × 5 = 25.
`);

  const SA = K("mult-methods");
  B.tpl(SA, (r) => { const a = ri(r, 123, 987), b = ri(r, 12, 89), p = a * b; return [`${f(a)} × ${b} = ?`, mc(r, p, [p + 100, p - 10, p + 1000, p - 1000]), 0, `${f(a)} × ${b % 10} = ${f(a * (b % 10))} and ${f(a)} × ${tens(b)} = ${f(a * tens(b))}. Add: ${f(p)}.`]; }, 14);
  B.tpl(SA, (r) => { const a = ri(r, 12, 99) / 10, b = ri(r, 12, 49), p = a * b; return [`What is ${a} × ${b}?`, mcd(r, p, [p * 10, p / 10, p + 1, p - 1]), 0, `${Math.round(a * 10)} × ${b} = ${f(Math.round(a * 10) * b)}, and ${a} has 1 decimal place: ${d2(p)}.`]; }, 12);
  B.tpl(SA, (r) => { const n = ri(r, 11, 99) / 10, k = pick(r, [10, 100, 1000]); const p = n * k; return [`What is ${n} × ${f(k)}?`, mcd(r, p, [p * 10, p / 10, n + k]), 0, `Move the decimal point ${String(k).length - 1} places right: ${d2(p)}.`]; }, 6);
  B.tpl(SA, (r) => { const a = ri(r, 31, 98), b = ri(r, 21, 89); const e = Math.round(a / 10) * 10 * Math.round(b / 10) * 10; return [`Estimate ${a} × ${b} by rounding to the nearest ten.`, mc(r, e, [e / 10, e * 10, e + 100, e - 200]), 0, `${Math.round(a / 10) * 10} × ${Math.round(b / 10) * 10} = ${f(e)}.`]; }, 8);
  A("mult-methods", `
For 3.4 × 0.2, how many decimal places are in the product?|2|1|3|0|=>1 + 1 = 2.
What is 0.3 × 0.2?|0.06|0.6|0.5|6|=>3 × 2 = 6 with two decimal places.
True or false: When multiplying decimals, you line up the decimal points.|false|true|=>Count decimal places instead.
What is 58 × 0.1?|5.8|0.58|580|58|=>Move the decimal one place left.
In lattice multiplication, you add along ___.|diagonals|rows|columns|the border|=>Each diagonal is a place value.
`);

  const DV = K("div-methods");
  B.tpl(DV, (r) => { const b = ri(r, 12, 48), q = ri(r, 100, 399), rem = ri(r, 0, b - 1), a = b * q + rem; const ans = rem ? `${q} R${rem}` : String(q); return [`${f(a)} ÷ ${b} = ?`, T.mc(r, ans, [rem ? `${q + 1} R${rem}` : String(q + 1), rem ? `${q - 1} R${rem}` : String(q - 1), `${q + 10}${rem ? ` R${rem}` : ""}`]), 0, `${b} × ${q} = ${f(b * q)}${rem ? `, with ${rem} left over` : ""}. Check: ${b} × ${q} + ${rem} = ${f(a)}.`]; }, 14);
  B.tpl(DV, (r) => { const b = pick(r, [2, 4, 5, 8]), n = ri(r, 10, 300); if (n % b === 0) return null; const q = n / b; return [`Write ${n} ÷ ${b} as a decimal.`, mcd(r, q, [q * 10, Math.floor(q), q + 0.5, q / 10]), 0, `${b} × ${d2(q)} = ${n}.`]; }, 8);
  B.tpl(DV, (r) => { const d = ri(r, 2, 9), q = ri(r, 3, 40), n = (q * d) / 10; return [`What is ${n} ÷ ${d / 10}?`, mc(r, q, [q * 10, q / 10 < 1 ? q + 2 : Math.round(q / 10), q + 1, q - 1], String), 0, `Multiply both by 10: ${Math.round(n * 10)} ÷ ${d} = ${q}.`]; }, 8);
  B.tpl(DV, (r) => { const b = ri(r, 12, 25), q1 = ri(r, 1, 3) * 100, q2 = ri(r, 1, 9) * 10, a = b * (q1 + q2); return [`In an area model for ${f(a)} ÷ ${b}, the first box is ${b} × ${q1} = ${f(b * q1)}. How much is left to divide?`, mc(r, a - b * q1, [b * q1, a, a - q1, a - b * q2]), 0, `${f(a)} − ${f(b * q1)} = ${f(a - b * q1)}.`]; }, 6);
  A("div-methods", `
What does the remainder have to be compared with in long division?|the divisor|the dividend|the quotient|the answer|=>The remainder must be less than the divisor.
Which check proves a division answer?|multiply the quotient by the divisor and add the remainder|add the divisor and quotient|subtract the dividend|divide again|=>Inverse operations check the answer.
50 ÷ 8 = 6 R2. As a decimal this is ___.|6.25|6.2|6.5|5.25|=>2/8 = 0.25.
True or false: Multiplying both numbers in a division problem by 10 changes the quotient.|false|true|=>The quotient stays the same.
How do you divide by a decimal like 0.4?|multiply both numbers by 10 to make a whole-number divisor|ignore it|add 0.4|subtract 0.4|=>Equivalent division is easier.
`);

  const DS = K("distributive");
  B.tpl(DS, (r) => { const n = ri(r, 2, 9), m = ri(r, 2, 9), sgn = pick(r, ["+", "−"]); const right = `${n}x ${sgn} ${n * m}`; return [`Which expression equals ${n}(x ${sgn} ${m})?`, T.mc(r, right, [`${n}x ${sgn} ${m}`, `x ${sgn} ${n * m}`, `${n + 1}x ${sgn} ${n * m}`]), 0, `Multiply ${n} by both terms: ${n}x and ${n * m}.`]; }, 12);
  B.tpl(DS, (r) => { const g = pick(r, [2, 3, 4, 5, 6, 7, 8, 9, 12]), a = ri(r, 2, 9), b = ri(r, 2, 9); if (a === b || (function gcd(x, y) { return y ? gcd(y, x % y) : x; })(a, b) !== 1) return null; return [`Rewrite ${g * a} + ${g * b} using the greatest common factor.`, T.mc(r, `${g}(${a} + ${b})`, [`${a}(${g} + ${b})`, `${g}(${a} × ${b})`, `${g + 1}(${a} + ${b})`]), 0, `The GCF is ${g}: ${g * a} + ${g * b} = ${g}(${a} + ${b}).`]; }, 10);
  B.tpl(DS, (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 9); return [`Multiply (x + ${a})(x + ${b}) with a box model.`, T.mc(r, `x² + ${a + b}x + ${a * b}`, [`x² + ${a * b}x + ${a + b}`, `x² + ${a + b}`, `2x + ${a + b}`]), 0, `x², ${b}x, ${a}x, and ${a * b} give x² + ${a + b}x + ${a * b}.`]; }, 8);
  B.tpl(DS, (r) => { const n = ri(r, 3, 9), a = ri(r, 12, 29), t = tens(a), o = a % 10; if (!o) return null; return [`Use the distributive property to find ${n} × ${a}: ${n} × ${t} + ${n} × ${o} = ?`, mc(r, n * a, [n * t + o, n * a + n, n * a - n, n * t]), 0, `${f(n * t)} + ${f(n * o)} = ${f(n * a)}.`]; }, 8);
  A("distributive", `
What is the distributive property?|a(b + c) = ab + ac|a + b = b + a|a × 1 = a|a + 0 = a|=>You multiply each term inside.
Simplify: 2(x + 5)|2x + 10|2x + 5|x + 10|7x|=>Multiply 2 by both terms.
What are the terms in 3x + 12?|3x and 12|3 and x|3x and 12x|x and 12|=>Terms are separated by + or −.
What is the GCF of 12 and 18?|6|3|2|12|=>6 is the largest shared factor.
Which are like terms?|2x and 5x|2x and 5y|x² and x|3 and 3x|=>Like terms have the same variable part.
`);
})();
