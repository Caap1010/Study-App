const SUBJECTS = {
  "English HL": ["Paper 1", "Paper 2", "Paper 3"],
  "isiZulu FAL": ["Language", "Literature"],
  Mathematics: ["Algebra", "Functions", "Trigonometry"],
  "Physical Science": ["Physics", "Chemistry"],
  IT: ["Programming", "Theory"],
  "Business Studies": ["Business Environments", "Strategy"],
  "Life Orientation": ["Personal Development", "Citizenship"],
};

const NOTE_PACK = {
  "English HL": [
    {
      topic: "Paper 1",
    content: `English HL Paper 1: Language in Context

  Section A: Comprehension
  - First read the questions, then skim the passage, then read deeply.
  - Track command words: identify, explain, discuss, evaluate, comment.
  - Answer in the format asked: full sentence, phrase, or quote.
  - Always support interpretive answers with evidence from the text.

  Section B: Summary
  - Keep exactly within word-count range.
  - Keep only core points (no examples, no repetition).
  - Use your own wording unless direct quoting is required.
  - Final check: count words and remove filler.

  Section C: Language Structures and Conventions
  - Revise tone, diction, register, bias, purpose, audience.
  - Spot rhetorical devices: repetition, contrast, rhetorical question, emotive language.
  - In every answer use this frame:
    1) Device/feature
    2) Quote or reference
    3) Effect on reader

  Exam strategy
  - Spend time by marks.
  - Do easy low-mark questions quickly.
  - Return to inferential questions after first pass.
  - Never leave blanks.`,
    },
    {
      topic: "Paper 2",
    content: `English HL Paper 2: Literature

  Poetry analysis
  - Focus on speaker, tone, mood, imagery, diction, structure.
  - Link every poetic device to meaning and theme.
  - Compare beginning/middle/end shift in tone or message.

  Novel and drama responses
  - Characterization: motivation, conflict, growth, symbolism.
  - Theme tracking: where and how theme is introduced, developed, resolved.
  - Context: setting and social issues shaping meaning.

  Essay writing method (PEEL+)
  - Point: clear claim.
  - Evidence: precise quotation/reference.
  - Explain: unpack effect and significance.
  - Link: connect back to question wording.
  - Add perspective: why this matters in the whole text.

  High-score checklist
  - Answer the exact wording of the question.
  - Balance breadth and depth across paragraphs.
  - Integrate at least 2-3 direct text references in each body section.
  - Use formal academic style throughout.`,
    },
    {
      topic: "Paper 3",
    content: `English HL Paper 3: Writing

  Transactional writing types
  - Formal letter
  - Informal letter
  - Speech
  - Article
  - Review
  - Dialogue/interview

  Core rules
  - Match purpose, audience, tone, and format exactly.
  - Use correct layout conventions (heading, salutation, close where needed).
  - Keep paragraphing logical and concise.

  Creative writing quality
  - Clear narrative voice.
  - Strong opening and purposeful ending.
  - Descriptive but controlled language.
  - Consistent tense and perspective.

  Editing checklist (final 5 minutes)
  - Spelling, punctuation, grammar.
  - Sentence variety.
  - Paragraph coherence.
  - Tone appropriateness.
  - Word economy: remove weak filler.`,
    },
    {
      topic: "Essay Writing Toolkit",
    content: `English HL Essay Toolkit + Reading Plan

  Universal essay structure
  - Introduction: context + thesis.
  - Body paragraphs: one argument per paragraph.
  - Conclusion: direct answer + significance.

  Sentence bank starters
  - "The writer suggests that..."
  - "This image reinforces the idea that..."
  - "The contrast between X and Y highlights..."
  - "This choice positions the reader to..."

  Books and texts to read for stronger English HL performance
  - Shakespeare: Macbeth, Hamlet, Othello
  - George Orwell: Animal Farm, 1984
  - Chinua Achebe: Things Fall Apart
  - Harper Lee: To Kill a Mockingbird
  - Athol Fugard: My Children! My Africa!
  - Alan Paton: Cry, the Beloved Country
  - Poetry anthologies prescribed by your school/curriculum

  How to use books for exam prep
  - Build chapter summary notes.
  - Track 5 major themes per text.
  - Keep character-evidence banks (quote + meaning).
  - Practice one timed paragraph per day.
  - Review teacher memo/rubric feedback and rewrite weak paragraphs.`,
    },
  ],
  "isiZulu FAL": [
    {
      topic: "Language",
      content: `Grammar and usage focus
- Revise izakhi zofuzo, izabizwana, nezichasiso.
- Practice sentence transformation and correction.
- Build vocabulary lists by weekly themes.

Comprehension strategy
- Read questions first.
- Answer in full but concise sentences.
- Support responses with textual evidence.`,
    },
    {
      topic: "Literature",
      content: `Literature response skills
- Identify isifaniso, isingathekiso, ihaba, nefanekisomqondo.
- Explain effect of each device in context.
- Connect character actions to theme.

Essay method
- Sebenzisa indlela ye-PEEL.
- Faka ubufakazi obufushane obuqondile.
- Chaza ukuthi ubufakazi busekela kanjani iphuzu.`,
    },
    {
      topic: "Oral Preparation",
      content: `Oral assessment
- Prepare a clear opening statement.
- Speak with steady pace and clear articulation.
- Use examples relevant to your topic.
- Practice with a timer for fluency and confidence.`,
    },
  ],
  Mathematics: [
    {
      topic: "Algebra",
      content: `Core algebra
- Factorization: common factor, grouping, trinomials.
- Solve linear and quadratic equations.
- Manipulate surds and rational expressions.

Accuracy habits
- Write all working.
- Check by substitution.
- Watch sign errors and bracket expansion.`,
    },
    {
      topic: "Functions",
      content: `Function fundamentals
- Identify domain, range, intercepts, asymptotes, turning points.
- Transformations: vertical shift, horizontal shift, reflections.
- Interpret graph questions in words and symbols.

Exam habit
- Sketch quickly and label key points.
- State restrictions clearly.`,
    },
    {
      topic: "Trigonometry",
      content: `Trigonometry toolkit
- Know exact values for special angles.
- Apply identities: sin^2 x + cos^2 x = 1, tan x = sin x / cos x.
- Solve equations within interval constraints.

Problem solving
- Draw triangle or unit-circle sketch first.
- Verify solutions in original equation.`,
    },
    {
      topic: "Calculus Basics",
      content: `Differentiation
- Power rule and constants.
- Tangent gradient at a point.
- Max/min with first derivative test.

Integration basics
- Reverse power rule.
- Add constant of integration.
- Apply in area under curve where required.`,
    },
  ],
  "Physical Science": [
    {
      topic: "Physics",
      content: `Mechanics
- Newton's laws, free body diagrams, friction.
- Kinematics equations with SI units.
- Momentum and impulse conservation.

Electricity and waves
- Current, voltage, resistance, and power relations.
- Wave properties and electromagnetic spectrum.

Exam method
- Start with givens and unknown.
- Write formula before substitution.`,
    },
    {
      topic: "Chemistry",
      content: `Chemical change
- Balancing equations and mole conversions.
- Stoichiometry and limiting reagents.
- Acids, bases, and pH interpretation.

Physical and organic chemistry
- Endothermic vs exothermic reactions.
- Organic functional groups and naming basics.

Lab interpretation
- Read graphs/tables carefully.
- Conclude using trend + scientific reason.`,
    },
    {
      topic: "Formula Sheet Mastery",
      content: `How to use formula sheets
- Group formulas by topic and unit type.
- Memorize what each symbol means.
- Practice quick formula selection from mixed questions.`,
    },
  ],
  IT: [
    {
      topic: "Programming",
      content: `Core programming
- Variables, data types, operators, input/output.
- Selection (if/else, case) and iteration (for/while).
- Arrays, strings, functions/procedures.

Quality code habits
- Use meaningful variable names.
- Trace logic with dry runs.
- Test normal, boundary, and invalid cases.`,
    },
    {
      topic: "Theory",
      content: `Systems and networks
- Hardware components and functions.
- Network types, protocols, and internet basics.
- Cybersecurity: authentication, encryption, malware defense.

Data and ethics
- Databases and basic SQL logic.
- Privacy, digital citizenship, and legal/ethical use.`,
    },
    {
      topic: "Database Concepts",
      content: `Database basics
- Tables, fields, records, and keys.
- One-to-many relationships.
- Query filtering and sorting logic.

Common question types
- Normalization concept level.
- Validate data types and constraints.`,
    },
  ],
  "Business Studies": [
    {
      topic: "Business Environments",
      content: `Macro and market environment
- Economic, social, legal, and technological factors.
- Opportunities and threats for business decisions.

Strategic tools
- SWOT and PESTLE applications.
- Link each point to business impact clearly.`,
    },
    {
      topic: "Strategy",
      content: `Strategic planning cycle
- Vision, mission, objectives, implementation, evaluation.
- Use examples for each phase.

Leadership and management
- Distinguish leadership styles and their impact.
- Explain when each style is effective.`,
    },
    {
      topic: "Human Resources",
      content: `HR essentials
- Recruitment, selection, contracts, induction.
- Training and performance management.
- Labor relations and fair practice principles.`,
    },
  ],
  "Life Orientation": [
    {
      topic: "Personal Development",
      content: `Well-being and growth
- Goal setting (SMART goals).
- Stress management and time planning.
- Positive study routines and resilience.

Decision making
- Evaluate options and consequences.
- Reflect and improve choices over time.`,
    },
    {
      topic: "Citizenship",
      content: `Responsible citizenship
- Constitutional rights and responsibilities.
- Diversity, inclusion, and respectful communication.
- Community involvement and service mindset.`,
    },
    {
      topic: "Career Planning",
      content: `Career readiness
- Identify strengths, interests, and pathways.
- Build CV basics and interview preparation.
- Match subject performance to study options.`,
    },
  ],
};

const QUIZ_BANK = [
  {
    id: "eng-1",
    subject: "English HL",
    topic: "Paper 1",
    year: "2024",
    type: "mcq",
    question: "Which feature is strongest in persuasive writing?",
    options: ["Emotive language", "Equation solving", "Source coding", "Experiment setup"],
    answer: "Emotive language",
    keywords: ["emotion", "audience", "persuade"],
  },
  {
    id: "eng-2",
    subject: "English HL",
    topic: "Paper 1",
    year: "2023",
    type: "short",
    question: "Give one method to summarize a long passage effectively.",
    answer: "Identify and retain only the main ideas while removing examples and repetition.",
    keywords: ["main ideas", "remove repetition", "concise"],
  },
  {
    id: "eng-3",
    subject: "English HL",
    topic: "Paper 2",
    year: "2024",
    type: "long",
    question: "Explain how tone supports theme in a poem you studied.",
    answer: "Tone should be linked to mood, supported by evidence, and connected to the poem's central theme.",
    keywords: ["tone", "theme", "mood", "evidence"],
  },
  {
    id: "eng-4",
    subject: "English HL",
    topic: "Paper 3",
    year: "2022",
    type: "short",
    question: "State one key requirement of transactional writing format.",
    answer: "Use the correct text type structure, audience tone, and formal conventions.",
    keywords: ["structure", "audience", "tone", "conventions"],
  },
  {
    id: "zul-1",
    subject: "isiZulu FAL",
    topic: "Language",
    year: "2024",
    type: "mcq",
    question: "In narrative analysis, 'isifaniso' is best translated as:",
    options: ["Simile", "Metaphor", "Idiom", "Hyperbole"],
    answer: "Simile",
    keywords: ["comparison", "like", "as"],
  },
  {
    id: "zul-2",
    subject: "isiZulu FAL",
    topic: "Language",
    year: "2023",
    type: "short",
    question: "Bhala iphuzu elilodwa lokufunda ngokushesha umbuzo wokuzwisisa.",
    answer: "Qala ngokufunda imibuzo ukuze wazi ukuthi yiziphi izingxenye okufanele uzigxile kuzo embhalweni.",
    keywords: ["funda imibuzo", "gxila", "umbhalo"],
  },
  {
    id: "zul-3",
    subject: "isiZulu FAL",
    topic: "Literature",
    year: "2022",
    type: "long",
    question: "Chaza ukuthi umlingiswa oyinhloko ukhombisa kanjani ingqikithi yendaba.",
    answer: "Impendulo kumele ixhumanise izenzo zomlingiswa nengqikithi, isebenzise ubufakazi obuqondile embhalweni.",
    keywords: ["umlingiswa", "ingqikithi", "ubufakazi"],
  },
  {
    id: "math-1",
    subject: "Mathematics",
    topic: "Algebra",
    year: "2024",
    type: "short",
    question: "Factorize: x^2 - 5x + 6",
    answer: "(x-2)(x-3)",
    keywords: ["x-2", "x-3"],
  },
  {
    id: "math-2",
    subject: "Mathematics",
    topic: "Algebra",
    year: "2023",
    type: "mcq",
    question: "Solve 2x + 7 = 15.",
    options: ["x = 2", "x = 3", "x = 4", "x = 5"],
    answer: "x = 4",
    keywords: ["4"],
  },
  {
    id: "math-3",
    subject: "Mathematics",
    topic: "Functions",
    year: "2022",
    type: "mcq",
    question: "The graph of y = x^2 + 1 has a turning point at:",
    options: ["(0, 1)", "(1, 0)", "(-1, 1)", "(0, -1)"],
    answer: "(0, 1)",
    keywords: ["vertex", "minimum"],
  },
  {
    id: "math-4",
    subject: "Mathematics",
    topic: "Trigonometry",
    year: "2024",
    type: "short",
    question: "State the fundamental trigonometric identity.",
    answer: "sin^2(x) + cos^2(x) = 1",
    keywords: ["sin", "cos", "1"],
  },
  {
    id: "sci-1",
    subject: "Physical Science",
    topic: "Physics",
    year: "2024",
    type: "short",
    question: "State Newton's second law.",
    answer: "The net force equals mass multiplied by acceleration (F = ma).",
    keywords: ["force", "mass", "acceleration", "F = ma"],
  },
  {
    id: "sci-2",
    subject: "Physical Science",
    topic: "Physics",
    year: "2023",
    type: "mcq",
    question: "SI unit of acceleration is:",
    options: ["m/s", "m/s^2", "N", "kg"],
    answer: "m/s^2",
    keywords: ["m/s^2"],
  },
  {
    id: "sci-3",
    subject: "Physical Science",
    topic: "Chemistry",
    year: "2023",
    type: "mcq",
    question: "pH less than 7 means the solution is:",
    options: ["Acidic", "Neutral", "Basic", "Salt"],
    answer: "Acidic",
    keywords: ["acid", "hydrogen ions"],
  },
  {
    id: "sci-4",
    subject: "Physical Science",
    topic: "Chemistry",
    year: "2022",
    type: "short",
    question: "Define limiting reagent.",
    answer: "It is the reactant that is used up first and therefore limits the amount of product formed.",
    keywords: ["used up first", "limits", "product"],
  },
  {
    id: "it-1",
    subject: "IT",
    topic: "Programming",
    year: "2024",
    type: "long",
    question: "Describe the difference between iteration and selection.",
    answer: "Selection chooses between paths (if/switch), while iteration repeats steps (for/while).",
    keywords: ["if", "switch", "for", "while", "repeat"],
  },
  {
    id: "it-2",
    subject: "IT",
    topic: "Programming",
    year: "2023",
    type: "short",
    question: "Why are functions useful in programming?",
    answer: "Functions make code reusable, easier to test, and easier to maintain.",
    keywords: ["reusable", "test", "maintain"],
  },
  {
    id: "it-3",
    subject: "IT",
    topic: "Theory",
    year: "2022",
    type: "mcq",
    question: "Which is a cybersecurity best practice?",
    options: ["Use weak passwords", "Share accounts", "Enable multi-factor authentication", "Disable updates"],
    answer: "Enable multi-factor authentication",
    keywords: ["authentication", "security"],
  },
  {
    id: "bs-1",
    subject: "Business Studies",
    topic: "Business Environments",
    year: "2024",
    type: "short",
    question: "Name two external factors from a PESTLE analysis.",
    answer: "Any two of political, economic, social, technological, legal, environmental.",
    keywords: ["political", "economic", "social", "technological", "legal", "environmental"],
  },
  {
    id: "bs-2",
    subject: "Business Studies",
    topic: "Strategy",
    year: "2022",
    type: "short",
    question: "Give one benefit of SWOT analysis.",
    answer: "It helps businesses identify internal strengths and weaknesses and external opportunities and threats.",
    keywords: ["strengths", "weaknesses", "opportunities", "threats"],
  },
  {
    id: "bs-3",
    subject: "Business Studies",
    topic: "Strategy",
    year: "2023",
    type: "long",
    question: "Explain why leadership style can affect business performance.",
    answer: "Different leadership styles influence motivation, communication, decision speed, and team productivity.",
    keywords: ["motivation", "communication", "decision", "productivity"],
  },
  {
    id: "lo-1",
    subject: "Life Orientation",
    topic: "Personal Development",
    year: "2023",
    type: "short",
    question: "Name one strategy to manage exam stress.",
    answer: "Plan study sessions and include regular breaks and exercise.",
    keywords: ["plan", "break", "exercise", "sleep"],
  },
  {
    id: "lo-2",
    subject: "Life Orientation",
    topic: "Citizenship",
    year: "2024",
    type: "mcq",
    question: "Responsible citizenship includes:",
    options: ["Ignoring community issues", "Respecting rights and responsibilities", "Spreading misinformation", "Avoiding teamwork"],
    answer: "Respecting rights and responsibilities",
    keywords: ["rights", "responsibilities", "respect"],
  },
  {
    id: "lo-3",
    subject: "Life Orientation",
    topic: "Personal Development",
    year: "2022",
    type: "long",
    question: "Explain how SMART goals can improve school performance.",
    answer: "SMART goals create clear, measurable targets and timelines, improving focus, motivation, and accountability.",
    keywords: ["specific", "measurable", "timelines", "focus", "accountability"],
  },
];

