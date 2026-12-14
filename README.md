# Little Learner 🦉

A study-and-quiz site for **3rd, 5th, and 7th grade** (plus 8th grade, a full 4th grade, and a full 6th grade), organized around the **Virginia Standards of Learning (SOL)** used by Chesterfield County Public Schools.

## What's inside

| Grade | Math | English | Science | History & Social Science |
|---|---|---|---|---|
| 3 | 11 units | 10 units | 8 units | 7 units: Greece, Rome, Mali, explorers, geography, economics, civics |
| 4 | 4 units (multiplication & division methods) | 9 units | 8 units | 10 units: Virginia Studies |
| 5 | 17 units | 9 units | 10 units | 9 units: U.S. History to 1865 |
| 6 | 4 units (multiplication & division methods, distributive property) | 8 units | 7 units | 8 units: World History to 1500 |
| 7 | 11 units | 8 units | 9 units (Life Science) | 15 units: U.S. History 1865 to the Present (plus a 9-section Health & PE subject) |
| 8 | 8 units (Math 8) | 8 units (English 8) | 8 units (Physical Science) | 18 units: Civics & Economics |

Every unit has:
- **Study guide**: key ideas, worked examples, and tap-to-flip vocabulary cards
- **Quiz**: multiple-choice questions with explanations, then a review of anything missed
- **Fresh math practice**: many math units also generate new random problems on every attempt
- **Read to me** 🔊 buttons (browser text-to-speech) for younger readers

There are also **mixed-review quizzes** for each subject and each whole grade, **learner profiles** (one per child), and a **My Progress** page with stars and best scores. Progress is saved in the browser's local storage.

## Current focus: Grade 3 Reading Unit 1

`data/grade3-unit1.js` adds a **Reading Unit 1** section to the top of Grade 3 and features it on the home page. It covers every skill on the Unit 1 assessment: long vowel spellings, soft g/c, words ending in -le/-el/-al/-il, silent letters (ph, mb, kn, wr, wh), compound words, synonyms and antonyms, shades of meaning, and plurals. It includes a 30-question **Unit 1 Practice Test**.

Practice for this unit lives in `data/grade3-unit1-more.js` (about 390 extra questions with new words on the same sounds) plus random generators in `js/generators.js` (`ending3`, `silent3`, `plural3`, `compound3`, `synAnt3`, `shades3`) that build fresh spelling and word-study questions every time. Each skill has a 10-question quiz and a 20-question **long practice**, and the subject page has three themed practice rounds (Focus, Spelling, Word Study).

To feature the next unit, copy that file, change the content, add a `<script>` tag for it in `index.html`, and set `focus` on the grade to point at the new section.

## Multiplication & division methods (Grades 4 and 5)

`data/grade4.js` adds a **Grade 4** with a Math subject containing four units on the same methods, sized for 4th grade (up to 2-digit × 2-digit multiplication and 4-digit ÷ 1-digit division), with its own bonus banks in `data/bonus-g4-math.js`. `data/grade5-whole-numbers.js` adds five Grade 5 Math units that teach every common method side by side: **box (area) model and partial products**, the **standard algorithm and lattice multiplication**, **mental strategies** (arrays, skip counting, distributive property, double and halve, compensation, estimating), **division strategies** (fact families, repeated subtraction, partial quotients, area-model division), and **long division with interpreting remainders**. Each unit has diagrams in its worked examples, vocabulary, a quiz, random generators in `js/generators.js` (`boxMult5`, `partialProd5`, `stdMult5`, `latticeCell5`, `mentalMult5`, `areaDiv5`, `partialQuot5`, `longDiv2d5`, `divCheck5`, `remainder5`), bonus banks in `data/bonus-g5-wholenum.js`, and a 20-question **Multiply & Divide Methods Test** on the Grade 5 Math page.

## Reading comprehension (Grades 3 and 7)

Each of these grades has a **Reading Comprehension** subject (`data/reading-grade3.js`, `data/reading-grade7.js`) with skills guides and original passages. A unit that has a `passage` shows the passage on its study page and keeps it beside every quiz question (with a show/hide toggle and a read-aloud button). Passage formats: `prose`, `poem`, `script`, and `steps`; a line starting with `## ` becomes a heading. To add a passage, copy an existing passage unit and replace its `passage`, `vocab`, and `questions`.

## Bonus quizzes

Every study unit (except the passage units) has **🎁 Bonus quizzes**: extra questions that test new facts and new numbers, not repeats of the regular quiz. They appear on each unit's study page, in the subject lists, on the grade page (**🎁 Bonus quizzes** button), and on the home page. Each bonus quiz has 10 questions and its own stars on My Progress. A 🔤 **Vocabulary & Examples** quiz built from the unit's vocabulary is added at the end of each list.

