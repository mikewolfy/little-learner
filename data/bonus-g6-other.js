/* Grade 6 English, Science, and History bonus banks. Line format: question | right | wrong | wrong | => explanation (right answer first). */
(function () {
  "use strict";
  const mk = (s) => (u, t) => window.BONUS.add("6/" + s + "/" + u, t.split("\n").filter((x) => x.trim()).join("\n"));
  const E = mk("english"), S = mk("science"), H = mk("history");

  E("roots", `
The root bio means ___.|life|earth|water|heat|=>Biology is the study of life.
The root therm means ___.|heat|cold|light|sound|=>A thermometer measures heat.
The root spect means ___.|look|say|carry|build|=>Inspect means to look closely.
The root port means ___.|carry|break|write|hear|=>Transport means to carry across.
The prefix bi- means ___.|two|one|three|many|=>A bicycle has two wheels.
The prefix mono- means ___.|one|two|half|many|=>Monotone is one tone.
The prefix sub- means ___.|under|over|across|against|=>A submarine goes under the sea.
What is connotation?|the feeling a word suggests|the dictionary meaning|the spelling|the part of speech|=>Connotation is emotional meaning.
Which word has a more negative connotation than “thrifty”?|cheap|careful|wise|saving|=>Cheap suggests stinginess.
What is denotation?|the dictionary meaning|the feeling a word has|the rhyme|the sound|=>Denotation is literal.
Which is an analogy?|Cold is to hot as up is to down.|The cat sat.|Run fast.|Big and tall.|=>An analogy compares relationships.
Which resource shows a word's origin?|an etymology in a dictionary|an atlas|a map|an almanac|=>Etymology tells where words come from.
`);

  E("figurative", `
“The wind whispered through the trees.” This is ___.|personification|simile|hyperbole|alliteration|=>Wind cannot whisper.
“She is a rock in our family.” This is a ___.|metaphor|simile|idiom|allusion|=>It says she is a rock.
“He ran like the wind.” This is a ___.|simile|metaphor|allusion|symbol|=>It uses like.
“I'm so tired I could sleep for a year.” This is ___.|hyperbole|simile|symbol|imagery|=>It is an exaggeration.
A reference to a famous story or event is an ___.|allusion|idiom|alliteration|image|=>Allusions assume shared knowledge.
Which sentence has strong imagery?|Cinnamon steam curled from the warm mug.|The mug was there.|It was nice.|I like tea.|=>It uses senses.
The author's attitude toward a subject is the ___.|tone|mood|setting|theme|=>Tone is attitude.
The feeling a text gives readers is the ___.|mood|tone|plot|point of view|=>Mood is the reader's feeling.
A red rose often symbolizes ___.|love|anger only|war|winter|=>Roses commonly symbolize love.
A black cat on Halloween adds to a ___ mood.|spooky|cheerful|calm|funny|=>It is a spooky symbol.
What does “bite the bullet” mean?|face something unpleasant bravely|eat metal|shoot|run away|=>It is an idiom.
Which word choice creates a calm mood?|gentle, still, quiet|crash, roar, scream|rush, panic, snap|blast, bang, boom|=>Soft words create calm.
`);

  E("fiction", `
A character who changes is ___.|dynamic|static|flat|the narrator|=>Dynamic characters change.
A character who stays the same is ___.|static|dynamic|the author|the setting|=>Static characters do not change.
Conflict between a character and a storm is ___.|person vs. nature|person vs. self|person vs. person|person vs. society|=>The enemy is nature.
Conflict inside a character's mind is ___.|person vs. self|person vs. nature|person vs. society|person vs. person|=>Internal conflict.
The turning point of the story is the ___.|climax|exposition|resolution|title|=>The climax is the high point.
Where does the exposition come in a story?|at the beginning|at the end|only in the middle|never|=>Exposition introduces.
A narrator who uses “I” is in ___.|first person|third person|second person|no person|=>First person uses I.
A narrator who knows every character's thoughts is ___.|omniscient|limited|first person|silent|=>All-knowing.
What is a theme?|a message about life|the setting|the plot summary|the title|=>Themes are lessons.
Which is a theme statement?|True friends help each other through hard times.|A girl lost a dog.|The story takes place in a city.|Friendship|=>A theme is a full statement.
What can you use to describe a character?|words, actions, thoughts, and what others say|only their name|only the setting|only the title|=>Characterization uses many clues.
Why include text evidence?|to support your claim|to fill space|to change the story|to hide your idea|=>Evidence supports claims.
`);

  E("nonfiction", `
The central idea is ___.|the main point of the text|a detail|the title only|a quote|=>The central idea is the big point.
Evidence is ___.|facts, examples, or expert statements|an opinion|a rumor|a title|=>Evidence supports a claim.
A claim is ___.|a position the author argues|a fact only|a caption|a heading|=>The author's stance.
A counterclaim is ___.|an opposing view|a restatement|a quote|a fact|=>It is the other side.
Bias is ___.|a one-sided view|a fair view|a fact|a theme|=>Bias is unfair.
A loaded word is ___.|a word with strong emotion|a number|a neutral word|a root|=>It aims to sway the reader.
Words like however and on the other hand show ___.|contrast|time order|cause|example|=>They show differences.
Words like first, then, finally show ___.|chronological order|compare and contrast|problem and solution|cause and effect|=>They show sequence.
Which is a fact?|The Nile is in Africa.|The Nile is beautiful.|Everyone loves rivers.|Rivers are boring.|=>Facts can be proven.
Which is an opinion?|Winter is the best season.|Winter has 3 months.|Ice is frozen water.|Snow is white.|=>Best is subjective.
What makes a source reliable?|an expert author and evidence|no author|no evidence|opinions only|=>Expertise matters.
An author's purpose may be to ___.|inform, persuade, or entertain|only inform|only entertain|none|=>Authors have different goals.
`);

  E("poetry", `
Repeated starting sounds are ___.|alliteration|assonance|rhyme|simile|=>Same beginning sounds.
Repeated vowel sounds are ___.|assonance|alliteration|onomatopoeia|enjambment|=>Vowel repetition.
Words that sound like what they mean are ___.|onomatopoeia|metaphor|symbols|stanzas|=>Buzz and boom are examples.
A 14-line poem is a ___.|sonnet|haiku|limerick|ballad|=>Sonnets have 14 lines.
A 5-7-5 poem is a ___.|haiku|sonnet|limerick|epic|=>Syllables are 5-7-5.
A poem with no regular rhyme or rhythm is ___.|free verse|a sonnet|a limerick|a ballad|=>No set pattern.
A group of lines in a poem is a ___.|stanza|paragraph|act|scene|=>A stanza is a poem paragraph.
The voice that talks in a poem is the ___.|speaker|author|title|reader|=>Speaker may differ from the poet.
When a sentence runs over to the next line, it is ___.|enjambment|rhyme|alliteration|meter|=>Enjambment flows across lines.
A poem that tells a story is a ___.|narrative poem|haiku|sonnet|riddle|=>It has characters and events.
What do poets use to create pictures?|imagery|margins|titles|punctuation|=>Sensory words paint pictures.
How do you find a poem's theme?|think about the message it gives about life|count the words|find the rhymes|copy the title|=>Theme is the message.
`);

  E("writing", `
A thesis is ___.|the main claim of an essay|a quote|a summary|a title|=>The thesis states your position.
A rebuttal ___.|answers a counterclaim|repeats the claim|lists sources|tells a story|=>It responds to the other side.
Which is a transition of addition?|in addition|however|on the other hand|but|=>It adds information.
Which is a transition of contrast?|however|also|for example|first|=>It shows difference.
What do you do when you elaborate?|add detail and explanation|delete ideas|copy|shorten|=>It develops ideas.
Which comes after drafting?|revising|brainstorming|choosing a topic|nothing|=>Revise then edit.
Editing is for ___.|spelling, grammar, and punctuation|ideas|organization|topic|=>Editing fixes conventions.
A narrative needs ___.|characters, setting, and events|a claim and counterclaim|a bibliography|statistics|=>Narratives tell stories.
Which is stronger evidence?|a statistic from a study|a guess|a rumor|a feeling|=>Statistics are factual.
Where does the thesis usually go?|in the introduction|only in the conclusion|in the title|nowhere|=>The thesis opens an essay.
A strong conclusion ___.|restates the main idea and leaves the reader thinking|adds a new topic|repeats every sentence|apologizes|=>Conclusions wrap up.
Reading aloud helps you ___.|find mistakes and awkward parts|skip editing|avoid revising|memorize|=>It reveals problems.
`);

  E("grammar", `
Which is a subject pronoun?|she|her|hers|herself|=>She is a subject pronoun.
Which is an object pronoun?|them|they|their|theirs|=>Them receives the action.
Which is a possessive pronoun?|mine|me|my self|I|=>Mine shows ownership.
It's means ___.|it is|belongs to it|its own|it has not|=>It's is a contraction.
Its (no apostrophe) shows ___.|ownership|a contraction|plural|past tense|=>Its means belonging to it.
A compound sentence has ___.|two independent clauses|one clause|a dependent clause only|no verb|=>Two complete thoughts joined.
A complex sentence has ___.|an independent and a dependent clause|two independent clauses|only a fragment|no subject|=>It has a dependent clause.
Which uses a comma correctly?|After lunch, we played outside.|After lunch we, played outside.|After, lunch we played outside.|After lunch we played, outside.|=>Comma after an introductory phrase.
A semicolon joins ___.|two related independent clauses|a verb and noun|a title|a list item|=>Related sentences.
A colon introduces ___.|a list or explanation|a question|an apostrophe|a title|=>It often precedes a list.
Active voice means ___.|the subject does the action|the subject receives the action|there is no verb|there is no subject|=>The dog chased the cat.
Which agrees: “The students ___.”|study|studies|is studying|has studied|=>Plural subject, plural verb.
`);

  E("research", `
A primary source is ___.|an original document or object|a textbook|a summary|an opinion|=>Diaries are primary.
A secondary source ___.|explains primary sources|is an original letter|is a photo from the time|is a diary|=>Textbooks are secondary.
Which website ending is often reliable?|.gov|.xyz|.fun|.buzz|=>Government sites are often reliable.
What is plagiarism?|using someone's words without credit|paraphrasing with a citation|taking notes|reading|=>Always give credit.
What should you do with a direct quote?|use quotation marks and cite|change a few words|skip the source|ignore it|=>Mark and cite quotes.
What does it mean to paraphrase?|restate in your own words|copy exactly|skip|shorten to one word|=>Use your own words.
Why check the author's expertise?|to judge credibility|to count pages|to pick a font|to find the date|=>Experts are more reliable.
Why check a source's date?|information can be outdated|to count pages|to find the author|to see its cover|=>Current information is better.
Why use multiple sources?|to check that facts agree|to make a paper longer|to avoid citing|to confuse|=>Cross-checking improves accuracy.
What does a works cited list include?|author, title, publisher, and date|only a title|only the author|nothing|=>It lets readers find sources.
Which is biased?|an ad claiming its product is the best ever|a government report|an encyclopedia|a scientific study|=>Ads aim to persuade.
What is the first step of research?|ask a question|write a conclusion|list sources|make slides|=>Start with a question.
`);

  S("practices", `
Which variable do you change on purpose?|independent|dependent|constant|control|=>The independent variable is changed.
Which variable do you measure?|dependent|independent|constant|control|=>The dependent variable is measured.
What is a constant?|a factor kept the same|a factor that changes|the result|a graph|=>Constants keep tests fair.
What is a control group?|a group used for comparison|the group that gets the change|the results|the variable|=>It shows normal results.
Quantitative data uses ___.|numbers|only words|only pictures|opinions|=>Quantitative is numbers.
Qualitative data uses ___.|descriptions|only numbers|only graphs|nothing|=>Qualitative is descriptive.
What is the median of 3, 5, 9?|5|3|9|17|=>The middle value is 5.
What is the mode of 2, 4, 4, 6?|4|2|6|16|=>The most common value is 4.
A line graph shows ___.|change over time|categories only|parts of a whole|a map|=>Use line graphs for trends.
A bar graph compares ___.|categories|change over time|a map|a mean|=>Bars compare groups.
Why use models?|to explain things too big or small to see|to replace data|to skip experiments|to hide results|=>Models represent reality.
Why repeat trials?|to be sure of results|to change the question|to avoid graphs|to guess|=>More trials increase reliability.
`);

  S("solar-system", `
Which planet is third from the Sun?|Earth|Venus|Mars|Mercury|=>Earth is third.
Which planet is known as the Red Planet?|Mars|Venus|Jupiter|Saturn|=>Iron oxide makes Mars red.
Which planet has famous rings?|Saturn|Mars|Venus|Mercury|=>Saturn's rings are bright.
Which is the largest planet?|Jupiter|Saturn|Earth|Mars|=>Jupiter is a gas giant.
Which is the hottest planet?|Venus|Mercury|Mars|Earth|=>Venus has a thick, heat-trapping atmosphere.
Which planet is farthest from the Sun?|Neptune|Uranus|Saturn|Pluto|=>Neptune is eighth.
What is an asteroid?|a rocky object orbiting the Sun|an icy tail|a star|a moon|=>Most are in the asteroid belt.
What is a comet?|an icy body that grows a tail near the Sun|a rocky planet|a star|a moon|=>Comet tails point away from the Sun.
What keeps planets in orbit?|gravity|wind|friction|magnetism only|=>The Sun's gravity pulls on planets.
What is the Sun?|a star|a planet|a moon|a comet|=>It is a medium-sized star.
What is a dwarf planet?|a small round body that has not cleared its orbit|a tiny star|a moon|a comet|=>Pluto is one.
A light-year is a measure of ___.|distance|time|temperature|mass|=>It is how far light travels in a year.
`);

  S("earth-moon-sun", `
What causes day and night?|Earth's rotation|Earth's revolution|the Moon|the seasons|=>Earth spins.
How long does one rotation of Earth take?|about 24 hours|about 365 days|about 27 days|about 30 days|=>One day.
How long does one revolution of Earth take?|about 365 days|24 hours|27 days|12 hours|=>One year.
What causes the seasons?|Earth's tilt|Earth's distance from the Sun|the Moon|solar flares|=>Tilt changes sunlight angle.
How many degrees is Earth's axis tilted?|about 23.5|about 90|about 45|about 10|=>Tilt is 23.5°.
Which Moon phase is when the whole lit side faces Earth?|full moon|new moon|first quarter|crescent|=>The full moon shows the whole face.
Which phase is when the Moon is between Earth and the Sun?|new moon|full moon|first quarter|third quarter|=>The lit side faces away from Earth.
A lunar eclipse occurs when ___.|Earth is between the Sun and Moon|the Moon is between the Sun and Earth|the Sun is between Earth and Moon|clouds cover the Moon|=>Earth's shadow falls on the Moon.
A solar eclipse occurs when ___.|the Moon is between the Sun and Earth|Earth is between the Sun and Moon|Mars passes Earth|the Sun sets|=>The Moon blocks the Sun.
What mainly causes tides?|the Moon's gravity|wind|Earth's rotation only|the Sun's heat|=>The Moon pulls on the oceans.
Does the Moon make its own light?|no, it reflects sunlight|yes|only at night|only when full|=>It reflects the Sun's light.
In June, the Northern Hemisphere is tilted ___.|toward the Sun|away from the Sun|sideways|behind Earth|=>That gives it summer.
`);

  S("energy", `
Energy is the ability to ___.|cause change|move only|sit still|rest|=>Energy makes things happen.
Which is a form of energy?|thermal|gravity|friction|mass|=>Thermal is heat energy.
Heat moving through direct contact is ___.|conduction|convection|radiation|evaporation|=>Direct touch.
Heat moving in fluids is ___.|convection|conduction|radiation|friction|=>Warm fluid rises.
Heat moving through waves is ___.|radiation|conduction|convection|condensation|=>Sunlight is radiation.
Which is nonrenewable?|oil|wind|solar|hydropower|=>Oil is a fossil fuel.
Which is renewable?|solar|coal|natural gas|oil|=>Sunlight keeps coming.
Burning fossil fuels releases ___.|carbon dioxide|only oxygen|helium|nothing|=>It adds greenhouse gases.
A rolling ball has ___ energy.|kinetic|potential|chemical|none|=>Motion energy.
A stretched rubber band has ___ energy.|potential|kinetic|sound|none|=>It is stored energy.
In a flashlight, chemical energy becomes ___.|light and heat|only sound|only motion|nothing|=>Energy transforms.
The law of conservation of energy says energy ___.|is not created or destroyed|is created|is destroyed|disappears|=>It only changes form.
`);

  S("atmosphere", `
Which gas is most of the atmosphere?|nitrogen|oxygen|carbon dioxide|argon|=>About 78%.
About what percent of the atmosphere is oxygen?|21%|78%|1%|50%|=>Oxygen is about 21%.
Which layer contains weather?|troposphere|stratosphere|mesosphere|thermosphere|=>It is the lowest layer.
Which layer contains the ozone layer?|stratosphere|troposphere|mesosphere|exosphere|=>Ozone is in the stratosphere.
What does ozone do?|absorbs UV radiation|makes rain|makes wind|warms the ocean|=>It protects us.
Warm air is ___.|less dense and rises|more dense and sinks|heavy|still|=>Warm air rises.
Wind blows from ___.|high pressure to low pressure|low to high|east to west only|cold to cold|=>Air flows toward lower pressure.
A boundary between two air masses is a ___.|front|layer|cloud|jet|=>Fronts bring weather changes.
A cold front often brings ___.|storms|clear skies for weeks|drought|fog only|=>It forces warm air up.
Hurricanes form over ___.|warm ocean water|cold land|desert|ice|=>Warm water fuels them.
A meteorologist studies ___.|weather|rocks|stars|plants|=>Meteorologists forecast weather.
Climate is ___.|the long-term weather pattern|today's weather|a storm|a cloud|=>Climate is long-term.
`);

  S("water", `
What is transpiration?|plants releasing water vapor|water freezing|rain|runoff|=>Leaves give off water vapor.
What is infiltration?|water soaking into the ground|rain falling|evaporation|a storm|=>It recharges groundwater.
What is groundwater?|water stored underground|water in clouds|ocean water|glacier water|=>Aquifers hold it.
What is an aquifer?|rock or soil that holds water|a river|a dam|a cloud|=>Wells draw from aquifers.
About what percent of Earth's water is fresh?|about 3%|about 50%|about 97%|about 25%|=>Most water is salty.
Where is most fresh water stored?|glaciers and ice caps|rivers|lakes|clouds|=>It is frozen.
A watershed is ___.|land that drains into a body of water|a water tank|a dam|a lake only|=>Water flows to one place.
Which states are part of the Chesapeake Bay watershed?|Virginia and Maryland|Texas and Utah|Oregon and Idaho|Florida and Georgia|=>It covers six states plus D.C.
What can runoff carry?|fertilizer and trash|only clean water|oxygen only|nothing|=>It picks up pollutants.
What do wetlands do?|filter water and reduce flooding|dry up streams|warm water|add salt|=>Wetlands are natural filters.
What does conservation mean?|using resources wisely|using more|wasting|ignoring|=>Conserve to protect.
Which action conserves water?|fixing leaks|watering at noon|leaving taps on|longer showers|=>Leaks waste water.
`);

  S("ecosystems", `
Which is biotic?|a fern|sunlight|soil|water|=>Biotic means living.
Which is abiotic?|temperature|a deer|moss|bacteria|=>Abiotic means nonliving.
A producer ___.|makes its own food|eats other organisms|decomposes|hunts|=>Plants are producers.
A decomposer ___.|breaks down dead matter|makes food from sunlight|hunts|is a producer|=>Fungi are decomposers.
In mutualism, ___.|both species benefit|one is harmed|neither benefits|one benefits only|=>Bees and flowers.
In parasitism, ___.|one benefits and one is harmed|both benefit|neither is affected|both are harmed|=>A tick and a dog.
In commensalism, ___.|one benefits and the other is unaffected|both benefit|one is harmed|both are harmed|=>A barnacle on a whale.
About how much energy moves up each level of a food chain?|10%|90%|50%|100%|=>Most is lost as heat.
Carrying capacity is ___.|the largest population an environment can support|the smallest population|the number of species|the food chain|=>Resources set the limit.
Which is a limiting factor?|food|a rainbow|the Moon's color|a shadow|=>Food, water, space, and shelter limit populations.
Which biome is hot and dry with little rain?|desert|tundra|rainforest|taiga|=>Deserts get little rain.
Which biome has the most species?|tropical rainforest|tundra|desert|grassland|=>Rainforests are very diverse.
`);

  H("geography", `
Latitude lines run ___.|east-west|north-south|diagonally|in circles only|=>They measure north or south of the Equator.
Longitude lines run ___.|north-south|east-west|diagonally|in circles only|=>They measure east or west of the Prime Meridian.
The Equator is at ___ latitude.|0°|90° N|90° S|180°|=>It divides north and south.
The Prime Meridian is at ___ longitude.|0°|90°|180°|45°|=>It runs through Greenwich, England.
How many themes of geography are there?|five|three|seven|ten|=>Location, place, human-environment interaction, movement, regions.
Hunters and gatherers ___.|moved to find food|lived in cities|farmed|built pyramids|=>They followed food.
The Neolithic Revolution was the change to ___.|farming|hunting|writing|trading|=>People began to farm.
To domesticate means to ___.|tame for human use|hunt|trade|dig|=>Plants and animals were domesticated.
A food surplus allowed ___.|specialization and trade|famine|no cities|nomads|=>People could do other jobs.
An artifact is ___.|an object made by people|a rock|a map|a river|=>It shows how people lived.
Who studies artifacts?|archaeologists|meteorologists|geologists only|pilots|=>Archaeologists dig up the past.
Which tool helped early humans survive cold?|fire|electricity|the wheel|writing|=>Fire gave warmth and protection.
`);

  H("mesopotamia", `
Mesopotamia lay between the ___.|Tigris and Euphrates|Nile and Congo|Indus and Ganges|Danube and Rhine|=>Mesopotamia means between the rivers.
Today, Mesopotamia is mostly in ___.|Iraq|Egypt|India|Greece|=>It is in modern Iraq.
Sumerians wrote with ___.|cuneiform|hieroglyphics|the alphabet|Braille|=>Wedge-shaped marks on clay.
What did Sumerians write on?|clay tablets|papyrus|paper|stone only|=>Clay was common.
Who made a famous law code in Babylon?|Hammurabi|Sargon|Cyrus|Ashoka|=>Hammurabi's Code.
A ziggurat was ___.|a temple tower|a boat|a tool|a law|=>It honored the gods.
Why did Mesopotamians build irrigation canals?|to water crops|to trade|to defend|to bathe|=>The land was dry.
City-states were ___.|independent cities with their own rulers|empires|villages|tribes|=>Ur and Uruk were city-states.
Polytheism means belief in ___.|many gods|one god|no gods|nature only|=>Poly means many.
Which invention is credited to the Sumerians?|the wheel|the printing press|the compass|paper|=>The wheel and plow were Sumerian.
What is a scribe?|a person trained to write|a soldier|a king|a farmer|=>Scribes kept records.
What is the Fertile Crescent?|a curved region of fertile land in the Middle East|a moon phase|a desert|a sea|=>It shaped early civilization.
`);

  H("egypt", `
Which river made Egypt fertile?|Nile|Tigris|Indus|Amazon|=>Annual floods left rich soil.
What was a pharaoh?|a king of Egypt|a priest|a scribe|a farmer|=>Pharaohs were god-kings.
Pyramids were mainly ___.|tombs|markets|forts|farms|=>They honored pharaohs.
Hieroglyphics are ___.|Egyptian picture writing|a language|a law|a god|=>Hieroglyphics used symbols.
What is papyrus?|paper made from reeds|a food|a boat|a tomb|=>Egyptians wrote on it.
The Rosetta Stone helped scholars read ___.|hieroglyphics|cuneiform|Latin|Greek|=>It had the same text in three scripts.
Why did Egyptians mummify bodies?|they believed in an afterlife|to make art|to sell|to stop disease|=>They preserved the body.
Where is the Great Pyramid?|Giza|Thebes|Memphis|Alexandria|=>Giza is near Cairo.
Why was the desert helpful to Egypt?|it protected from invaders|it grew crops|it made rain|it was cold|=>Deserts surrounded Egypt.
Egyptians used geometry to ___.|re-measure land after floods|build ships only|write|trade|=>Floods erased boundaries.
Who was at the top of Egyptian society?|the pharaoh|a scribe|a farmer|a soldier|=>The pharaoh ruled.
Which was one Egyptian achievement?|a 365-day calendar|the printing press|the compass|gunpowder|=>They created a solar calendar.
`);

  H("india-china", `
Which was an Indus Valley city?|Mohenjo-Daro|Babylon|Thebes|Athens|=>It had a planned grid.
Who founded Buddhism?|Siddhartha Gautama|Confucius|Ashoka|Laozi|=>He became the Buddha.
Which religion teaches karma and dharma?|Hinduism|Islam|Judaism|Daoism|=>Hinduism teaches karma, dharma, and reincarnation.
The caste system divided people by ___.|birth|wealth only|age|height|=>Birth decided one's group.
Who spread Buddhism across India?|Ashoka|Shi Huangdi|Confucius|Hammurabi|=>Ashoka of the Maurya Empire.
China's early civilization grew along the ___.|Huang He (Yellow River)|Nile|Tigris|Danube|=>Yellow River.
Who taught respect and family loyalty in China?|Confucius|Buddha|Shi Huangdi|Laozi|=>Confucianism.
Who started the Great Wall and united China?|Shi Huangdi|Confucius|Ashoka|Genghis Khan|=>The Qin dynasty's first emperor.
The Silk Road connected China to ___.|the Mediterranean|America|Australia|Antarctica|=>Goods and ideas moved along it.
Which is a Chinese invention?|paper|cuneiform|the alphabet|the arch|=>Paper, printing, and the compass.
A dynasty is ___.|a line of rulers from one family|a law|a religion|a city|=>Dynasties rule in turn.
Daoism teaches ___.|living in harmony with nature|strict military law|the caste system|conquest|=>Dao means the way.
`);

  H("greece", `
Which city-state invented democracy?|Athens|Sparta|Corinth|Troy|=>Athenian citizens voted.
Which city-state trained boys as soldiers?|Sparta|Athens|Delphi|Olympia|=>Sparta was military.
Who could vote in ancient Athens?|free adult male citizens|all adults|women|slaves|=>It was limited.
Which Greek philosopher taught Plato?|Socrates|Aristotle|Homer|Herodotus|=>Socrates taught Plato.
Who was Plato's student?|Aristotle|Socrates|Pericles|Homer|=>Aristotle was Plato's student.
Greece defeated which empire in the Persian Wars?|Persia|Rome|Egypt|Babylon|=>Marathon and Salamis.
Who led Athens in its Golden Age?|Pericles|Alexander|Caesar|Leonidas|=>Pericles led Athens.
Which games began in ancient Greece?|Olympics|World Cup|Super Bowl|Tour de France|=>The Olympics began in Olympia.
Who built a huge empire and spread Greek culture?|Alexander the Great|Pericles|Caesar|Augustus|=>His empire spread Hellenistic culture.
Which Greek is called the father of medicine?|Hippocrates|Euclid|Herodotus|Homer|=>Hippocrates.
Why did Greece form city-states?|mountains and islands separated communities|no rivers|too small|rulers wanted war|=>Geography kept them apart.
Who wrote the Iliad and Odyssey?|Homer|Plato|Sophocles|Herodotus|=>Homer's epics.
`);

  H("rome", `
Rome was founded near the ___ River.|Tiber|Nile|Tigris|Rhine|=>Rome grew on the Tiber.
In a republic, leaders are ___.|elected|born into power|appointed by gods|chosen by lot only|=>Rome had elected officials.
Who were Roman plebeians?|common people|nobles|slaves|emperors|=>Most citizens were plebeians.
What was the Senate?|a council of leaders|an army|a temple|a road|=>It advised Rome.
Who was the first Roman emperor?|Augustus|Julius Caesar|Nero|Hadrian|=>Augustus ruled from 27 BCE.
What was the Pax Romana?|about 200 years of peace|a war|a plague|a law|=>It was a peaceful period.
What did aqueducts carry?|water|soldiers|grain|messages|=>Aqueducts supplied cities.
Which language did Romans speak?|Latin|Greek|Hebrew|Arabic|=>Latin became Romance languages.
What was the Colosseum?|an arena for games|a temple|a forum|a library|=>It hosted gladiators.
Who legalized Christianity in the Roman Empire?|Constantine|Nero|Augustus|Caesar|=>He ended persecution.
When did the Western Roman Empire fall?|476 CE|27 BCE|1066 CE|1492 CE|=>476 CE.
What empire continued in the East?|Byzantine|Ottoman|Persian|Mongol|=>Capital Constantinople.
`);

  H("byzantine-islam", `
What was the capital of the Byzantine Empire?|Constantinople|Rome|Athens|Alexandria|=>It is now Istanbul.
Who built the Hagia Sophia?|Justinian|Charlemagne|Constantine|Augustus|=>Justinian's church.
Who founded Islam?|Muhammad|Abraham|Moses|Justinian|=>Muhammad in the 600s.
What is the holy book of Islam?|Quran|Torah|Vedas|Bible|=>The Quran.
How many pillars does Islam have?|five|three|seven|ten|=>The Five Pillars.
Which city had the House of Wisdom?|Baghdad|Rome|Paris|London|=>Baghdad was a center of learning.
Who united much of Western Europe in 800 CE?|Charlemagne|Justinian|Muhammad|Attila|=>He was crowned emperor.
Feudalism was based on ___.|land and loyalty|money only|trade routes|democracy|=>Lords gave land for service.
A serf was ___.|a peasant tied to the lord's land|a knight|a king|a merchant|=>Serfs worked the manor.
Who held great power in medieval Europe?|the Catholic Church|merchants only|no one|farmers only|=>The Church was powerful.
The Crusades were fought over ___.|the Holy Land|America|China|trade in tea|=>Religious wars for Jerusalem.
What was the Black Death?|a plague in the 1300s|a battle|a treaty|a law|=>It killed millions.
`);

  H("africa-americas", `
Which African empire was rich from gold and salt trade?|Mali|Egypt|Rome|Persia|=>West African trade made them rich.
Who was the famous ruler of Mali?|Mansa Musa|Sundiata Keita only|Shaka|Hannibal|=>Mansa Musa's pilgrimage made Mali famous.
Which city was a center of learning in Mali?|Timbuktu|Cairo|Cusco|Rome|=>Timbuktu had libraries.
What carried goods across the Sahara?|camel caravans|ships|trains|trucks|=>Camels cross deserts.
Which empire built Tenochtitlan?|Aztec|Maya|Inca|Olmec|=>It is now Mexico City.
Which civilization built stone cities and used a calendar in Mesoamerica?|Maya|Inca|Songhai|Ghana|=>The Maya were skilled astronomers.
Which civilization ruled the Andes from Cusco?|Inca|Aztec|Maya|Olmec|=>The Inca empire.
What did the Inca use to record information?|quipu|hieroglyphs|cuneiform|papyrus|=>Knotted cords.
Which people conquered the Aztec in 1519?|Spanish conquistadors|English|French|Portuguese|=>Hernán Cortés led them.
What are terraces?|flat steps cut into hillsides for farming|boats|roads|tombs|=>The Inca farmed mountain slopes.
Which concept did the Maya use in math?|zero|fractions only|negative numbers|infinity|=>The Maya used zero.
What is a pilgrimage?|a religious journey|a trade|a battle|a feast|=>Mansa Musa went to Mecca.
`);
})();