const PAST_PAPERS = {
  "English HL": {
    "2024": {
      title: "English HL November 2024",
      questions: [
        {
          id: "engpp24-1",
          subject: "English HL",
          topic: "Paper 1",
          year: "2024",
          type: "short",
          marks: 5,
          question: "Explain one way diction influences tone in a passage.",
          answer: "Diction choices create emotional effect and shape tone for the intended audience.",
          keywords: ["diction", "tone", "audience", "effect"],
          memoPoints: ["Define diction", "Link to tone", "Explain reader effect"],
        },
        {
          id: "engpp24-2",
          subject: "English HL",
          topic: "Paper 2",
          year: "2024",
          type: "long",
          marks: 10,
          question: "Discuss how imagery develops the central theme in a studied poem.",
          answer: "Relevant imagery should be identified and interpreted to show how theme develops.",
          keywords: ["imagery", "theme", "evidence", "interpret"],
          memoPoints: ["Identify imagery", "Quote evidence", "Interpret meaning", "Link to theme"],
        },
        {
          id: "engpp24-3",
          subject: "English HL",
          topic: "Paper 3",
          year: "2024",
          type: "long",
          marks: 15,
          question: "Write guidelines for planning a transactional response with correct audience and format.",
          answer: "Plan purpose, audience, format conventions, paragraph sequence, and language register.",
          keywords: ["purpose", "audience", "format", "register", "paragraph"],
          memoPoints: ["State audience", "Use correct format", "Organize clearly", "Language accuracy"],
        },
      ],
    },
  },
  "isiZulu FAL": {
    "2024": {
      title: "isiZulu FAL November 2024",
      questions: [
        {
          id: "zulpp24-1",
          subject: "isiZulu FAL",
          topic: "Language",
          year: "2024",
          type: "short",
          marks: 5,
          question: "Chaza ukuthi isifaniso sisebenza kanjani emshweni.",
          answer: "Isifaniso siqhathanisa izinto ezimbili ukuze kugqame umqondo noma umuzwa.",
          keywords: ["isifaniso", "qhathanisa", "umqondo"],
          memoPoints: ["Incazelo yesifaniso", "Isibonelo", "Umphumela embhalweni"],
        },
        {
          id: "zulpp24-2",
          subject: "isiZulu FAL",
          topic: "Literature",
          year: "2024",
          type: "long",
          marks: 10,
          question: "Hlalutya indlela umlingiswa oyinhloko axhumanisa ngayo ingqikithi.",
          answer: "Xhumanisa izenzo zomlingiswa nobufakazi bokuthi kuthuthukiswa kanjani ingqikithi.",
          keywords: ["umlingiswa", "ingqikithi", "ubufakazi"],
          memoPoints: ["Iphuzu eliyinhloko", "Ubufakazi", "Ukuhlaziywa", "Isiphetho"],
        },
      ],
    },
  },
  Mathematics: {
    "2024": {
      title: "Mathematics November 2024",
      questions: [
        {
          id: "mathpp24-1",
          subject: "Mathematics",
          topic: "Algebra",
          year: "2024",
          type: "short",
          marks: 8,
          question: "Solve and show steps: x^2 - 7x + 12 = 0",
          answer: "x = 3 or x = 4",
          keywords: ["3", "4", "factor"],
          memoPoints: ["Correct factorization", "Both roots", "Shown steps"],
        },
        {
          id: "mathpp24-2",
          subject: "Mathematics",
          topic: "Functions",
          year: "2024",
          type: "short",
          marks: 6,
          question: "State the turning point of y = (x-2)^2 - 5.",
          answer: "(2, -5)",
          keywords: ["2", "-5"],
          memoPoints: ["Correct x coordinate", "Correct y coordinate"],
        },
        {
          id: "mathpp24-3",
          subject: "Mathematics",
          topic: "Trigonometry",
          year: "2024",
          type: "short",
          marks: 6,
          question: "Solve for 0 to 360: sin(x) = 1/2",
          answer: "x = 30 degrees or 150 degrees",
          keywords: ["30", "150"],
          memoPoints: ["Reference angle", "Both solutions in interval"],
        },
      ],
    },
  },
  "Physical Science": {
    "2024": {
      title: "Physical Science November 2024",
      questions: [
        {
          id: "scipp24-1",
          subject: "Physical Science",
          topic: "Physics",
          year: "2024",
          type: "short",
          marks: 8,
          question: "State Newton's second law and write the formula.",
          answer: "Net force equals mass multiplied by acceleration, F = ma.",
          keywords: ["force", "mass", "acceleration", "F"],
          memoPoints: ["Law statement", "Formula", "Correct variables"],
        },
        {
          id: "scipp24-2",
          subject: "Physical Science",
          topic: "Chemistry",
          year: "2024",
          type: "short",
          marks: 8,
          question: "Define limiting reagent and explain why it matters.",
          answer: "The limiting reagent is used up first and determines maximum product formed.",
          keywords: ["used up", "first", "limits", "product"],
          memoPoints: ["Definition", "Reason", "Product link"],
        },
      ],
    },
  },
  IT: {
    "2024": {
      title: "IT November 2024",
      questions: [
        {
          id: "itpp24-1",
          subject: "IT",
          topic: "Programming",
          year: "2024",
          type: "long",
          marks: 12,
          question: "Explain, with trace, how a for-loop processes an array to compute total and average.",
          answer: "Trace each iteration, update accumulator, then divide total by length for average.",
          keywords: ["loop", "array", "trace", "total", "average"],
          memoPoints: ["Initialize variables", "Loop iteration", "Accumulate total", "Compute average"],
        },
        {
          id: "itpp24-2",
          subject: "IT",
          topic: "Theory",
          year: "2024",
          type: "short",
          marks: 8,
          question: "State two reasons MFA improves security.",
          answer: "It adds a second verification factor and reduces damage from password compromise.",
          keywords: ["second factor", "password", "compromise", "security"],
          memoPoints: ["Extra layer", "Reduced unauthorized access"],
        },
      ],
    },
  },
  "Business Studies": {
    "2024": {
      title: "Business Studies November 2024",
      questions: [
        {
          id: "bspp24-1",
          subject: "Business Studies",
          topic: "Business Environments",
          year: "2024",
          type: "short",
          marks: 10,
          question: "Apply PESTLE to one business and list two external threats.",
          answer: "Identify relevant macro factors and show two realistic threats to operations or profit.",
          keywords: ["political", "economic", "legal", "threat"],
          memoPoints: ["Correct factors", "Clear threat explanation"],
        },
        {
          id: "bspp24-2",
          subject: "Business Studies",
          topic: "Strategy",
          year: "2024",
          type: "long",
          marks: 10,
          question: "Evaluate one leadership style for a fast-changing market.",
          answer: "Select a style, discuss strengths and limits, and link to context outcomes.",
          keywords: ["leadership", "advantages", "limitations", "context"],
          memoPoints: ["Define style", "Advantages", "Disadvantages", "Recommendation"],
        },
      ],
    },
  },
  "Life Orientation": {
    "2024": {
      title: "Life Orientation November 2024",
      questions: [
        {
          id: "lopp24-1",
          subject: "Life Orientation",
          topic: "Personal Development",
          year: "2024",
          type: "short",
          marks: 8,
          question: "Explain how SMART goals improve exam outcomes.",
          answer: "SMART goals improve focus, planning, measurable progress, and accountability.",
          keywords: ["specific", "measurable", "time", "progress"],
          memoPoints: ["Define SMART", "Link to study behavior", "Impact on outcomes"],
        },
        {
          id: "lopp24-2",
          subject: "Life Orientation",
          topic: "Citizenship",
          year: "2024",
          type: "short",
          marks: 7,
          question: "Give two responsibilities of active citizenship in school communities.",
          answer: "Respect rights, participate responsibly, and support inclusive communication.",
          keywords: ["rights", "responsibility", "participate", "inclusive"],
          memoPoints: ["Two valid responsibilities", "Context link"],
        },
      ],
    },
  },
};

const EXAM_BLUEPRINT = {
  "English HL": {
    "Paper 1": { weight: 0.34, frequency: 0.95 },
    "Paper 2": { weight: 0.33, frequency: 0.9 },
    "Paper 3": { weight: 0.33, frequency: 0.85 },
  },
  "isiZulu FAL": {
    Language: { weight: 0.5, frequency: 0.92 },
    Literature: { weight: 0.5, frequency: 0.88 },
  },
  Mathematics: {
    Algebra: { weight: 0.35, frequency: 0.96 },
    Functions: { weight: 0.35, frequency: 0.91 },
    Trigonometry: { weight: 0.3, frequency: 0.87 },
  },
  "Physical Science": {
    Physics: { weight: 0.5, frequency: 0.93 },
    Chemistry: { weight: 0.5, frequency: 0.9 },
  },
  IT: {
    Programming: { weight: 0.6, frequency: 0.95 },
    Theory: { weight: 0.4, frequency: 0.85 },
  },
  "Business Studies": {
    "Business Environments": { weight: 0.5, frequency: 0.9 },
    Strategy: { weight: 0.5, frequency: 0.88 },
  },
  "Life Orientation": {
    "Personal Development": { weight: 0.55, frequency: 0.9 },
    Citizenship: { weight: 0.45, frequency: 0.86 },
  },
};

const RUBRICS = {
  englishEssay: [
    { name: "Clear thesis", keywords: ["argument", "thesis", "claim"] },
    { name: "Evidence usage", keywords: ["quote", "evidence", "example"] },
    { name: "Analysis depth", keywords: ["because", "therefore", "shows"] },
    { name: "Structure", keywords: ["introduction", "conclusion", "paragraph"] },
    { name: "Language control", keywords: ["tone", "formal", "coherent"] },
  ],
  zuluLiterature: [
    { name: "Ingqikithi connection", keywords: ["ingqikithi", "umlayezo", "indikimba"] },
    { name: "Ubufakazi bombhalo", keywords: ["ubufakazi", "umbhalo", "isifaniso"] },
    { name: "Ukuhlaziywa komlingiswa", keywords: ["umlingiswa", "isimo", "isenzo"] },
    { name: "Ukuhleleka kwempendulo", keywords: ["isingeniso", "isiphetho", "iphuzu"] },
    { name: "Ulimi oluqondile", keywords: ["ulimi", "ucace", "ukunemba"] },
  ],
  itCodeQuality: [
    { name: "Trace logic", keywords: ["trace", "step", "flow", "output"] },
    { name: "Correct structures", keywords: ["if", "loop", "function", "array"] },
    { name: "Edge cases", keywords: ["boundary", "invalid", "test"] },
    { name: "Code quality", keywords: ["readable", "name", "modular"] },
    { name: "Complexity awareness", keywords: ["efficient", "optimize", "complexity"] },
  ],
};

const storage = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
};

function resolveInitialSubject() {
  const subjectParam = new URLSearchParams(window.location.search).get("subject");
  if (subjectParam && SUBJECTS[subjectParam]) return subjectParam;
  return Object.keys(SUBJECTS)[0];
}

let activeSubject = resolveInitialSubject();
let activeNoteTopic = "";
let quizQuestions = [];
let quizTimerId = null;
let quizStartedAt = 0;
let remainingSeconds = 0;
let flashIndex = 0;
let pacingTickerId = null;
let questionTiming = {};
let latestAudit = null;
let reminderIntervalId = null;
let mistakeDrillQueue = [];
let noteViewMode = "full";
let englishTaskCards = [];

function cloneNotePack() {
  return JSON.parse(JSON.stringify(NOTE_PACK));
}

function mergeNoteSets(base, existing) {
  const merged = {};

  Object.keys(base).forEach((subject) => {
    const baseTopics = base[subject] || [];
    const existingTopics = Array.isArray(existing?.[subject]) ? existing[subject] : [];
    const byTopic = new Map(existingTopics.map((item) => [item.topic.toLowerCase(), item]));

    const mergedTopics = baseTopics.map((item) => {
      const found = byTopic.get(item.topic.toLowerCase());
      if (!found) {
        return {
          ...item,
          summary: item.summary || "",
          mastered: false,
          lastReviewed: "",
          confidence: 2,
          confidenceHistory: [],
          srInterval: 1,
          srEase: 2.5,
          srDue: todayKey(),
        };
      }
      return {
        topic: item.topic,
        content: found.content || item.content,
        summary: found.summary || item.summary || "",
        mastered: Boolean(found.mastered),
        lastReviewed: found.lastReviewed || "",
        confidence: Number.isFinite(found.confidence) ? Number(found.confidence) : 2,
        confidenceHistory: Array.isArray(found.confidenceHistory) ? found.confidenceHistory : [],
        srInterval: Number.isFinite(found.srInterval) ? Number(found.srInterval) : 1,
        srEase: Number.isFinite(found.srEase) ? Number(found.srEase) : 2.5,
        srDue: found.srDue || todayKey(),
      };
    });

    existingTopics.forEach((item) => {
      const alreadyExists = mergedTopics.some((x) => x.topic.toLowerCase() === item.topic.toLowerCase());
      if (!alreadyExists) {
        mergedTopics.push({
          topic: item.topic,
          content: item.content || "",
          summary: item.summary || "",
          mastered: Boolean(item.mastered),
          lastReviewed: item.lastReviewed || "",
          confidence: Number.isFinite(item.confidence) ? Number(item.confidence) : 2,
          confidenceHistory: Array.isArray(item.confidenceHistory) ? item.confidenceHistory : [],
          srInterval: Number.isFinite(item.srInterval) ? Number(item.srInterval) : 1,
          srEase: Number.isFinite(item.srEase) ? Number(item.srEase) : 2.5,
          srDue: item.srDue || todayKey(),
        });
      }
    });

    merged[subject] = mergedTopics;
  });

  return merged;
}

const state = {
  notes: mergeNoteSets(cloneNotePack(), storage.get("study.notes", {})),
  quizAttempts: storage.get("study.quizAttempts", []),
  studyLog: storage.get("study.studyLog", {}),
  goals: storage.get("study.goals", {}),
  reminders: storage.get("study.reminders", []),
  resources: storage.get("study.resources", []),
  errorLog: storage.get("study.errorLog", []),
  dailyTargets: storage.get("study.dailyTargets", {}),
  dailyProgress: storage.get("study.dailyProgress", {}),
  accountability: storage.get("study.accountability", []),
};

const STUDY_GUIDE_LINKS = {
  "English HL": [
    { label: "DBE NSC past papers and memos", url: "https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/NSCPastExaminationpapers.aspx" },
    { label: "Siyavula language skills", url: "https://www.siyavula.com/read" },
    { label: "SparkNotes poetry guide", url: "https://www.sparknotes.com/poetry/" },
    { label: "Purdue OWL writing guide", url: "https://owl.purdue.edu/owl/general_writing/index.html" },
  ],
  "isiZulu FAL": [
    { label: "DBE NSC past papers and memos", url: "https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/NSCPastExaminationpapers.aspx" },
    { label: "SACAI language resources", url: "https://www.sacai.org.za/" },
    { label: "South African e-textbooks portal", url: "https://www.education.gov.za/Curriculum/LearningandTeachingSupportMaterials(LTSM)/Textbooks.aspx" },
  ],
  Mathematics: [
    { label: "Khan Academy Math", url: "https://www.khanacademy.org/math" },
    { label: "Siyavula Grade 12 Mathematics", url: "https://www.siyavula.com/read/maths/grade-12" },
    { label: "DBE NSC past papers and memos", url: "https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/NSCPastExaminationpapers.aspx" },
  ],
  "Physical Science": [
    { label: "Khan Academy Physics", url: "https://www.khanacademy.org/science/physics" },
    { label: "Khan Academy Chemistry", url: "https://www.khanacademy.org/science/chemistry" },
    { label: "Siyavula Grade 12 Physical Sciences", url: "https://www.siyavula.com/read/za/physical-sciences/grade-12" },
    { label: "DBE NSC past papers and memos", url: "https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/NSCPastExaminationpapers.aspx" },
  ],
  IT: [
    { label: "W3Schools programming fundamentals", url: "https://www.w3schools.com/" },
    { label: "freeCodeCamp learn to code", url: "https://www.freecodecamp.org/learn/" },
    { label: "Khan Academy computing", url: "https://www.khanacademy.org/computing" },
  ],
  "Business Studies": [
    { label: "Khan Academy economics and finance", url: "https://www.khanacademy.org/economics-finance-domain" },
    { label: "MindTools strategy resources", url: "https://www.mindtools.com/" },
    { label: "DBE NSC past papers and memos", url: "https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/NSCPastExaminationpapers.aspx" },
  ],
  "Life Orientation": [
    { label: "South African government youth portal", url: "https://www.gov.za/" },
    { label: "Khan Academy personal finance", url: "https://www.khanacademy.org/college-careers-more/personal-finance" },
    { label: "UNICEF life skills resources", url: "https://www.unicef.org/" },
  ],
};

