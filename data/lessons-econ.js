/* In-depth lessons for the Economics courses. */
(function () {
  const add = (id, list) => { const c = window.COLLEGE.courses.find((x) => x.id === id); if (c) c.lessons.push(...list); };

  add("microeconomics", [
  { id: "scarcity-tradeoffs", title: "Scarcity, Trade-offs, and Opportunity Cost", minutes: 15,
    summary: "The idea that underlies all of economics: wants are unlimited, resources are not, so every choice gives something up.",
    goals: ["Define scarcity and explain why it forces choices", "Calculate opportunity cost", "Use a production possibilities frontier (PPF)", "Apply marginal thinking to a decision"],
    blocks: [
      { h: "Scarcity is the starting point" },
      { p: "**Scarcity** means that resources (time, money, land, labor, machines) are limited while human wants are not. Scarcity is not the same as being poor: billionaires face it too, because they only have 24 hours in a day." },
      { p: "Because of scarcity, every choice has a cost. Economists call the cost of the best alternative you give up the **opportunity cost**. It is not the sum of everything you gave up, only the single next-best option." },
      { ex: { title: "A Saturday", q: "You can spend Saturday working a shift for $90, studying for an exam (which you estimate raises your grade enough to be worth $60 to you), or going to a concert (a $30 ticket; you would pay up to $80 to go). What is the opportunity cost of going to the concert?", steps: ["List the alternatives you give up: earning $90 or studying (worth $60).", "The opportunity cost is the **best** forgone alternative, which is the $90 shift.", "Notice the ticket price is a separate explicit cost; the $90 is the implicit cost of your time."], a: "$90 of forgone wages (plus the $30 ticket as an explicit cost)" } },
      { warn: "Opportunity cost is the value of the *next best* alternative, not all alternatives added together." },
      { h: "The production possibilities frontier" },
      { p: "A **PPF** shows the maximum combinations of two goods an economy can produce with its resources and technology. Points on the curve are efficient, points inside are wasteful (unemployed resources), and points outside are not yet attainable." },
      { fig: "  Computers\n   ^\n 40|*\n   |  *\n 30|     *\n   |        *   <- trade-off: more\n 15|           *      food means\n   |               *   fewer computers\n  0+-----------------*--> Food\n   0   10  20  30  40" },
      { p: "The curve is usually bowed outward because resources are not equally good at making everything. Moving workers from farming to computers, the first ones moved are the best at computers; later ones are not, so each extra computer costs more food. This is the **law of increasing opportunity cost**." },
      { ex: { title: "Reading a PPF", q: "An economy can make 40 computers and 0 food, or 30 computers and 10 food, or 15 computers and 20 food. What is the opportunity cost (in computers) of the second 10 food versus the first 10 food?", steps: ["Moving from 0 to 10 food: computers fall from 40 to 30, a cost of 10 computers.", "Moving from 10 to 20 food: computers fall from 30 to 15, a cost of 15 computers.", "The second 10 units of food cost more, so opportunity cost is increasing."], a: "10 computers for the first 10 food, 15 computers for the next 10" } },
      { h: "Thinking at the margin" },
      { p: "Rational decisions are made **at the margin**: compare the additional benefit of one more unit with its additional cost. Past costs that cannot be recovered (**sunk costs**) should not matter." },
      { ul: ["Do one more hour of studying if its marginal benefit exceeds the marginal cost (what you give up).", "A restaurant should keep serving a plate if the extra revenue beats the extra cost, even if the meal does not cover rent that must be paid anyway.", "Do not finish a bad movie just because you paid for the ticket: the ticket is a sunk cost."] },
      { note: "**Incentives matter** is the fourth big idea. People respond to changes in costs and benefits, so a policy that changes incentives changes behavior, sometimes in unintended ways." },
      { h: "Positive vs. normative" },
      { p: "A **positive** statement describes what is (\"The minimum wage reduced hours at small shops by 2%\") and can be tested with data. A **normative** statement says what ought to be (\"The minimum wage should be $15\") and involves values. Economics as a science works on the first; economists still argue about the second." }
    ],
    takeaways: ["Scarcity forces choices; every choice has an opportunity cost.", "Opportunity cost is the best forgone alternative.", "A bowed-out PPF shows increasing opportunity cost.", "Decide at the margin and ignore sunk costs."],
    quiz: [
      ["Opportunity cost is best defined as…", ["The value of the next best alternative given up", "The money price paid for something", "The total value of all alternatives not chosen", "Costs that cannot be recovered"], 0, "Only the single best forgone alternative counts."],
      ["A point *inside* the production possibilities frontier means…", ["Resources are unemployed or used inefficiently", "The economy is producing at full efficiency", "The combination is impossible to reach", "Opportunity cost is zero"], 0, "Inside the curve is attainable but wasteful. Outside is unattainable with current resources."],
      ["You paid $12 for a movie ticket (non-refundable) and the movie is awful after 30 minutes. A marginal thinker should…", ["Leave if the remaining time is worth more elsewhere, because the $12 is sunk", "Stay, because the $12 is already spent", "Stay, to get the full value of the ticket", "Demand a refund before deciding"], 0, "Sunk costs are gone either way; compare only future benefits and costs."],
      ["Which is a *normative* statement?", ["Gas taxes ought to be higher", "A gas tax of $1 raises revenue of $50 billion", "Higher gas prices reduce driving", "Gas demand is inelastic in the short run"], 0, "\"Ought\" signals a value judgment; the others are testable claims."],
      ["The bowed-out shape of the PPF reflects…", ["Increasing opportunity cost", "Constant opportunity cost", "Falling prices", "Economies of scale"], 0, "Resources are not equally suited to both goods, so the trade-off gets steeper."]
    ] },

  { id: "supply-and-demand", title: "Demand, Supply, and Market Equilibrium", minutes: 20,
    summary: "How buyers and sellers together determine prices and quantities, and what shifts the curves.",
    goals: ["State the laws of demand and supply", "Tell a movement along a curve from a shift of the curve", "Find the equilibrium price and quantity", "Predict how shocks change price and quantity"],
    blocks: [
      { h: "Demand" },
      { p: "The **quantity demanded** is how much buyers are willing and able to purchase at a given price. The **law of demand**: when the price of a good rises, the quantity demanded falls, *ceteris paribus* (other things equal). The **demand curve** slopes downward." },
      { h: "Supply" },
      { p: "The **law of supply**: when the price of a good rises, the quantity supplied rises. Higher prices make production more profitable and let firms cover rising marginal costs, so the **supply curve** slopes upward." },
      { h: "Equilibrium" },
      { p: "The **equilibrium** is the price where quantity demanded equals quantity supplied. At a higher price there is a **surplus** (sellers cut prices); at a lower price there is a **shortage** (buyers bid prices up). Markets tend toward equilibrium." },
      { ex: { title: "Finding equilibrium", q: "Demand is Qd = 100 − 2P and supply is Qs = 10 + 2P. Find the equilibrium price and quantity.", steps: ["Set Qd = Qs: 100 − 2P = 10 + 2P.", "Solve: 90 = 4P, so P = 22.5.", "Plug in: Q = 100 − 2(22.5) = 55.", "Check with supply: 10 + 2(22.5) = 55. ✔"], a: "P = $22.50, Q = 55 units" } },
      { h: "Movement along vs. shift of a curve" },
      { warn: "A change in the **price of the good itself** moves you *along* a curve (a change in quantity demanded or supplied). Anything else shifts the whole curve (a change in demand or supply)." },
      { table: { head: ["Shifts demand", "Shifts supply"], rows: [["Consumer income (normal vs. inferior goods)", "Input prices (wages, materials)"], ["Prices of substitutes and complements", "Technology"], ["Tastes and trends", "Number of sellers"], ["Expectations about future prices", "Expectations; weather (for farms)"], ["Number of buyers", "Taxes and subsidies"]] } },
      { p: "Use the explorer to see how shifts change the equilibrium (dashed lines are the starting curves). Predict first, then check." },
      { widget: "supply-demand" },
      { h: "The four-case rule" },
      { table: { head: ["What happens", "Price", "Quantity"], rows: ["Demand ↑", "Demand ↓", "Supply ↑", "Supply ↓"].map((r, i) => [r, ["↑", "↓", "↓", "↑"][i], ["↑", "↓", "↑", "↓"][i]]) } },
      { p: "When *both* curves shift, one of price or quantity is predictable and the other depends on which shift is bigger. For example, demand ↑ and supply ↑ together raise quantity for sure but leave the price change ambiguous." },
      { ex: { title: "Hurricane and gas prices", q: "A hurricane shuts down refineries and, at the same time, a cold snap raises the demand for fuel. What happens to price and quantity?", steps: ["Refineries closing is a supply decrease (shift left): price ↑, quantity ↓.", "The cold snap is a demand increase (shift right): price ↑, quantity ↑.", "Price rises under both, so price definitely rises.", "Quantity goes opposite ways, so the change in quantity is ambiguous."], a: "Price rises for sure; quantity could go either way" } }
    ],
    takeaways: ["Demand slopes down and supply slopes up.", "Equilibrium is where Qd = Qs.", "Only a change in the good's own price moves along a curve; all else shifts it.", "When both curves shift, one of price or quantity is ambiguous."],
    quiz: [
      ["Which event shifts the *demand* curve for pizza to the right?", ["A rise in the price of burgers (a substitute)", "A fall in the price of pizza", "A new, faster pizza oven", "A rise in cheese prices"], 0, "A pricier substitute raises demand for pizza. A fall in pizza's own price moves along the curve; the oven and cheese shift supply."],
      ["At a price above equilibrium there is…", ["A surplus, so price tends to fall", "A shortage, so price tends to rise", "Equilibrium", "A shift in demand"], 0, "Quantity supplied exceeds quantity demanded."],
      ["Demand: Qd = 60 − 3P; supply: Qs = 4P − 8. The equilibrium price is…", ["$9.71 (68/7)", "$7", "$12", "$10"], 0, "60 − 3P = 4P − 8 gives 68 = 7P, so P = 68/7 ≈ 9.71."],
      ["New technology lowers the cost of making solar panels. In the market for panels…", ["Price falls and quantity rises", "Price rises and quantity falls", "Price and quantity both rise", "Price and quantity both fall"], 0, "Supply shifts right: price down, quantity up."],
      ["If both demand and supply increase, which is certain?", ["Quantity increases", "Price increases", "Price decreases", "Quantity decreases"], 0, "Both shifts push quantity up; price depends on which shift is larger."]
    ] },

  { id: "elasticity", title: "Elasticity: How Sensitive Are Buyers and Sellers?", minutes: 18,
    summary: "A unit-free measure of responsiveness, with applications to revenue, taxes, and pricing.",
    goals: ["Compute price elasticity with the midpoint formula", "Classify demand as elastic, inelastic, or unit elastic", "Predict how price changes affect total revenue", "Name the determinants of elasticity", "Explain who bears a tax"],
    blocks: [
      { h: "Why not just use the slope?" },
      { p: "Slope depends on units (dollars vs. cents, kilograms vs. pounds). **Elasticity** uses percentage changes, so it has no units and can be compared across goods." },
      { math: "Price elasticity of demand  Ed = |%ΔQ| ÷ |%ΔP|\nMidpoint: %ΔQ = (Q₂ − Q₁) ÷ average(Q),   %ΔP = (P₂ − P₁) ÷ average(P)" },
      { table: { head: ["Value", "Name", "Meaning"], rows: [["Ed > 1", "Elastic", "Quantity changes by a larger percentage than price"], ["Ed = 1", "Unit elastic", "Same percentage change"], ["Ed < 1", "Inelastic", "Quantity barely responds"], ["Ed = 0", "Perfectly inelastic", "Vertical demand (insulin for a diabetic, in theory)"], ["Ed → ∞", "Perfectly elastic", "Horizontal demand (one wheat farmer's product)"]] } },
      { ex: { title: "Concert tickets", q: "When the price rises from $40 to $60, quantity demanded falls from 1,200 to 800 tickets. Find the elasticity.", steps: ["%ΔQ = (800 − 1200) ÷ 1000 = −0.40 → 40%.", "%ΔP = (60 − 40) ÷ 50 = 0.40 → 40%.", "Ed = 40% ÷ 40% = 1.0.", "Unit elastic: revenue stays at about the same level (40·1200 = $48,000 vs. 60·800 = $48,000)."], a: "Ed = 1.0 (unit elastic)" } },
      { p: "Try your own numbers in the calculator, including the total revenue result." },
      { widget: "calc", name: "elasticity" },
      { h: "Elasticity and total revenue" },
      { table: { head: ["Demand is", "Price ↑ causes revenue to…", "Price ↓ causes revenue to…"], rows: [["Elastic (Ed > 1)", "Fall", "Rise"], ["Inelastic (Ed < 1)", "Rise", "Fall"], ["Unit elastic", "Stay the same", "Stay the same"]] } },
      { note: "Why? Revenue = P × Q. If buyers are very sensitive (elastic), a price hike loses so much quantity that revenue drops. If they are not (inelastic), the higher price more than makes up for the lost sales." },
      { h: "What makes demand more elastic?" },
      { ul: ["**Close substitutes available** (one brand of cereal) → more elastic.", "**Luxury** rather than necessity → more elastic.", "**Large share of the budget** (cars) → more elastic.", "**Longer time horizon** (gas demand is more elastic over years than days) → more elastic.", "**Narrowly defined market** (\"Pepsi\" vs. \"soft drinks\") → more elastic."] },
      { h: "Other elasticities" },
      { ul: ["**Income elasticity:** %ΔQ ÷ %Δincome. Positive for normal goods, negative for inferior goods, above 1 for luxuries.", "**Cross-price elasticity:** %ΔQ of good A ÷ %ΔP of good B. Positive for substitutes, negative for complements.", "**Price elasticity of supply:** how much quantity supplied responds to price (more elastic when firms can expand quickly)."] },
      { h: "Who really pays a tax?" },
      { p: "The legal burden (who writes the check) does not decide who bears the tax. The side of the market that is **less elastic** bears more of it, because it is less able to walk away. Taxes on cigarettes and gasoline fall heavily on buyers because demand is inelastic." },
      { ex: { title: "Tax incidence", q: "A $1 tax is placed on sellers of good X. Demand is very inelastic and supply is elastic. Who bears most of the tax?", steps: ["The tax raises the price buyers pay by an amount that depends on how hard it is for them to switch.", "Inelastic demand means buyers keep buying, so the price they pay rises by most of the $1.", "Elastic supply means sellers can cut production, so they avoid absorbing the tax."], a: "Buyers, because they are less elastic" } }
    ],
    takeaways: ["Elasticity = |%ΔQ| ÷ |%ΔP|, using midpoints.", "Elastic: raising price lowers revenue. Inelastic: raising price raises revenue.", "More substitutes and more time make demand more elastic.", "The less elastic side of the market bears more of a tax."],
    quiz: [
      ["A price cut raises total revenue. Demand must be…", ["Elastic", "Inelastic", "Unit elastic", "Perfectly inelastic"], 0, "Quantity rose by a larger percentage than price fell."],
      ["Price rises 5%, quantity demanded falls 15%. Elasticity is…", ["3", "0.33", "1", "20"], 0, "15 ÷ 5 = 3, which is elastic."],
      ["Which good likely has the *most* inelastic demand?", ["Insulin for a diabetic", "A specific brand of cola", "A restaurant meal", "A cruise vacation"], 0, "Necessity with no substitutes."],
      ["Two goods have a *negative* cross-price elasticity. They are…", ["Complements", "Substitutes", "Inferior goods", "Luxuries"], 0, "When the price of one rises, demand for the other falls (printers and ink)."],
      ["Demand is elastic, supply is inelastic, and a tax is imposed. Who bears more of the tax?", ["Sellers", "Buyers", "They split it equally", "The government"], 0, "The less elastic side (sellers) bears more."]
    ] },

  { id: "costs-and-competition", title: "Costs, Profit, and Perfect Competition", minutes: 20,
    summary: "How firms decide how much to produce: marginal cost, break-even, and the shutdown rule.",
    goals: ["Distinguish fixed, variable, and marginal costs", "Distinguish accounting profit from economic profit", "Apply the profit-maximizing rule MR = MC", "Explain the shutdown and long-run exit decisions"],
    blocks: [
      { h: "Types of cost" },
      { ul: ["**Fixed cost (FC):** does not change with output (rent, insurance).", "**Variable cost (VC):** rises with output (ingredients, hourly labor).", "**Total cost (TC)** = FC + VC.", "**Marginal cost (MC):** the extra cost of one more unit = ΔTC ÷ ΔQ.", "**Average total cost (ATC)** = TC ÷ Q."] },
      { p: "Marginal cost usually rises because of **diminishing marginal returns**: adding more workers to a fixed kitchen eventually makes each new worker less productive. MC crosses ATC at the minimum of ATC." },
      { h: "Economic vs. accounting profit" },
      { p: "**Accounting profit** subtracts only explicit costs. **Economic profit** also subtracts **implicit costs**, such as the salary the owner could have earned elsewhere. Zero economic profit is not a disaster: it means the business earns as much as the next-best use of the owner's money and time." },
      { ex: { title: "The bakery", q: "A bakery earns $200,000 in revenue and pays $140,000 for ingredients, rent, and workers. The owner quit a $70,000 job to run it. What are the accounting and economic profits?", steps: ["Accounting profit = 200,000 − 140,000 = $60,000.", "Implicit cost = $70,000 forgone salary.", "Economic profit = 60,000 − 70,000 = −$10,000."], a: "Accounting profit $60,000; economic profit −$10,000 (the owner would be better off with the job)" } },
      { h: "Perfect competition" },
      { p: "A perfectly competitive market has many small sellers, identical products, free entry and exit, and full information. Each firm is a **price taker**: it accepts the market price, so **marginal revenue equals price** (MR = P)." },
      { math: "Profit is maximized where  MR = MC.  For a price taker: P = MC." },
      { ex: { title: "How much to produce", q: "The market price is $8. A firm's marginal costs are $3, $4, $5, $7, $9, $12 for the 1st through 6th units. How many should it produce?", steps: ["Produce a unit as long as P ≥ MC.", "The 4th unit costs $7 ≤ $8 → produce it.", "The 5th costs $9 > $8 → do not.", "Stop at 4 units."], a: "4 units" } },
      { p: "Explore break-even: fixed costs, variable cost, price, and units." },
      { widget: "calc", name: "breakeven" },
      { h: "Shutdown and exit" },
      { ul: ["**Short run:** produce if P ≥ average variable cost (AVC). Fixed costs are sunk, so as long as revenue covers variable costs and part of fixed costs, you lose less by staying open. Shut down if P < AVC.", "**Long run:** stay in the industry only if P ≥ ATC (economic profit ≥ 0).", "Profits attract entry; losses cause exit. In the long run, entry and exit push price to the minimum of ATC and economic profit to zero."] },
      { warn: "Don't treat fixed costs as a reason to shut down in the short run. They must be paid either way, so they are irrelevant to the decision." }
    ],
    takeaways: ["Marginal cost is the cost of one more unit; it usually rises.", "Economic profit subtracts implicit costs.", "Price-taking firms maximize profit where P = MC.", "Short-run shutdown: P < AVC. Long-run exit: P < ATC."],
    quiz: [
      ["A firm produces where…", ["MR = MC", "Total revenue is highest", "Average cost is lowest", "MC = 0"], 0, "Produce until the extra revenue equals the extra cost."],
      ["Fixed costs are $1,000, and a firm's revenue ($700) exceeds variable costs ($500). In the short run it should…", ["Stay open and produce", "Shut down", "Raise price above the market", "Fire the owner"], 0, "It covers $200 of its fixed costs; shutting down would lose all $1,000."],
      ["In long-run competitive equilibrium, economic profit is…", ["Zero", "Positive and large", "Negative", "Equal to fixed costs"], 0, "Entry eliminates profit; exit eliminates losses."],
      ["Which is an implicit cost?", ["The salary an owner gave up to run the shop", "Wages paid to employees", "Rent paid to a landlord", "Electricity bills"], 0, "Implicit costs are opportunity costs with no direct payment."],
      ["The price is $10 and a price-taking firm's MC of the next unit is $12. It should…", ["Produce fewer units", "Produce more units", "Raise its price", "Keep producing the same"], 0, "The unit costs more than the revenue it brings."]
    ] }
  ]);

  add("macroeconomics", [
  { id: "gdp-and-growth", title: "Measuring the Economy: GDP, Growth, and Inflation", minutes: 18,
    summary: "What GDP counts, nominal vs. real values, the price-index machinery, and why growth compounds.",
    goals: ["Define GDP and its four components", "Convert nominal to real values", "Compute inflation from a price index", "Use the Rule of 70 for growth"],
    blocks: [
      { h: "GDP" },
      { p: "**Gross Domestic Product** is the market value of all *final* goods and services produced within a country in a period. Counting only final goods avoids double-counting the flour that goes into bread." },
      { math: "GDP = C + I + G + NX\nConsumption + Investment + Government purchases + Net exports (X − M)" },
      { ul: ["**C:** household spending (about two-thirds of the U.S. economy).", "**I:** business equipment, new buildings, new housing, and inventory change. Buying stocks is *not* investment in this sense.", "**G:** government purchases of goods and services. Transfers (Social Security checks) are not included because nothing is produced in exchange.", "**NX:** exports minus imports."] },
      { warn: "GDP doesn't count used goods (a resold car), purely financial transactions, or unpaid work like housework. It is also not a measure of well-being." },
      { h: "Nominal vs. real" },
      { p: "**Nominal GDP** uses current prices, so it can rise just because prices rose. **Real GDP** uses constant prices of a base year to isolate changes in output." },
      { math: "Real GDP = Nominal GDP ÷ (GDP deflator ÷ 100)" },
      { ex: { title: "Deflating", q: "Nominal GDP is $12 trillion in a year when the deflator is 120 (base year = 100). Find real GDP.", steps: ["Real = 12 ÷ 1.20.", "= $10 trillion in base-year prices."], a: "$10 trillion" } },
      { h: "Inflation" },
      { p: "**Inflation** is the rate at which the general price level rises. It is measured as the percentage change in a price index such as the CPI." },
      { math: "Inflation rate = (CPI_new − CPI_old) ÷ CPI_old × 100" },
      { ex: { title: "CPI inflation", q: "The CPI rises from 250 to 260. What is the inflation rate?", steps: ["Change = 10.", "10 ÷ 250 = 0.04.", "= 4%."], a: "4%" } },
      { h: "Growth compounds" },
      { p: "Small differences in growth rates become huge over decades. A useful shortcut: the **Rule of 70** says a quantity growing at g% per year doubles in about 70 ÷ g years." },
      { widget: "calc", name: "rule70" },
      { widget: "calc", name: "compound" },
      { note: "A country growing at 1% takes 70 years to double its income; at 3% it takes about 23. This is why economists care so much about long-run growth." }
    ],
    takeaways: ["GDP = C + I + G + NX, counting only final goods and services.", "Real GDP removes price changes; use it to compare over time.", "Inflation = percent change in a price index.", "Rule of 70: doubling time ≈ 70 ÷ growth rate."],
    quiz: [
      ["Which is counted in this year's U.S. GDP?", ["A newly built house sold this year", "A used car resold by a dealer", "A Social Security payment", "Buying shares of stock"], 0, "New houses are investment (I). The others are used goods, transfers, or purely financial."],
      ["Nominal GDP is $660B and the deflator is 110. Real GDP is…", ["$600B", "$726B", "$550B", "$660B"], 0, "660 ÷ 1.10 = 600."],
      ["CPI goes from 200 to 210. Inflation is…", ["5%", "10%", "2.1%", "0.5%"], 0, "10 ÷ 200 = 5%."],
      ["A country grows at 2% per year. About how long to double?", ["35 years", "20 years", "70 years", "140 years"], 0, "70 ÷ 2 = 35."],
      ["Which of these is NOT part of 'G' in GDP?", ["Unemployment benefit payments", "Salaries of public school teachers", "Building a new highway", "Military equipment"], 0, "Transfer payments do not buy output."]
    ] },

  { id: "aggregate-demand-supply", title: "Aggregate Demand, Aggregate Supply, and the Business Cycle", minutes: 20,
    summary: "The model macroeconomists use to explain recessions, booms, and inflation.",
    goals: ["Explain the shape of the AD and AS curves", "Distinguish short-run and long-run equilibrium", "Analyze demand and supply shocks", "Use the spending multiplier"],
    blocks: [
      { h: "The AD–AS model" },
      { p: "**Aggregate demand (AD)** shows total planned spending (C + I + G + NX) at each price level. It slopes downward: a higher price level reduces the real value of money, raises interest rates, and makes exports pricier." },
      { p: "**Short-run aggregate supply (SRAS)** slopes upward because wages and some prices are *sticky* in the short run: if prices rise while wages lag, firms' profits rise and they produce more. **Long-run aggregate supply (LRAS)** is vertical at potential GDP, set by resources and technology, not the price level." },
      { fig: "  Price level\n    ^           LRAS\n    |   SRAS     |    /\n    |      \\      |   /\n    |       \\     |  / \n    |        \\    | /  AD\n    |   ______\\___|/\n    |          (E)\n    +------------------------> Real GDP\n                 Y*  (potential)" },
      { h: "Shocks" },
      { table: { head: ["Shock", "Curve", "Price level", "Real GDP"], rows: [["Consumer confidence falls", "AD ←", "↓", "↓ (recession)"], ["Government spending rises", "AD →", "↑", "↑"], ["Oil price spike", "SRAS ←", "↑", "↓ (**stagflation**)"], ["Productivity boom", "SRAS →", "↓", "↑"]] } },
      { p: "A **recessionary gap** exists when output is below potential (high unemployment); an **inflationary gap** when it is above potential (overheating). In the long run, wages adjust and the economy drifts back to potential GDP, though this can be slow and painful." },
      { h: "The spending multiplier" },
      { p: "When someone spends $1, it becomes income for someone else, who spends a fraction (the **marginal propensity to consume, MPC**) and so on. The total effect is larger than the first round." },
      { math: "Multiplier = 1 ÷ (1 − MPC) = 1 ÷ MPS" },
      { ex: { title: "A stimulus", q: "MPC is 0.75. The government spends an extra $80 billion. By how much can GDP rise?", steps: ["Multiplier = 1 ÷ (1 − 0.75) = 4.", "Change in GDP = 4 × 80 = $320 billion."], a: "Up to $320 billion" } },
      { widget: "calc", name: "multiplier" },
      { warn: "Taxes and imports leak out of spending, so the real-world multiplier is smaller than this simple formula. Tax changes have a smaller effect than spending because part of a tax cut is saved: the tax multiplier is MPC ÷ (1 − MPC)." }
    ],
    takeaways: ["AD is downward-sloping; SRAS upward; LRAS vertical at potential GDP.", "Demand shocks move price and output in the same direction; supply shocks move them oppositely.", "Multiplier = 1/(1 − MPC)."],
    quiz: [
      ["An oil price spike raises costs for all firms. The result is…", ["Higher prices and lower output", "Lower prices and higher output", "Higher prices and higher output", "Lower prices and lower output"], 0, "SRAS shifts left: stagflation."],
      ["LRAS is vertical because…", ["Long-run output depends on resources and technology, not the price level", "Prices never change", "Demand does not matter", "Wages are fixed forever"], 0, "In the long run all prices adjust."],
      ["MPC = 0.9. The multiplier is…", ["10", "9", "1.1", "0.9"], 0, "1 ÷ (1 − 0.9) = 10."],
      ["Which causes AD to shift *right*?", ["A tax cut", "A rise in input costs", "A fall in the money supply", "Lower consumer confidence"], 0, "A tax cut raises disposable income and consumption."],
      ["A recessionary gap means actual output is…", ["Below potential GDP", "Above potential GDP", "Equal to potential GDP", "Zero"], 0, "Unemployment is above its natural rate."]
    ] },

  { id: "money-and-banking", title: "Money, Banks, and the Federal Reserve", minutes: 18,
    summary: "What money is, how banks create it, and how the central bank steers interest rates.",
    goals: ["List the functions of money", "Explain fractional reserve banking and the money multiplier", "Describe the Fed's main tools", "Link interest rates to aggregate demand"],
    blocks: [
      { h: "What is money?" },
      { ul: ["**Medium of exchange:** solves the double coincidence of wants in barter.", "**Unit of account:** prices are quoted in it.", "**Store of value:** it holds purchasing power over time (imperfectly, with inflation)."] },
      { p: "Today's money is **fiat money**: it has value because the government declares it legal tender and people trust it, not because it is backed by gold." },
      { h: "Banks create money" },
      { p: "Banks keep only a fraction of deposits as reserves and lend out the rest. The loan becomes someone else's deposit, which is lent out again, and so on." },
      { math: "Money multiplier = 1 ÷ reserve ratio" },
      { ex: { title: "Deposit expansion", q: "You deposit $1,000. The required reserve ratio is 10%. What is the maximum total increase in deposits?", steps: ["Multiplier = 1 ÷ 0.10 = 10.", "Max total deposits = 10 × 1,000 = $10,000.", "New loans created = 10,000 − 1,000 = $9,000."], a: "$10,000 in deposits (about $9,000 of new lending)" } },
      { widget: "calc", name: "moneymult" },
      { note: "In practice, banks keep excess reserves and some cash leaves the banking system, so the real multiplier is smaller. (The U.S. set reserve requirements to 0% in 2020; the Fed now controls rates mostly through interest on reserves.)" },
      { h: "The Federal Reserve" },
      { p: "The Fed is the U.S. central bank. Its dual mandate is **maximum employment** and **stable prices** (about 2% inflation). The main tools are:" },
      { ul: ["**Federal funds rate target:** the rate at which banks lend reserves overnight; the Fed steers it through interest on reserve balances and other facilities.", "**Open market operations:** buying government bonds adds reserves (lowers rates); selling drains them.", "**Discount rate:** the rate for emergency loans to banks.", "**Quantitative easing / forward guidance:** tools used when rates are near zero."] },
      { h: "Monetary policy and AD" },
      { fig: "Recession:   Fed lowers rates\n             -> borrowing costs fall\n             -> investment & durable-goods purchases rise\n             -> AD shifts right -> output and jobs recover\n\nOverheating: Fed raises rates -> AD shifts left -> inflation cools" },
      { warn: "Monetary policy works with lags, often 6 to 18 months, which makes timing hard." }
    ],
    takeaways: ["Money is a medium of exchange, unit of account, and store of value.", "Money multiplier = 1 ÷ reserve ratio (upper bound).", "The Fed targets inflation and employment by steering interest rates.", "Lower rates raise AD; higher rates lower it."],
    quiz: [
      ["The reserve ratio is 20%. The money multiplier is…", ["5", "20", "0.2", "2"], 0, "1 ÷ 0.20 = 5."],
      ["To stimulate a weak economy the Fed would…", ["Buy government bonds", "Sell government bonds", "Raise the target rate", "Raise taxes"], 0, "Buying bonds adds reserves and lowers interest rates."],
      ["Money used as a measuring stick for prices is serving as a…", ["Unit of account", "Store of value", "Medium of exchange", "Reserve"], 0, "Prices are quoted in dollars."],
      ["Fiat money has value because…", ["People trust it and it is legal tender", "It is backed by gold", "It is rare", "It is edible"], 0, "Its value comes from acceptance, not intrinsic worth."],
      ["Higher interest rates tend to…", ["Reduce investment and consumption", "Increase borrowing", "Shift AD right", "Reduce saving"], 0, "Borrowing becomes more expensive, so spending falls."]
    ] },

  { id: "fiscal-policy-trade", title: "Fiscal Policy, Debt, and International Trade", minutes: 18,
    summary: "How taxes and spending affect the economy, what deficits and debt mean, and why trade can benefit everyone.",
    goals: ["Define deficit and debt and tell them apart", "Explain automatic stabilizers and crowding out", "Use comparative advantage to find mutually beneficial trade", "Describe the effects of tariffs"],
    blocks: [
      { h: "Fiscal policy" },
      { p: "**Fiscal policy** is the government's use of spending and taxes to influence the economy. **Expansionary** policy (more spending or lower taxes) fights recessions; **contractionary** policy (less spending or higher taxes) cools inflation." },
      { ul: ["**Automatic stabilizers** (income taxes, unemployment insurance) adjust on their own with the cycle.", "**Discretionary policy** requires new laws and suffers from lags in recognition, legislation, and implementation.", "**Crowding out:** if deficits drive up interest rates, private investment may fall."] },
      { h: "Deficit vs. debt" },
      { p: "The **deficit** is a flow: spending minus revenue in one year. The **debt** is a stock: the accumulated total of past deficits (net of surpluses). A $1.5 trillion deficit adds $1.5 trillion to the debt." },
      { note: "What matters for sustainability is debt relative to GDP and the interest rate versus the growth rate, not the dollar number alone." },
      { h: "Gains from trade" },
      { p: "A country has **absolute advantage** if it can make a good using fewer resources. It has **comparative advantage** if its opportunity cost is lower. Trade is beneficial when each specializes where its comparative advantage lies, *even if one side is better at everything*." },
      { ex: { title: "Comparative advantage", q: "In one hour, Country A can make 6 shirts or 3 phones. Country B can make 2 shirts or 2 phones. Who has the comparative advantage in each good?", steps: ["A: 1 phone costs 6/3 = 2 shirts; 1 shirt costs 0.5 phone.", "B: 1 phone costs 2/2 = 1 shirt; 1 shirt costs 1 phone.", "Phones: B has the lower opportunity cost (1 shirt vs. 2).", "Shirts: A has the lower opportunity cost (0.5 phone vs. 1)."], a: "A specializes in shirts; B specializes in phones (even though A is better at both in absolute terms)" } },
      { p: "Any trade ratio between the two opportunity costs (for example, 1.5 shirts per phone) leaves both better off." },
      { h: "Tariffs and quotas" },
      { p: "A **tariff** is a tax on imports. It raises the domestic price, helps domestic producers, raises government revenue, and hurts domestic consumers more than it helps producers, creating a **deadweight loss**. Protection saves jobs in one industry at the cost of higher prices for everyone else." }
    ],
    takeaways: ["Deficit = yearly shortfall; debt = accumulated total.", "Comparative advantage (lower opportunity cost) drives gains from trade.", "Tariffs raise prices and create deadweight loss."],
    quiz: [
      ["A government spends $4.0T and collects $3.5T in taxes in a year. This is…", ["A $0.5T deficit", "A $0.5T debt", "A $0.5T surplus", "Zero"], 0, "Spending exceeds revenue: a deficit."],
      ["Country X can produce wheat at a lower *opportunity cost* than country Y. X has…", ["Comparative advantage in wheat", "Absolute advantage in wheat", "Neither", "A trade surplus"], 0, "Comparative advantage is about opportunity cost."],
      ["Unemployment insurance payments rising during a recession is an example of…", ["An automatic stabilizer", "Discretionary policy", "Crowding out", "A tariff"], 0, "It happens without any new legislation."],
      ["A tariff on imported steel will most likely…", ["Raise steel prices for domestic buyers", "Lower domestic steel prices", "Increase imports", "Eliminate deadweight loss"], 0, "The tariff raises the domestic price."],
      ["If deficits push up interest rates and reduce private investment, this is called…", ["Crowding out", "The multiplier", "Stagflation", "Comparative advantage"], 0, "Government borrowing 'crowds out' private borrowing."]
    ] }
  ]);
})();
