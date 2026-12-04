/* Grade 4 English bonus banks. Line format: question | right | wrong | wrong | => explanation (right answer first). */
(function () {
  "use strict";
  const A = (u, t) => window.BONUS.add("4/english/" + u, t.split("\n").filter((x) => x.trim()).join("\n"));

  A("word-parts", `
What does the prefix un- mean?|not|again|before|=>Unhappy means not happy.
What does the prefix pre- mean?|before|after|not|=>Preview means to view before.
What does the prefix dis- mean?|not or opposite|again|over|=>Disagree means to not agree.
What does the prefix mis- mean?|wrongly|again|before|=>Misspell means to spell wrongly.
What does the suffix -ful mean?|full of|without|not|=>Joyful means full of joy.
What does the suffix -less mean?|without|full of|again|=>Fearless means without fear.
What does the suffix -ly often show?|in a way|full of|not|=>Quickly means in a quick way.
What does “unlock” mean?|to open a lock|to lock again|to lock before|to lock too much|=>un- reverses the action.
What does “rebuild” mean?|build again|build before|not build|build too much|=>re- means again.
What does “painless” mean?|without pain|full of pain|pain again|before pain|=>-less means without.
The root struct means build. What does “construct” mean?|to build|to break|to write|to hear|=>Construct means to build.
The root dict means say. What does “predict” mean?|say before it happens|say again|not say|say loudly|=>pre- plus dict.
The root scrib or script means write. What does “describe” mean?|tell about in writing or words|erase|carry|hear|=>The root means write.
The root aud means hear. Which word is related?|audio|audit|autograph|aucton|=>Audio has to do with hearing.
The base word in “carefully” is ___.|care|full|ly|carefu|=>Care is the base word.
Which word has both a prefix and a suffix?|unhappily|happy|rewind|careful|=>un- and -ly are added to happy.
`);

  A("context-clues", `
“The timid rabbit hid, too shy to come out.” What does timid mean?|shy and fearful|loud|hungry|angry|=>Too shy is a clue.
“Her room was spotless, with not one speck of dust.” What does spotless mean?|very clean|very messy|very dark|very small|=>Not one speck of dust is a clue.
“The path was treacherous, dangerous and slippery.” What does treacherous mean?|dangerous|easy|short|wide|=>Dangerous and slippery are clues.
Which words are synonyms?|rapid and fast|hot and cold|happy and sad|wet and dry|=>They mean about the same.
Which words are antonyms?|ancient and modern|large and huge|small and tiny|angry and mad|=>They are opposites.
Which word is a synonym for “begin”?|start|finish|stop|end|=>Begin and start are synonyms.
Which word is an antonym for “generous”?|selfish|kind|giving|friendly|=>Generous and selfish are opposites.
Which homophone fits: “The dog wagged ___ tail.”|its|it's|its'|=>Its shows ownership.
Which fits: “___ going to be late.” (They are)|They're|Their|There|=>They're is a contraction of they are.
Which fits: “She wants ___ go too.”|to|too|two|=>To goes before a verb.
Which homophone means “a number”?|two|to|too|=>Two is the number 2.
“A star can be in the sky or on a TV.” Star is a ___ word.|multiple-meaning|compound|silent|root|=>It has more than one meaning.
“The wind will blow the leaves.” “Wind the clock.” These show that wind is a ___ word.|multiple-meaning|rhyming|silent|prefix|=>Same spelling, different meanings and sounds.
What do you use to find the pronunciation of a word?|dictionary|thesaurus|atlas|almanac|=>Dictionaries show how to say words.
What do you use to find a more interesting word with the same meaning?|thesaurus|dictionary|map|calendar|=>A thesaurus lists synonyms.
`);

  A("figurative", `
“The baby was as quiet as a mouse.” This is a ___.|simile|metaphor|idiom|rhyme|=>It compares using as.
“Time is a thief.” This is a ___.|metaphor|simile|hyperbole|alliteration|=>It says one thing is another.
“The sun smiled down on us.” This is ___.|personification|simile|idiom|rhyme|=>A sun cannot smile.
What does the idiom “break the ice” mean?|start a friendly conversation|crack frozen water|be angry|go skating|=>It means to make people comfortable.
What does the idiom “under the weather” mean?|feeling sick|standing outside|in the rain|cold|=>It means not feeling well.
What does the idiom “spill the beans” mean?|tell a secret|drop food|cook|make a mess|=>It means to reveal a secret.
What does the idiom “hit the sack” mean?|go to bed|punch a bag|play baseball|go shopping|=>It means to go to sleep.
“I have a ton of homework.” This is ___.|hyperbole|simile|rhyme|a fact|=>It is a big exaggeration.
“Busy bees buzzed by.” This is ___.|alliteration|personification|simile|a metaphor|=>Repeated b sounds.
“The wind howled like a wolf.” This is a ___.|simile|metaphor|idiom|proverb|=>It uses like.
“My brother is a night owl.” This is a ___.|metaphor|simile|hyperbole|rhyme|=>He is compared to an owl without like or as.
Which is a simile?|She runs like the wind.|She is the wind.|The wind runs.|She runs.|=>It uses like.
Which is personification?|The stars winked at us.|The stars are bright.|The stars shine like diamonds.|Stars are far away.|=>Stars cannot wink.
What does “as cool as a cucumber” mean?|very calm|very cold|very green|very tall|=>It describes staying calm.
What does “a piece of cake” mean?|something easy|dessert|a small slice|something hard|=>It is an idiom for easy.
`);

  A("fiction", `
Where and when a story takes place is the ___.|setting|plot|theme|narrator|=>Setting is time and place.
The main events of a story are the ___.|plot|setting|theme|title|=>Plot is what happens.
The lesson of a story is the ___.|theme|plot|setting|conflict|=>Theme is the message.
The problem a character faces is the ___.|conflict|setting|rhyme|title|=>Conflict is the main problem.
How a story's problem is solved is the ___.|resolution|setting|introduction|title|=>Resolution comes at the end.
Who tells a story is the ___.|narrator|setting|theme|plot|=>The narrator tells the story.
A story told with “he” and “she” is told in ___.|third person|first person|second person|no person|=>Third person uses he, she, and they.
A story told with “I” is told in ___.|first person|third person|second person|no person|=>First person uses I.
A character who helps others is probably ___.|kind|selfish|rude|lazy|=>Actions show traits.
A character says, “I will never give up!” What trait does this show?|determined|lazy|shy|silly|=>Never giving up shows determination.
Which is an inference?|He frowned, so he was probably upset.|He is wearing a coat.|It is Monday.|The story has five chapters.|=>An inference uses clues plus what you know.
Which is the best summary?|Short, with the most important events in order|Every detail|Only the ending|My opinion of the story|=>A summary is short and complete.
The most exciting part of a story is the ___.|climax|setting|title|first sentence|=>The climax is the turning point.
A character who changes during the story is ___.|developing|flat|a narrator|a setting|=>Characters can grow and change.
What can you use to figure out how a character feels?|words, actions, and thoughts|only the title|only the setting|the page number|=>Characters show feelings in many ways.
`);

  A("nonfiction", `
The main idea of a text is ___.|what it is mostly about|the first word|the longest sentence|the title only|=>Main ideas are the big point.
Details that explain the main idea are ___.|supporting details|titles|captions only|opinions only|=>They support the main idea.
Where do you look to find a word's meaning in a nonfiction book?|glossary|index|map|cover|=>A glossary defines words.
Where do you look to find the page number for a topic?|index|glossary|caption|title|=>The index lists topics and pages.
Which text feature lists chapters?|table of contents|index|glossary|caption|=>It is at the front.
What does a heading do?|tells what a section is about|ends a book|lists words|shows a picture|=>Headings label sections.
What does a diagram do?|shows parts or steps with labels|lists words|tells a story|rhymes|=>Diagrams explain visually.
Which is a fact?|The sun is a star.|Summer is the best season.|Dogs are better than cats.|Math is boring.|=>Facts can be proven.
Which is an opinion?|Broccoli tastes terrible.|Water boils at 100°C.|A year has 12 months.|Whales are mammals.|=>Terrible is a feeling.
Words like first, next, then show ___.|sequence|compare and contrast|cause and effect|problem and solution|=>They show order.
Words like because and as a result show ___.|cause and effect|sequence|description|compare|=>They show why.
Words like both, however, and different show ___.|compare and contrast|sequence|cause and effect|description|=>They show likenesses and differences.
An author who writes to teach you something writes to ___.|inform|persuade only|entertain only|trick|=>Inform means to give facts.
An author who writes “You should recycle!” writes to ___.|persuade|inform only|entertain only|confuse|=>Persuade means to convince.
A bold word in a text usually ___.|is an important word with a glossary entry|is wrong|is a title|ends a sentence|=>Bold words are key words.
`);

  A("poetry-drama", `
A group of lines in a poem is a ___.|stanza|chapter|scene|paragraph|=>A stanza is a poem's paragraph.
Words that end with the same sound ___.|rhyme|alliterate|repeat|disagree|=>Cat and hat rhyme.
Which words rhyme?|light and night|cat and dog|top and bottom|sun and moon|=>They end with the same sound.
The beat of a poem is its ___.|rhythm|rhyme|stanza|title|=>Rhythm is the pattern of beats.
A poem with three lines of 5, 7, and 5 syllables is a ___.|haiku|limerick|narrative|play|=>Haiku has a 5-7-5 pattern.
A funny five-line poem is often a ___.|limerick|haiku|script|stage|=>Limericks are humorous.
A poem with no set rhyme or rhythm pattern is ___.|free verse|a haiku|a limerick|a play|=>Free verse has no pattern.
A story written to be performed is a ___.|play|poem|biography|diary|=>Plays are performed.
What are the words characters say in a play?|dialogue|stage directions|setting|title|=>Dialogue is spoken words.
Notes that tell actors what to do are ___.|stage directions|dialogue|rhymes|titles|=>They are often in parentheses.
A play is divided into ___.|acts and scenes|stanzas|chapters|headings|=>Acts and scenes organize a play.
The person who writes a play is the ___.|playwright|poet|narrator|editor|=>A playwright writes plays.
The list of characters in a play is the ___.|cast|setting|plot|stage|=>The cast is the list of characters.
Repeating a word or line in a poem is ___.|repetition|rhyme|stanza|haiku|=>Repetition adds emphasis.
The rhyme pattern AABB means ___.|lines 1-2 rhyme and lines 3-4 rhyme|every line rhymes|no lines rhyme|only line 1 rhymes|=>Pairs of lines rhyme.
`);

  A("writing", `
Which comes first in the writing process?|planning|editing|publishing|revising|=>Plan before drafting.
Which step is next after planning?|drafting|publishing|editing|revising|=>Write your first draft.
Changing ideas, order, and word choice is ___.|revising|editing|publishing|drafting|=>Revising improves content.
Fixing spelling and punctuation is ___.|editing|revising|planning|drafting|=>Editing fixes mistakes.
A paragraph's main idea sentence is the ___.|topic sentence|concluding word|title|caption|=>It introduces the main idea.
A story with characters, a setting, and a problem is a ___.|narrative|report|opinion piece|poem only|=>Narratives tell stories.
Writing that gives your view with reasons is ___.|opinion writing|narrative|a recipe|a list|=>Opinion writing states a view and reasons.
Writing that explains facts about a topic is ___.|informative|opinion|a play|a joke|=>Informative writing teaches.
Which word helps give a reason?|because|suddenly|yesterday|finally|=>Because links a reason.
Which transition shows time order?|next|however|for example|in contrast|=>Next shows sequence.
Which transition shows contrast?|however|first|then|because|=>However signals a difference.
Which is the best way to end an essay?|with a conclusion that wraps up the main idea|with a new unrelated topic|with a question only|stop mid-thought|=>A conclusion wraps up.
What does adding sensory details do?|helps readers see, hear, and feel the scene|makes the writing longer|fixes spelling|changes the theme|=>Details make writing vivid.
When should you start a new paragraph?|when you start a new idea|every sentence|never|only at the end|=>A paragraph holds one main idea.
Dialogue in a narrative is set off with ___.|quotation marks|parentheses|bold|underlines|=>Quotation marks show the speaker's exact words.
`);

  A("grammar", `
Which is a common noun?|city|Richmond|Mr. Lee|Friday|=>City is not a specific name.
Which is a proper noun?|Virginia|state|river|girl|=>Proper nouns name specific things and are capitalized.
Which word is a verb?|jump|jumpy|jar|joy|=>Jump is an action.
Which word is an adjective?|tall|run|quickly|they|=>Tall describes a noun.
Which word is an adverb?|carefully|careful|care|cared|=>Carefully tells how.
Which is a pronoun?|she|shell|share|shed|=>She replaces a noun.
What is the past tense of “run”?|ran|runned|running|runs|=>Run is irregular.
What is the past tense of “eat”?|ate|eated|eaten|eating|=>Eat is irregular.
Which is a complete sentence?|The cat slept on the couch.|Slept on the couch.|The cat on the couch.|Because the cat slept.|=>It has a subject and a verb.
Which is a fragment?|Running down the hill.|He ran down the hill.|We played outside.|Birds sing.|=>A fragment is not a complete thought.
Which is a run-on?|I like soccer it is fun.|I like soccer.|It is fun.|I like soccer, and it is fun.|=>Two sentences joined without punctuation.
Which uses a comma in a list correctly?|apples, pears, and plums|apples pears, and plums|apples, pears and, plums|apples, pears, and, plums|=>Commas separate items.
Which uses an apostrophe correctly?|It's raining.|Its raining.|Its' raining.|It,s raining.|=>It's means it is.
Which is correct?|The girls play.|The girls plays.|The girl play.|The girls is playing.|=>Subjects and verbs must agree.
Which sentence is capitalized correctly?|Mia visited Richmond on Friday.|mia visited richmond on friday.|Mia visited richmond on friday.|mia Visited Richmond on Friday.|=>Capitalize names, places, and days.
Which punctuation ends a question?|?|.|!|,|=>A question mark ends a question.
`);

  A("research", `
Which source has maps?|atlas|dictionary|thesaurus|novel|=>An atlas is a book of maps.
Which source has word meanings?|dictionary|atlas|almanac|poem|=>A dictionary defines words.
Which source has yearly facts and statistics?|almanac|dictionary|thesaurus|diary|=>An almanac is updated each year.
Which source has articles on many topics?|encyclopedia|atlas|dictionary|diary|=>An encyclopedia covers many subjects.
Copying someone's words without credit is ___.|plagiarism|paraphrasing|researching|editing|=>Always give credit.
Saying something in your own words is ___.|paraphrasing|plagiarism|copying|guessing|=>Paraphrasing uses your own wording.
Why list your sources?|to give credit|to make the paper longer|to hide information|so no one can check|=>Citing gives credit.
Which website ending is often reliable for facts?|.gov|.xyz|.fun|.buzz|=>Government sites are often reliable.
A good research question is ___.|specific|too broad|a yes or no guess|a copied sentence|=>Focused questions help research.
What should you do when you take notes?|use key words and your own words|copy whole pages|skip details|only draw|=>Notes are short and in your words.
Which makes a source more reliable?|written by an expert|has no author|has no date|has opinions only|=>Experts and facts are more trustworthy.
Which helps you find a topic quickly in a book?|index|cover|dedication|title page|=>The index lists topics and pages.
What is the first step of research?|ask a question|write the final copy|make a poster|list your sources|=>Start with a question.
Why check the date of a source?|to see if the information is up to date|to count pages|to find the author|to choose a font|=>Old information can be wrong.
What does “reliable” mean?|trustworthy|funny|long|colorful|=>Reliable sources can be trusted.
`);
})();