const el = {
  subjectDashboard: document.querySelector("#subjectDashboard"),
  backToHomeBtn: document.querySelector("#backToHomeBtn"),
  selectedSubjectLabel: document.querySelector("#selectedSubjectLabel"),
  subjectDropdown: document.querySelector("#subjectDropdown"),
  sectionDropdown: document.querySelector("#sectionDropdown"),
  tabs: document.querySelectorAll("button[data-tab]"),
  panels: document.querySelectorAll(".panel"),
  notesSubjectTitle: document.querySelector("#notesSubjectTitle"),
  noteTopicTabs: document.querySelector("#noteTopicTabs"),
  notesContainer: document.querySelector("#notesContainer"),
  noteSearch: document.querySelector("#noteSearch"),
  noteViewFullBtn: document.querySelector("#noteViewFullBtn"),
  noteViewSummaryBtn: document.querySelector("#noteViewSummaryBtn"),
  noteViewHint: document.querySelector("#noteViewHint"),
  coverageText: document.querySelector("#coverageText"),
  notesWebLinks: document.querySelector("#notesWebLinks"),
  englishTaskWrap: document.querySelector("#englishTaskWrap"),
  generateEnglishTasksBtn: document.querySelector("#generateEnglishTasksBtn"),
  englishTaskCards: document.querySelector("#englishTaskCards"),
  newTopicName: document.querySelector("#newTopicName"),
  addTopicBtn: document.querySelector("#addTopicBtn"),
  exportNotesBtn: document.querySelector("#exportNotesBtn"),
  importNotesBtn: document.querySelector("#importNotesBtn"),
  importNotesFile: document.querySelector("#importNotesFile"),
  resetNotesBtn: document.querySelector("#resetNotesBtn"),
  quizMode: document.querySelector("#quizMode"),
  quizSubject: document.querySelector("#quizSubject"),
  quizTopic: document.querySelector("#quizTopic"),
  quizYear: document.querySelector("#quizYear"),
  topicWrap: document.querySelector("#topicWrap"),
  yearWrap: document.querySelector("#yearWrap"),
  startQuizBtn: document.querySelector("#startQuizBtn"),
  retryQuizBtn: document.querySelector("#retryQuizBtn"),
  exportExamPackBtn: document.querySelector("#exportExamPackBtn"),
  exportYearZipBtn: document.querySelector("#exportYearZipBtn"),
  quizContainer: document.querySelector("#quizContainer"),
  quizResult: document.querySelector("#quizResult"),
  quizTimer: document.querySelector("#quizTimer"),
  paperMeta: document.querySelector("#paperMeta"),
  examPackStatus: document.querySelector("#examPackStatus"),
  pacingStatus: document.querySelector("#pacingStatus"),
  checkerPrompt: document.querySelector("#checkerPrompt"),
  checkerAnswer: document.querySelector("#checkerAnswer"),
  checkerModel: document.querySelector("#checkerModel"),
  rubricType: document.querySelector("#rubricType"),
  checkAnswerBtn: document.querySelector("#checkAnswerBtn"),
  checkerOutput: document.querySelector("#checkerOutput"),
  bestSubject: document.querySelector("#bestSubject"),
  weakSubject: document.querySelector("#weakSubject"),
  quizCount: document.querySelector("#quizCount"),
  progressGraph: document.querySelector("#progressGraph"),
  confidenceGraph: document.querySelector("#confidenceGraph"),
  weakTopics: document.querySelector("#weakTopics"),
  nextActions: document.querySelector("#nextActions"),
  errorLogList: document.querySelector("#errorLogList"),
  generateAuditBtn: document.querySelector("#generateAuditBtn"),
  exportAuditPdfBtn: document.querySelector("#exportAuditPdfBtn"),
  pdfStatus: document.querySelector("#pdfStatus"),
  auditSummary: document.querySelector("#auditSummary"),
  auditDone: document.querySelector("#auditDone"),
  auditRisk: document.querySelector("#auditRisk"),
  auditPlan: document.querySelector("#auditPlan"),
  examDate: document.querySelector("#examDate"),
  hoursPerDay: document.querySelector("#hoursPerDay"),
  buildPlanBtn: document.querySelector("#buildPlanBtn"),
  generateSessionBtn: document.querySelector("#generateSessionBtn"),
  saveDailyTargetsBtn: document.querySelector("#saveDailyTargetsBtn"),
  enableNotifyBtn: document.querySelector("#enableNotifyBtn"),
  dailyStatus: document.querySelector("#dailyStatus"),
  dailyTargetsGrid: document.querySelector("#dailyTargetsGrid"),
  accountabilityList: document.querySelector("#accountabilityList"),
  countdownText: document.querySelector("#countdownText"),
  planList: document.querySelector("#planList"),
  blueprintList: document.querySelector("#blueprintList"),
  sessionTaskList: document.querySelector("#sessionTaskList"),
  goalsGrid: document.querySelector("#goalsGrid"),
  saveGoalsBtn: document.querySelector("#saveGoalsBtn"),
  goalFeedback: document.querySelector("#goalFeedback"),
  nextFlashcardBtn: document.querySelector("#nextFlashcardBtn"),
  quickQuizBtn: document.querySelector("#quickQuizBtn"),
  flashcard: document.querySelector("#flashcard"),
  spacedDueList: document.querySelector("#spacedDueList"),
  reminderInput: document.querySelector("#reminderInput"),
  saveReminderBtn: document.querySelector("#saveReminderBtn"),
  reminderList: document.querySelector("#reminderList"),
  resType: document.querySelector("#resType"),
  resSubject: document.querySelector("#resSubject"),
  resTopic: document.querySelector("#resTopic"),
  resLink: document.querySelector("#resLink"),
  addResourceBtn: document.querySelector("#addResourceBtn"),
  resourceList: document.querySelector("#resourceList"),
  logStudyBtn: document.querySelector("#logStudyBtn"),
  studyTimeText: document.querySelector("#studyTimeText"),
  forecastList: document.querySelector("#forecastList"),
  buildDrillBtn: document.querySelector("#buildDrillBtn"),
  clearDrillBtn: document.querySelector("#clearDrillBtn"),
  drillSummary: document.querySelector("#drillSummary"),
  drillList: document.querySelector("#drillList"),
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function addDaysISO(baseDateISO, days) {
  const date = new Date(baseDateISO);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function clampConfidence(value) {
  return Math.max(0, Math.min(5, Number(value)));
}

function normalizeText(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, " ").trim();
}

function tokenizeText(value) {
  const stopWords = new Set(["about", "after", "again", "because", "between", "their", "there", "these", "those", "where", "which", "while", "with", "this", "that", "from", "into", "your", "you", "the", "and", "for", "are", "was", "were", "has", "have", "had"]);
  return normalizeText(value)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 2 && !stopWords.has(word));
}

