/* Grade 3 extras matching the 12/14 weekly news: fractions (proper, improper, mixed numbers, composing/decomposing,
   sums of unit fractions), ecosystems (living/nonliving, aquatic/terrestrial, relationships) and narrative elements.
   Question format: [question, [choices...], indexOfCorrectChoice, explanation] */
(function () {
  const sub = (id) => window.CURRICULUM[3].subjects.find((s) => s.id === id);
  const math = sub("math"), eng = sub("english"), sci = sub("science");

  /* ---------------- fractions ---------------- */
  const frUnits = [
    {
      id: "frac-unit", title: "Unit Fractions & Sums of Unit Fractions", sol: "3.NS.3",
      summary: "A unit fraction has 1 on top. Every fraction is a sum of unit fractions, and 1 whole is made of unit fractions too.",
      points: [
        "A unit fraction has a numerator of 1: 1/2, 1/3, 1/4, 1/6, 1/8. It is one equal part of a whole.",
        "Every other fraction is made of unit fractions. 3/4 is 3 copies of 1/4: 1/4 + 1/4 + 1/4 = 3/4.",
        "The numerator counts how many unit fractions. The denominator tells the size of each unit fraction.",
        "The more equal parts in a whole, the smaller each part is: 1/8 is smaller than 1/4.",
        "The whole is b equal parts of size 1/b: 4/4 = 1, 8/8 = 1, 6/6 = 1.",
        "On a number line from 0 to 1, split the space into b equal parts. Each jump is one unit fraction; count the jumps to find the fraction.",
        "You can also use models: bars, circles, and sets. Shade the parts, then count the unit fractions.",
      ],
      example: "5/6 = 1/6 + 1/6 + 1/6 + 1/6 + 1/6 (five copies of 1/6)\n3 jumps of 1/4 on the number line lands on 3/4.\n4/4 = 1/4 + 1/4 + 1/4 + 1/4 = 1 whole.",
      vocab: [["unit fraction", "A fraction with a numerator of 1, like 1/4."], ["numerator", "The top number; how many parts are counted."], ["denominator", "The bottom number; how many equal parts are in the whole."], ["number line", "A line that shows numbers in order, with equal spaces."]],
      gen: ["fracUnit3"],
      questions: [
        ["Which is a unit fraction?", ["1/5", "2/5", "5/1"], 0, "A unit fraction has 1 as the numerator."],
        ["3/4 is the sum of which unit fractions?", ["1/4 + 1/4 + 1/4", "1/3 + 1/3 + 1/3 + 1/3", "3 + 4"], 0, "3/4 is three copies of 1/4."],
        ["5/6 is made of how many unit fractions of size 1/6?", ["5", "6", "1"], 0, "The numerator tells how many."],
        ["Which is the smallest piece?", ["1/8", "1/4", "1/2"], 0, "More equal parts means smaller parts."],
        ["1/6 + 1/6 + 1/6 + 1/6 = ?", ["4/6", "4/24", "1/24"], 0, "Four copies of 1/6 make 4/6."],
        ["How many 1/4 pieces make 1 whole?", ["4", "1", "2"], 0, "4/4 = 1."],
        ["On a number line from 0 to 1 split into eighths, where is 3/8?", ["3 jumps from 0", "3 jumps back from 1", "the middle"], 0, "Each jump is 1/8. Count 3 of them."],
        ["Which equals 1 whole?", ["6/6", "1/6", "6/1"], 0, "A whole is all b parts of size 1/b."],
        ["A pizza is cut into 8 equal slices. You eat 5. What fraction did you eat?", ["5/8", "8/5", "3/8"], 0, "5 slices of size 1/8."],
        ["Which fraction is made of 7 unit fractions of 1/10?", ["7/10", "10/7", "1/70"], 0, "Seven copies of 1/10 is 7/10."],
        ["Which sum equals 2/3?", ["1/3 + 1/3", "1/2 + 1/2", "2 + 3"], 0, "Two thirds is 1/3 + 1/3."],
        ["Which is bigger, 1/3 or 1/6?", ["1/3", "1/6", "They are equal"], 0, "Thirds are bigger pieces than sixths."],
        ["A bar is split into 5 equal parts and 4 are shaded. What fraction is shaded?", ["4/5", "5/4", "1/4"], 0, "4 shaded parts out of 5."],
        ["What is 1/8 + 1/8 + 1/8?", ["3/8", "3/24", "1/24"], 0, "Add the unit fractions: the denominator stays 8."],
      ],
    },
    {
      id: "frac-improper-mixed", title: "Proper Fractions, Improper Fractions & Mixed Numbers", sol: "3.NS.3",
      summary: "Tell proper fractions from improper fractions, show them with models and number lines, and change between improper fractions and mixed numbers.",
      points: [
        "A proper fraction is less than 1: the numerator is smaller than the denominator (3/4, 2/5).",
        "An improper fraction is 1 or more: the numerator is equal to or bigger than the denominator (5/4, 7/3, 6/6).",
        "A mixed number has a whole number and a proper fraction: 1 1/4 means 1 whole and 1/4 more.",
        "Models: a bar or circle is one whole. When you need more than one whole, draw another bar. 5/4 is one full bar plus one more piece.",
        "On a number line, keep jumping by the unit fraction past 1. Jumps of 1/4: 1/4, 2/4, 3/4, 4/4 (=1), 5/4, 6/4...",
        "Improper → mixed: divide the numerator by the denominator. The quotient is the whole number and the remainder is the new numerator. 7/3 → 7 ÷ 3 = 2 R1 → 2 1/3.",
        "Mixed → improper: whole × denominator + numerator, over the same denominator. 2 1/3 → 2 × 3 + 1 = 7 → 7/3.",
        "Compare to benchmarks: 0, 1/2, 1, 2. Fractions with the same denominator compare by numerator.",
      ],
      example: "Proper: 3/4, 1/2, 5/8\nImproper: 5/4, 9/8, 6/6\nMixed: 1 1/4, 2 3/8\n\n11/4 → 11 ÷ 4 = 2 R3 → 2 3/4\n3 2/5 → 3 × 5 + 2 = 17 → 17/5",
      vocab: [["proper fraction", "A fraction less than 1; the numerator is smaller than the denominator."], ["improper fraction", "A fraction equal to or greater than 1; the numerator is equal to or bigger than the denominator."], ["mixed number", "A whole number and a fraction together, like 2 1/3."], ["quotient", "The answer to a division problem."], ["remainder", "What is left over after dividing."]],
      gen: ["fracConvert3"],
      questions: [
        ["Which is an improper fraction?", ["7/4", "3/4", "1/4"], 0, "The numerator (7) is bigger than the denominator (4)."],
        ["Which is a proper fraction?", ["5/8", "8/8", "9/8"], 0, "The numerator is smaller than the denominator."],
        ["Which is a mixed number?", ["2 1/3", "7/3", "1/3"], 0, "A whole number and a fraction together."],
        ["Write 7/4 as a mixed number.", ["1 3/4", "1 1/4", "3 1/4"], 0, "7 ÷ 4 = 1 R3 → 1 3/4."],
        ["Write 2 1/3 as an improper fraction.", ["7/3", "6/3", "3/7"], 0, "2 × 3 + 1 = 7 → 7/3."],
        ["A bar model shows 2 full bars and 1 of 4 parts of a third bar shaded. What mixed number?", ["2 1/4", "3 1/4", "2/4"], 0, "2 wholes and 1/4."],
        ["What improper fraction is the same as 1 whole split in sixths?", ["6/6", "1/6", "6/1"], 0, "6 parts of size 1/6 make a whole."],
        ["On a number line, jumps of 1/3 go 1/3, 2/3, 3/3, 4/3. What is 3/3?", ["1 whole", "1/3", "3"], 0, "3/3 = 1."],
        ["Which fraction is greater than 1?", ["9/8", "7/8", "1/8"], 0, "9/8 is more than 8/8."],
        ["Write 11/4 as a mixed number.", ["2 3/4", "3 1/4", "2 1/4"], 0, "11 ÷ 4 = 2 R3."],
        ["Write 3 2/5 as an improper fraction.", ["17/5", "15/5", "32/5"], 0, "3 × 5 + 2 = 17."],
        ["Which pair is equal?", ["5/5 and 1", "5/5 and 5", "1/5 and 1"], 0, "Five fifths make 1 whole."],
        ["Which is greater, 1 1/2 or 5/4?", ["1 1/2", "5/4", "They are equal"], 0, "1 1/2 = 6/4, which is more than 5/4."],
        ["How many halves are in 2 wholes?", ["4", "2", "3"], 0, "Each whole has 2 halves."],
        ["Which fraction is exactly 1?", ["8/8", "7/8", "8/7"], 0, "Same numerator and denominator."],
        ["Which fraction is between 1 and 2?", ["7/4", "3/4", "9/4"], 0, "7/4 = 1 3/4. 9/4 = 2 1/4."],
      ],
    },
    {
      id: "frac-compose", title: "Composing & Decomposing Fractions", sol: "3.NS.3",
      summary: "Break fractions apart (decompose) and put them together (compose) in more than one way, using models and equations.",
      points: [
        "To decompose a fraction means to break it into smaller fractions with the same denominator. 5/6 = 2/6 + 3/6, or 1/6 + 4/6, or 1/6 + 1/6 + 3/6.",
        "To compose means to put fractions back together. 2/6 + 3/6 = 5/6. Add the numerators; the denominator stays the same because the pieces are the same size.",
        "A fraction can be decomposed many ways. All of them add to the same total.",
        "A whole can be decomposed too: 1 = 4/4 = 2/4 + 2/4 = 1/4 + 3/4.",
        "Decompose mixed numbers by wholes and parts: 2 1/4 = 1 + 1 + 1/4, or = 4/4 + 4/4 + 1/4 = 9/4.",
        "Show it with models: shade a bar in two colors to see the parts, or hop along a number line.",
        "Write equations: 7/8 = 3/8 + 4/8.",
        "Equivalent fractions name the same amount: 1/2 = 2/4 = 4/8, and 1/3 = 2/6. Use models to see it.",
      ],
      example: "7/8 = 3/8 + 4/8 = 1/8 + 6/8 = 5/8 + 2/8\n1 = 3/3 = 1/3 + 2/3\n1 3/4 = 4/4 + 3/4 = 7/4\n\n2/3 + 1/3 = 3/3 = 1",
      vocab: [["decompose", "Break a number or fraction into smaller parts."], ["compose", "Put parts together to make a whole or bigger amount."], ["equivalent fractions", "Fractions that name the same amount, like 1/2 and 2/4."], ["numerator", "The top number; how many parts are counted."]],
      gen: ["fracDecomp3"],
      questions: [
        ["Which shows 5/6 decomposed?", ["2/6 + 3/6", "5 + 6", "5/6 + 6/6"], 0, "2/6 + 3/6 = 5/6."],
        ["2/8 + 3/8 = ?", ["5/8", "5/16", "6/8"], 0, "Add the numerators; the denominator stays 8."],
        ["Which equals 1 whole?", ["1/4 + 3/4", "1/4 + 1/3", "1/2 + 1/4"], 0, "4/4 = 1."],
        ["7/8 = 3/8 + ?", ["4/8", "3/8", "5/8"], 0, "3 + 4 = 7."],
        ["Which is NOT a way to decompose 4/5?", ["1/5 + 2/5", "2/5 + 2/5", "1/5 + 3/5"], 0, "1/5 + 2/5 = 3/5, not 4/5."],
        ["Decompose 2 1/4 into wholes and a fraction.", ["1 + 1 + 1/4", "2 + 1 + 4", "1/4 + 1/4"], 0, "Two wholes plus 1/4."],
        ["1 3/4 as an improper fraction is…", ["7/4", "4/7", "5/4"], 0, "1 whole = 4/4; 4/4 + 3/4 = 7/4."],
        ["Which is equivalent to 1/2?", ["2/4", "2/3", "1/4"], 0, "Two of four equal parts is half."],
        ["Which is equivalent to 1/3?", ["2/6", "2/3", "3/6"], 0, "Two of six equal parts is a third."],
        ["3/4 + 1/4 = ?", ["4/4 = 1", "4/8", "3/16"], 0, "The pieces are the same size, so add numerators: 4/4 = 1."],
        ["Which decomposition is correct for 6/8?", ["3/8 + 3/8", "3/8 + 4/8", "2/8 + 5/8"], 0, "3 + 3 = 6."],
        ["Which equation is true?", ["5/6 = 1/6 + 4/6", "5/6 = 1/6 + 5/6", "5/6 = 5 + 6"], 0, "1/6 + 4/6 = 5/6."],
        ["Which fraction can be decomposed as 2/3 + 2/3?", ["4/3", "4/6", "2/3"], 0, "2 + 2 = 4 thirds, which is 1 1/3."],
        ["If you split a bar into 8 equal parts and shade 4, which fraction is also shaded?", ["1/2", "1/4", "2/3"], 0, "4/8 is half."],
      ],
    },
  ];
  const fi = math.units.findIndex((u) => u.id === "fractions") + 1;
  math.units.splice(fi, 0, ...frUnits);
  math.mixes = (math.mixes || []).concat([{ id: "fractions-test", label: "🍕 Fractions Unit Test (20)", size: 20, units: ["fractions"].concat(frUnits.map((u) => u.id)),
    about: "Proper and improper fractions, mixed numbers, composing and decomposing fractions, and sums of unit fractions." }]);

  /* ---------------- ecosystems ---------------- */
  const eco = {
    id: "eco-parts", title: "Ecosystems: Living, Nonliving & How Organisms Relate", sol: "3.5",
    summary: "Sort the living and nonliving parts of an ecosystem, compare aquatic and land ecosystems, and learn how organisms depend on each other.",
    points: [
      "An ecosystem is all the living and nonliving things in an area and how they interact.",
      "Living (biotic) parts: plants, animals, fungi, bacteria. Nonliving (abiotic) parts: sunlight, water, air, soil, rocks, temperature.",
      "Living things need food, water, air, and shelter. The nonliving parts of an ecosystem supply many of these needs.",
      "Aquatic ecosystems are in water: ponds, lakes, rivers, streams, wetlands, oceans, coral reefs. Freshwater has little salt; saltwater (oceans) has a lot.",
      "Terrestrial ecosystems are on land: forests, grasslands, deserts, tundra, mountains.",
      "A habitat is the place where an organism lives and gets what it needs. A population is a group of one kind of organism. A community is all the populations in an ecosystem.",
      "Relationships: producers make food; consumers eat; decomposers break down the dead. Predators hunt prey. Organisms compete for food, water, and space.",
      "Some relationships help both: bees get nectar and flowers get pollinated. When one part changes (drought, fire, new animal), the others are affected.",
    ],
    example: "Pond ecosystem:\nLiving: algae, cattails, frogs, fish, insects\nNonliving: water, sunlight, mud, rocks, temperature\n\nRelationships: algae (producer) → tadpole (consumer) → fish (consumer). Bacteria in the mud decompose dead plants.",
    vocab: [["ecosystem", "All the living and nonliving things in an area and how they interact."], ["aquatic", "Having to do with water."], ["terrestrial", "Having to do with land."], ["habitat", "The place where an organism lives."], ["population", "A group of the same kind of organism in an area."], ["community", "All the populations living in an ecosystem."], ["predator", "An animal that hunts other animals."], ["prey", "An animal that is hunted."]],
    questions: [
      ["Which is a nonliving part of an ecosystem?", ["Sunlight", "Moss", "Beetle"], 0, "Sunlight is nonliving. Moss and beetles are living."],
      ["Which is a living part of an ecosystem?", ["Oak tree", "Rock", "Rainwater"], 0, "A tree is a living thing."],
      ["A forest is what kind of ecosystem?", ["Terrestrial", "Aquatic", "Ocean"], 0, "Terrestrial means on land."],
      ["A river is what kind of ecosystem?", ["Aquatic", "Terrestrial", "Desert"], 0, "Aquatic means in water."],
      ["Which is a freshwater ecosystem?", ["A pond", "The ocean", "A coral reef"], 0, "Ponds have little salt; oceans and reefs are salt water."],
      ["The place where a frog lives and finds food is its…", ["Habitat", "Predator", "Producer"], 0, "A habitat is where an organism lives and gets what it needs."],
      ["All the rabbits in a meadow make up a…", ["Population", "Community", "Habitat"], 0, "A population is the same kind of organism in one area."],
      ["An owl hunts mice. The mouse is the…", ["Prey", "Predator", "Decomposer"], 0, "The hunted animal is the prey."],
      ["Which relationship helps BOTH living things?", ["Bees visiting flowers", "A hawk eating a mouse", "Two deer fighting over grass"], 0, "Bees get nectar and flowers get pollinated."],
      ["Two plants growing in the same spot compete for…", ["Sunlight, water, and space", "Predators", "Decomposers"], 0, "They need the same resources."],
      ["What might happen if a drought dries up a pond?", ["Fish and frogs lose their habitat", "Nothing changes", "More fish appear"], 0, "Changes in the nonliving parts affect the living ones."],
      ["Which organism breaks down dead leaves?", ["Mushroom", "Hawk", "Rabbit"], 0, "Fungi are decomposers."],
      ["Which are nonliving parts of a desert ecosystem?", ["Sand, sun, and little water", "Cactus and lizard", "Snake and owl"], 0, "Sand, sun, and water are nonliving."],
      ["What do the living and nonliving things in an area make up together?", ["An ecosystem", "A habitat only", "A food chain"], 0, "That is the definition of an ecosystem."],
      ["Grass → grasshopper → frog. Which is the consumer that eats the grasshopper?", ["Frog", "Grass", "Sun"], 0, "The frog eats the grasshopper."],
    ],
  };
  const ei = sci.units.findIndex((u) => u.id === "ecosystems") + 1;
  sci.units.splice(ei, 0, eco);

  /* ---------------- narrative: characters, setting, plot ---------------- */
  const story = {
    id: "story-plot", title: "Characters, Setting & Plot (and Narrative Writing)", sol: "3.RL",
    summary: "Identify characters, setting, and the parts of a plot, and use them to plan and write your own narrative.",
    points: [
      "Characters are the people or animals in a story. The main character is who the story is mostly about. Character traits (brave, curious, shy) come from what they say, do, and think.",
      "Characters can change. Ask: How is the character different at the end than at the beginning?",
      "Setting is where and when a story happens. Setting can affect the mood and the problem (a storm, a long summer, a dark cave).",
      "Plot is the order of events: beginning (introduce characters and setting), problem (conflict), events that build, the high point (climax), and the solution (resolution).",
      "The problem is what the character wants or must fix. The solution is how it gets fixed.",
      "To write a narrative: plan characters, setting, problem, events, and ending. Use sequence words (first, next, then, finally).",
      "Show, don't just tell: instead of 'Mia was scared,' write 'Mia's hands shook and she hid under the blanket.'",
      "Use dialogue with quotation marks and a new line when a new person speaks: \"Come with me,\" said Ben.",
      "Add sensory details (what you see, hear, smell, feel, taste) to bring the setting to life.",
    ],
    example: "Characters: Mia (curious) and her dog Max\nSetting: a stormy night at the family cabin\nProblem: The power goes out and Max runs into the woods.\nEvents: Mia grabs a flashlight; she follows paw prints; she hears barking.\nSolution: She finds Max stuck under a log and frees him.\nEnding: They return home safe, and Mia is braver than before.",
    vocab: [["character", "A person or animal in a story."], ["setting", "Where and when a story takes place."], ["plot", "The events in a story."], ["problem (conflict)", "The main trouble in a story."], ["resolution (solution)", "How the problem is solved."], ["narrative", "A story, real or made up."], ["dialogue", "The words characters say."], ["sequence words", "Words like first, next, and finally that show order."]],
    questions: [
      ["The characters in a story are…", ["The people or animals in it", "Where it happens", "The lesson", "The title"], 0, "Characters are who the story is about."],
      ["'On a snowy morning in a small mountain town…' What does this tell you?", ["The setting", "The theme", "The problem"], 0, "It tells when and where."],
      ["'Mia's hands shook as she hid under her blanket.' What does this show about Mia?", ["She is scared", "She is happy", "She is bored"], 0, "Her actions show fear."],
      ["The trouble the main character must solve is the…", ["Problem", "Setting", "Dialogue"], 0, "The problem (conflict) drives the plot."],
      ["How the problem is fixed is the…", ["Resolution", "Setting", "Character trait"], 0, "The resolution is the solution."],
      ["Which order is right for a plot?", ["Beginning, problem, events, solution", "Solution, beginning, problem", "Problem, ending, beginning"], 0, "Plot builds from the beginning to the resolution."],
      ["Which is a sequence word?", ["Finally", "Quickly", "Because"], 0, "Finally shows the order of events."],
      ["Which sentence uses dialogue correctly?", ["\"Come with me,\" said Ben.", "Come with me said Ben.", "'Come with me' said, Ben"], 0, "Quotation marks go around the spoken words."],
      ["Which sentence SHOWS instead of tells?", ["Her knees knocked and her voice trembled.", "She was nervous.", "She felt nervous."], 0, "It shows nervousness through actions."],
      ["Max ran into the dark woods and Mia followed him with a flashlight. What is the setting?", ["The dark woods at night", "Max and Mia", "Mia finding Max"], 0, "Setting = where and when."],
      ["At the start, Sam was shy. By the end, he spoke to the whole class. What happened to Sam?", ["He changed", "Nothing", "He moved"], 0, "Characters can grow and change."],
      ["Which detail is a sensory detail?", ["The cinnamon smell filled the warm kitchen.", "It was a kitchen.", "She went there."], 0, "It uses smell and feeling."],
      ["The most exciting moment of a story is the…", ["Climax", "Setting", "Title"], 0, "The climax is the high point."],
      ["What should you do when a NEW person starts talking in your story?", ["Start a new line", "Keep it on the same line", "Skip quotation marks"], 0, "A new speaker gets a new line."],
    ],
  };
  const si = eng.units.findIndex((u) => u.id === "fiction") + 1;
  eng.units.splice(si, 0, story);
})();
