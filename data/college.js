/* College Courses: a separate section from the K-12 curriculum. Each course has a summary, topics, prerequisites, and
   a `lessons` array (empty for now) where in-depth lessons will be added later.
   To add lessons to a course, push objects like { id: "limits", title: "Limits", summary: "..." } onto its `lessons`
   array (or set `href` to a lesson page once one exists). */
(function () {
  const categories = [
    { id: "math", icon: "🔢", name: "Mathematics", blurb: "From calculus through the proof-based courses that math majors take. These courses build the language of science, engineering, economics, and computing." },
    { id: "stats", icon: "📊", name: "Statistics, Probability & Data", blurb: "How to collect, summarize, and draw conclusions from data, and how to measure uncertainty. Statistics is used in every science and business field." },
    { id: "physics", icon: "⚛️", name: "Physics", blurb: "The study of matter, energy, motion, and the fundamental forces, from falling objects to quantum particles." },
    { id: "chemistry", icon: "🧪", name: "Chemistry", blurb: "The science of atoms, molecules, and reactions: what things are made of, how they change, and how to make new substances." },
    { id: "biology", icon: "🧬", name: "Biology & Life Sciences", blurb: "Living things at every scale, from molecules and cells to the human body, ecosystems, and evolution." },
    { id: "earth", icon: "🌍", name: "Earth, Environmental & Space Science", blurb: "Our planet, its air, water, and rocks, how people affect it, and the universe beyond it." },
    { id: "economics", icon: "📈", name: "Economics", blurb: "How people, firms, and governments make choices with limited resources, and how markets and whole economies work." },
    { id: "business", icon: "💼", name: "Business", blurb: "The practical side of organizations: accounting, finance, marketing, operations, management, and starting a company." },
    { id: "computing", icon: "💻", name: "Computer Science & Engineering", blurb: "Programming, algorithms, data, machine learning, and the core engineering courses that connect math and physics to real systems." },
    { id: "social", icon: "🧠", name: "Psychology & Social Science", blurb: "How people think, develop, and behave in groups. These courses use statistics and the scientific method on human questions." },
  ];

  const courses = [];
  // C(category, id, title, level, year, prerequisites, summary, [what you learn], [where it is used], [related links])
  const C = (cat, id, title, level, year, prereq, summary, learn, used, related) =>
    courses.push({ cat, id, title, level, year, prereq, summary, learn, used, related: related || [], lessons: [] });
  const MR = (id, label) => ({ label, href: "#/math/" + id });

  /* ---------------- Mathematics ---------------- */
  C("math", "precalculus", "College Algebra & Precalculus", "Intro", "Year 1", "High school Algebra II and geometry",
    "A bridge course that strengthens algebra and introduces the functions you need for calculus: polynomials, exponentials, logarithms, and trigonometry. Many colleges use it as a placement step before Calculus I.",
    ["Functions, graphs, and transformations", "Polynomial and rational functions", "Exponential and logarithmic functions", "Trigonometric functions and identities", "Sequences, series, and conic sections", "Solving equations and inequalities"],
    ["Prerequisite for calculus, physics, and chemistry", "Business and science majors", "Modeling growth and decay"], [MR("precalculus", "Math Roadmap: Precalculus"), MR("algebra-2", "Math Roadmap: Algebra II")]);
  C("math", "calculus-1", "Calculus I", "Intro", "Year 1", "Precalculus (functions and trigonometry)",
    "The mathematics of change. You learn how to find rates of change (derivatives) and how to add up accumulated change (integrals), and how the two ideas are connected.",
    ["Limits and continuity", "Derivatives and the rules for finding them", "Applications: optimization, related rates, motion", "Curve sketching with derivatives", "Definite and indefinite integrals", "The Fundamental Theorem of Calculus"],
    ["Physics and engineering", "Economics (marginal cost and revenue)", "Biology (growth rates)", "Computer graphics and machine learning"], [MR("calculus", "Math Roadmap: Calculus")]);
  C("math", "calculus-2", "Calculus II", "Intro", "Year 1–2", "Calculus I",
    "Builds on Calculus I with more powerful integration techniques, infinite series, and applications. This course is known for requiring a toolbox of methods.",
    ["Integration techniques: substitution, by parts, partial fractions", "Improper integrals", "Volumes, arc length, and work", "Sequences and infinite series", "Convergence tests, power series, and Taylor series", "Parametric and polar curves"],
    ["Physics and engineering", "Signal processing", "Approximating functions in computing", "Probability and statistics"], [MR("calculus", "Math Roadmap: Calculus")]);
  C("math", "calculus-3", "Calculus III (Multivariable Calculus)", "Intermediate", "Year 2", "Calculus II",
    "Calculus in three dimensions. Functions now have several inputs, so you study partial derivatives, multiple integrals, and the calculus of vector fields.",
    ["Vectors, lines, and planes in 3D", "Partial derivatives and the gradient", "Optimization with several variables and Lagrange multipliers", "Double and triple integrals", "Vector fields, line and surface integrals", "Green's, Stokes', and the Divergence theorems"],
    ["Electromagnetism and fluid dynamics", "Machine learning (gradients)", "Economics (multi-variable optimization)", "Computer graphics"], [MR("calculus", "Math Roadmap: Calculus")]);
  C("math", "linear-algebra", "Linear Algebra", "Intermediate", "Year 2", "Calculus I or II (or comfort with proofs)",
    "The study of vectors, matrices, and linear transformations. It is one of the most useful courses in all of mathematics and the foundation of data science and computer graphics.",
    ["Systems of linear equations and row reduction", "Matrices and matrix operations", "Vector spaces, span, and linear independence", "Determinants", "Eigenvalues and eigenvectors", "Orthogonality and least squares"],
    ["Machine learning and AI", "Computer graphics and games", "Engineering and physics", "Economics and statistics (regression)"], [MR("college-and-beyond", "Math Roadmap: College Math & Beyond")]);
  C("math", "differential-equations", "Differential Equations", "Intermediate", "Year 2", "Calculus II (often Linear Algebra)",
    "Equations that involve a function and its rate of change. They describe how populations, circuits, springs, and epidemics evolve over time.",
    ["First-order equations and separable equations", "Linear equations with constant coefficients", "Systems of differential equations", "Laplace transforms", "Qualitative analysis and phase portraits", "Modeling with differential equations"],
    ["Physics and engineering", "Epidemiology and ecology models", "Chemical reaction rates", "Economics and finance"], []);
  C("math", "discrete-math", "Discrete Mathematics", "Intermediate", "Year 1–2", "Precalculus",
    "The math of countable things: logic, sets, counting, graphs, and algorithms. It is the core math course for computer science.",
    ["Logic and proof techniques, including induction", "Sets, relations, and functions", "Counting: permutations, combinations, pigeonhole", "Graphs and trees", "Recurrence relations", "Introductory number theory and cryptography"],
    ["Computer science and algorithms", "Cryptography and security", "Operations research", "Logic and database design"], []);
  C("math", "intro-proofs", "Introduction to Proofs (Transition Course)", "Intermediate", "Year 2", "Calculus I or Discrete Math",
    "Where math changes from computing answers to proving statements are true. You learn the logic and writing that every upper-level math course expects.",
    ["Logic, quantifiers, and truth tables", "Direct proof, contrapositive, and contradiction", "Mathematical induction", "Sets, functions, and relations", "Cardinality of sets", "Reading and writing clear proofs"],
    ["Required for math majors", "Useful for computer science theory", "Law and philosophy training in logic"], []);
  C("math", "number-theory", "Number Theory", "Advanced", "Year 3", "Introduction to Proofs or Discrete Math",
    "The study of the integers, especially prime numbers. It is a surprisingly deep field that powers modern encryption.",
    ["Divisibility and the Euclidean algorithm", "Primes and the Fundamental Theorem of Arithmetic", "Modular arithmetic and congruences", "Chinese Remainder Theorem", "Fermat's and Euler's theorems", "RSA cryptography"],
    ["Cryptography and cybersecurity", "Coding theory", "Pure mathematics research"], []);
  C("math", "real-analysis", "Real Analysis", "Advanced", "Year 3–4", "Calculus III and Introduction to Proofs",
    "A rigorous look at why calculus works. You prove the facts about limits, continuity, derivatives, and integrals that earlier courses took for granted.",
    ["The real number system and completeness", "Sequences and limits", "Continuity and uniform continuity", "Differentiation and the Mean Value Theorem", "The Riemann integral", "Series and uniform convergence"],
    ["Graduate study in math, statistics, and economics", "Theoretical computer science", "Foundation for probability theory"], []);
  C("math", "abstract-algebra", "Abstract Algebra", "Advanced", "Year 3–4", "Introduction to Proofs and Linear Algebra",
    "Studies structures like groups, rings, and fields, which capture patterns of symmetry and arithmetic. The same ideas appear in cryptography and physics.",
    ["Groups, subgroups, and homomorphisms", "Cyclic groups and permutation groups", "Cosets, Lagrange's theorem, and quotient groups", "Rings, integral domains, and fields", "Polynomial rings", "Introduction to Galois theory"],
    ["Cryptography and coding theory", "Particle physics and chemistry (symmetry)", "Computer algebra systems"], []);

  /* ---------------- Statistics ---------------- */
  C("stats", "intro-stats", "Introductory Statistics", "Intro", "Year 1", "High school Algebra",
    "The most commonly taken math course after high school. You learn to summarize data, understand variability, and use samples to draw conclusions about a larger population.",
    ["Describing data with graphs and numbers", "Sampling and experimental design", "Probability basics and the normal distribution", "Confidence intervals", "Hypothesis tests and p-values", "Correlation and simple linear regression"],
    ["Nearly every science, business, and social science major", "Medicine and public health", "Journalism and polling"], [MR("statistics-probability", "Math Roadmap: Statistics & Probability")]);
  C("stats", "probability", "Probability Theory", "Intermediate", "Year 2–3", "Calculus II",
    "The mathematical study of chance. You model random events precisely, which is the foundation of statistics, finance, and machine learning.",
    ["Sample spaces, events, and counting", "Conditional probability and Bayes' theorem", "Discrete and continuous random variables", "Expected value and variance", "Common distributions (binomial, Poisson, normal, exponential)", "Joint distributions, the law of large numbers, and the central limit theorem"],
    ["Actuarial science and insurance", "Finance and risk", "Machine learning and AI", "Engineering reliability"], [MR("statistics-probability", "Math Roadmap: Statistics & Probability")]);
  C("stats", "mathematical-statistics", "Mathematical Statistics", "Advanced", "Year 3–4", "Probability Theory",
    "The theory behind statistical methods: why estimators and tests work and how to compare them.",
    ["Sampling distributions", "Point estimation and maximum likelihood", "Properties of estimators: bias, variance, consistency", "Confidence intervals and hypothesis testing theory", "Likelihood ratio tests", "Introduction to Bayesian inference"],
    ["Graduate study in statistics and data science", "Biostatistics and clinical trials", "Quantitative finance"], []);
  C("stats", "regression", "Regression & Applied Statistics", "Intermediate", "Year 2–3", "Introductory Statistics (Linear Algebra helpful)",
    "How to build and interpret models that predict an outcome from several variables, with real datasets and statistical software.",
    ["Simple and multiple linear regression", "Interpreting coefficients and checking assumptions", "Model selection and multicollinearity", "Categorical predictors and interactions", "Logistic regression", "Using R or Python for analysis"],
    ["Business analytics and economics", "Public health and medicine", "Data science and social science research"], []);

  /* ---------------- Physics ---------------- */
  C("physics", "physics-mechanics", "Physics I: Mechanics", "Intro", "Year 1", "Calculus I (taken with or before)",
    "The foundation of physics: how objects move and why. You use Newton's laws, energy, and momentum to analyze everything from falling balls to orbiting planets.",
    ["Kinematics: position, velocity, acceleration", "Newton's laws of motion", "Work, energy, and power", "Momentum and collisions", "Rotation and torque", "Gravitation and oscillations"],
    ["Engineering and astronomy", "Biomechanics and medicine", "Sports science and robotics"], []);
  C("physics", "physics-em", "Physics II: Electricity & Magnetism", "Intro", "Year 1–2", "Physics I and Calculus II",
    "Electric charges, fields, circuits, magnets, and light. This is the physics behind nearly all modern technology.",
    ["Electric charge, fields, and potential", "Gauss's law", "Circuits, resistance, and capacitance", "Magnetic fields and forces", "Electromagnetic induction (Faraday's law)", "Maxwell's equations and electromagnetic waves"],
    ["Electrical engineering and electronics", "Medical imaging (MRI)", "Communications and optics"], []);
  C("physics", "thermo-stat-mech", "Thermodynamics & Statistical Mechanics", "Intermediate", "Year 2–3", "Physics I and Calculus III",
    "How heat, energy, and entropy behave. Thermodynamics gives the big laws; statistical mechanics explains them from the motion of atoms.",
    ["Temperature, heat, and the laws of thermodynamics", "Heat engines and efficiency", "Entropy and the second law", "Ideal gases and kinetic theory", "Boltzmann distribution and partition functions", "Phase transitions"],
    ["Mechanical and chemical engineering", "Climate and energy science", "Materials science and chemistry"], []);
  C("physics", "modern-physics", "Modern Physics", "Intermediate", "Year 2", "Physics II",
    "The two revolutions of the early 1900s: relativity and quantum mechanics. This course introduces how the very fast and very small behave.",
    ["Special relativity: time dilation and length contraction", "Mass-energy equivalence, E = mc²", "Wave-particle duality and the photoelectric effect", "Atomic models and spectra", "The Schrödinger equation (introduction)", "Nuclei and particle physics"],
    ["Physics and astronomy majors", "Semiconductors and lasers", "Nuclear medicine and energy"], []);
  C("physics", "classical-mechanics", "Classical Mechanics (Intermediate)", "Advanced", "Year 3", "Physics I, Calculus III, Differential Equations",
    "A deeper, more mathematical look at motion using Lagrangian and Hamiltonian methods, which also lay the groundwork for quantum mechanics.",
    ["Newtonian mechanics in more depth", "Oscillations and resonance", "Central forces and orbits", "Lagrangian mechanics and the calculus of variations", "Hamiltonian mechanics", "Rotating frames and rigid body motion"],
    ["Physics and engineering graduate study", "Aerospace and robotics", "Computational modeling"], []);
  C("physics", "quantum-mechanics", "Quantum Mechanics", "Advanced", "Year 3–4", "Modern Physics, Linear Algebra, Differential Equations",
    "The physics of atoms and subatomic particles, where outcomes are described by probabilities and waves.",
    ["The wave function and the Schrödinger equation", "Operators, observables, and the uncertainty principle", "Particle in a box, harmonic oscillator, hydrogen atom", "Spin and angular momentum", "Perturbation theory", "Entanglement and quantum information"],
    ["Quantum computing", "Chemistry and materials science", "Semiconductor and laser technology"], []);

  /* ---------------- Chemistry ---------------- */
  C("chemistry", "general-chemistry", "General Chemistry (I & II)", "Intro", "Year 1", "High school chemistry and Algebra",
    "The core chemistry sequence for science, engineering, and pre-health majors. You learn how atoms combine, how reactions are measured, and why they happen.",
    ["Atomic structure and the periodic table", "Chemical bonding and molecular shape", "Stoichiometry and the mole", "Gases, liquids, and solids", "Thermochemistry, equilibrium, and kinetics", "Acids and bases, electrochemistry"],
    ["Required for biology, medicine, and engineering majors", "Pharmacy and materials science", "Environmental and food science"], []);
  C("chemistry", "organic-chemistry", "Organic Chemistry (I & II)", "Intermediate", "Year 2", "General Chemistry",
    "The chemistry of carbon compounds, which includes all of life's molecules, medicines, and plastics. Known as one of the hardest pre-med courses because it rewards understanding over memorizing.",
    ["Structure, bonding, and stereochemistry", "Functional groups and nomenclature", "Substitution and elimination reactions", "Alkenes, alkynes, alcohols, and carbonyl compounds", "Aromatic compounds", "Spectroscopy: NMR, IR, and mass spec"],
    ["Medicine, pharmacy, and dentistry", "Drug discovery and polymers", "Biochemistry and chemical engineering"], []);
  C("chemistry", "biochemistry", "Biochemistry", "Intermediate", "Year 3", "Organic Chemistry and Intro Biology",
    "The chemistry of living systems: proteins, carbohydrates, lipids, and nucleic acids, and the reactions that keep cells alive.",
    ["Amino acids and protein structure", "Enzymes and kinetics", "Carbohydrates, lipids, and membranes", "Metabolism: glycolysis and the Krebs cycle", "Oxidative phosphorylation and photosynthesis", "DNA, RNA, and protein synthesis"],
    ["Medicine and pharmacology", "Nutrition and sports science", "Biotechnology and genetics"], []);
  C("chemistry", "physical-chemistry", "Physical Chemistry", "Advanced", "Year 3", "General Chemistry, Calculus II, Physics",
    "Applies physics and math to chemistry. You predict how reactions behave using thermodynamics, kinetics, and quantum mechanics.",
    ["Thermodynamics: enthalpy, entropy, and free energy", "Chemical equilibrium and phase equilibria", "Chemical kinetics and reaction mechanisms", "Quantum mechanics of atoms and molecules", "Molecular spectroscopy", "Statistical thermodynamics"],
    ["Chemical engineering and materials science", "Computational chemistry", "Energy and battery research"], []);
  C("chemistry", "analytical-chemistry", "Analytical Chemistry", "Intermediate", "Year 2–3", "General Chemistry",
    "How chemists measure what is in a sample and how much. Heavy on lab work, statistics, and instruments.",
    ["Measurement uncertainty and statistics", "Solution chemistry and titrations", "Calibration and standards", "Spectroscopy (UV-Vis, atomic)", "Chromatography (GC, HPLC)", "Electrochemical analysis and mass spectrometry"],
    ["Environmental testing and forensics", "Pharmaceutical and food quality control", "Medical laboratories"], []);
  C("chemistry", "inorganic-chemistry", "Inorganic Chemistry", "Advanced", "Year 3–4", "General and Organic Chemistry",
    "The chemistry of metals, minerals, and everything that is not carbon-based, including the catalysts and materials behind modern technology.",
    ["Periodic trends and atomic structure review", "Symmetry and molecular orbital theory", "Acids, bases, and solid-state structures", "Coordination chemistry and transition metals", "Organometallic chemistry and catalysis", "Bioinorganic chemistry"],
    ["Materials and nanotechnology", "Catalysis and industry", "Environmental and medicinal chemistry"], []);

  /* ---------------- Biology ---------------- */
  C("biology", "intro-biology", "Introductory Biology", "Intro", "Year 1", "High school biology (chemistry helpful)",
    "A survey of life from molecules to ecosystems. It is the gateway to every life science and pre-health major.",
    ["Cells and macromolecules", "Energy: photosynthesis and respiration", "Genetics and DNA", "Evolution and natural selection", "Diversity of life and classification", "Ecology and the environment"],
    ["Pre-med, pre-vet, and nursing programs", "Environmental and agricultural science", "Biotechnology"], []);
  C("biology", "genetics", "Genetics", "Intermediate", "Year 2", "Intro Biology",
    "How traits are inherited and how genes work, from Mendel's peas to modern genome editing.",
    ["Mendelian inheritance and probability", "Chromosomes, linkage, and mapping", "DNA structure and replication", "Gene expression and regulation", "Mutations and genetic disease", "Genomics, CRISPR, and population genetics"],
    ["Medicine and genetic counseling", "Agriculture and conservation", "Forensics and ancestry testing"], []);
  C("biology", "cell-molecular-biology", "Cell & Molecular Biology", "Intermediate", "Year 2", "Intro Biology and General Chemistry",
    "A close look at how cells work: their parts, signals, and molecular machines.",
    ["Cell structure and organelles", "Membranes and transport", "Protein synthesis and trafficking", "Cell signaling", "The cell cycle, cancer, and cell death", "Lab techniques: PCR, gels, and microscopy"],
    ["Medical and biotech research", "Cancer and stem cell science", "Pharmaceutical development"], []);
  C("biology", "anatomy-physiology", "Human Anatomy & Physiology", "Intro", "Year 1–2", "Intro Biology",
    "The structure and function of the human body, system by system. A core requirement for nursing, therapy, and health programs.",
    ["Tissues and the skeletal and muscular systems", "Nervous system and senses", "Cardiovascular and respiratory systems", "Digestive and urinary systems", "Endocrine and reproductive systems", "Homeostasis and the immune system"],
    ["Nursing, physical therapy, and medicine", "Athletic training and kinesiology", "Public health"], []);
  C("biology", "microbiology", "Microbiology", "Intermediate", "Year 2–3", "Intro Biology and General Chemistry",
    "The study of bacteria, viruses, fungi, and other microscopic life and how they affect health, food, and the environment.",
    ["Bacterial structure, growth, and metabolism", "Viruses and how they replicate", "Microbial genetics", "Infection, immunity, and vaccines", "Antibiotics and resistance", "Lab techniques: culturing and staining"],
    ["Medicine and public health", "Food safety and biotechnology", "Environmental science"], []);
  C("biology", "ecology", "Ecology", "Intermediate", "Year 2–3", "Intro Biology",
    "How living things interact with each other and their environments, from populations to global ecosystems.",
    ["Populations and growth models", "Communities and species interactions", "Ecosystems, energy flow, and nutrient cycles", "Biodiversity and conservation", "Landscape and global ecology", "Climate change and human impact"],
    ["Conservation and wildlife biology", "Environmental consulting", "Forestry and fisheries"], []);
  C("biology", "evolution", "Evolution", "Intermediate", "Year 3", "Intro Biology and Genetics",
    "The unifying theory of biology: how populations change over generations and how the diversity of life arose.",
    ["Natural selection and adaptation", "Population genetics and genetic drift", "Speciation and phylogenetics", "Evidence from fossils and DNA", "Human evolution", "Evolution of disease and antibiotic resistance"],
    ["Medicine (drug resistance)", "Conservation and agriculture", "Paleontology and genomics"], []);
  C("biology", "neuroscience", "Neuroscience", "Intermediate", "Year 3", "Intro Biology (Psychology or Chemistry helpful)",
    "How the brain and nervous system work, from single neurons to thinking, memory, and behavior.",
    ["Neurons and action potentials", "Synapses and neurotransmitters", "Sensory systems and perception", "Motor control", "Learning, memory, and emotion", "Brain disorders and neuroimaging"],
    ["Medicine and psychiatry", "AI inspired by the brain", "Psychology and education"], []);

  /* ---------------- Earth, Environmental & Space ---------------- */
  C("earth", "environmental-science", "Environmental Science", "Intro", "Year 1", "High school science",
    "How the natural world works and how human choices affect air, water, land, and climate. It combines biology, chemistry, geology, and policy.",
    ["Ecosystems and biodiversity", "Climate and the greenhouse effect", "Water, air, and soil pollution", "Energy sources and sustainability", "Population and resource use", "Environmental policy and economics"],
    ["Environmental consulting and policy", "Public health and agriculture", "Urban planning"], []);
  C("earth", "geology", "Physical Geology", "Intro", "Year 1–2", "High school science",
    "Earth's materials, structure, and the processes that shape it, from plate tectonics to rivers and glaciers.",
    ["Minerals and rocks", "Plate tectonics, earthquakes, and volcanoes", "Weathering, erosion, and sedimentation", "Geologic time and fossils", "Water resources and landscapes", "Natural hazards and resources"],
    ["Mining and energy industries", "Civil engineering and construction", "Hazard planning and geophysics"], []);
  C("earth", "meteorology-climate", "Meteorology & Climate Science", "Intermediate", "Year 2–3", "Calculus I and Physics",
    "The physics of the atmosphere: how weather forms, how forecasts are made, and how Earth's climate changes over time.",
    ["Atmospheric structure and energy balance", "Pressure, wind, and circulation", "Clouds, precipitation, and storms", "Fronts, forecasting, and models", "Ocean-atmosphere interaction", "Climate change and its evidence"],
    ["Weather forecasting", "Aviation and agriculture", "Climate policy and research"], []);
  C("earth", "astronomy", "Astronomy & Astrophysics", "Intro", "Year 1–2", "Algebra (Physics helpful)",
    "The universe from the solar system to galaxies and cosmology, and how we learn about it from light.",
    ["The Sun, planets, and exoplanets", "Light, telescopes, and spectra", "Stars: birth, life, and death", "Black holes and neutron stars", "Galaxies and the expanding universe", "Cosmology and the Big Bang"],
    ["Space science and aerospace", "Data science with large datasets", "Physics research"], []);

  /* ---------------- Economics ---------------- */
  C("economics", "microeconomics", "Principles of Microeconomics", "Intro", "Year 1", "None (Algebra helpful)",
    "How individuals and firms make choices, and how markets set prices. One of the most popular first courses for business, policy, and social science majors.",
    ["Scarcity, opportunity cost, and trade-offs", "Supply, demand, and equilibrium", "Elasticity", "Costs and firm behavior", "Competition, monopoly, and market structure", "Market failures: externalities and public goods"],
    ["Business strategy and pricing", "Public policy", "Law and consulting"], []);
  C("economics", "macroeconomics", "Principles of Macroeconomics", "Intro", "Year 1", "None (Algebra helpful)",
    "How whole economies work: growth, jobs, inflation, and the roles of government and central banks.",
    ["GDP and measuring the economy", "Unemployment and inflation", "Aggregate supply and demand", "Fiscal policy: taxes and spending", "Money, banking, and the Federal Reserve", "International trade and exchange rates"],
    ["Government and finance careers", "Business forecasting", "Journalism and policy analysis"], []);
  C("economics", "intermediate-micro", "Intermediate Microeconomics", "Intermediate", "Year 2", "Microeconomics and Calculus I",
    "Microeconomics with calculus: the mathematical theory of consumer and firm decisions.",
    ["Consumer theory and utility maximization", "Demand derivation and welfare", "Production and cost minimization", "Perfect and imperfect competition", "Risk, uncertainty, and insurance", "General equilibrium and efficiency"],
    ["Economics majors and graduate study", "Antitrust and regulation", "Pricing and strategy"], []);
  C("economics", "intermediate-macro", "Intermediate Macroeconomics", "Intermediate", "Year 2–3", "Macroeconomics and Calculus I",
    "Macroeconomic models in more depth: why economies grow, why recessions occur, and what policy can do.",
    ["Long-run growth models", "Consumption and investment", "Business cycles and the IS-LM model", "Monetary and fiscal policy", "Expectations and the Phillips curve", "Open-economy macroeconomics"],
    ["Central banks and government agencies", "Financial analysis", "Economics graduate study"], []);
  C("economics", "econometrics", "Econometrics", "Advanced", "Year 3", "Statistics and Intermediate Economics",
    "Statistics for economic data: how to test theories and estimate cause and effect with real-world data.",
    ["Regression and hypothesis testing", "Violations of regression assumptions", "Causal inference, instruments, and natural experiments", "Panel data and time series", "Binary outcome models", "Programming in R, Stata, or Python"],
    ["Data science and policy evaluation", "Finance and consulting", "Academic research"], []);
  C("economics", "game-theory", "Game Theory", "Advanced", "Year 3", "Intermediate Microeconomics or Calculus",
    "The study of strategic decisions where your best choice depends on what others do, as in auctions, negotiations, and competition.",
    ["Normal-form games and dominant strategies", "Nash equilibrium", "Mixed strategies", "Sequential games and backward induction", "Repeated games and cooperation", "Auctions and bargaining"],
    ["Business strategy and market design", "Political science and biology", "Computer science (algorithms and AI)"], []);
  C("economics", "behavioral-economics", "Behavioral Economics", "Intermediate", "Year 2–3", "Microeconomics",
    "Combines psychology and economics to explain why real people do not always act like perfectly rational decision-makers.",
    ["Biases and heuristics", "Prospect theory and loss aversion", "Time inconsistency and self-control", "Fairness, social preferences, and trust", "Nudges and choice architecture", "Experiments and field studies"],
    ["Marketing and product design", "Public policy and retirement savings", "Finance"], []);

  /* ---------------- Business ---------------- */
  C("business", "financial-accounting", "Financial Accounting", "Intro", "Year 1–2", "None",
    "The language of business. You learn to record transactions and read the financial statements that companies report to investors.",
    ["The accounting equation and double-entry bookkeeping", "Income statement, balance sheet, and cash flow statement", "Revenue recognition and inventory", "Long-term assets and depreciation", "Liabilities and equity", "Analyzing financial statements with ratios"],
    ["Accounting, finance, and auditing careers", "Investing and starting a business", "Management and consulting"], []);
  C("business", "managerial-accounting", "Managerial Accounting", "Intro", "Year 2", "Financial Accounting",
    "Accounting for decisions inside a company: costs, budgets, and performance measures managers use.",
    ["Cost behavior and cost-volume-profit analysis", "Job and process costing", "Budgeting and variance analysis", "Relevant costs for decisions", "Capital budgeting", "Performance measurement"],
    ["Operations and management roles", "Small business ownership", "Consulting and analytics"], []);
  C("business", "corporate-finance", "Corporate Finance", "Intermediate", "Year 2–3", "Accounting, Statistics, and Economics",
    "How firms decide which projects to fund and how to raise the money. Core ideas include the time value of money and the trade-off between risk and return.",
    ["Time value of money and present value", "Valuing bonds and stocks", "Risk, return, and portfolio theory", "Capital budgeting (NPV, IRR)", "Cost of capital and capital structure", "Dividends and financial planning"],
    ["Investment banking and corporate finance", "Entrepreneurship and personal finance", "Financial analysis"], []);
  C("business", "investments", "Investments", "Intermediate", "Year 3", "Corporate Finance and Statistics",
    "How to analyze and value stocks, bonds, and other securities, and how to build a portfolio.",
    ["Markets and trading", "Risk and return, diversification", "Asset pricing models (CAPM)", "Equity valuation", "Bonds and interest rates", "Options and other derivatives"],
    ["Asset management and wealth advising", "Banking and insurance", "Personal investing"], []);
  C("business", "marketing", "Principles of Marketing", "Intro", "Year 1–2", "None",
    "How companies understand customers, create value, and communicate it. Covers the classic 4 Ps: product, price, place, and promotion.",
    ["Consumer behavior and market research", "Segmentation, targeting, and positioning", "Product and brand strategy", "Pricing strategies", "Distribution and retail", "Advertising, social media, and digital marketing"],
    ["Brand management and advertising", "Sales and e-commerce", "Entrepreneurship"], []);
  C("business", "management", "Principles of Management & Organizational Behavior", "Intro", "Year 1–2", "None",
    "How to plan, organize, lead, and control work, and how people behave in organizations.",
    ["Planning and strategy", "Organizational structure and culture", "Motivation and leadership", "Teams and communication", "Decision-making and ethics", "Managing change"],
    ["Any management career", "Human resources and nonprofits", "Project management"], []);
  C("business", "operations-supply-chain", "Operations & Supply Chain Management", "Intermediate", "Year 3", "Business Statistics",
    "How organizations produce goods and services efficiently, from factory floors to shipping networks.",
    ["Process design and capacity", "Quality management and Six Sigma", "Inventory management", "Forecasting and scheduling", "Supply chain design and logistics", "Lean systems and project management"],
    ["Manufacturing, retail, and logistics companies", "Healthcare administration", "Consulting"], []);
  C("business", "business-analytics", "Business Analytics & Statistics for Business", "Intermediate", "Year 2–3", "Introductory Statistics",
    "Using data to make business decisions: forecasting demand, testing ideas, and visualizing results with spreadsheets and software.",
    ["Descriptive statistics and visualization", "Probability and sampling in business", "Regression and forecasting", "A/B testing and hypothesis testing", "Decision trees and optimization", "Spreadsheets, SQL, and dashboards"],
    ["Marketing, finance, and operations analytics", "Product management", "Consulting"], []);
  C("business", "business-law-ethics", "Business Law & Ethics", "Intro", "Year 2", "None",
    "The legal and ethical rules businesses operate under, including contracts, employment, and responsibility to society.",
    ["Contracts and property", "Business forms: sole proprietorship, LLC, corporation", "Employment and intellectual property law", "Consumer protection and regulation", "Ethical decision-making", "Corporate social responsibility"],
    ["Business owners and managers", "Pre-law students", "Compliance and HR"], []);
  C("business", "entrepreneurship", "Entrepreneurship", "Intermediate", "Year 2–4", "Marketing and Accounting recommended",
    "How to spot an opportunity, test an idea, and build a company, often finishing with a business plan or pitch.",
    ["Opportunity recognition and customer discovery", "Business models and lean startup methods", "Market research and prototyping", "Financial projections and funding", "Legal forms and intellectual property", "Pitching to investors"],
    ["Starting a company or side business", "Innovation roles in large firms", "Nonprofits and social ventures"], []);

  /* ---------------- Computer Science & Engineering ---------------- */
  C("computing", "intro-programming", "Introduction to Programming (CS1)", "Intro", "Year 1", "None",
    "The first computer science course. You learn to solve problems by writing code, usually in Python or Java.",
    ["Variables, data types, and control flow", "Functions and modular design", "Lists, dictionaries, and strings", "File input and output", "Debugging and testing", "Introduction to object-oriented programming"],
    ["Every science and engineering field", "Data analysis and automation", "Software development"], []);
  C("computing", "data-structures", "Data Structures", "Intermediate", "Year 1–2", "Intro Programming",
    "How to organize data so programs can use it efficiently: lists, stacks, trees, hash tables, and graphs.",
    ["Arrays and linked lists", "Stacks and queues", "Trees and binary search trees", "Hash tables", "Heaps and priority queues", "Graphs and traversal"],
    ["Software engineering and technical interviews", "Databases and operating systems", "Game and app development"], []);
  C("computing", "algorithms", "Algorithms", "Advanced", "Year 2–3", "Data Structures and Discrete Math",
    "How to design and analyze efficient methods for solving problems, and how to tell what can and cannot be solved quickly.",
    ["Big-O analysis", "Sorting and searching", "Divide and conquer", "Greedy algorithms and dynamic programming", "Graph algorithms", "NP-completeness"],
    ["Software engineering and research", "Machine learning and optimization", "Logistics and finance"], []);
  C("computing", "computer-architecture", "Computer Organization & Architecture", "Intermediate", "Year 2", "Intro Programming",
    "How a computer actually works: from logic gates and binary numbers to processors, memory, and machine code.",
    ["Binary and data representation", "Digital logic and gates", "CPU design and instruction sets", "Assembly language", "Memory hierarchy and caches", "Pipelines and performance"],
    ["Systems programming and cybersecurity", "Computer and electrical engineering", "Embedded devices"], []);
  C("computing", "databases", "Databases", "Intermediate", "Year 2–3", "Data Structures",
    "How data is stored, organized, and queried in apps and businesses, using the SQL language.",
    ["Relational model and SQL", "Database design and normalization", "Transactions and concurrency", "Indexing and query performance", "NoSQL databases", "Data warehousing basics"],
    ["Software development and data engineering", "Business analytics", "Web apps"], []);
  C("computing", "machine-learning", "Machine Learning & Data Science", "Advanced", "Year 3–4", "Linear Algebra, Probability or Statistics, and programming",
    "How to build programs that learn patterns from data, from predicting prices to recognizing images.",
    ["Supervised vs. unsupervised learning", "Linear and logistic regression", "Decision trees and ensembles", "Neural networks and deep learning", "Overfitting, validation, and evaluation", "Working with real datasets in Python"],
    ["AI and software companies", "Finance, healthcare, and marketing", "Scientific research"], []);
  C("computing", "engineering-statics", "Engineering Statics", "Intermediate", "Year 2", "Physics I and Calculus I",
    "The study of forces on objects that are not moving, which is how engineers keep bridges and buildings standing.",
    ["Forces and equilibrium", "Moments and couples", "Free-body diagrams", "Trusses and frames", "Friction", "Centroids and moments of inertia"],
    ["Civil and mechanical engineering", "Architecture", "Aerospace"], []);
  C("computing", "circuits", "Electric Circuits", "Intermediate", "Year 2", "Physics II and Calculus II",
    "How to analyze circuits with resistors, capacitors, and inductors, the foundation of electrical engineering.",
    ["Ohm's law and Kirchhoff's laws", "Node and mesh analysis", "Capacitors and inductors", "First- and second-order circuits", "AC circuits and phasors", "Op-amps and filters"],
    ["Electrical and computer engineering", "Electronics and robotics", "Power and communications"], []);

  /* ---------------- Psychology & Social Science ---------------- */
  C("social", "intro-psychology", "Introduction to Psychology", "Intro", "Year 1", "None",
    "A survey of how the mind and behavior work, from the brain and learning to personality and mental health. One of the most popular first-year courses.",
    ["Research methods and the scientific method", "Biology and the brain", "Sensation, perception, and consciousness", "Learning and memory", "Development and personality", "Mental disorders and treatment; social behavior"],
    ["Counseling, social work, and healthcare", "Marketing and user experience", "Education and human resources"], []);
  C("social", "developmental-psychology", "Developmental Psychology", "Intermediate", "Year 2", "Introduction to Psychology",
    "How people grow and change from before birth through old age: thinking, emotions, relationships, and the brain.",
    ["Prenatal development and infancy", "Cognitive development (Piaget, Vygotsky)", "Attachment and emotional development", "Language development", "Adolescence", "Adulthood and aging"],
    ["Teaching and childcare", "Pediatric healthcare and counseling", "Policy and parenting research"], []);
  C("social", "cognitive-psychology", "Cognitive Psychology", "Intermediate", "Year 2–3", "Introduction to Psychology",
    "The science of mental processes: attention, memory, language, problem solving, and decision-making.",
    ["Attention and perception", "Memory systems and forgetting", "Language and thought", "Problem solving and reasoning", "Judgment and decision-making", "Connections to neuroscience and AI"],
    ["User experience and AI design", "Education and training", "Neuroscience and clinical work"], []);
  C("social", "intro-sociology", "Introduction to Sociology", "Intro", "Year 1", "None",
    "How groups, institutions, and social forces shape people's lives, from families and schools to inequality and culture.",
    ["Culture, socialization, and identity", "Social structure and institutions", "Inequality: class, race, and gender", "Deviance and social control", "Research methods and surveys", "Social change and globalization"],
    ["Social work, public policy, and law", "Market research", "Nonprofit and community work"], []);

  window.COLLEGE = { categories, courses };
})();