function extractAnswerPoints(text) {
  const raw = String(text || "").trim();
  if (!raw) return [];
  const bulletLines = raw
    .split(/\n+/)
    .map((line) => line.replace(/^[-*•\d.\s]+/, "").trim())
    .filter(Boolean);
  if (bulletLines.length > 1) return bulletLines;

  const sentences = raw
    .split(/[.!?;]+\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
  return sentences.length ? sentences : [raw];
}

function summarizeContent(content) {
  const lines = String(content || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const headings = lines.filter((line) => !line.startsWith("-")).slice(0, 3);
  const bullets = lines.filter((line) => line.startsWith("-")).slice(0, 8);
  return [...headings, ...bullets].join("\n");
}

function buildEnglishTaskCards(topicName) {
  const topic = topicName || "Paper 1";
  return [
    { id: `${topic}-1`, done: false, task: `Read one full section in ${topic} and annotate keywords (15 min).` },
    { id: `${topic}-2`, done: false, task: `Write one PEEL paragraph using ${topic} evidence (12 min).` },
    { id: `${topic}-3`, done: false, task: `Create 5 exam questions from ${topic} and answer all correctly.` },
    { id: `${topic}-4`, done: false, task: `Self-mark with rubric and rewrite weakest response (10 min).` },
  ];
}

function renderEnglishTasks(topicName) {
  if (activeSubject !== "English HL") {
    el.englishTaskWrap.classList.add("hidden");
    return;
  }

  el.englishTaskWrap.classList.remove("hidden");
  if (!englishTaskCards.length) englishTaskCards = buildEnglishTaskCards(topicName || activeNoteTopic);

  el.englishTaskCards.innerHTML = englishTaskCards
    .map((item) => `<label class='target-card'><input type='checkbox' data-task='${item.id}' ${item.done ? "checked" : ""}> ${item.task}</label>`)
    .join("");

  el.englishTaskCards.querySelectorAll("input[data-task]").forEach((input) => {
    input.addEventListener("change", () => {
      const task = englishTaskCards.find((entry) => entry.id === input.dataset.task);
      if (task) task.done = input.checked;
    });
  });
}

function looksLegacyNoteContent(text) {
  const value = String(text || "").trim();
  if (!value) return true;
  if (value.length < 550) return true;
  const legacyMarkers = [
    "core definitions",
    "worked examples",
    "common mistakes",
    "exam-style practice",
    "your notes here",
  ];
  return legacyMarkers.some((marker) => value.toLowerCase().includes(marker));
}

function ensureComprehensiveSubjectNotes() {
  const fullNotesBySubject = {
    "English HL": {
      "Paper 1": {
        content: `English HL Paper 1: Language in Context\n\nComprehension mastery\n- Read the questions before the passage to identify purpose and focus.\n- Separate literal, inferential, and evaluative responses.\n- For each answer: claim, evidence, and effect.\n- Track tone shifts and writer attitude across paragraphs.\n\nSummary mastery\n- Reduce the source to central ideas only.\n- Remove examples, repetition, and decorative language.\n- Keep objective language and strict word-count control.\n- Edit for logical flow after drafting points.\n\nLanguage and visual literacy\n- Analyze diction, connotation, bias, register, and persuasion methods.\n- Explain how layout, typography, and image choices guide interpretation.\n- Use response frame: identify technique, quote/reference, explain reader impact.\n\nExam execution\n- Allocate time according to marks.\n- Bank quick marks first, then return to high-cognitive items.\n- Leave no blank responses and reserve final minutes for correction.`,
        summary: `Paper 1 quick view\n- Comprehension: answer with evidence and effect.\n- Summary: keep central ideas and word count discipline.\n- Language: identify technique and reader impact.`,
      },
      "Paper 2": {
        content: `English HL Paper 2: Literature\n\nPoetry\n- Analyze speaker, tone, imagery, diction, structure, and shifts.\n- Connect every poetic device directly to meaning and theme.\n- Compare opening and closing movement in voice and message.\n\nNovel and drama\n- Build character grids: motive, conflict, development, symbolic role.\n- Track theme progression through key scenes and turning points.\n- Integrate social and historical context only where it strengthens argument.\n\nEssay method\n- Use a thesis-led argument from the introduction.\n- Build body paragraphs with PEEL+: point, evidence, explanation, link, insight.\n- Avoid plot retelling; prioritize interpretation and evaluation.\n\nQuality control\n- Use precise references in every paragraph.\n- Match the command word in the question continuously.\n- End with a direct, defensible conclusion.`,
        summary: `Paper 2 quick view\n- Build thesis-driven essays with evidence and interpretation.\n- Focus on theme, character, and writer technique.\n- Avoid plot summary as the main content.`,
      },
      "Paper 3": {
        content: `English HL Paper 3: Writing\n\nTransactional writing\n- Identify exact purpose, audience, and tone before drafting.\n- Apply correct structure for letter, speech, article, review, interview, and dialogue.\n- Maintain appropriate register and coherent paragraph development.\n\nCreative and discursive writing\n- Start with a strong opening that establishes voice and direction.\n- Use clear progression of ideas with controlled detail.\n- Keep tense consistency and sentence variety for fluency.\n\nEditing and final polish\n- Check punctuation, spelling, and grammar systematically.\n- Remove vague filler and replace with precise language.\n- Confirm that format conventions are complete and accurate.\n\nPerformance routine\n- Plan quickly, draft with intention, then edit before submission.`,
        summary: `Paper 3 quick view\n- Match audience, purpose, tone, and format exactly.\n- Keep structure clear and language precise.\n- Always reserve time for editing.`,
      },
    },
    "isiZulu FAL": {
      Language: {
        content: `isiZulu FAL Language\n\nUhlelo lolimi oluyisisekelo\n- Qinisa izabizwana, izichasiso, izihlanganiso, nezakhi zofuzo.\n- Sebenzisa izivivinyo zokulungisa amaphutha emisho.\n- Qeqesha ukuguqula izakhiwo zemisho ngaphandle kokulahlekelwa umqondo.\n\nUkuqonda umbhalo\n- Funda imibuzo kuqala ukuze ubone okubalulekile embhalweni.\n- Hlanganisa impendulo enobufakazi obucashuniwe noma obuchaziwe.\n- Hlukanisa imibuzo eqondile, ehlaziyayo, neyokuhlola umbono.\n\nUkusetshenziswa kolimi\n- Qaphela ithoni, inhloso, kanye nezindlela zokuncenga umfundi.\n- Chaza umphumela wamazwi akhethiwe kumfundi.\n\nIsu lokuhlolwa\n- Hlela isikhathi ngokwamamaki futhi ungashiyi imibuzo ingenampendulo.`,
        summary: `Language quick view\n- Qinisa uhlelo lolimi nezinguquko zemisho.\n- Phendula imibuzo yokuqonda ngobufakazi.\n- Chaza ithoni nomphumela wolimi.`,
      },
      Literature: {
        content: `isiZulu FAL Literature\n\nUkuhlaziywa kwezinkondlo nezindaba\n- Bheka umqondo oyinhloko, indikimba, nesimo sombhali.\n- Chaza izifaniso, izingathekiso, ihaba, nefanekisomqondo ngokomongo.\n- Xhumanisa indlela yolimi nomuzwa odalwayo.\n\nAbalingiswa nendikimba\n- Landela ukukhula komlingiswa nezinqumo zakhe.\n- Bonisa ukuthi izenzo zabalingiswa ziqinisa kanjani indikimba.\n- Sebenzisa ubufakazi obuqondile embhalweni.\n\nIndlela yokubhala i-eseyi\n- Sebenzisa indlela ye-PEEL endimeni ngayinye.\n- Gwema ukuphinda indaba; gcizelela ukuhlaziywa nokuchaza.\n- Isiphetho masiphendule umbuzo ngokuqondile.\n\nUkuqinisa ukusebenza\n- Hlala ubuyela embuzweni ukuze impendulo ihlale ifanele.`,
        summary: `Literature quick view\n- Hlaziya amasu olimi ngokomongo.\n- Xhumanisa umlingiswa nendikimba ngobufakazi.\n- Sebenzisa i-PEEL ezimpendulweni ezinde.`,
      },
    },
    Mathematics: {
      Algebra: {
        content: `Mathematics Algebra\n\nAlgebra foundations\n- Simplify expressions using factorization, expansion, and rationalization.\n- Solve linear, quadratic, and simultaneous equations.\n- Work confidently with exponents, surds, and algebraic fractions.\n\nEquation strategy\n- Start by identifying form and best solving method.\n- Keep each step aligned and justified to avoid sign errors.\n- Verify final answers by substitution when possible.\n\nAdvanced patterns\n- Use completing the square for quadratic structure analysis.\n- Interpret discriminant to predict number and type of roots.\n- Translate word problems into equations before solving.\n\nAccuracy checklist\n- Brackets, negatives, and denominator restrictions must be checked every time.`,
        summary: `Algebra quick view\n- Factorize, solve, and simplify with clear method choice.\n- Check signs, brackets, and restrictions.\n- Verify answers by substitution.`,
      },
      Functions: {
        content: `Mathematics Functions\n\nCore graph analysis\n- Determine domain, range, intercepts, turning points, asymptotes, and end behavior.\n- Recognize linear, quadratic, hyperbolic, exponential, and logarithmic forms.\n\nTransformations\n- Apply shifts, reflections, and stretches accurately.\n- Predict new coordinates from transformation rules.\n\nInterpretation and problem solving\n- Translate graph features into contextual meaning in worded questions.\n- Use intersection points to solve simultaneous relations graphically and algebraically.\n\nExam execution\n- Sketch quickly with labeled critical points.\n- State restrictions and intervals clearly in final answers.`,
        summary: `Functions quick view\n- Identify key graph features and transformations.\n- Link graphs to equations and context.\n- Label critical points and restrictions clearly.`,
      },
      Trigonometry: {
        content: `Mathematics Trigonometry\n\nFoundational skills\n- Memorize special-angle values and quadrant signs.\n- Use identities: sin^2(x) + cos^2(x) = 1 and tan(x) = sin(x)/cos(x).\n- Convert between degree and contextual angle interpretation.\n\nEquation solving\n- Find reference angle first, then apply CAST for interval solutions.\n- Check all solutions within the requested interval.\n\nTrigonometric applications\n- Apply sine and cosine rules in non-right triangles.\n- Solve 2D and 3D contextual measurement problems logically.\n\nReliability checks\n- Substitute solutions back into original equations to reject invalid values.`,
        summary: `Trigonometry quick view\n- Use identities and reference angles systematically.\n- Apply CAST and interval checks.\n- Verify each solution in the original equation.`,
      },
    },
    "Physical Science": {
      Physics: {
        content: `Physical Science Physics\n\nMechanics\n- Apply kinematics equations with correct units and sign conventions.\n- Draw force diagrams before solving Newton's law problems.\n- Use momentum and impulse conservation in collision analysis.\n\nEnergy and power\n- Relate work, kinetic energy, potential energy, and power in multi-step problems.\n- Track system changes and justify conservation statements.\n\nElectricity and waves\n- Use V, I, R, and P relationships in circuit calculations.\n- Interpret wave behavior with frequency, wavelength, amplitude, and medium effects.\n\nProblem routine\n- List givens and unknowns, choose formula, substitute with units, and conclude with meaning.`,
        summary: `Physics quick view\n- Start with diagrams and known values.\n- Use correct formulas with units and signs.\n- Conclude with a physical interpretation.`,
      },
      Chemistry: {
        content: `Physical Science Chemistry\n\nChemical calculations\n- Balance equations before mole and mass calculations.\n- Use stoichiometric ratios to find limiting reagent and theoretical yield.\n- Convert between particles, moles, gas volume, and concentration.\n\nAcids, bases, and rates\n- Interpret pH, strong vs weak behavior, and neutralization outcomes.\n- Explain reaction rate changes with collision theory factors.\n\nOrganic and patterns\n- Identify functional groups and apply naming rules accurately.\n- Predict reaction behavior from structure and conditions.\n\nLab and data analysis\n- Read graphs/tables carefully and justify conclusions using trend plus chemical reason.`,
        summary: `Chemistry quick view\n- Balance first, then calculate moles and products.\n- Apply pH, rates, and organic structure logic.\n- Explain data trends with scientific reasoning.`,
      },
    },
    IT: {
      Programming: {
        content: `Information Technology Programming\n\nCore coding structures\n- Use variables, conditions, loops, arrays, strings, and functions with purpose.\n- Break larger problems into manageable modules and reusable functions.\n\nAlgorithm design\n- Plan with pseudocode or flowchart before implementation.\n- Handle normal, boundary, and invalid inputs explicitly.\n\nTracing and debugging\n- Dry-run code line by line to verify logic and state changes.\n- Use test cases to isolate bugs and confirm fixes.\n\nCode quality\n- Keep naming meaningful, formatting clean, and comments focused on non-obvious logic.\n- Prioritize readable, maintainable solutions over clever but unclear shortcuts.`,
        summary: `Programming quick view\n- Design first, then code in clear modules.\n- Test edge cases and trace logic.\n- Keep code readable and maintainable.`,
      },
      Theory: {
        content: `Information Technology Theory\n\nComputer systems\n- Understand CPU, memory, storage, and peripheral roles in performance.\n- Compare hardware choices for different user requirements.\n\nNetworks and internet\n- Distinguish LAN, WAN, topologies, protocols, and data transmission concepts.\n- Explain latency, bandwidth, and reliability trade-offs.\n\nCybersecurity and ethics\n- Apply authentication, encryption, backup, and access-control principles.\n- Evaluate threats including phishing, malware, and social engineering.\n- Discuss legal and ethical responsibilities in digital environments.\n\nData management\n- Explain database purpose, structure, querying logic, and data quality controls.`,
        summary: `Theory quick view\n- Know systems, networks, and security fundamentals.\n- Link technology choices to real constraints.\n- Include ethics and legal responsibilities in answers.`,
      },
    },
    "Business Studies": {
      "Business Environments": {
        content: `Business Studies Business Environments\n\nExternal environment analysis\n- Apply PESTLE factors to real business decisions.\n- Distinguish controllable internal factors from external constraints.\n\nMarket dynamics\n- Explain competition, customer behavior, and supplier influence.\n- Evaluate risks and opportunities in changing economic conditions.\n\nApplication method\n- Move beyond definitions: apply each factor to a specific business scenario.\n- Show clear impact on costs, revenue, operations, and strategy.\n\nResponse quality\n- Structure answers with analysis and realistic recommendations.\n- Support points with practical examples and business logic.`,
        summary: `Business Environments quick view\n- Apply PESTLE and market forces to real cases.\n- Explain impact on operations, profit, and decisions.\n- Give practical, justified recommendations.`,
      },
      Strategy: {
        content: `Business Studies Strategy\n\nStrategic management cycle\n- Set vision, mission, objectives, implementation plan, and evaluation metrics.\n- Align strategy choices with market conditions and resources.\n\nLeadership and management\n- Compare leadership styles and where each is effective.\n- Link leadership behavior to team performance and business outcomes.\n\nPerformance and control\n- Use KPIs and feedback loops to track execution quality.\n- Propose corrective action when targets are missed.\n\nExam writing\n- Evaluate advantages and limitations before concluding with best-fit recommendation.`,
        summary: `Strategy quick view\n- Follow full strategic cycle from planning to evaluation.\n- Compare leadership styles by context.\n- Conclude with justified best-fit strategy.`,
      },
    },
    "Life Orientation": {
      "Personal Development": {
        content: `Life Orientation Personal Development\n\nSelf-management and growth\n- Set measurable goals and track progress consistently.\n- Build routines for discipline, focus, and resilience.\n\nStudy and stress management\n- Use realistic schedules, active recall, and rest cycles.\n- Apply stress-control techniques: planning, exercise, sleep, and reflection.\n\nDecision-making skills\n- Evaluate options, consequences, and values before acting.\n- Reflect on outcomes and adjust behavior for improvement.\n\nPersonal accountability\n- Monitor habits, identify barriers, and implement specific corrective actions.`,
        summary: `Personal Development quick view\n- Build disciplined routines and measurable goals.\n- Manage stress with planning and healthy habits.\n- Reflect and improve decisions over time.`,
      },
      Citizenship: {
        content: `Life Orientation Citizenship\n\nRights and responsibilities\n- Understand constitutional rights together with civic responsibilities.\n- Practice respectful, lawful, and ethical participation in communities.\n\nDiversity and inclusion\n- Promote dignity, empathy, and anti-discrimination behavior.\n- Resolve conflict with respectful communication and fair process.\n\nActive citizenship\n- Participate in school and community initiatives with accountability.\n- Evaluate social issues and propose constructive solutions.\n\nExam quality\n- Use real examples to support viewpoints and show practical application.`,
        summary: `Citizenship quick view\n- Balance rights with responsibilities.\n- Promote inclusion and respectful engagement.\n- Use practical examples in responses.`,
      },
    },
  };

  Object.entries(SUBJECTS).forEach(([subject, requiredTopics]) => {
    if (!Array.isArray(state.notes[subject])) state.notes[subject] = [];
    const subjectLibrary = fullNotesBySubject[subject] || {};

    requiredTopics.forEach((topic) => {
      const base = subjectLibrary[topic];
      if (!base) return;

      const existing = state.notes[subject].find((entry) => entry.topic.toLowerCase() === topic.toLowerCase());
      if (!existing) {
        state.notes[subject].push({
          topic,
          content: base.content,
          summary: base.summary,
          mastered: false,
          lastReviewed: "",
          confidence: 2,
          confidenceHistory: [],
          srInterval: 1,
          srEase: 2.5,
          srDue: todayKey(),
        });
        return;
      }

      if (looksLegacyNoteContent(existing.content)) {
        existing.content = base.content;
      }
      if (!existing.summary || String(existing.summary).trim().length < 80) {
        existing.summary = base.summary;
      }
    });
  });
}

function keywordOverlapScore(modelText, userText) {
  const modelTokens = [...new Set(tokenizeText(modelText))];
  const userTokens = new Set(tokenizeText(userText));
  if (!modelTokens.length) return 0;
  const matches = modelTokens.filter((token) => userTokens.has(token)).length;
  return matches / modelTokens.length;
}

function findNoteItem(subject, topic) {
  return (state.notes[subject] || []).find((item) => item.topic.toLowerCase() === String(topic || "").toLowerCase());
}

function scheduleTopicReview(noteItem, quality, wasCorrect = true) {
  if (!noteItem) return;

  const q = Math.max(0, Math.min(5, Math.round(Number(quality) || 0)));
  const prevInterval = Number(noteItem.srInterval || 1);
  const prevEase = Number(noteItem.srEase || 2.5);
  const confidenceShift = wasCorrect ? (q >= 4 ? 1 : q >= 3 ? 0.5 : 0) : -1;

  if (!wasCorrect || q < 3) {
    noteItem.srInterval = 1;
  } else if (prevInterval <= 1) {
    noteItem.srInterval = q >= 4 ? 4 : 2;
  } else {
    noteItem.srInterval = Math.max(1, Math.round(prevInterval * prevEase));
  }

  const easeDelta = wasCorrect
    ? 0.12 - (5 - q) * 0.04
    : -0.18 - (3 - q) * 0.05;
  noteItem.srEase = Math.max(1.3, Math.min(3, Number((prevEase + easeDelta).toFixed(2))));
  noteItem.confidence = clampConfidence(Math.round((noteItem.confidence ?? 2) + confidenceShift));
  noteItem.lastReviewed = todayKey();
  noteItem.srDue = addDaysISO(todayKey(), noteItem.srInterval);
  noteItem.confidenceHistory = Array.isArray(noteItem.confidenceHistory) ? noteItem.confidenceHistory : [];
  noteItem.confidenceHistory.push({ date: todayKey(), value: noteItem.confidence });
  noteItem.confidenceHistory = noteItem.confidenceHistory.slice(-20);
}

function getSubjectPerformance(subject, attempts = state.quizAttempts) {
  const subjectAttempts = attempts.filter((attempt) => attempt.subject === subject);
  if (!subjectAttempts.length) {
    return { recentAvg: 0, overallAvg: 0, trend: 0, attempts: 0, recent: [] };
  }

  const recent = subjectAttempts.slice(-5).map((attempt) => attempt.percent);
  const recentAvg = Math.round(recent.reduce((sum, value) => sum + value, 0) / recent.length);
  const overallAvg = Math.round(subjectAttempts.reduce((sum, attempt) => sum + attempt.percent, 0) / subjectAttempts.length);
  const trend = recent.length >= 2 ? recent[recent.length - 1] - recent[0] : 0;
  return { recentAvg, overallAvg, trend, attempts: subjectAttempts.length, recent };
}

function forecastSubjectScore(subject) {
  const performance = getSubjectPerformance(subject);
  const confidenceAvg = confidenceAveragesBySubject()[subject] || 0;
  const projected = Math.max(
    0,
    Math.min(
      100,
      Math.round((performance.recentAvg * 0.55) + (performance.overallAvg * 0.25) + (confidenceAvg * 8) + (performance.trend * 0.35))
    )
  );
  const target = Number(state.goals[subject] ?? 90);
  const gap = target - projected;
  return { projected, target, gap, confidenceAvg, ...performance };
}

function prioritizedStudyItems({ hours = 2, limit = 7 } = {}) {
  const avg = averagesBySubject();
  const weakTopicCount = {};
  state.quizAttempts
    .filter((attempt) => attempt.percent < 60)
    .forEach((attempt) => {
      const key = `${attempt.subject} - ${attempt.topic}`;
      weakTopicCount[key] = (weakTopicCount[key] || 0) + 1;
    });

  const dueTopics = Object.entries(state.notes)
    .flatMap(([subject, topics]) => topics.map((topic) => ({ subject, ...topic })))
    .filter((topic) => overdueDays(topic.srDue || todayKey()) >= 0)
    .sort((a, b) => overdueDays(b.srDue || todayKey()) - overdueDays(a.srDue || todayKey()));

  const unresolvedErrors = state.errorLog
    .filter((entry) => !entry.resolved && overdueDays(entry.retestDate || todayKey()) >= 0)
    .sort((a, b) => overdueDays(b.retestDate || todayKey()) - overdueDays(a.retestDate || todayKey()));

  const weakestSubjects = Object.entries(avg)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2)
    .map(([subject]) => subject);

  const goalGaps = Object.entries(avg)
    .map(([subject, pct]) => ({ subject, gap: Math.max(0, Number(state.goals[subject] ?? 90) - pct) }))
    .filter((item) => item.gap > 0)
    .sort((a, b) => b.gap - a.gap);

  const items = [];
  dueTopics.slice(0, 3).forEach((item) => {
    items.push({
      subject: item.subject,
      focus: item.topic,
      minutes: 25,
      reason: `Due now (${item.confidence ?? 2}/5 confidence)`,
      score: 120 + overdueDays(item.srDue || todayKey()) + (5 - clampConfidence(item.confidence ?? 2)) * 12,
    });
  });

  unresolvedErrors.slice(0, 3).forEach((entry) => {
    items.push({
      subject: entry.subject,
      focus: entry.topic,
      minutes: 20,
      reason: `Retest error log item (${entry.mistakeType})`,
      score: 140 + overdueDays(entry.retestDate || todayKey()) * 2,
    });
  });

  weakestSubjects.forEach((subject) => {
    const weakTopic = Object.entries(weakTopicCount).find(([topic]) => topic.startsWith(`${subject} -`));
    items.push({
      subject,
      focus: weakTopic ? weakTopic[0].replace(`${subject} - `, "") : (SUBJECTS[subject][0] || "Core Revision"),
      minutes: 30,
      reason: `Weakest subject trend (${avg[subject] || 0}%)`,
      score: 110 + (100 - (avg[subject] || 0)),
    });
  });

  goalGaps.slice(0, 2).forEach((item) => {
    items.push({
      subject: item.subject,
      focus: `Target gap +${item.gap}%`,
      minutes: 30,
      reason: `Goal gap still open`,
      score: 100 + item.gap,
    });
  });

  const fallbackSubject = Object.keys(SUBJECTS)[0];
  while (items.length < limit) {
    items.push({
      subject: fallbackSubject,
      focus: "Mixed review",
      minutes: 20,
      reason: `Fill remaining study block`,
      score: 10,
    });
  }

  return items.sort((a, b) => b.score - a.score).slice(0, limit).map((item, index) => ({
    ...item,
    index: index + 1,
    plannedMinutes: Math.max(15, Math.round((hours * 60) / limit)),
  }));
}

function buildMistakeDrillQueue() {
  const weakAttempts = state.quizAttempts
    .filter((attempt) => attempt.percent < 60)
    .slice(-12)
    .reverse();

  const drillItems = [];

  const createDrillPrompts = (subject, topic, sourceQuestion, noteItem, reason) => {
    const coreQuestion = sourceQuestion?.question || `${subject} - ${topic} review`;
    const memoPoints = Array.isArray(sourceQuestion?.memoPoints) ? sourceQuestion.memoPoints : [];
    const keywords = Array.isArray(sourceQuestion?.keywords) ? sourceQuestion.keywords : [];
    const noteSummary = String(noteItem?.content || "")
      .split("\n")
      .map((line) => line.replace(/^[-*•\d.\s]+/, "").trim())
      .filter(Boolean)
      .slice(0, 2);

    const prompts = [coreQuestion];
    if (memoPoints.length) {
      prompts.push(`Name the main marking points: ${memoPoints.slice(0, 3).join(", ")}.`);
    } else if (keywords.length) {
      prompts.push(`Use these key ideas in your explanation: ${keywords.slice(0, 3).join(", ")}.`);
    } else {
      prompts.push(`Explain the topic in your own words and include one example.`);
    }

    if (noteSummary.length) {
      prompts.push(`From your notes, recall: ${noteSummary[0]}.`);
    } else {
      prompts.push(`Finish with one quick self-check: what would a marker expect here?`);
    }

    return prompts.slice(0, 3);
  };

  const createDrillItem = ({ subject, topic, reason, source, sourceQuestion, noteItem, id, modelAnswer }) => ({
    id,
    subject,
    topic,
    reason,
    source,
    sourceQuestion,
    prompts: createDrillPrompts(subject, topic, sourceQuestion, noteItem, reason),
    answer: modelAnswer || sourceQuestion?.answer || noteItem?.content || "Review the topic notes and retry.",
    keywords: Array.isArray(sourceQuestion?.keywords) ? sourceQuestion.keywords : [],
  });

  const pickTopicQuestion = (subject, topic) => {
    const paperQuestions = Object.entries(PAST_PAPERS[subject] || {})
      .sort(([yearA], [yearB]) => Number(yearB) - Number(yearA))
      .flatMap(([, paper]) => paper.questions || [])
      .filter((question) => question.topic === topic);
    if (paperQuestions.length) return paperQuestions[0];

    const quizQuestion = QUIZ_BANK.find((question) => question.subject === subject && question.topic === topic);
    return quizQuestion || null;
  };

  state.errorLog
    .filter((entry) => !entry.resolved)
    .slice(0, 8)
    .forEach((entry) => {
      const noteItem = findNoteItem(entry.subject, entry.topic);
      const sourceQuestion = pickTopicQuestion(entry.subject, entry.topic) || {
        question: entry.question,
        answer: entry.expectedAnswer,
        keywords: tokenizeText(entry.expectedAnswer),
      };
      drillItems.push({
        ...createDrillItem({
          subject: entry.subject,
          topic: entry.topic,
          reason: `Mistake log: ${entry.mistakeType}`,
          source: "error-log",
          sourceQuestion,
          noteItem,
          id: entry.id,
          modelAnswer: entry.expectedAnswer,
        }),
      });
    });

  weakAttempts.slice(0, 6).forEach((attempt) => {
    const noteItem = findNoteItem(attempt.subject, attempt.topic);
    const sourceQuestion = pickTopicQuestion(attempt.subject, attempt.topic) || {
      question: `${attempt.subject} - ${attempt.topic} weak-topic drill`,
      answer: `Your last score was ${attempt.percent}%. Rebuild the core idea and retry a mixed question set.`,
      keywords: tokenizeText(`${attempt.subject} ${attempt.topic}`),
    };
    drillItems.push({
      ...createDrillItem({
        subject: attempt.subject,
        topic: attempt.topic,
        reason: `Low quiz result (${attempt.percent}%)`,
        source: "quiz-attempt",
        sourceQuestion,
        noteItem,
        id: `${attempt.date}-${attempt.subject}-${attempt.topic}`,
        modelAnswer: `Recent score: ${attempt.percent}%. Revisit the topic notes and redo one mixed question set.`,
      }),
    });
  });

  mistakeDrillQueue = drillItems.slice(0, 10);
  return mistakeDrillQueue;
}

function renderMistakeDrillQueue() {
  el.drillList.innerHTML = "";
  const items = mistakeDrillQueue;
  el.drillSummary.textContent = items.length
    ? `${items.length} drill item(s) ready. Start with the most recent error or weakest score.`
    : "No drill items yet. Build the queue from your current weak points.";

  if (!items.length) {
    el.drillList.innerHTML = "<p class='small'>Use the build button to pull in unresolved errors and low-scoring quiz topics.</p>";
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "drill-card";
    const noteItem = findNoteItem(item.subject, item.topic);
    const dueText = noteItem?.srDue || todayKey();
    const promptsHtml = item.prompts.map((prompt, index) => `<li>${index + 1}. ${prompt}</li>`).join("");
    card.innerHTML = `
      <strong>${item.subject} - ${item.topic}</strong>
      <p class='small'>${item.reason}</p>
      <ol class='drill-prompts'>${promptsHtml}</ol>
      <label class='small'>Your consolidated answer
        <textarea rows='4' data-drill-answer='${item.id}' placeholder='Answer the mini set in one response...'></textarea>
      </label>
      <p class='small'>Model help: ${item.answer}</p>
      <p class='small'>Next review due: ${dueText}</p>
      <p class='small drill-feedback' data-drill-feedback='${item.id}'></p>
    `;

    const controls = document.createElement("div");
    controls.className = "inline-form";
    const checkBtn = document.createElement("button");
    checkBtn.textContent = "Check drill";
    checkBtn.addEventListener("click", () => {
      const response = card.querySelector(`textarea[data-drill-answer='${item.id}']`)?.value.trim() || "";
      const feedback = card.querySelector(`p[data-drill-feedback='${item.id}']`);
      const drillQuestion = {
        type: "long",
        answer: item.answer,
        keywords: item.keywords,
      };
      const ratio = answerMatchRatio(drillQuestion, response);
      const percent = Math.round(ratio * 100);
      const linkedNote = findNoteItem(item.subject, item.topic);
      const feedbackText = percent >= 70
        ? `Good attempt (${percent}%). This drill can be marked complete.`
        : `Not ready yet (${percent}%). Add more of the model answer and try again.`;
      if (feedback) feedback.textContent = feedbackText;
      if (percent >= 70) {
        if (linkedNote) {
          scheduleTopicReview(linkedNote, 4, true);
        }
        const linkedError = state.errorLog.find((entry) => entry.id === item.id);
        if (linkedError) linkedError.resolved = true;
        mistakeDrillQueue = mistakeDrillQueue.filter((drillItem) => drillItem.id !== item.id);
        saveAll();
        renderMistakeDrillQueue();
        renderSpacedDueList();
        renderErrorLog();
        renderProgress();
        return;
      }

      if (linkedNote) {
        scheduleTopicReview(linkedNote, 2, false);
      }
      saveAll();
      renderSpacedDueList();
      renderProgress();
    });
    const doneBtn = document.createElement("button");
    doneBtn.className = "ghost";
    doneBtn.textContent = "I fixed this";
    doneBtn.addEventListener("click", () => {
      const linkedNote = findNoteItem(item.subject, item.topic);
      if (linkedNote) {
        scheduleTopicReview(linkedNote, 4, true);
      }
      const linkedError = state.errorLog.find((entry) => entry.id === item.id);
      if (linkedError) linkedError.resolved = true;
      mistakeDrillQueue = mistakeDrillQueue.filter((drillItem) => drillItem.id !== item.id);
      saveAll();
      renderMistakeDrillQueue();
      renderSpacedDueList();
      renderErrorLog();
      renderProgress();
    });
    const retryBtn = document.createElement("button");
    retryBtn.className = "ghost";
    retryBtn.textContent = "Schedule retry";
    retryBtn.addEventListener("click", () => {
      const linkedNote = findNoteItem(item.subject, item.topic);
      if (linkedNote) {
        scheduleTopicReview(linkedNote, 1, false);
      }
      saveAll();
      renderMistakeDrillQueue();
      renderSpacedDueList();
      renderProgress();
    });
    controls.append(checkBtn, doneBtn, retryBtn);
    card.appendChild(controls);
    el.drillList.appendChild(card);
  });
}