- `js/bonus-core.js` is the engine. Questions are written in a compact line format, right answer first: `question | right | wrong | wrong | => short explanation` (`{nl}` makes a line break; true/false uses two choices). Math units can also use seeded templates (`BONUS.tpl(key, fn, n)`) that compute every answer, so the numbers are different in every quiz but always the same for a given quiz.
- The data lives in `data/bonus-g3-*.js`, `bonus-g5-*.js`, and `bonus-g7-*.js`. Keys look like `"7/math/slope"` (grade/subject/unit). Banks are de-duplicated, shuffled the same way every time, and cut into quizzes of 10 by the app; questions identical to a regular unit question are skipped.
- Grade 3 Unit 1 (the featured unit) has the largest banks: about 225 to 425 questions per skill (22 to 29 quizzes each).
- The Reading Comprehension passage units get new content instead: `data/reading-bonus-grade3.js` and `data/reading-bonus-grade7.js` add ten new passages for each grade.

## Math Roadmap

`data/math-roadmap.js` holds one page per branch of math (number sense, arithmetic, fractions/decimals/percents, geometry & measurement, ratios, pre-algebra, algebra, high school geometry, Algebra II, trigonometry, statistics & probability, precalculus, calculus, and college math), plus the typical Virginia course pathways. Pages are at `#/math-roadmap` and `#/math/<id>`; each has a summary, the big idea, what students learn, sample problems, key words, how the levels connect, readiness checks, parent tips, and links to practice on this site. The algebra family (`data/math-roadmap-algebra.js`) has four pages (Algebra: The Big Picture, Pre-Algebra, Algebra I, Algebra II), each with a topic-by-topic `deepDive`: a description, a worked step-by-step example, and a common mistake for every skill. Edit the data file to change any page; the pathway rows marked `verify` should be confirmed with the school.

## Math worksheets & tests (Grade 7)

`js/worksheets.js` builds printable worksheets in the style of class handouts: one-step equations (balancing with a T-chart), riddle worksheets that decode a letter from each answer, two-step equations, integer operations, order of operations, percents, proportions, inequalities, and 20-question tests. Every sheet is built from a seed (`#/worksheet/7/<id>?s=<seed>`), so a link, a printout, and its answer key always match; **New worksheet** makes a fresh set. Answers are checked on screen with a "plug it back in" hint, and scores show on My Progress. `js/equations.js` is the shared engine that makes each equation with its worked steps. Grade 7 Math also has study units for one-step equations (`data/math7-equations.js`) with auto-generated quizzes and a 20-question Equations Test.

## Gifted, honors & programs

- Each grade has a separate **🚀 Gifted & Advanced** section (`data/advanced.js`), styled differently from the standard curriculum. Grade 3 has challenge units, Grade 5 previews CCPS accelerated math (rational numbers and algebra) and gifted ELA, and Grade 7 has an Algebra I preview plus honors English and science.
- The **Programs & Tracks** page (`data/programs.js`) explains CCPS gifted services (home-school cluster grouping, Center-Based Gifted academies, accelerated math) and the standard, honors, and gifted course options for grades 6–8, with math pathways. Items that couldn't be confirmed on an official page are marked "check with school."
- Grade, subject, and Programs pages link to official CCPS and Virginia Department of Education resources.

## Vocabulary

Every vocabulary word has a definition and an example. Units show words as a list (with a flashcard mode), each grade has a searchable **Vocabulary** page, every subject has a vocabulary quiz, and unit quizzes include 2 vocabulary questions. Extra worked examples and vocabulary examples live in `data/extras-gradeN.js`.