function reviewTopicWithSpacedRepetition(noteItem, quality) {
  scheduleTopicReview(noteItem, quality, quality >= 3);
}

function confidenceAveragesBySubject() {
  return Object.fromEntries(
    Object.entries(state.notes).map(([subject, topics]) => {
      if (!topics.length) return [subject, 0];
      const sum = topics.reduce((acc, item) => acc + clampConfidence(item.confidence ?? 0), 0);
      return [subject, Number((sum / topics.length).toFixed(2))];
    })
  );
}

function overdueDays(isoDate) {
  const now = new Date(todayKey());
  const due = new Date(isoDate || todayKey());
  return Math.floor((now - due) / 86400000);
}

function defaultDailyTargetForSubject(subject) {
  return {
    subject,
    minutes: 60,
    questions: 12,
    accuracy: 100,
  };
}

function ensureDailyTargetDefaults() {
  Object.keys(SUBJECTS).forEach((subject) => {
    if (!state.dailyTargets[subject]) {
      state.dailyTargets[subject] = defaultDailyTargetForSubject(subject);
      return;
    }
    state.dailyTargets[subject].minutes = Number(state.dailyTargets[subject].minutes ?? 60);
    state.dailyTargets[subject].questions = Number(state.dailyTargets[subject].questions ?? 12);
    state.dailyTargets[subject].accuracy = Number(state.dailyTargets[subject].accuracy ?? 100);
  });
}

function ensureTodayProgress() {
  const key = todayKey();
  if (!state.dailyProgress[key]) state.dailyProgress[key] = {};
  Object.keys(SUBJECTS).forEach((subject) => {
    if (!state.dailyProgress[key][subject]) {
      state.dailyProgress[key][subject] = { minutes: 0, questions: 0, correct: 0 };
    }
  });
}

function ensureNoteCoverage() {
  let added = 0;
  Object.entries(SUBJECTS).forEach(([subject, requiredTopics]) => {
    if (!Array.isArray(state.notes[subject])) state.notes[subject] = [];
    requiredTopics.forEach((topic) => {
      const exists = state.notes[subject].some((entry) => entry.topic.toLowerCase() === topic.toLowerCase());
      if (!exists) {
        state.notes[subject].push({
          topic,
          content: `${subject} - ${topic}\n- Core definitions\n- Worked examples\n- Common mistakes\n- Exam-style practice`,
          summary: `${subject} - ${topic}\n- Core definitions\n- Key exam focus points`,
          mastered: false,
          lastReviewed: "",
          confidence: 2,
          confidenceHistory: [],
          srInterval: 1,
          srEase: 2.5,
          srDue: todayKey(),
        });
        added += 1;
      }
    });
  });
  return added;
}

function ensureEnglishReadingResources() {
  const englishBooks = [
    { topic: "Drama", title: "Macbeth (Shakespeare)", link: "https://www.gutenberg.org/ebooks/1533" },
    { topic: "Drama", title: "Hamlet (Shakespeare)", link: "https://www.gutenberg.org/ebooks/1524" },
    { topic: "Novel", title: "Things Fall Apart (Achebe)", link: "https://en.wikipedia.org/wiki/Things_Fall_Apart" },
    { topic: "Novel", title: "Animal Farm (Orwell)", link: "https://en.wikipedia.org/wiki/Animal_Farm" },
    { topic: "Novel", title: "1984 (Orwell)", link: "https://en.wikipedia.org/wiki/Nineteen_Eighty-Four" },
    { topic: "South African Literature", title: "Cry, the Beloved Country (Paton)", link: "https://en.wikipedia.org/wiki/Cry,_the_Beloved_Country" },
    { topic: "Drama", title: "My Children! My Africa! (Fugard)", link: "https://en.wikipedia.org/wiki/My_Children!_My_Africa!" },
    { topic: "Novel", title: "To Kill a Mockingbird (Lee)", link: "https://en.wikipedia.org/wiki/To_Kill_a_Mockingbird" },
  ];

  englishBooks.forEach((book) => {
    const exists = state.resources.some(
      (resource) => resource.subject === "English HL" && resource.type === "Book" && resource.link === book.link
    );
    if (!exists) {
      state.resources.push({
        type: "Book",
        subject: "English HL",
        topic: book.topic,
        link: `${book.title} - ${book.link}`,
      });
    }
  });
}

function ensureStudyGuideNotes() {
  Object.entries(STUDY_GUIDE_LINKS).forEach(([subject, links]) => {
    if (!Array.isArray(state.notes[subject])) state.notes[subject] = [];
    const topicName = "Study Guides + Learning Links";
    const existing = state.notes[subject].find((entry) => entry.topic.toLowerCase() === topicName.toLowerCase());
    const content = [
      `${subject} online learning links`,
      ...links.map((item) => `- ${item.label}: ${item.url}`),
      "",
      "How to use these links:",
      "- Start with one full topic guide and summarize key rules.",
      "- Solve practice questions immediately after each guide.",
      "- Use past papers to test retention and timing.",
    ].join("\n");
    const summary = `${subject} quick links\n- Curated study guides\n- Practice and revision resources`;

    if (!existing) {
      state.notes[subject].push({
        topic: topicName,
        content,
        summary,
        mastered: false,
        lastReviewed: "",
        confidence: 2,
        confidenceHistory: [],
        srInterval: 1,
        srEase: 2.5,
        srDue: todayKey(),
      });
      return;
    }

    if (looksLegacyNoteContent(existing.content) || !existing.content.includes("online learning links")) {
      existing.content = content;
      existing.summary = summary;
    }
  });
}

function saveAll() {
  storage.set("study.notes", state.notes);
  storage.set("study.quizAttempts", state.quizAttempts);
  storage.set("study.studyLog", state.studyLog);
  storage.set("study.goals", state.goals);
  storage.set("study.reminders", state.reminders);
  storage.set("study.resources", state.resources);
  storage.set("study.errorLog", state.errorLog);
  storage.set("study.dailyTargets", state.dailyTargets);
  storage.set("study.dailyProgress", state.dailyProgress);
  storage.set("study.accountability", state.accountability);
}

function renderSubjects() {
  const subjects = Object.keys(SUBJECTS);
  el.subjectDropdown.innerHTML = subjects.map((subject) => `<option>${subject}</option>`).join("");
  el.subjectDropdown.value = activeSubject;
  if (el.selectedSubjectLabel) {
    el.selectedSubjectLabel.textContent = `Current subject dashboard: ${activeSubject}`;
  }
}

function renderSubjectStudyLinks() {
  if (!el.notesWebLinks) return;
  const links = STUDY_GUIDE_LINKS[activeSubject] || [];
  if (!links.length) {
    el.notesWebLinks.innerHTML = "";
    return;
  }

  el.notesWebLinks.innerHTML = `
    <article class='card tight'>
      <h4>Curated Study Guides (Online)</h4>
      <p class='small'>I cannot index the whole internet directly from this app, but these are high-value study links you can open instantly.</p>
      <ul>
        ${links.map((item) => `<li><a href='${item.url}' target='_blank' rel='noreferrer'>${item.label}</a></li>`).join("")}
      </ul>
    </article>
  `;
}

function renderNotes() {
  const query = el.noteSearch.value.trim().toLowerCase();
  const notes = state.notes[activeSubject] || [];
  const masteredCount = notes.filter((n) => n.mastered).length;
  const requiredTopics = SUBJECTS[activeSubject] || [];
  const requiredCovered = requiredTopics.filter((topic) =>
    notes.some((entry) => entry.topic.toLowerCase() === topic.toLowerCase())
  ).length;
  el.notesSubjectTitle.textContent = `${activeSubject} topics: ${notes.length}`;
  if (el.coverageText) {
    const pct = notes.length ? Math.round((masteredCount / notes.length) * 100) : 0;
    el.coverageText.textContent = `Coverage: ${masteredCount}/${notes.length} mastered (${pct}%) | Required topics available: ${requiredCovered}/${requiredTopics.length}`;
  }
  renderSubjectStudyLinks();

  const filtered = notes
    .map((n, idx) => ({ ...n, originalIndex: idx }))
    .filter((n) => `${n.topic} ${n.content}`.toLowerCase().includes(query));

  if (!filtered.length) {
    el.noteTopicTabs.innerHTML = "";
    el.notesContainer.innerHTML = "<p class='warn'>No notes found for this search.</p>";
    return;
  }

  if (!activeNoteTopic || !filtered.some((n) => n.topic === activeNoteTopic)) {
    activeNoteTopic = filtered[0].topic;
  }

  el.noteViewHint.textContent = `Reading mode: ${noteViewMode === "full" ? "Full Notes" : "Summary View"}`;
  el.noteViewFullBtn.classList.toggle("active", noteViewMode === "full");
  el.noteViewSummaryBtn.classList.toggle("active", noteViewMode === "summary");

  el.noteTopicTabs.innerHTML = filtered
    .map(
      (entry) =>
        `<button class='tab ${entry.topic === activeNoteTopic ? "active" : ""}' data-topic='${entry.topic}'>${entry.topic}</button>`
    )
    .join("");

  el.noteTopicTabs.querySelectorAll("button[data-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeNoteTopic = btn.dataset.topic;
      renderNotes();
    });
  });

  const entry = filtered.find((n) => n.topic === activeNoteTopic) || filtered[0];
  if (!entry) return;

  el.notesContainer.innerHTML = "";

  const card = document.createElement("article");
  card.className = "card";

  const meta = document.createElement("p");
  meta.className = "small";
  const dueText = entry.srDue || todayKey();
  const dueGap = overdueDays(dueText);
  const dueState = dueGap > 0 ? ` | Due ${dueGap} day(s) ago` : dueGap === 0 ? " | Due today" : "";
  meta.textContent = entry.lastReviewed ? `Last reviewed: ${entry.lastReviewed} | Next due: ${dueText}${dueState}` : `Last reviewed: not yet | Next due: ${dueText}${dueState}`;

  const area = document.createElement("textarea");
  area.rows = 18;
  const summaryText = entry.summary || summarizeContent(entry.content);
  area.value = noteViewMode === "summary" ? summaryText : entry.content;
  area.readOnly = true;

  const actions = document.createElement("div");
  actions.className = "inline-form";

  const copyBtn = document.createElement("button");
  copyBtn.className = "ghost";
  copyBtn.textContent = "Copy";
  copyBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(area.value);
    copyBtn.textContent = "Copied";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1000);
  });
  actions.append(copyBtn);

  card.append(meta, area, actions);
  el.notesContainer.append(card);
  renderEnglishTasks(entry.topic);
}

function populateQuizSelects() {
  const subjects = Object.keys(SUBJECTS);
  el.quizSubject.innerHTML = subjects.map((s) => `<option>${s}</option>`).join("");
  el.resSubject.innerHTML = subjects.map((s) => `<option>${s}</option>`).join("");
  el.quizSubject.value = activeSubject;
  refreshTopicAndYear();
}

function refreshTopicAndYear() {
  const subject = el.quizSubject.value;
  const quizTopics = QUIZ_BANK.filter((q) => q.subject === subject).map((q) => q.topic);
  const paperTopics = Object.values(PAST_PAPERS[subject] || {}).flatMap((paper) => paper.questions.map((q) => q.topic));
  const topics = [...new Set([...quizTopics, ...paperTopics])];

  const quizYears = QUIZ_BANK.filter((q) => q.subject === subject).map((q) => q.year);
  const paperYears = Object.keys(PAST_PAPERS[subject] || {});
  const years = [...new Set([...quizYears, ...paperYears])].sort().reverse();
  el.quizTopic.innerHTML = topics.map((t) => `<option>${t}</option>`).join("");
  el.quizYear.innerHTML = years.map((y) => `<option>${y}</option>`).join("");
  updateExamPackAvailability();
}

function selectedPastPaper() {
  const subject = el.quizSubject.value;
  const year = el.quizYear.value;
  return {
    subject,
    year,
    paper: PAST_PAPERS[subject]?.[year] || null,
  };
}

function updateExamPackAvailability() {
  const { subject, year, paper } = selectedPastPaper();
  if (!paper) {
    el.examPackStatus.textContent = `No full past-paper pack currently loaded for ${subject} ${year || ""}.`;
    return;
  }
  const markTotal = totalMarks(paper.questions);
  el.examPackStatus.textContent = `Exam pack ready: ${paper.title} (${paper.questions.length} questions, ${markTotal} marks).`;
}

function safeSlug(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function weakTopicFocusForSubject(subject) {
  const byTopic = {};
  state.quizAttempts
    .filter((attempt) => attempt.subject === subject && attempt.percent < 60)
    .forEach((attempt) => {
      const key = attempt.topic || "General";
      byTopic[key] = (byTopic[key] || 0) + 1;
    });
  return Object.entries(byTopic)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([topic, count]) => `${topic} (${count} low score${count > 1 ? "s" : ""})`);
}

function buildExamPackPdfDoc(subject, year, paper) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  let y = 14;
  const addLine = (text = "", indent = 0) => {
    if (y > 280) {
      doc.addPage();
      y = 14;
    }
    const lines = doc.splitTextToSize(text, 190 - indent);
    lines.forEach((line) => {
      if (y > 280) {
        doc.addPage();
        y = 14;
      }
      doc.text(line, 10 + indent, y);
      y += 6;
    });
  };

  doc.setFontSize(14);
  addLine(`${paper.title} - Question Paper`);
  doc.setFontSize(10);
  addLine(`Subject: ${subject}`);
  addLine(`Year: ${year}`);
  addLine(`Total marks: ${totalMarks(paper.questions)}`);
  const weakFocus = weakTopicFocusForSubject(subject);
  if (weakFocus.length) {
    addLine("Weak-topic focus from your tracker:");
    weakFocus.forEach((line) => addLine(`- ${line}`, 4));
  }
  addLine("");

  paper.questions.forEach((question, index) => {
    addLine(`Q${index + 1} (${questionMaxMarks(question)} marks): ${question.question}`);
    if (question.type === "mcq" && Array.isArray(question.options)) {
      question.options.forEach((option, optionIndex) => {
        const marker = String.fromCharCode(65 + optionIndex);
        addLine(`${marker}. ${option}`, 4);
      });
    }
    addLine("");
  });

  doc.addPage();
  y = 14;
  doc.setFontSize(14);
  addLine(`${paper.title} - Printable Answer Sheet`);
  doc.setFontSize(10);
  addLine("Write final answers clearly. Show method where required.");
  addLine("");
  paper.questions.forEach((question, index) => {
    const linesNeeded = Math.max(4, Math.min(18, questionMaxMarks(question) * 2));
    addLine(`Q${index + 1}: ${question.question}`);
    for (let i = 0; i < linesNeeded; i += 1) {
      addLine("______________________________________________", 6);
    }
    addLine("");
  });

  doc.addPage();
  y = 14;
  doc.setFontSize(14);
  addLine(`${paper.title} - Memo`);
  doc.setFontSize(10);
  addLine("");
  paper.questions.forEach((question, index) => {
    addLine(`Q${index + 1}: ${question.answer}`);
    const memoPoints = Array.isArray(question.memoPoints) ? question.memoPoints : [];
    if (memoPoints.length) {
      addLine("Key memo points:", 4);
      memoPoints.forEach((point) => addLine(`- ${point}`, 8));
    }
    addLine("");
  });

  doc.addPage();
  y = 14;
  doc.setFontSize(14);
  addLine(`${paper.title} - Mark Scheme`);
  doc.setFontSize(10);
  addLine("");
  paper.questions.forEach((question, index) => {
    addLine(`Q${index + 1} | Topic: ${question.topic} | Marks: ${questionMaxMarks(question)}`);
    const memoPoints = Array.isArray(question.memoPoints) ? question.memoPoints : [];
    if (memoPoints.length) {
      const perPoint = Math.max(1, Math.floor(questionMaxMarks(question) / memoPoints.length));
      memoPoints.forEach((point) => addLine(`- ${point} (${perPoint} mark${perPoint > 1 ? "s" : ""})`, 6));
    } else {
      addLine("- Award marks for correct method and accurate final response.", 6);
    }
    addLine("");
  });

  return doc;
}

function quizSetFromMode() {
  const mode = el.quizMode.value;
  const subject = el.quizSubject.value;

  if (mode === "topic") {
    const topic = el.quizTopic.value;
    return QUIZ_BANK.filter((q) => q.subject === subject && q.topic === topic);
  }

  if (mode === "past") {
    const year = el.quizYear.value;
    const paper = PAST_PAPERS[subject]?.[year];
    if (paper) {
      return paper.questions.map((q) => ({ ...q, source: "past-paper", paperTitle: paper.title }));
    }
    return QUIZ_BANK.filter((q) => q.subject === subject && q.year === year).map((q) => ({ ...q, source: "quiz-bank" }));
  }

  return QUIZ_BANK.filter((q) => q.subject === subject).map((q) => ({ ...q, source: "quiz-bank" }));
}

function questionMaxMarks(question) {
  return Number(question.marks || 1);
}

function totalMarks(questions) {
  return questions.reduce((sum, question) => sum + questionMaxMarks(question), 0);
}

function renderQuiz() {
  el.quizContainer.innerHTML = "";
  el.paperMeta.textContent = "";
  if (!quizQuestions.length) {
    el.quizContainer.innerHTML = "<p class='warn'>No questions found for this selection.</p>";
    return;
  }

  if (el.quizMode.value === "past") {
    const first = quizQuestions[0];
    const title = first?.paperTitle || `${el.quizSubject.value} ${el.quizYear.value} past set`;
    el.paperMeta.textContent = `${title} | Total marks: ${totalMarks(quizQuestions)}`;
  }

  quizQuestions.forEach((q, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.id = q.id;
    const memo = Array.isArray(q.memoPoints) && q.memoPoints.length ? ` | Memo focus: ${q.memoPoints.join(", ")}` : "";
    card.innerHTML = `<h4>Q${i + 1}. ${q.question}</h4><p class='small'>Type: ${q.type.toUpperCase()} | Marks: ${questionMaxMarks(q)}${memo}</p>`;

    const confidenceWrap = document.createElement("label");
    confidenceWrap.className = "quiz-confidence";
    confidenceWrap.innerHTML = `
      <span>Confidence before answering</span>
      <select data-confidence-qid='${q.id}'>
        <option value='1'>1 - Guessing</option>
        <option value='2' selected>2 - Unsure</option>
        <option value='3'>3 - Fair</option>
        <option value='4'>4 - Confident</option>
        <option value='5'>5 - Certain</option>
      </select>
    `;
    confidenceWrap.querySelector("select").addEventListener("change", () => {
      markQuestionInteraction(q.id);
      updatePacingStatus();
    });
    card.appendChild(confidenceWrap);

    if (q.type === "mcq") {
      q.options.forEach((opt, idx) => {
        const id = `${q.id}-${idx}`;
        const label = document.createElement("label");
        label.innerHTML = `<input type='radio' name='${q.id}' value='${opt}' id='${id}'> ${opt}`;
        label.querySelector("input").addEventListener("change", () => {
          markQuestionInteraction(q.id);
          updatePacingStatus();
        });
        card.appendChild(label);
      });
    } else {
      const answer = document.createElement("textarea");
      answer.rows = q.type === "long" ? 4 : 2;
      answer.placeholder = "Type your answer";
      answer.dataset.qid = q.id;
      answer.addEventListener("input", () => {
        markQuestionInteraction(q.id);
        updatePacingStatus();
      });
      card.appendChild(answer);
    }

    el.quizContainer.appendChild(card);
  });

  const submit = document.createElement("button");
  submit.textContent = "Submit Quiz";
  submit.addEventListener("click", gradeQuiz);
  el.quizContainer.appendChild(submit);
}

function exportSubjectExamPackPdf() {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    el.examPackStatus.textContent = "PDF library not loaded yet. Try again shortly.";
    return;
  }

  const { subject, year, paper } = selectedPastPaper();
  if (!paper) {
    el.examPackStatus.textContent = `No exam pack available for ${subject} ${year || ""}.`;
    return;
  }

  const doc = buildExamPackPdfDoc(subject, year, paper);
  const safeSubject = safeSlug(subject);
  doc.save(`exam-pack-${safeSubject}-${year}.pdf`);
  el.examPackStatus.textContent = `Exam pack PDF exported for ${subject} ${year}.`;
}