## Running it

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000   # then visit http://localhost:8000
```

To host it free with **GitHub Pages**, go to *Settings → Pages* and choose *Deploy from a branch* with `main` and `/ (root)`.

## Adding or editing content

All curriculum lives in `data/grade3.js`, `data/grade5.js`, and `data/grade7.js`. Each unit looks like this:

```js
{
  id: "fractions", title: "Fractions", sol: "3.NS.3",
  summary: "One-line description.",
  points: ["Key idea 1", "Key idea 2"],
  example: "Optional worked example (line breaks allowed with \\n)",
  vocab: [["term", "definition"]],
  gen: ["fracCompare3"],            // optional: random problem generators from js/generators.js
  questions: [
    ["Question text?", ["Choice A", "Choice B", "Choice C"], 0, "Explanation"],
    //                                                       ^ index of the correct choice
  ],
}
```

Answer choices are shuffled automatically, so you can always list the correct answer first.

## Note

This is not an official CCPS resource. SOL codes are approximate. Unit order and emphasis vary by teacher, so check your child's pacing guide or Schoology/teacher materials for exactly what is being taught each quarter.

## Grade 7 U.S. History, Grade 8 Civics & Economics, and Health & PE

CCPS pages list social studies for grades 6 and 7 and Civics & Economics for grade 8, so:

- **Grade 7 social studies** is **U.S. History: 1865 to the Present** (`data/grade7-ushistory.js`, 15 sections from Reconstruction to modern America, plus a Virginia section). Bonus banks are in `data/bonus-g7-ushistory-*.js`.
- **Grade 8** has Math 8, English 8, Physical Science (`data/grade8-math.js`, `grade8-english.js`, `grade8-science.js`, 8 sections each) and **Civics & Economics** (`data/grade8.js` and `data/grade8-social.js`, 18 sections). Bonus banks are `data/bonus-g8-*.js`.
- `data/grade7-health.js` adds a **Health & PE** subject to Grade 7 with nine sections (banks in `data/bonus-g7-health*.js`).
- Keys for bonus banks and extras are `grade/subject/unit`, for example `7/ushistory/cold-war` and `8/history/courts`.

## Grade 4 and Grade 6

- **Grade 4** (`data/grade4.js`, `grade4-english.js`, `grade4-science.js`, `grade4-history.js`): Math (multiplication & division methods), English (9 units), Science (8 units), and History & Social Science (10 units of Virginia Studies).
- **Grade 6** (`data/grade6.js`, `grade6-english.js`, `grade6-science.js`, `grade6-history.js`): Math (box model with decimals, standard algorithm, lattice, long division with 2-digit divisors and decimal quotients, distributive property with a box-method preview for algebra), English (8 units), Science (7 units), and History & Social Science (8 units, World History to 1500).
- **Bonus banks** for every Grade 4 and Grade 6 unit are in `data/bonus-g4-*.js` and `data/bonus-g6-*.js` (12 to 16 questions per English, Science, and History unit, and seeded templates for the math units).
- Standards labels on the English, Science, and History units are general; check topics against your school's pacing guide.

## College Courses (separate from the K-12 curriculum)

`#/college` is a catalog of common college courses, linked from **🎓 College Courses** in the top bar. It is deliberately separate from the grade 3 to 8 curriculum. `data/college.js` holds 10 categories (Mathematics, Statistics, Physics, Chemistry, Biology, Earth & Space, Economics, Business, Computer Science & Engineering, Psychology & Social Science) and 68 courses. Each course has a level (Intro, Intermediate, Advanced), typical year, prerequisites, a summary, what you learn, and where it is used; `js/college.js` and `css/college.css` render the catalog (search, level filter, subject jump links) and the course pages at `#/college/<course-id>`. Every course has an empty `lessons` array: add `{ id, title, summary, href }` entries there to build out in-depth lessons for that course.

### College lessons

Lessons live in `data/lessons-econ.js` and `data/lessons-cs.js` and attach to a course with `add(courseId, [lesson, ...])`. A lesson is `{id, title, summary, minutes, goals, blocks, takeaways, quiz}`; `js/college-lesson.js` renders it at `#/college/<course>/<lesson>`, including interactive widgets (supply and demand, calculators, stack/queue, BST, hash table, Big-O, code tracer) and a scored quiz. Done so far: Microeconomics, Macroeconomics, Intro Programming, Data Structures.

### Grade 7 ratios sequence

`data/grade7-ratios.js` adds six Grade 7 math units before the original "Ratios, Rates & Percents" review unit (ratio basics, equivalent ratios, unit rates, solving proportions, scale drawings/sharing/recipes, percent problems) plus a 20-question "Ratios, Rates & Proportions Test" mix. Generators are in `js/generators.js` and bonus banks in `data/bonus-g7-ratios.js`.

### Grade 5 Data Lab

`data/grade5-data-lab.js` adds four Grade 5 math units after "Data & Statistics": mean as fair share and balance point, median/mode/range, stem-and-leaf and line plots (with True/False/Can't Tell reasoning), and choosing the best measure of center, plus a 20-question Data Lab Test mix. Generators are in `js/generators.js`; bonus banks in `data/bonus-g5-data.js`.

### Grade 3 OO sounds

`data/grade3-oo.js` adds three Phonics sections to Grade 3 Reading Unit 1 (Long OO as in moon, Short OO as in book, and Sorting the Two OO Sounds) plus an "OO Sounds Test" mix; the OO units are also added to the Spelling and Focus rounds. The `oo3` generator is in `js/generators.js` and bonus banks are in `data/bonus-g3-oo.js`.

### Grade 3 Short O / Long O

`data/grade3-o.js` adds a "Short O and Long O (hop or hope?)" section to Grade 3 Phonics, with the `o3` generator in `js/generators.js` and bonus banks in `data/bonus-g3-o.js`. It is also included in the Spelling and Focus rounds.

### Grade 3 endings and abstract nouns

`data/grade3-endings.js` adds "Adding -ing and -ed" and "Abstract Nouns" sections to Grade 3 Reading Unit 1, plus a "This Week" mix (oo sounds, -ing/-ed, abstract nouns). Generators `ingEd3` and `abstract3` are in `js/generators.js`; bonus banks are in `data/bonus-g3-endings.js`.

### Grade 3 fractions, ecosystems and story elements

`data/grade3-fractions-eco-story.js` adds three fractions units (unit fractions, proper/improper/mixed numbers, composing/decomposing) with a "Fractions Unit Test" mix, an ecosystems unit (living/nonliving, aquatic/terrestrial, relationships) and a "Characters, Setting & Plot" unit with narrative writing. Generators `fracUnit3`, `fracConvert3` and `fracDecomp3` are in `js/generators.js`; bonus banks are in `data/bonus-g3-fractions-eco-story.js`.