async function exportYearExamPacksZip() {
  if (!window.JSZip) {
    el.examPackStatus.textContent = "ZIP library not loaded yet. Try again shortly.";
    return;
  }
  if (!window.jspdf || !window.jspdf.jsPDF) {
    el.examPackStatus.textContent = "PDF library not loaded yet. Try again shortly.";
    return;
  }

  const year = el.quizYear.value;
  const subjectsWithPapers = Object.keys(PAST_PAPERS).filter((subject) => Boolean(PAST_PAPERS[subject]?.[year]));
  if (!subjectsWithPapers.length) {
    el.examPackStatus.textContent = `No subject exam packs found for year ${year}.`;
    return;
  }

  el.examPackStatus.textContent = `Building ZIP for ${subjectsWithPapers.length} subjects...`;
  const zip = new window.JSZip();
  subjectsWithPapers.forEach((subject) => {
    const paper = PAST_PAPERS[subject][year];
    const doc = buildExamPackPdfDoc(subject, year, paper);
    const blob = doc.output("blob");
    zip.file(`exam-pack-${safeSlug(subject)}-${year}.pdf`, blob);
  });

  const zipBlob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(zipBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `exam-packs-${year}.zip`;
  a.click();
  URL.revokeObjectURL(url);
  el.examPackStatus.textContent = `ZIP exported for year ${year} (${subjectsWithPapers.length} subjects).`;
}

function normalize(text) {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

function answerMatchRatio(question, userAnswer) {
  if (!userAnswer) return 0;
  if (question.type === "mcq") return normalize(userAnswer) === normalize(question.answer) ? 1 : 0;

  const model = normalize(question.answer);
  const user = normalize(userAnswer);
  if (model === user) return 1;

  const keywords = question.keywords || [];
  if (!keywords.length) return user.includes(model) ? 1 : 0;
  const hits = keywords.filter((k) => user.includes(k.toLowerCase())).length;
  return Math.min(1, hits / keywords.length);
}

function answerScore(question, userAnswer) {
  return answerMatchRatio(question, userAnswer) >= 0.5 ? 1 : 0;
}

function readUserAnswer(question) {
  if (question.type === "mcq") {
    const checked = document.querySelector(`input[name='${question.id}']:checked`);
    return checked?.value || "";
  }
  const area = document.querySelector(`textarea[data-qid='${question.id}']`);
  return area?.value || "";
}

function markQuestionInteraction(questionId) {
  if (!questionTiming[questionId]) {
    questionTiming[questionId] = {
      firstAt: Date.now(),
      lastAt: Date.now(),
      changes: 1,
    };
    return;
  }
  questionTiming[questionId].lastAt = Date.now();
  questionTiming[questionId].changes += 1;
}

function answeredCount() {
  return quizQuestions.filter((q) => Boolean(readUserAnswer(q))).length;
}

function updatePacingStatus() {
  if (el.quizMode.value !== "past") {
    el.pacingStatus.textContent = "";
    el.pacingStatus.className = "small";
    return;
  }

  const elapsedSec = Math.max(1, Math.floor((Date.now() - quizStartedAt) / 1000));
  const targetPerQuestionSec = 90;
  const shouldBeAnswered = Math.min(quizQuestions.length, Math.floor(elapsedSec / targetPerQuestionSec));
  const answered = answeredCount();
  const behind = answered < shouldBeAnswered;
  const avgSecPerAnswered = answered ? Math.round(elapsedSec / answered) : elapsedSec;

  el.pacingStatus.className = `small ${behind ? "warn" : "ok"}`;
  el.pacingStatus.textContent = `${behind ? "Pacing warning" : "Pacing on track"}: answered ${answered}/${quizQuestions.length}, average ${avgSecPerAnswered}s per answered question.`;
}

function createErrorLogEntry(question, topic, userAnswer) {
  const defaultRetest = addDaysISO(todayKey(), 3);
  state.errorLog.unshift({
    id: `${Date.now()}-${question.id}`,
    date: new Date().toISOString(),
    subject: question.subject,
    topic,
    questionId: question.id,
    question: question.question,
    userAnswer,
    expectedAnswer: question.answer,
    mistakeType: "Concept Gap",
    rootCause: "",
    correctedMethod: Array.isArray(question.memoPoints) && question.memoPoints.length
      ? question.memoPoints.join("; ")
      : question.answer,
    retestDate: defaultRetest,
    resolved: false,
  });
  state.errorLog = state.errorLog.slice(0, 200);
}

function gradeQuiz() {
  let score = 0;
  let earnedMarks = 0;
  const review = [];
  const perQuestionTiming = [];
  const markBreakdown = [];
  const calibrationRows = [];
  const topicBreakdown = {};

  quizQuestions.forEach((q) => {
    const user = readUserAnswer(q);
    const ratio = answerMatchRatio(q, user);
    const pts = ratio >= 0.5 ? 1 : 0;
    score += pts;
    const qMarks = questionMaxMarks(q);
    const qEarned = Math.round(qMarks * ratio);
    earnedMarks += qEarned;
    markBreakdown.push({
      question: q.question,
      earned: qEarned,
      total: qMarks,
      memoPoints: q.memoPoints || [],
    });
    topicBreakdown[q.topic] = topicBreakdown[q.topic] || { earned: 0, total: 0, time: 0, count: 0 };
    topicBreakdown[q.topic].earned += qEarned;
    topicBreakdown[q.topic].total += qMarks;
    topicBreakdown[q.topic].count += 1;
    const timing = questionTiming[q.id];
    const seconds = timing ? Math.max(5, Math.round((timing.lastAt - timing.firstAt) / 1000)) : 90;
    topicBreakdown[q.topic].time += seconds;
    perQuestionTiming.push({ question: q.question, seconds });
    const selfConfidence = Number(document.querySelector(`select[data-confidence-qid='${q.id}']`)?.value || 2);
    calibrationRows.push({
      question: q.question,
      confidence: selfConfidence,
      result: Math.round(ratio * 5),
    });
    const linkedNote = findNoteItem(q.subject, q.topic);
    scheduleTopicReview(linkedNote, Math.max(1, Math.round((ratio * 5 + selfConfidence) / 2)), ratio >= 0.5);
    if (!pts) {
      review.push(`<li><strong>${q.question}</strong><br>Memo answer: ${q.answer}${q.memoPoints?.length ? `<br>Key memo points: ${q.memoPoints.join(", ")}` : ""}</li>`);
      createErrorLogEntry(q, el.quizMode.value === "topic" ? el.quizTopic.value : el.quizMode.value, user);
    }
  });

  if (quizTimerId) {
    clearInterval(quizTimerId);
    quizTimerId = null;
  }
  if (pacingTickerId) {
    clearInterval(pacingTickerId);
    pacingTickerId = null;
  }

  const subject = el.quizSubject.value;
  const topic = el.quizMode.value === "topic" ? el.quizTopic.value : el.quizMode.value;
  const timeSpentMin = Math.max(1, Math.round((Date.now() - quizStartedAt) / 60000));
  const totalSeconds = Math.max(1, Math.round((Date.now() - quizStartedAt) / 1000));
  const avgSecondsPerQuestion = Math.round(totalSeconds / Math.max(1, quizQuestions.length));
  const paceTargetSeconds = quizQuestions.length * 90;
  const pacingBehind = el.quizMode.value === "past" ? totalSeconds > paceTargetSeconds : false;
  const overallMarks = totalMarks(quizQuestions);
  const percent = Math.round((earnedMarks / Math.max(1, overallMarks)) * 100);
  const topicAnalysis = Object.entries(topicBreakdown).map(([topic, data]) => {
    const pct = Math.round((data.earned / Math.max(1, data.total)) * 100);
    const avgTime = Math.round(data.time / Math.max(1, data.count));
    return { topic, pct, avgTime };
  });
  const calibrationSummary = calibrationRows.map((row) => {
    const gap = row.confidence - row.result;
    const label = gap >= 2 ? "Overconfident" : gap <= -2 ? "Underconfident" : "Well-calibrated";
    return `<li>${row.question.slice(0, 60)}... - ${label} (confidence ${row.confidence}/5 vs result ${row.result}/5)</li>`;
  });

  state.quizAttempts.push({
    subject,
    topic,
    score,
    total: quizQuestions.length,
    earnedMarks,
    totalMarks: overallMarks,
    percent,
    date: new Date().toISOString(),
    timeSpentMin,
    avgSecondsPerQuestion,
    pacingBehind,
    mode: el.quizMode.value,
    year: el.quizYear.value,
    paperTitle: quizQuestions[0]?.paperTitle || "",
  });

  ensureTodayProgress();
  const day = todayKey();
  state.dailyProgress[day][subject].questions += quizQuestions.length;
  state.dailyProgress[day][subject].correct += score;

  saveAll();

  el.quizResult.classList.remove("hidden");
  el.quizResult.innerHTML = `
    <p><strong>Score:</strong> ${score}/${quizQuestions.length} | <strong>Marks:</strong> ${earnedMarks}/${overallMarks} (${percent}%)</p>
    <p><strong>Instant feedback:</strong> ${percent >= 70 ? "Great work" : "Keep practicing"}</p>
    <p><strong>Pacing analytics:</strong> ${avgSecondsPerQuestion}s/question ${el.quizMode.value === "past" ? `(target 90s, ${pacingBehind ? "behind pace" : "on pace"})` : ""}</p>
    <p><strong>Memo-style mark breakdown:</strong></p>
    <ul>${markBreakdown.map((x) => `<li>${x.question.slice(0, 70)}... - ${x.earned}/${x.total}${x.memoPoints.length ? ` | key: ${x.memoPoints.join(", ")}` : ""}</li>`).join("")}</ul>
    <p><strong>Topic breakdown:</strong></p>
    <ul>${topicAnalysis.map((x) => `<li>${x.topic} - ${x.pct}% | avg time ${x.avgTime}s</li>`).join("")}</ul>
    <p><strong>Confidence calibration:</strong></p>
    <ul>${calibrationSummary.join("")}</ul>
    <p><strong>Correct answers:</strong></p>
    <ul>${review.length ? review.join("") : "<li>All correct.</li>"}</ul>
    <p><strong>Time per question (approx):</strong></p>
    <ul>${perQuestionTiming.map((x) => `<li>${x.question.slice(0, 70)}... - ${x.seconds}s</li>`).join("")}</ul>
  `;
  el.retryQuizBtn.classList.remove("hidden");
  updatePacingStatus();
  renderProgress();
  renderDailyTargets();
  checkDailyTargetsAndNotify(false);
  renderErrorLog();
  renderGoalsFeedback();
}

function startQuiz() {
  quizQuestions = quizSetFromMode();
  questionTiming = {};
  el.quizResult.classList.add("hidden");
  el.retryQuizBtn.classList.add("hidden");
  quizStartedAt = Date.now();
  renderQuiz();
  updatePacingStatus();
  if (pacingTickerId) clearInterval(pacingTickerId);
  if (el.quizMode.value === "past") {
    pacingTickerId = setInterval(updatePacingStatus, 1000);
  }
  startTimerIfNeeded();
}

function startTimerIfNeeded() {
  if (quizTimerId) clearInterval(quizTimerId);

  if (el.quizMode.value !== "exam") {
    el.quizTimer.textContent = "";
    return;
  }

  remainingSeconds = 45 * 60;
  el.quizTimer.textContent = formatTime(remainingSeconds);
  quizTimerId = setInterval(() => {
    remainingSeconds -= 1;
    el.quizTimer.textContent = `Time left: ${formatTime(remainingSeconds)}`;
    if (remainingSeconds <= 0) {
      clearInterval(quizTimerId);
      quizTimerId = null;
      gradeQuiz();
    }
  }, 1000);
}

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function checkAnswer() {
  const promptText = el.checkerPrompt.value.trim();
  const answer = el.checkerAnswer.value.trim();
  const model = el.checkerModel.value.trim();

  if (!answer || !model) {
    el.checkerOutput.innerHTML = "<p class='warn'>Enter your answer and a model answer first.</p>";
    return;
  }

  const modelPoints = extractAnswerPoints(model);
  const answerPoints = extractAnswerPoints(answer);
  const modelKeywords = [...new Set(tokenizeText(model))];
  const promptKeywords = [...new Set(tokenizeText(promptText))];

  const answerLower = normalizeText(answer);
  const presentKeywords = modelKeywords.filter((keyword) => answerLower.includes(keyword));
  const missingKeywords = modelKeywords.filter((keyword) => !answerLower.includes(keyword)).slice(0, 10);
  const promptAligned = promptKeywords.length ? promptKeywords.filter((keyword) => answerLower.includes(keyword)).length : 0;

  const pointCoverage = modelPoints.map((point) => {
    const pointTokens = tokenizeText(point);
    const matchedTokens = pointTokens.filter((token) => answerLower.includes(token));
    const overlap = pointTokens.length ? matchedTokens.length / pointTokens.length : 0;
    return {
      point,
      overlap,
      covered: overlap >= 0.5 || answerLower.includes(normalizeText(point)),
    };
  });
  const coveredPoints = pointCoverage.filter((item) => item.covered);
  const missingPoints = pointCoverage.filter((item) => !item.covered);

  const keywordScore = modelKeywords.length ? Math.round((presentKeywords.length / modelKeywords.length) * 100) : 100;
  const promptScore = promptKeywords.length ? Math.round((promptAligned / promptKeywords.length) * 100) : 100;
  const structureScore = modelPoints.length ? Math.round((coveredPoints.length / modelPoints.length) * 100) : 100;
  const lengthScore = answer.split(/\s+/).filter(Boolean).length >= Math.max(25, modelPoints.length * 8) ? 100 : 60;
  const overall = Math.round((keywordScore * 0.45) + (promptScore * 0.2) + (structureScore * 0.25) + (lengthScore * 0.1));
  const band = overall >= 80 ? "Strong" : overall >= 60 ? "Fair" : "Needs improvement";
  const isClose = overall >= 70;
  const rubricType = el.rubricType.value;
  const answerLength = answer.split(/\s+/).filter(Boolean).length;
  const directSuggestion = missingPoints.length
    ? `Add ${Math.min(3, missingPoints.length)} missing marking points and explain each with one clear sentence.`
    : "Your answer covers the main marking points. Tighten the phrasing and keep the explanation precise.";

  let rubricHtml = "";
  if (rubricType !== "none") {
    const criteria = RUBRICS[rubricType] || [];
    const marks = criteria.map((criterion) => {
      const hits = criterion.keywords.filter((k) => answerLower.includes(k.toLowerCase())).length;
      const ratio = hits / Math.max(1, criterion.keywords.length);
      const points = ratio >= 0.7 ? 5 : ratio >= 0.4 ? 3 : ratio > 0 ? 2 : 0;
      return { name: criterion.name, points };
    });

    const rubricTotal = marks.reduce((sum, m) => sum + m.points, 0);
    const rubricMax = criteria.length * 5;
    const rubricPct = rubricMax ? Math.round((rubricTotal / rubricMax) * 100) : 0;

    rubricHtml = `
      <p><strong>Rubric score:</strong> ${rubricTotal}/${rubricMax} (${rubricPct}%)</p>
      <ul>${marks.map((m) => `<li>${m.name}: ${m.points}/5</li>`).join("")}</ul>
    `;
  }

  el.checkerOutput.innerHTML = `
    <article class='card'>
      <h4 class='${isClose ? "correct" : "warn"}'>${band} (${overall}%)</h4>
      <p><strong>Estimated coverage:</strong> ${coveredPoints.length}/${Math.max(1, modelPoints.length)} marking points</p>
      <p><strong>Structure score:</strong> ${structureScore}%</p>
      <p><strong>Answer length:</strong> ${answerLength} words</p>
      <p><strong>Model answer:</strong> ${model}</p>
      <p><strong>Key points included:</strong> ${presentKeywords.length ? presentKeywords.slice(0, 8).join(", ") : "None detected"}</p>
      <p><strong>Key points missed:</strong> ${missingKeywords.length ? missingKeywords.join(", ") : "None"}</p>
      <p><strong>Marking points included:</strong> ${coveredPoints.length ? coveredPoints.map((item) => item.point).join("; ") : "None detected"}</p>
      <p><strong>Marking points missed:</strong> ${missingPoints.length ? missingPoints.map((item) => item.point).join("; ") : "None"}</p>
      <p><strong>Prompt alignment:</strong> ${promptScore}%</p>
      <p><strong>Suggestion:</strong> ${directSuggestion}</p>
      ${rubricHtml}
    </article>
  `;
}

function averagesBySubject() {
  const map = {};
  Object.keys(SUBJECTS).forEach((s) => (map[s] = []));
  state.quizAttempts.forEach((a) => map[a.subject]?.push(a.percent));

  return Object.fromEntries(
    Object.entries(map).map(([s, arr]) => [s, arr.length ? Math.round(arr.reduce((x, y) => x + y, 0) / arr.length) : 0])
  );
}

function renderProgress() {
  const avg = averagesBySubject();
  const confAvg = confidenceAveragesBySubject();
  const rows = Object.entries(avg);
  const sorted = [...rows].sort((a, b) => b[1] - a[1]);
  const best = sorted[0];
  const weak = [...sorted].reverse().find(([, pct]) => pct > 0) || sorted[sorted.length - 1];

  el.bestSubject.textContent = best ? `${best[0]} (${best[1]}%)` : "-";
  el.weakSubject.textContent = weak ? `${weak[0]} (${weak[1]}%)` : "-";
  el.quizCount.textContent = String(state.quizAttempts.length);

  el.progressGraph.innerHTML = rows
    .map(
      ([subject, pct]) => `
      <div>
        <strong>${subject}</strong> - ${pct}%
        <div class='progress-bar' style='width:${Math.max(3, pct)}%'></div>
      </div>
    `
    )
    .join("");

  el.confidenceGraph.innerHTML = Object.entries(confAvg)
    .map(([subject, conf]) => {
      const width = Math.max(4, Math.round((conf / 5) * 100));
      const trendData = (state.notes[subject] || [])
        .flatMap((topic) => topic.confidenceHistory || [])
        .slice(-6)
        .map((x) => x.value);
      const trend = trendData.length >= 2 ? trendData[trendData.length - 1] - trendData[0] : 0;
      const trendText = trend > 0 ? "rising" : trend < 0 ? "dropping" : "stable";
      return `
      <div>
        <strong>${subject}</strong> - ${conf}/5 (${trendText})
        <div class='progress-bar' style='width:${width}%'></div>
      </div>
    `;
    })
    .join("");

  if (el.forecastList) {
    el.forecastList.innerHTML = Object.keys(SUBJECTS)
      .map((subject) => {
        const forecast = forecastSubjectScore(subject);
        const status = forecast.gap <= 0 ? "ahead of target" : `${forecast.gap}% below target`;
        return `
          <article class='forecast-card'>
            <strong>${subject}</strong>
            <p class='small'>Projected score: ${forecast.projected}% | Target: ${forecast.target}% | ${status}</p>
            <p class='small'>Recent average: ${forecast.recentAvg}% | Overall average: ${forecast.overallAvg}% | Trend: ${forecast.trend >= 0 ? "+" : ""}${forecast.trend}% | Confidence: ${forecast.confidenceAvg}/5</p>
          </article>
        `;
      })
      .join("");
  }

  const weakTopicCount = {};
  state.quizAttempts
    .filter((a) => a.percent < 60)
    .forEach((a) => {
      const key = `${a.subject} - ${a.topic}`;
      weakTopicCount[key] = (weakTopicCount[key] || 0) + 1;
    });

  const weakList = Object.entries(weakTopicCount).sort((a, b) => b[1] - a[1]).slice(0, 6);
  el.weakTopics.innerHTML = weakList.length
    ? weakList.map(([topic, count]) => `<li>${topic} (${count} low score${count > 1 ? "s" : ""})</li>`).join("")
    : "<li>No weak topics yet. Keep going.</li>";

  if (el.nextActions) {
    const actions = [];
    if (weakList.length) actions.push(`Focus first on ${weakList[0][0]}.`);
    const goalsGaps = Object.entries(averagesBySubject())
      .map(([subject, pct]) => ({ subject, gap: (Number(state.goals[subject] ?? 90) - pct) }))
      .filter((x) => x.gap > 0)
      .sort((a, b) => b.gap - a.gap);
    if (goalsGaps.length) actions.push(`Your biggest target gap is ${goalsGaps[0].subject} (+${goalsGaps[0].gap}%).`);

    const stale = (state.notes[activeSubject] || []).find((n) => {
      if (!n.lastReviewed) return true;
      const days = (Date.now() - new Date(n.lastReviewed).getTime()) / 86400000;
      return days > 7;
    });
    if (stale) actions.push(`Review note topic "${stale.topic}" in ${activeSubject} today.`);

    const dueTopic = Object.entries(state.notes)
      .flatMap(([subject, topics]) => topics.map((t) => ({ subject, ...t })))
      .find((topic) => overdueDays(topic.srDue || todayKey()) >= 0);
    if (dueTopic) actions.push(`Spaced repetition due now: ${dueTopic.subject} - ${dueTopic.topic}.`);

    el.nextActions.innerHTML = actions.length
      ? actions.map((a) => `<li>${a}</li>`).join("")
      : "<li>Complete a mixed quiz and update 2 note topics today.</li>";
  }

  const mins = state.studyLog[todayKey()] || 0;
  el.studyTimeText.textContent = `Today: ${mins} min`;
}

function buildPlan() {
  const date = el.examDate.value;
  const hours = Number(el.hoursPerDay.value || 2);

  if (!date) {
    el.countdownText.textContent = "Select an exam date first.";
    return;
  }

  const days = Math.max(0, Math.ceil((new Date(date).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 86400000));
  el.countdownText.textContent = `${days} day(s) until exam.`;

  const daysToBuild = Math.min(14, Math.max(7, days || 7));
  const priorities = prioritizedStudyItems({ hours, limit: daysToBuild });
  const suggestion = priorities.map((item, index) => {
    const planDay = index + 1;
    return `<li>Day ${planDay}: <strong>${item.subject}</strong> - ${item.focus} for ${hours} hour(s). <span class='small'>${item.reason}</span></li>`;
  });

  const topPriority = priorities[0]?.subject;
  if (topPriority) {
    el.countdownText.textContent += ` Priority now: focus on ${topPriority}.`;
  }
  el.planList.innerHTML = suggestion.join("");
  renderBlueprint();
}

function renderBlueprint() {
  const lines = Object.entries(EXAM_BLUEPRINT)
    .flatMap(([subject, topics]) =>
      Object.entries(topics).map(([topic, data]) => ({
        subject,
        topic,
        impact: Math.round(data.weight * data.frequency * 100),
      }))
    )
    .sort((a, b) => b.impact - a.impact)
    .slice(0, 10)
    .map((item) => `<li>${item.subject} - ${item.topic}: priority score ${item.impact}</li>`);

  el.blueprintList.innerHTML = lines.length ? lines.join("") : "<li>No blueprint data available.</li>";
}

function renderGoals() {
  el.goalsGrid.innerHTML = "";
  Object.keys(SUBJECTS).forEach((subject) => {
    const wrap = document.createElement("label");
    wrap.textContent = `${subject} target (%)`;
    const input = document.createElement("input");
    input.type = "number";
    input.min = "1";
    input.max = "100";
    input.value = state.goals[subject] ?? 90;
    input.dataset.subject = subject;
    wrap.appendChild(input);
    el.goalsGrid.appendChild(wrap);
  });
}

function saveGoals() {
  document.querySelectorAll("#goalsGrid input").forEach((input) => {
    state.goals[input.dataset.subject] = Number(input.value || 0);
  });
  saveAll();
  renderGoalsFeedback();
}

function renderGoalsFeedback() {
  const avg = averagesBySubject();
  const feedback = Object.keys(SUBJECTS).map((subject) => {
    const target = Number(state.goals[subject] ?? 90);
    const current = avg[subject] || 0;
    const gap = target - current;
    return `<li>${subject}: current ${current}% vs target ${target}% ${gap > 0 ? `(need +${gap}%)` : "(on track)"}</li>`;
  });
  el.goalFeedback.innerHTML = feedback.join("");
}

function renderSpacedDueList() {
  const due = Object.entries(state.notes)
    .flatMap(([subject, topics]) =>
      topics.map((topic, index) => ({
        subject,
        index,
        topic: topic.topic,
        due: topic.srDue || todayKey(),
        confidence: clampConfidence(topic.confidence ?? 2),
      }))
    )
    .filter((item) => overdueDays(item.due) >= 0)
    .sort((a, b) => overdueDays(b.due) - overdueDays(a.due));

  el.spacedDueList.innerHTML = due.length
    ? due
        .slice(0, 20)
        .map((item) => {
          const daysLate = overdueDays(item.due);
          return `<li>${item.subject} - ${item.topic} | due ${item.due} ${daysLate > 0 ? `(late by ${daysLate} day(s))` : "(today)"} | confidence ${item.confidence}/5</li>`;
        })
        .join("")
    : "<li>No topics due today. Great spacing consistency.</li>";
}

function updateErrorLogField(id, field, value) {
  const item = state.errorLog.find((entry) => entry.id === id);
  if (!item) return;
  item[field] = value;
  saveAll();
}

function renderErrorLog() {
  const rows = state.errorLog.slice(0, 30);
  if (!rows.length) {
    el.errorLogList.innerHTML = "<p class='small'>No mistakes logged yet. Incorrect quiz answers will appear here automatically.</p>";
    return;
  }

  el.errorLogList.innerHTML = "";
  rows.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "card tight";
    card.innerHTML = `
      <p><strong>${entry.subject} - ${entry.topic}</strong></p>
      <p class='small'>${new Date(entry.date).toLocaleString()}</p>
      <p>${entry.question}</p>
      <div class='metric-row'>
        <label>Mistake type</label>
        <select data-id='${entry.id}' data-field='mistakeType'>
          <option ${entry.mistakeType === "Concept Gap" ? "selected" : ""}>Concept Gap</option>
          <option ${entry.mistakeType === "Misread Question" ? "selected" : ""}>Misread Question</option>
          <option ${entry.mistakeType === "Calculation Error" ? "selected" : ""}>Calculation Error</option>
          <option ${entry.mistakeType === "Time Pressure" ? "selected" : ""}>Time Pressure</option>
        </select>
      </div>
      <label>Root cause
        <textarea data-id='${entry.id}' data-field='rootCause' rows='2'>${entry.rootCause || ""}</textarea>
      </label>
      <label>Corrected method
        <textarea data-id='${entry.id}' data-field='correctedMethod' rows='2'>${entry.correctedMethod || ""}</textarea>
      </label>
      <div class='metric-row'>
        <label>Re-test date</label>
        <input type='date' data-id='${entry.id}' data-field='retestDate' value='${entry.retestDate || todayKey()}'>
      </div>
      <label class='small'><input type='checkbox' data-id='${entry.id}' data-field='resolved' ${entry.resolved ? "checked" : ""}> Mark resolved</label>
    `;
    el.errorLogList.appendChild(card);
  });

  el.errorLogList.querySelectorAll("select, textarea, input[type='date'], input[type='checkbox']").forEach((input) => {
    input.addEventListener("change", (event) => {
      const target = event.target;
      const id = target.dataset.id;
      const field = target.dataset.field;
      const value = target.type === "checkbox" ? target.checked : target.value;
      updateErrorLogField(id, field, value);
    });
  });
}

function isoWeekKey(date = new Date()) {
  const temp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((temp - yearStart) / 86400000) + 1) / 7);
  return `${temp.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function collectWeeklyAuditData() {
  const allTopics = Object.entries(state.notes).flatMap(([subject, topics]) =>
    topics.map((topic) => ({ subject, ...topic }))
  );

  const done = allTopics.filter((topic) => topic.mastered);
  const atRisk = allTopics
    .filter((topic) => {
      const lowConfidence = clampConfidence(topic.confidence ?? 2) <= 2;
      const dueNow = overdueDays(topic.srDue || todayKey()) >= 0;
      return lowConfidence || dueNow;
    })
    .sort((a, b) => overdueDays(b.srDue || todayKey()) - overdueDays(a.srDue || todayKey()));

  const unresolvedErrors = state.errorLog.filter((entry) => !entry.resolved && overdueDays(entry.retestDate || todayKey()) >= 0);
  const planSeed = atRisk.length ? atRisk : allTopics;
  const plan = [];
  for (let i = 0; i < 7; i += 1) {
    const item = planSeed[i % planSeed.length];
    plan.push(`Day ${i + 1}: ${item.subject} - ${item.topic} (${clampConfidence(item.confidence ?? 2)}/5 confidence)`);
  }

  return { done, atRisk, unresolvedErrors, plan };
}

function exportWeeklyAuditPdf(isAutomatic = false) {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    el.pdfStatus.textContent = "PDF library not loaded yet. Try again in a few seconds.";
    return false;
  }

  const data = latestAudit || collectWeeklyAuditData();
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  let y = 14;
  const addLine = (text = "") => {
    if (y > 280) {
      doc.addPage();
      y = 14;
    }
    doc.text(text, 12, y);
    y += 6;
  };

  doc.setFontSize(14);
  addLine(`Personal Study App - Weekly Audit (${isoWeekKey()})`);
  doc.setFontSize(10);
  addLine(`Generated: ${new Date().toLocaleString()}`);
  addLine(`Done topics: ${data.done.length}`);
  addLine(`At-risk topics: ${data.atRisk.length}`);
  addLine(`Unresolved due errors: ${data.unresolvedErrors.length}`);
  addLine("");
  addLine("Done Topics:");
  data.done.slice(0, 20).forEach((item) => addLine(`- ${item.subject} - ${item.topic}`));
  addLine("");
  addLine("At-Risk Topics:");
  data.atRisk.slice(0, 20).forEach((item) => addLine(`- ${item.subject} - ${item.topic} | due ${item.srDue || todayKey()} | conf ${clampConfidence(item.confidence ?? 2)}/5`));
  addLine("");
  addLine("Exact Next 7-Day Plan:");
  data.plan.forEach((line) => addLine(`- ${line}`));

  doc.save(`weekly-audit-${isoWeekKey()}.pdf`);
  el.pdfStatus.textContent = isAutomatic
    ? `Auto PDF exported for ${isoWeekKey()}.`
    : `PDF exported for ${isoWeekKey()}.`;
  return true;
}

function autoExportWeeklyPdfIfDue() {
  const key = "study.lastAuditPdfWeek";
  const current = isoWeekKey();
  const already = localStorage.getItem(key);
  if (already === current) {
    el.pdfStatus.textContent = `Weekly auto PDF already exported for ${current}.`;
    return;
  }

  const ok = exportWeeklyAuditPdf(true);
  if (ok) localStorage.setItem(key, current);
}

function generateWeeklyAudit() {
  const { done, atRisk, plan, unresolvedErrors } = collectWeeklyAuditData();
  latestAudit = { done, atRisk, plan, unresolvedErrors };
  el.auditSummary.textContent = `Done: ${done.length} topic(s), At-risk: ${atRisk.length} topic(s).`;
  el.auditDone.innerHTML = done.length
    ? done.slice(0, 20).map((item) => `<li>${item.subject} - ${item.topic}</li>`).join("")
    : "<li>No mastered topics yet.</li>";
  el.auditRisk.innerHTML = atRisk.length
    ? atRisk.slice(0, 20).map((item) => `<li>${item.subject} - ${item.topic} (due ${item.srDue || todayKey()}, confidence ${clampConfidence(item.confidence ?? 2)}/5)</li>`).join("")
    : "<li>No at-risk topics detected now.</li>";
  el.auditPlan.innerHTML = plan.map((line) => `<li>${line}</li>`).join("");
  if (unresolvedErrors.length) {
    el.auditRisk.innerHTML += unresolvedErrors.slice(0, 10).map((entry) => `<li>Re-test due: ${entry.subject} - ${entry.topic} (${entry.retestDate})</li>`).join("");
  }
}

function generateAdaptiveSessionTasks() {
  const studyMinutes = Math.max(60, Number(el.hoursPerDay.value || 2) * 60);
  const minPerTask = 25;
  const maxTasks = Math.max(3, Math.floor(studyMinutes / minPerTask));
  const trimmed = prioritizedStudyItems({ hours: studyMinutes / 60, limit: maxTasks });
  if (!trimmed.length) {
    el.sessionTaskList.innerHTML = "<li>25 min: Mixed quiz and confidence update on 2 topics.</li><li>20 min: Review one weak subject from dashboard.</li><li>15 min: Reflect and log study time.</li>";
    return;
  }

  el.sessionTaskList.innerHTML = trimmed.map((item, idx) => `<li>Task ${idx + 1}: ${item.plannedMinutes} min - ${item.subject} / ${item.focus}. ${item.reason}</li>`).join("");
}

function progressForDate(dateKey) {
  if (!state.dailyProgress[dateKey]) state.dailyProgress[dateKey] = {};
  Object.keys(SUBJECTS).forEach((subject) => {
    if (!state.dailyProgress[dateKey][subject]) {
      state.dailyProgress[dateKey][subject] = { minutes: 0, questions: 0, correct: 0 };
    }
  });
  return state.dailyProgress[dateKey];
}

function subjectCompletionStatus(subject, dateKey = todayKey()) {
  const target = state.dailyTargets[subject] || defaultDailyTargetForSubject(subject);
  const record = progressForDate(dateKey)[subject] || { minutes: 0, questions: 0, correct: 0 };
  const accuracy = record.questions > 0 ? Math.round((record.correct / record.questions) * 100) : 0;
  const complete =
    record.minutes >= target.minutes &&
    record.questions >= target.questions &&
    accuracy >= target.accuracy;
  return { target, record, accuracy, complete };
}

function incompleteSubjectsForDate(dateKey = todayKey()) {
  return Object.keys(SUBJECTS)
    .map((subject) => ({ subject, ...subjectCompletionStatus(subject, dateKey) }))
    .filter((entry) => !entry.complete);
}

function renderDailyTargets() {
  ensureDailyTargetDefaults();
  ensureTodayProgress();
  el.dailyTargetsGrid.innerHTML = "";
  const today = todayKey();

  Object.keys(SUBJECTS).forEach((subject) => {
    const { target, record, accuracy, complete } = subjectCompletionStatus(subject, today);
    const card = document.createElement("article");
    card.className = "target-card";
    card.innerHTML = `
      <h4>${subject} ${complete ? "- Complete" : "- Incomplete"}</h4>
      <div class='grid two'>
        <label>Target Minutes
          <input type='number' min='15' step='15' data-subject='${subject}' data-target='minutes' value='${target.minutes}'>
        </label>
        <label>Target Questions
          <input type='number' min='1' step='1' data-subject='${subject}' data-target='questions' value='${target.questions}'>
        </label>
      </div>
      <label>Target Accuracy (%)
        <input type='number' min='50' max='100' step='1' data-subject='${subject}' data-target='accuracy' value='${target.accuracy}'>
      </label>
      <p class='small'>Progress today: ${record.minutes}/${target.minutes} min, ${record.questions}/${target.questions} questions, ${accuracy}% accuracy.</p>
      <div class='inline-form'>
        <button class='ghost' data-action='add-minutes' data-subject='${subject}'>+30 min</button>
        <button class='ghost' data-action='reset-progress' data-subject='${subject}'>Reset Today</button>
      </div>
    `;
    el.dailyTargetsGrid.appendChild(card);
  });

  el.dailyTargetsGrid.querySelectorAll("button[data-action='add-minutes']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const subject = btn.dataset.subject;
      progressForDate(today)[subject].minutes += 30;
      saveAll();
      renderDailyTargets();
      checkDailyTargetsAndNotify(false);
    });
  });

  el.dailyTargetsGrid.querySelectorAll("button[data-action='reset-progress']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const subject = btn.dataset.subject;
      progressForDate(today)[subject] = { minutes: 0, questions: 0, correct: 0 };
      saveAll();
      renderDailyTargets();
      checkDailyTargetsAndNotify(false);
    });
  });
}

function saveDailyTargetsFromInputs() {
  document.querySelectorAll("#dailyTargetsGrid input[data-target]").forEach((input) => {
    const subject = input.dataset.subject;
    const targetKey = input.dataset.target;
    if (!state.dailyTargets[subject]) state.dailyTargets[subject] = defaultDailyTargetForSubject(subject);
    state.dailyTargets[subject][targetKey] = Number(input.value || 0);
  });
  saveAll();
  renderDailyTargets();
  checkDailyTargetsAndNotify(false);
}

function renderAccountabilityList() {
  const rows = state.accountability.slice(0, 20);
  el.accountabilityList.innerHTML = rows.length
    ? rows.map((row) => `<li>${row.date}: ${row.subject} incomplete -> ${row.workout}</li>`).join("")
    : "<li>No accountability tasks assigned yet.</li>";
}

function assignWorkout(subject, deficitScore) {
  const workouts = [
    { name: "Push-ups", base: 20, step: 5 },
    { name: "Squats", base: 30, step: 8 },
    { name: "Lunges", base: 20, step: 6 },
    { name: "Plank", base: 60, step: 20, unit: "seconds" },
    { name: "Pull-ups", base: 5, step: 2 },
  ];
  const pick = workouts[Math.floor(Math.random() * workouts.length)];
  const amount = pick.base + (pick.step * Math.max(1, deficitScore));
  const unit = pick.unit || "reps";
  return `${pick.name}: ${amount} ${unit}`;
}

function evaluateDayEndRepercussions() {
  const key = "study.lastDayAccountabilityCheck";
  const current = todayKey();
  const lastChecked = localStorage.getItem(key);
  if (!lastChecked) {
    localStorage.setItem(key, current);
    return;
  }
  if (lastChecked === current) return;

  let cursor = new Date(lastChecked);
  const end = new Date(current);
  while (cursor < end) {
    const dateKey = cursor.toISOString().slice(0, 10);
    const incomplete = incompleteSubjectsForDate(dateKey);
    incomplete.forEach((entry) => {
      const minuteGap = Math.max(0, entry.target.minutes - entry.record.minutes);
      const qGap = Math.max(0, entry.target.questions - entry.record.questions);
      const accGap = Math.max(0, entry.target.accuracy - entry.accuracy);
      const deficitScore = Math.max(1, Math.round((minuteGap / 30) + (qGap / 5) + (accGap / 15)));
      const workout = assignWorkout(entry.subject, deficitScore);
      state.accountability.unshift({
        date: dateKey,
        subject: entry.subject,
        workout,
      });
    });
    cursor.setDate(cursor.getDate() + 1);
  }

  state.accountability = state.accountability.slice(0, 120);
  localStorage.setItem(key, current);
  saveAll();
  renderAccountabilityList();
}

function sendNotification(title, body) {
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  new Notification(title, { body });
}

function checkDailyTargetsAndNotify(sendBrowserNotification = true) {
  const incomplete = incompleteSubjectsForDate(todayKey());
  if (!incomplete.length) {
    el.dailyStatus.textContent = "All daily targets complete. Excellent consistency.";
    return;
  }

  const summary = incomplete.map((item) => item.subject).slice(0, 4).join(", ");
  el.dailyStatus.textContent = `Incomplete daily targets: ${summary}. Keep going.`;
  if (sendBrowserNotification) {
    sendNotification("Study targets still incomplete", `Remaining subjects: ${summary}`);
  }
}

function enableTwoHourNotifications() {
  if (!("Notification" in window)) {
    el.dailyStatus.textContent = "Browser notifications are not supported on this device.";
    return;
  }

  Notification.requestPermission().then((permission) => {
    if (permission !== "granted") {
      el.dailyStatus.textContent = "Notifications were not enabled. You can still track targets in the app.";
      return;
    }

    if (reminderIntervalId) clearInterval(reminderIntervalId);
    reminderIntervalId = setInterval(() => {
      checkDailyTargetsAndNotify(true);
    }, 2 * 60 * 60 * 1000);
    checkDailyTargetsAndNotify(true);
    el.dailyStatus.textContent = "2-hour reminders are active while this app tab stays open.";
  });
}

function flashcards() {
  return QUIZ_BANK.map((q) => ({ front: `${q.subject} | ${q.topic}: ${q.question}`, back: q.answer }));
}

function showFlashcard() {
  const cards = flashcards();
  if (!cards.length) {
    el.flashcard.textContent = "No flashcards available.";
    return;
  }

  const card = cards[flashIndex % cards.length];
  el.flashcard.innerHTML = `<h4>${card.front}</h4><p class='muted'>Tap again for next card.</p><p><strong>Answer:</strong> ${card.back}</p>`;
  flashIndex += 1;
}

function quickQuiz() {
  const q = QUIZ_BANK[Math.floor(Math.random() * QUIZ_BANK.length)];
  const response = prompt(`${q.subject} - ${q.question}`);
  if (response === null) return;
  const score = answerScore(q, response);
  alert(score ? "Nice. Correct or close enough." : `Model answer: ${q.answer}`);
}

function saveReminder() {
  const text = el.reminderInput.value.trim();
  if (!text) return;
  state.reminders.unshift({ text, date: new Date().toISOString() });
  state.reminders = state.reminders.slice(0, 12);
  el.reminderInput.value = "";
  saveAll();
  renderReminders();
}

function renderReminders() {
  el.reminderList.innerHTML = state.reminders.length
    ? state.reminders.map((r) => `<li>${new Date(r.date).toLocaleDateString()} - ${r.text}</li>`).join("")
    : "<li>No reminders yet.</li>";
}

function addResource() {
  const item = {
    type: el.resType.value,
    subject: el.resSubject.value,
    topic: el.resTopic.value.trim() || "General",
    link: el.resLink.value.trim(),
  };
  if (!item.link) return;
  state.resources.unshift(item);
  state.resources = state.resources.slice(0, 40);
  el.resTopic.value = "";
  el.resLink.value = "";
  saveAll();
  renderResources();
}

function renderResources() {
  el.resourceList.innerHTML = state.resources.length
    ? state.resources
        .map(
          (r) =>
            `<li><strong>${r.type}</strong> | ${r.subject} | ${r.topic} - <a href='${r.link}' target='_blank' rel='noreferrer'>${r.link}</a></li>`
        )
        .join("")
    : "<li>No resources added yet.</li>";
}

function exportNotes() {
  const blob = new Blob([JSON.stringify(state.notes, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "study-notes-export.json";
  a.click();
  URL.revokeObjectURL(url);
}

function importNotes(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      state.notes = mergeNoteSets(cloneNotePack(), parsed);
      ensureNoteCoverage();
      ensureComprehensiveSubjectNotes();
      ensureStudyGuideNotes();
      saveAll();
      renderNotes();
      renderProgress();
      renderSpacedDueList();
      generateWeeklyAudit();
      alert("Notes imported successfully.");
    } catch {
      alert("Could not import notes file. Make sure it is valid JSON.");
    }
  };
  reader.readAsText(file);
}

function resetToFullNotePack() {
  const keepCustom = confirm("Restore full starter notes and keep your custom topics? Press OK to continue.");
  if (!keepCustom) return;
  state.notes = mergeNoteSets(cloneNotePack(), state.notes);
  ensureNoteCoverage();
  ensureComprehensiveSubjectNotes();
  ensureStudyGuideNotes();
  saveAll();
  renderNotes();
  renderSpacedDueList();
  generateWeeklyAudit();
}

function logStudyTime() {
  const mins = Number(prompt("How many minutes did you study?", "30") || 0);
  if (!mins || mins < 1) return;
  const key = todayKey();
  state.studyLog[key] = (state.studyLog[key] || 0) + mins;
  saveAll();
  renderProgress();
}

function setActivePanel(panelId) {
  el.tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === panelId);
  });
  el.panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === panelId);
  });
  if (el.sectionDropdown) {
    el.sectionDropdown.value = panelId;
  }
}

function wireTabs() {
  el.tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setActivePanel(tab.dataset.tab);
    });
  });
}

function wireEvents() {
  el.backToHomeBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });

  el.noteSearch.addEventListener("input", renderNotes);
  el.noteViewFullBtn.addEventListener("click", () => {
    noteViewMode = "full";
    renderNotes();
  });
  el.noteViewSummaryBtn.addEventListener("click", () => {
    noteViewMode = "summary";
    renderNotes();
  });
  el.generateEnglishTasksBtn.addEventListener("click", () => {
    englishTaskCards = buildEnglishTaskCards(activeNoteTopic || "Paper 1");
    renderEnglishTasks(activeNoteTopic || "Paper 1");
  });
  el.subjectDropdown.addEventListener("change", () => {
    activeSubject = el.subjectDropdown.value;
    activeNoteTopic = "";
    englishTaskCards = [];
    const query = `?subject=${encodeURIComponent(activeSubject)}`;
    window.history.replaceState({}, "", `${window.location.pathname}${query}`);
    renderSubjects();
    renderNotes();
    el.quizSubject.value = activeSubject;
    refreshTopicAndYear();
  });

  if (el.sectionDropdown) {
    el.sectionDropdown.addEventListener("change", () => {
      setActivePanel(el.sectionDropdown.value);
    });
  }

  el.quizMode.addEventListener("change", () => {
    const isTopic = el.quizMode.value === "topic";
    const isPast = el.quizMode.value === "past";
    el.topicWrap.classList.toggle("hidden", !isTopic);
    el.yearWrap.classList.toggle("hidden", !isPast);
    if (pacingTickerId) {
      clearInterval(pacingTickerId);
      pacingTickerId = null;
    }
    updatePacingStatus();
    updateExamPackAvailability();
  });

  el.quizSubject.addEventListener("change", refreshTopicAndYear);
  el.quizYear.addEventListener("change", updateExamPackAvailability);
  el.startQuizBtn.addEventListener("click", startQuiz);
  el.retryQuizBtn.addEventListener("click", startQuiz);
  el.exportExamPackBtn.addEventListener("click", exportSubjectExamPackPdf);
  el.exportYearZipBtn.addEventListener("click", () => {
    exportYearExamPacksZip().catch(() => {
      el.examPackStatus.textContent = "Could not build ZIP export. Please try again.";
    });
  });
  el.checkAnswerBtn.addEventListener("click", checkAnswer);
  el.buildPlanBtn.addEventListener("click", buildPlan);
  el.saveGoalsBtn.addEventListener("click", saveGoals);
  el.nextFlashcardBtn.addEventListener("click", showFlashcard);
  el.quickQuizBtn.addEventListener("click", quickQuiz);
  el.saveReminderBtn.addEventListener("click", saveReminder);
  el.addResourceBtn.addEventListener("click", addResource);
  el.logStudyBtn.addEventListener("click", logStudyTime);
  el.generateAuditBtn.addEventListener("click", generateWeeklyAudit);
  el.exportAuditPdfBtn.addEventListener("click", () => exportWeeklyAuditPdf(false));
  el.generateSessionBtn.addEventListener("click", generateAdaptiveSessionTasks);
  el.buildDrillBtn.addEventListener("click", () => {
    buildMistakeDrillQueue();
    renderMistakeDrillQueue();
  });
  el.clearDrillBtn.addEventListener("click", () => {
    mistakeDrillQueue = [];
    renderMistakeDrillQueue();
  });
  el.saveDailyTargetsBtn.addEventListener("click", saveDailyTargetsFromInputs);
  el.enableNotifyBtn.addEventListener("click", enableTwoHourNotifications);
}

function init() {
  ensureDailyTargetDefaults();
  ensureTodayProgress();
  ensureNoteCoverage();
  ensureComprehensiveSubjectNotes();
  ensureEnglishReadingResources();
  ensureStudyGuideNotes();
  evaluateDayEndRepercussions();
  wireTabs();
  wireEvents();
  renderSubjects();
  setActivePanel("notes");
  populateQuizSelects();
  updateExamPackAvailability();
  renderNotes();
  renderProgress();
  renderSpacedDueList();
  renderErrorLog();
  renderBlueprint();
  renderGoals();
  renderGoalsFeedback();
  renderReminders();
  renderResources();
  generateWeeklyAudit();
  generateAdaptiveSessionTasks();
  buildMistakeDrillQueue();
  renderMistakeDrillQueue();
  renderDailyTargets();
  renderAccountabilityList();
  checkDailyTargetsAndNotify(false);
  autoExportWeeklyPdfIfDue();
  showFlashcard();
  saveAll();
}

init();
