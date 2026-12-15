// agent-notes: { ctx: "Data adapter normalizing all 5 language curricula into unified W3Schools topic and chapter trees", deps: ["./index", "../python/curriculum"], state: active, last: "sato@2026-10-13" }
import { pythonCurriculum } from '../python/curriculum';
import {
  allLessons as jsLessons,
  cAllLessons,
  cppAllLessons,
  javaAllLessons,
  sqlAllLessons,
  typescriptAllLessons,
  rustAllLessons,
} from './index';
import { getCsExtensionLessons } from './csExtensions';
import { getMissingConceptLessons } from './missingConcepts';
import type { RegionalLanguage } from '../humorLanguages';
import { buildAllRegionalContent, type RegionalTopicContent } from './regionalExplanations';
import {
  buildSyntaxBlueprint,
  buildDeepConceptExplanation,
  buildCommonMistakes,
  buildStepByStepWalkthrough,
  buildMultipleWorkedExamples,
  enrichConceptExplanation,
  resolveRunnableLessonExample,
  shouldIncludeLessonInLearn,
  type SyntaxBlueprint,
  type CommonMistake,
  type WalkthroughStep,
} from './pedagogy';

export type SupportedTutorialLanguage =
  | 'python'
  | 'javascript'
  | 'c'
  | 'cpp'
  | 'java'
  | 'sql'
  | 'typescript'
  | 'rust';

export interface UnifiedTopic {
  id: string;
  numericId?: number;
  language: SupportedTutorialLanguage;
  chapter: string;
  tier: 'Beginner' | 'Intermediate' | 'Expert' | 'Interview';
  title: string;
  sticker: string;
  explanation: string;
  explanationTamil?: string;
  explanationTanglish?: string;
  extendedExplanation?: string;
  extendedExplanationTamil?: string;
  extendedExplanationTanglish?: string;
  regionalContent?: Record<Exclude<RegionalLanguage, 'tamil'>, RegionalTopicContent>;
  keyPoints?: string[];
  funnyLineGeneral?: string;
  funnyLineTamil?: string;
  exampleNote?: string;
  exampleNoteTamil?: string;
  exampleNoteTanglish?: string;
  exampleFunnyNote?: string;
  exampleFunnyNoteTamil?: string;
  exampleFunnyNoteTanglish?: string;
  codeExample: string;
  starterCode?: string;
  solutionCode?: string;
  hints?: [string, string, string] | string[];
  expectedErrorRoast?: string;
  expectedOutput: string;
  syntaxBlueprint?: SyntaxBlueprint;
  commonMistakes?: CommonMistake[];
  stepByStepWalkthrough?: WalkthroughStep[];
  examples?: Array<{ title?: string; explanation: string; code: string }>;
  miniQuiz?: {
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation?: string;
  };
  verificationChecks?: Array<{ type: string; pattern?: string; expectedMessage: string }>;
}

const JS_FUNNY_FALLBACKS: Record<string, string> = {
  'Time Complexity': 'Counting how many steps your code takes before your laptop fan turns into a helicopter.',
  'Space Complexity': 'Checking how much RAM your code hoards—like opening 47 Chrome tabs for one recipe.',
  'Two Pointers': 'Sending two friends from opposite ends of a mall to meet in the middle instead of walking twice.',
  'Sliding Window': 'Looking through a train window instead of rebuilding the whole train at every station.',
  'Hash Maps (Objects)': 'A VIP coat check: hand over a key, get your stuff instantly without searching the closet.',
  'Sets (Deduplication)': 'The club bouncer of data structures—duplicate guests get turned away at the door.',
  'Singly Linked Lists': 'A treasure hunt where every clue only tells you where the next clue is hiding.',
  'Fast & Slow Pointers (Tortoise & Hare)': 'If your fast friend laps you on the track, congrats—you just proved the array has a loop!',
  'Stacks (LIFO)': 'A stack of pancakes: try pulling the bottom one first and watch breakfast collapse.',
  'Queues (FIFO)': 'A coffee shop line—whoever ordered first gets served first, no cutting allowed.',
  'Intro to Recursion': 'A function that calls itself until it hits a base case—or crashes the party with a stack overflow.',
  'The Call Stack': 'Your brain remembering what you walked into the kitchen for while holding three other tasks.',
  'Classes & Instances': 'A class is the cookie cutter; instances are the actual cookies you get to eat.',
  "The Constructor & 'this'": 'The welcome desk that stamps each brand-new object with its own name badge.',
  'Inheritance (extends)': 'Getting your parents’ features for free—plus adding your own weird habits.',
  'Encapsulation (Private Fields)': 'Putting a "Staff Only" lock on internal data so nobody accidentally messes it up.',
  'Polymorphism (Overriding)': 'Same "speak()" button, totally different noise depending on whether you press Dog or Cat.',
  'Static Methods': 'A utility tool hanging on the class wall—you use it without building a whole object first.',
  'Error Handling (Try/Catch)': 'Putting a safety net under your code trapeze so one typo does not crash the whole circus.',
  'Sorting: Bubble Sort': 'Comparing neighbors over and over until the biggest numbers float up like soda bubbles.',
  'Sorting: Insertion Sort': 'Sorting playing cards in your hand one card at a time until your deck looks pro.',
  'String Manipulation: Anagrams': 'Checking if "listen" and "silent" are secretly wearing the same letters in a different outfit.',
  'String Manipulation: Palindromes': 'Words like "racecar" that look identical even if you read them upside down in a mirror.',
  'Matrix (2D Arrays) Traversal': 'Walking through a spreadsheet grid row by row without falling off the edge.',
  'Binary Trees': 'A family tree where every parent is allowed at most two kids—Left and Right.',
  'Binary Search Trees (BST)': 'Smaller values go left, bigger values go right—like an ultra-organized bookshelf.',
  'Depth First Search (DFS)': 'Exploring one maze tunnel all the way to the dead end before trying the next turn.',
  'Breadth First Search (BFS)': 'Checking every room on Floor 1 before even thinking about climbing to Floor 2.',
  'Graph Basics': 'Dots (nodes) connected by strings (edges)—basically social networks for data.',
  'Graph Traversal': 'Visiting every friend in a network while keeping a "visited" list so you do not loop forever.',
  'Memoization (Top-Down)': 'Writing sticky notes for expensive math answers so you never solve the same problem twice.',
  'Tabulation (Bottom-Up)': 'Filling out a neat cheat-sheet table from small answers up to the big boss answer.',
  'Merge Sort': 'Split the mess in half until tiny, sort the tiny pieces, then zip them back together.',
  'Quick Sort': 'Pick a pivot, shove smaller items left and bigger items right, and repeat like magic.',
};

function buildOriginalDeepDive(params: {
  langLabel: string;
  chapter: string;
  title: string;
  primary: string;
  extraNotes: string[];
}): string {
  const { langLabel, chapter, title, primary, extraNotes } = params;
  const cleanNotes = extraNotes
    .map((n) => n.trim())
    .filter((n) => n.length > 0 && n !== primary.trim());

  return cleanNotes.join('\n\n');
}

function buildActiveStarterCode(lang: SupportedTutorialLanguage, title: string, solutionCode: string): string {
  const comment = lang === 'python' ? '#' : lang === 'sql' ? '--' : '//';
  const lines = solutionCode.split('\n');
  if (lines.length <= 1) {
    return `${comment} TODO: Complete "${title}"\n${comment} Hint: Check the concept explanation and expected output.`;
  }
  const keepCount = Math.max(1, Math.min(2, Math.floor(lines.length / 2)));
  return [
    ...lines.slice(0, keepCount),
    `${comment} TODO: Complete the remaining logic for "${title}"`,
  ].join('\n');
}

function buildProgressiveHints(
  title: string,
  primary: string,
  expectedOutput: string,
  syntaxHint?: string,
): [string, string, string] {
  const conceptHint = primary
    ? `Concept: ${primary.split(/[.!?]/)[0].trim()}.`
    : `Concept: Review how "${title}" works step by step.`;
  const secondHint = syntaxHint
    ? `Syntax: ${syntaxHint}`
    : `Syntax: Check the required keywords and structure for "${title}".`;
  const nearSolutionHint = expectedOutput
    ? `Target Output: Make sure your code prints "${expectedOutput.split('\n')[0].trim()}".`
    : `Target Output: Verify your code runs cleanly without syntax or runtime errors.`;
  return [conceptHint, secondHint, nearSolutionHint];
}

function inferErrorRoastTag(lang: SupportedTutorialLanguage, title: string): string | undefined {
  const t = title.toLowerCase();
  if (t.includes('divide') || t.includes('division') || t.includes('exception') || t.includes('zero')) {
    return 'zero_division';
  }
  if (t.includes('type') || t.includes('cast')) {
    return 'type_mismatch';
  }
  if (t.includes('operator') || t.includes('comparison')) {
    return 'wrong_operator';
  }
  if (lang === 'c' || lang === 'cpp' || lang === 'java') {
    return 'missing_semicolon';
  }
  return undefined;
}

function buildExampleNote(langLabel: string, title: string, expectedOutput: string): string {
  const firstLine = expectedOutput
    ? expectedOutput.split('\n')[0].trim()
    : '';
  if (firstLine) {
    return `Walk through this ${langLabel} snippet for "${title}"—edit a value, hit Run, and watch how the output changes from "${firstLine}" in real time.`;
  }
  return `Experiment with this ${langLabel} snippet for "${title}"—tweak the values or add a print statement and run it live to see how it behaves.`;
}

function buildTamilExplanation(params: {
  langLabel: string;
  title: string;
  analogyTamil?: string;
  expectedOutput?: string;
}): string {
  const { langLabel, title, analogyTamil, expectedOutput } = params;
  const t = title.toLowerCase();

  let core = '';
  if (/(print|output|syntax|hello|cout|println)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது program-ன் வெளியீட்டை (output) திரையில் காட்டவும், code-ன் அடிப்படை அமைப்பை (structure) சரியாக எழுதவும் பயன்படுகிறது.`;
  } else if (/comment/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது code-க்குள் நமக்குப் புரியும் குறிப்புகளை (notes) எழுத உதவுகிறது. Compiler/Interpreter இதை run செய்யாது.`;
  } else if (/(variable|constant|define|final|type|cast|sizeof|limit|int|float|double|boolean|bool)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது தரவுகளை (data) memory-ல் பெயரிட்டு சேமிக்கவும், சரியான data type-ல் மாற்றவும் பயன்படுகிறது.`;
  } else if (/(operator|arithmetic|bitwise|precedence|ternary|math|increment|decrement|\+\+)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது எண்கள் மற்றும் மதிப்புகளை கணக்கிட, ஒப்பிட, அல்லது நிபந்தனைகளுக்கு ஏற்ப மாற்ற உதவும் முக்கிய கருவியாகும்.`;
  } else if (/(if|else|switch|condition|match)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது ஒரு நிபந்தனை (condition) உண்மையா பொய்யா எனச் சரிபார்த்து, அதற்கேற்ப code-ஐ இயக்கப் பயன்படுகிறது.`;
  } else if (/(while|do-while|do\.\.\.while|for|loop|break|continue|nested)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது ஒரே வேலையை மீண்டும் மீண்டும் செய்யவும் (loop), தேவையான இடத்தில் நிறுத்தவோ (break) அல்லது அடுத்த சுற்றுக்குத் தாவவோ (continue) பயன்படுகிறது.`;
  } else if (/(function|method|overload|parameter|return|recursion|closure|lambda|scope|arg|vararg)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது code-ஐ சிறு பகுதிகளாகப் பிரித்து மீண்டும் பயன்படுத்தவும், input கொடுத்து output பெறவும் உதவுகிறது.`;
  } else if (/(pointer|address|reference|malloc|calloc|realloc|memory|struct|union|enum|bit-field|raii|destructor|move)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது கணினியின் memory முகவரியை (address) நேரடியாகக் கையாளவும், data-வை வேகமாகவும் பாதுகாப்பாகவும் சேமிக்கவும் உதவுகிறது.`;
  } else if (/(array|list|tuple|set|dict|map|hash|string|regex|json|date|matrix|2d)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது பல மதிப்புகள் அல்லது எழுத்துக்களை (text/collections) ஒழுங்காகச் சேமித்து, தேடி, மாற்ற உதவுகிறது.`;
  } else if (/(class|object|oop|constructor|inheritance|interface|polymorphism|encapsulation|abstract|static|generic|mixin|dunder)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது Object-Oriented Programming (OOP) முறையில் code-ஐ சுத்தமாகவும், மீண்டும் பயன்படுத்தக்கூடியதாகவும் வடிவமைக்க உதவுகிறது.`;
  } else if (/(exception|try|catch|except|finally|throw|raise|error|assert|debug)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது program run ஆகும்போது வரும் பிழைகளை (errors) crash ஆகாமல் பாதுகாப்பாகக் கையாள உதவுகிறது.`;
  } else if (/(file|csv|fstream|ifstream|stream|async|await|promise|thread|event loop|generator)/.test(t)) {
    core = `${langLabel}-ல் "${title}" என்பது கோப்புகளைப் படிக்க/எழுத அல்லது பல வேலைகளைத் தடையின்றி (asynchronous/concurrent) இயக்கப் பயன்படுகிறது.`;
  } else {
    core = `${langLabel}-ல் "${title}" என்பது சுத்தமான, வேகமான மற்றும் பிழையில்லாத program எழுத உதவும் ஒரு முக்கியமான கருத்தாகும்.`;
  }

  const outNote = expectedOutput
    ? ` கீழே உள்ள example-ஐ run செய்தால் "${expectedOutput.split('\n')[0].trim()}" என்ற output வரும்.`
    : '';
  const analogy = analogyTamil ? `\n\nஎளிய ஒப்பீடு: ${analogyTamil}` : '';

  return `${core}${outNote}${analogy}`;
}

function buildTamilDeepDive(params: {
  langLabel: string;
  chapter: string;
  title: string;
  englishNote?: string;
}): string {
  const { langLabel, chapter, title, englishNote } = params;
  const base = `ஏன் இது முக்கியம் (${langLabel} — ${chapter}): "${title}" படிக்கும்போது syntax-ஐ மனப்பாடம் செய்யாமல், ஒவ்வொரு வரியும் memory-ல் என்ன மாற்றுகிறது அல்லது திரையில் என்ன அச்சிடுகிறது என்பதைக் கவனியுங்கள். கீழே உள்ள Live Compiler-ல் மதிப்புகளை மாற்றி run செய்து பாருங்கள் — தவறு வந்தால் Bugsy-ன் உதவிக்குறிப்பு உடனே வழிகாட்டும்!`;
  if (englishNote && englishNote.trim()) {
    return `${base}\n\nசுருக்கமான விளக்கம்: ${englishNote.trim()}`;
  }
  return base;
}

function buildTamilExampleNote(langLabel: string, title: string, expectedOutput: string): string {
  const firstLine = expectedOutput ? expectedOutput.split('\n')[0].trim() : '';
  if (firstLine) {
    return `இந்த ${langLabel} "${title}" example-ஐ run செய்து பாருங்கள் — மதிப்புகளை மாற்றினால் "${firstLine}" என்ற output எப்படி மாறுகிறது என்பதை நேரடியாகப் பார்க்கலாம்.`;
  }
  return `இந்த ${langLabel} "${title}" example-ல் உள்ள மதிப்புகளை மாற்றி Live Compiler-ல் run செய்து பாருங்கள்.`;
}

function buildTamilExampleFunnyNote(lang: SupportedTutorialLanguage, title: string): string {
  const tamilQuips: Record<SupportedTutorialLanguage, string> = {
    python: 'டிப்ஸ்: Python-ல் space/indentation ரொம்ப முக்கியம்—ஒரு space மாறினாலும் கோபப்படும்!',
    javascript: 'டிப்ஸ்: எங்கே தப்பு நடக்குதுன்னு தெரியலையா? console.log() போட்டு டார்ச் அடிச்சு பாருங்க!',
    c: 'டிப்ஸ்: C-ல் semicolon (;) மறந்தா compiler உடனே சண்டைக்கு வந்துடும்—கவனமா போடுங்க!',
    cpp: 'டிப்ஸ்: C++ ரொம்ப powerfull—சின்ன சின்ன மாற்றமா பண்ணி test பண்ணுங்க!',
    java: 'டிப்ஸ்: Java-ல் class பெயரும் curly braces {}-ம் சரியா இருந்தா code சூப்பரா ஓடும்!',
    sql: 'டிப்ஸ்: SQL-ல் UPDATE/DELETE போடும்போது WHERE clause மறக்காதீங்க—இல்லேன்னா மொத்த table-ம் மாறிடும்!',
    typescript: 'டிப்ஸ்: TypeScript-ல் type annotations சரியா போட்டா compile பண்ணும்போதே பிழை தெரிஞ்சுடும்!',
    rust: 'டிப்ஸ்: Rust-ல் variable மாற்றணும்னா let mut போட மறக்காதீங்க!',
  };
  return `"${title}" example-ஐ மாற்றி try பண்ணுங்க! ${tamilQuips[lang]}`;
}

function buildTanglishExplanation(params: {
  langLabel: string;
  title: string;
  analogyTamil?: string;
  expectedOutput?: string;
}): string {
  const { langLabel, title, analogyTamil, expectedOutput } = params;
  const t = title.toLowerCase();

  let core = '';
  if (/(print|output|syntax|hello|cout|println)/.test(t)) {
    core = `${langLabel}-la "${title}" na program-oda output-a screen-la kaattavum, code-oda basic structure-a correct-ah ezhudhavum use aagum.`;
  } else if (/comment/.test(t)) {
    core = `${langLabel}-la "${title}" na code-kulla namakku puriyira notes ezhudha use aagum. Compiler/Interpreter idha run pannadhu.`;
  } else if (/(variable|constant|define|final|type|cast|sizeof|limit|int|float|double|boolean|bool)/.test(t)) {
    core = `${langLabel}-la "${title}" na data-va memory-la oru name pottu store pannavum, correct-ana data type-la maathavum use aagum.`;
  } else if (/(operator|arithmetic|bitwise|precedence|ternary|math|increment|decrement|\+\+)/.test(t)) {
    core = `${langLabel}-la "${title}" na numbers and values-a calculate panna, compare panna, illa condition padi maatha use aagura mukkiyamana tool.`;
  } else if (/(if|else|switch|condition|match)/.test(t)) {
    core = `${langLabel}-la "${title}" na oru condition true-ah false-ah nu check panni, adhu padi code-a run panna use aagum.`;
  } else if (/(while|do-while|do\.\.\.while|for|loop|break|continue|nested)/.test(t)) {
    core = `${langLabel}-la "${title}" na orey velaiya thirumba thirumba panna (loop), thevaiyana edathula stop panna (break), illa next round-ku jump panna (continue) use aagum.`;
  } else if (/(function|method|overload|parameter|return|recursion|closure|lambda|scope|arg|vararg)/.test(t)) {
    core = `${langLabel}-la "${title}" na code-a chinna pieces-ah pirichu thirumba reuse pannavum, input kuduthu output edukavum help pannum.`;
  } else if (/(pointer|address|reference|malloc|calloc|realloc|memory|struct|union|enum|bit-field|raii|destructor|move)/.test(t)) {
    core = `${langLabel}-la "${title}" na computer memory address-a direct-ah handle pannavum, data-va fast-ah and safe-ah store pannavum use aagum.`;
  } else if (/(array|list|tuple|set|dict|map|hash|string|regex|json|date|matrix|2d)/.test(t)) {
    core = `${langLabel}-la "${title}" na neraya values illa text-a neat-ah store panni, search panni, update panna use aagum.`;
  } else if (/(class|object|oop|constructor|inheritance|interface|polymorphism|encapsulation|abstract|static|generic|mixin|dunder)/.test(t)) {
    core = `${langLabel}-la "${title}" na Object-Oriented Programming (OOP) style-la code-a clean-ah and reusable-ah design panna use aagum.`;
  } else if (/(exception|try|catch|except|finally|throw|raise|error|assert|debug)/.test(t)) {
    core = `${langLabel}-la "${title}" na program run aagumbodhu vara errors-a app crash aagama safe-ah handle panna use aagum.`;
  } else if (/(file|csv|fstream|ifstream|stream|async|await|promise|thread|event loop|generator)/.test(t)) {
    core = `${langLabel}-la "${title}" na files-a read/write panna illa pala tasks-a block aagama (async/concurrent) run panna use aagum.`;
  } else {
    core = `${langLabel}-la "${title}" na clean-ah, fast-ah, error illama program ezhudha help panra mukkiyamana concept.`;
  }

  const outNote = expectedOutput
    ? ` Keezha irukkura example-a run panna "${expectedOutput.split('\n')[0].trim()}" nu output varum.`
    : '';
  const analogy = analogyTamil ? `\n\nSimple Analogy: ${analogyTamil}` : '';

  return `${core}${outNote}${analogy}`;
}

function buildTanglishDeepDive(params: {
  langLabel: string;
  chapter: string;
  title: string;
  englishNote?: string;
}): string {
  const { langLabel, chapter, title, englishNote } = params;
  const base = `Idhu yen mukkiyam (${langLabel} — ${chapter}): "${title}" padikkumbodhu syntax-a appadiye manappadam pannama, ovvoru line-um memory-la enna mathudhu illa screen-la enna print pannudhu nu paaru. Keezha irukkura Live Compiler-la values-a maathi run panni paaru—error vandha Bugsy tip udane guide pannum!`;
  if (englishNote && englishNote.trim()) {
    return `${base}\n\nQuick Summary: ${englishNote.trim()}`;
  }
  return base;
}

function buildTanglishExampleNote(langLabel: string, title: string, expectedOutput: string): string {
  const firstLine = expectedOutput ? expectedOutput.split('\n')[0].trim() : '';
  if (firstLine) {
    return `Indha ${langLabel} "${title}" example-a run panni paaru—values-a maathuna "${firstLine}" output eppadi maarudhu nu live-ah paakkalam.`;
  }
  return `Indha ${langLabel} "${title}" example-la irukkura values-a maathi Live Compiler-la run panni paaru.`;
}

function buildTanglishExampleFunnyNote(lang: SupportedTutorialLanguage, title: string): string {
  const quips: Record<SupportedTutorialLanguage, string> = {
    python: 'Pro tip: Python-la space/indentation romba strict—oru space maariyadhum kovam aagidum!',
    javascript: 'Pro tip: Enge bug irukku nu theriyala na console.log() pottu torch adichu paaru!',
    c: 'Pro tip: C-la semicolon (;) marandha compiler udane sandaikku vandhudum—careful!',
    cpp: 'Pro tip: C++ romba powerful—chinna chinna changes panni test panni paaru!',
    java: 'Pro tip: Java-la class name-um curly braces {}-um sariya irundha code super-ah odum!',
    sql: 'Pro tip: SQL-la UPDATE/DELETE podumbodhu WHERE clause marakkadha—illana full table-um gaali!',
    typescript: 'Pro tip: TypeScript-la type annotations sariya potta run panradhukku munnadiye bug pidichidalam!',
    rust: 'Pro tip: Rust-la value maathanumna let mut podunga, illana compiler gate podum!',
  };
  return `"${title}" example-a edit panni try pannu! ${quips[lang]}`;
}

function buildExampleFunnyNote(lang: SupportedTutorialLanguage, title: string, funnyLine: string): string {
  const langQuips: Record<SupportedTutorialLanguage, string> = {
    python: 'Pro tip: Python cares deeply about indentation—one rogue space and it acts personally offended.',
    javascript: 'Pro tip: If JavaScript surprises you, console.log() is your trusty flashlight in the dark.',
    c: 'Pro tip: In C, forgetting a semicolon is like forgetting to breathe—the compiler notices immediately.',
    cpp: 'Pro tip: C++ gives you superpowers and lets you shoot your own foot if you skip the basics—test small changes first!',
    java: 'Pro tip: Java loves clear types and matching curly braces—keep both happy and your code flies.',
    sql: 'Pro tip: Always test your WHERE clause with SELECT before running UPDATE or DELETE—your future self will thank you.',
    typescript: 'Pro tip: TypeScript catches type typos before your code even runs—trust the squiggly lines!',
    rust: 'Pro tip: Rust variables are immutable by default—reach for `let mut` only when you truly need mutation.',
  };

  if (funnyLine) {
    return `Try tweaking this "${title}" example! ${langQuips[lang]}`;
  }
  return langQuips[lang];
}

export interface UnifiedChapter {
  id: string;
  title: string;
  tier: 'Beginner' | 'Intermediate' | 'Expert' | 'Interview';
  topics: UnifiedTopic[];
}

const tierMap: Record<string, 'Beginner' | 'Intermediate' | 'Expert' | 'Interview'> = {
  Beginner: 'Beginner',
  Intermediate: 'Intermediate',
  Advanced: 'Expert',
  Expert: 'Expert',
  Specialized: 'Interview',
  Interview: 'Interview',
};

export function getUnifiedTopics(language: string): UnifiedTopic[] {
  const lang = (language?.toLowerCase() || 'javascript') as SupportedTutorialLanguage;

  if (lang === 'python') {
    const pyTopics: UnifiedTopic[] = pythonCurriculum.flatMap((ch, chIdx) =>
      ch.lessons.map((lesson, lIdx) => {
        const correctIdx =
          lesson.miniQuiz?.correctAnswerIndex ??
          lesson.miniQuiz?.answerIndex ??
          0;

        const primaryExplanation = lesson.englishExplanation || lesson.explanation || '';
        const funnyGeneral = lesson.funnyLineGeneral || '';
        const resolvedChapter =
          ch.id === 'ch19-dsa'
            ? /binary search/i.test(lesson.title)
              ? 'Algorithms'
              : 'Data Structures'
            : ch.title;
        const resolvedTier = ch.id === 'ch19-dsa' ? 'Intermediate' : tierMap[ch.tier] || 'Beginner';
        const resolvedPy = resolveRunnableLessonExample(
          'python',
          lesson.title,
          lesson.solutionCode || lesson.codeExample || 'print("Hello from Python!")',
          lesson.expectedOutput || ''
        );
        const solCode = resolvedPy.codeExample;
        const startCode = lesson.starterCode || buildActiveStarterCode('python', lesson.title, solCode);
        const lessonHints: [string, string, string] =
          lesson.hints && lesson.hints.length >= 3
            ? [lesson.hints[0], lesson.hints[1], lesson.hints[2]]
            : buildProgressiveHints(
                lesson.title,
                primaryExplanation,
                lesson.expectedOutput || '',
                lesson.verificationChecks?.[0]?.errorMessage || lesson.verificationChecks?.[0]?.description,
              );

        const deepDive = buildDeepConceptExplanation({
          lang: 'python',
          langLabel: 'Python',
          title: lesson.title,
          primary: primaryExplanation,
          extraNotes: [
            lIdx === 0
              ? ch.analogyGeneral || ''
              : funnyGeneral
              ? `${lesson.title}: ${funnyGeneral}`
              : lesson.practicePrompt || '',
          ],
          expectedOutput: lesson.expectedOutput || '',
        });

        return {
          id: lesson.id || `ch${chIdx + 1}-l${lIdx + 1}`,
          numericId: (chIdx + 1) * 100 + (lIdx + 1),
          language: 'python',
          chapter: resolvedChapter,
          tier: resolvedTier,
          title: lesson.title,
          sticker: '🐍',
          explanation: primaryExplanation,
          explanationTamil: buildTamilExplanation({
            langLabel: 'Python',
            title: lesson.title,
            analogyTamil: ch.analogyTamil,
            expectedOutput: lesson.expectedOutput || '',
          }),
          explanationTanglish: buildTanglishExplanation({
            langLabel: 'Python',
            title: lesson.title,
            analogyTamil: ch.analogyTamil,
            expectedOutput: lesson.expectedOutput || '',
          }),
          extendedExplanation: deepDive.en,
          extendedExplanationTamil: deepDive.ta,
          extendedExplanationTanglish: deepDive.tanglish,
          regionalContent: buildAllRegionalContent({
            progLang: 'python',
            langLabel: 'Python',
            chapter: resolvedChapter,
            title: lesson.title,
            englishExplanation: primaryExplanation,
            expectedOutput: resolvedPy.expectedOutput,
          }),
          syntaxBlueprint: buildSyntaxBlueprint('python', lesson.title, solCode),
          commonMistakes: buildCommonMistakes('python', lesson.title),
          stepByStepWalkthrough: buildStepByStepWalkthrough('python', solCode),
          keyPoints: [
            ...(ch.technicalCore || []).slice(0, 4).map((tc) => `Core concept: ${tc}`),
            ...(lesson.verificationChecks || []).map((vc) => vc.errorMessage || vc.description).filter(Boolean),
          ],
          funnyLineGeneral: funnyGeneral,
          funnyLineTamil: lesson.funnyLineTamil || lesson.tamilRoast || '',
          exampleNote: buildExampleNote('Python', lesson.title, lesson.expectedOutput || ''),
          exampleNoteTamil: buildTamilExampleNote('Python', lesson.title, lesson.expectedOutput || ''),
          exampleNoteTanglish: buildTanglishExampleNote('Python', lesson.title, lesson.expectedOutput || ''),
          exampleFunnyNote: buildExampleFunnyNote('python', lesson.title, funnyGeneral),
          exampleFunnyNoteTamil: buildTamilExampleFunnyNote('python', lesson.title),
          exampleFunnyNoteTanglish: buildTanglishExampleFunnyNote('python', lesson.title),
          codeExample: solCode,
          starterCode: startCode,
          solutionCode: solCode,
          hints: lessonHints,
          expectedErrorRoast: lesson.expectedErrorRoast || inferErrorRoastTag('python', lesson.title),
          expectedOutput: lesson.expectedOutput || '',
          examples: buildMultipleWorkedExamples({
            lang: 'python',
            title: lesson.title,
            codeExample: solCode,
            primaryExplanation: lesson.englishExplanation || lesson.explanation || primaryExplanation,
          }),
          miniQuiz: lesson.miniQuiz
            ? {
                question: lesson.miniQuiz.question,
                options: lesson.miniQuiz.options || [],
                correctAnswerIndex: correctIdx,
                explanation: lesson.englishExplanation || '',
              }
            : undefined,
          verificationChecks: lesson.verificationChecks?.map((vc) => ({
            type: 'requires_syntax',
            pattern: vc.pattern,
            expectedMessage: vc.errorMessage || vc.description,
          })),
        };
      })
    );
    const pyExtTopics: UnifiedTopic[] = [...getCsExtensionLessons('python'), ...getMissingConceptLessons('python')].map((l) => {
      const primaryRaw = l.biteSized?.meaningGeneral || l.biteSized?.meaning || '';
      const primary = enrichConceptExplanation('python', 'Python', l.title, primaryRaw);
      const expectedOutStr = typeof l.expectedOutput === 'string' ? l.expectedOutput : '';
      const funnyGeneral = l.biteSized?.funnyEgGeneral || '';
      const deepDive = buildDeepConceptExplanation({
        lang: 'python',
        langLabel: 'Python',
        title: l.title,
        primary,
        extraNotes: [l.biteSized?.meaning || ''],
        expectedOutput: expectedOutStr,
      });
      return {
        id: String(l.id),
        numericId: l.id,
        language: 'python',
        chapter: l.chapter || 'Chapter: Core CS',
        tier: l.tier,
        title: l.title,
        sticker: l.sticker || '🐍',
        explanation: primary,
        explanationTamil: buildTamilExplanation({
          langLabel: 'Python',
          title: l.title,
          analogyTamil: l.biteSized?.funnyEgTamil,
          expectedOutput: expectedOutStr,
        }),
        explanationTanglish: buildTanglishExplanation({
          langLabel: 'Python',
          title: l.title,
          analogyTamil: l.biteSized?.funnyEgTamil,
          expectedOutput: expectedOutStr,
        }),
        extendedExplanation: deepDive.en,
        extendedExplanationTamil: deepDive.ta,
        extendedExplanationTanglish: deepDive.tanglish,
        regionalContent: buildAllRegionalContent({
          progLang: 'python',
          langLabel: 'Python',
          chapter: l.chapter || 'Chapter: Core CS',
          title: l.title,
          englishExplanation: primary,
          expectedOutput: expectedOutStr,
        }),
        syntaxBlueprint: buildSyntaxBlueprint('python', l.title, l.solutionCode || l.codeExample),
        commonMistakes: buildCommonMistakes('python', l.title),
        stepByStepWalkthrough: buildStepByStepWalkthrough('python', l.solutionCode || l.codeExample),
        keyPoints: expectedOutStr ? [`Expected output when run cleanly: ${expectedOutStr}`] : [],
        funnyLineGeneral: funnyGeneral,
        funnyLineTamil: l.biteSized?.funnyEgTamil || '',
        exampleNote: buildExampleNote('Python', l.title, expectedOutStr),
        exampleNoteTamil: buildTamilExampleNote('Python', l.title, expectedOutStr),
        exampleNoteTanglish: buildTanglishExampleNote('Python', l.title, expectedOutStr),
        exampleFunnyNote: buildExampleFunnyNote('python', l.title, funnyGeneral),
        exampleFunnyNoteTamil: buildTamilExampleFunnyNote('python', l.title),
        exampleFunnyNoteTanglish: buildTanglishExampleFunnyNote('python', l.title),
        codeExample: l.codeExample,
        starterCode: l.starterCode || buildActiveStarterCode('python', l.title, l.codeExample),
        solutionCode: l.solutionCode || l.codeExample,
        hints:
          l.hints && l.hints.length >= 3
            ? [l.hints[0], l.hints[1], l.hints[2]]
            : buildProgressiveHints(l.title, primary, expectedOutStr, l.verificationChecks?.[0]?.expectedMessage),
        expectedErrorRoast: l.expectedErrorRoast || inferErrorRoastTag('python', l.title),
        expectedOutput: expectedOutStr,
        examples: buildMultipleWorkedExamples({
          lang: 'python',
          title: l.title,
          codeExample: l.codeExample,
          primaryExplanation: primary,
          existingExamples: l.examples,
        }),
        miniQuiz: l.miniQuizQuestion
          ? {
              question: l.miniQuizQuestion.question,
              options: l.miniQuizQuestion.options,
              correctAnswerIndex: l.miniQuizQuestion.correctAnswerIndex,
              explanation: primary,
            }
          : undefined,
      };
    });
    return normalizeAndOrderChapters([...pyTopics, ...pyExtTopics], 'python');
  }

  // Standard lessons
  const baseLessons =
    lang === 'c'
      ? cAllLessons
      : lang === 'cpp'
      ? cppAllLessons
      : lang === 'java'
      ? javaAllLessons
      : lang === 'sql'
      ? sqlAllLessons
      : lang === 'typescript'
      ? typescriptAllLessons
      : lang === 'rust'
      ? rustAllLessons
      : jsLessons;
  const rawLessons = [...baseLessons, ...getCsExtensionLessons(lang), ...getMissingConceptLessons(lang)].filter(
    (l) => shouldIncludeLessonInLearn(lang, l.chapter || '', l.title)
  );

  const stickerMap: Record<SupportedTutorialLanguage, string> = {
    python: '🐍',
    javascript: '🟨',
    c: '⚡',
    cpp: '🔷',
    java: '☕',
    sql: '🗄️',
    typescript: '🟦',
    rust: '🦀',
  };

  const langLabelMap: Record<SupportedTutorialLanguage, string> = {
    python: 'Python',
    javascript: 'JavaScript',
    c: 'C',
    cpp: 'C++',
    java: 'Java',
    sql: 'SQL',
    typescript: 'TypeScript',
    rust: 'Rust',
  };

  const standardTopics: UnifiedTopic[] = rawLessons.map((l) => {
    const primaryRaw = l.biteSized?.meaningGeneral || l.biteSized?.meaning || '';
    const primary = enrichConceptExplanation(lang, langLabelMap[lang], l.title, primaryRaw);
    const extraConceptNote =
      l.workoutSteps?.find((s) => s.explanation)?.explanation ||
      l.workoutSteps?.find((s) => s.memeNote)?.memeNote ||
      '';
    const expectedOutStrRaw =
      typeof l.expectedOutput === 'string'
        ? l.expectedOutput
        : l.expectedOutput instanceof RegExp
        ? l.expectedOutput.source
        : '';
    const resolvedEx = resolveRunnableLessonExample(lang, l.title, l.codeExample, expectedOutStrRaw);
    const expectedOutStr = resolvedEx.expectedOutput;
    const runnableCode = resolvedEx.codeExample;
    const funnyGeneral = l.biteSized?.funnyEgGeneral || JS_FUNNY_FALLBACKS[l.title] || '';

    const keyPoints: string[] = [];
    if (expectedOutStr) {
      keyPoints.push(`Expected output when run cleanly: ${expectedOutStr.split('\n')[0]}`);
    }
    if (l.verificationChecks) {
      for (const vc of l.verificationChecks) {
        if (vc.expectedMessage) keyPoints.push(vc.expectedMessage);
      }
    }
    if (l.workoutSteps && l.workoutSteps.length > 0) {
      for (const step of l.workoutSteps.slice(0, 3)) {
        if (step.lineExplanation) keyPoints.push(`${step.title}: ${step.lineExplanation}`);
      }
    }

    const deepDive = buildDeepConceptExplanation({
      lang,
      langLabel: langLabelMap[lang],
      title: l.title,
      primary,
      extraNotes: [extraConceptNote, l.biteSized?.meaning || ''],
      expectedOutput: expectedOutStr,
    });

    return {
      id: String(l.id),
      numericId: l.id,
      language: lang,
      chapter: l.chapter || `${l.tier} Essentials`,
      tier: (tierMap[l.tier] || 'Beginner') as 'Beginner' | 'Intermediate' | 'Expert' | 'Interview',
      title: l.title,
      sticker: l.sticker || stickerMap[lang],
      explanation: primary,
      explanationTamil: buildTamilExplanation({
        langLabel: langLabelMap[lang],
        title: l.title,
        analogyTamil: l.biteSized?.funnyEgTamil,
        expectedOutput: expectedOutStr,
      }),
      explanationTanglish: buildTanglishExplanation({
        langLabel: langLabelMap[lang],
        title: l.title,
        analogyTamil: l.biteSized?.funnyEgTamil,
        expectedOutput: expectedOutStr,
      }),
      extendedExplanation: deepDive.en,
      extendedExplanationTamil: deepDive.ta,
      extendedExplanationTanglish: deepDive.tanglish,
      regionalContent: buildAllRegionalContent({
        progLang: lang,
        langLabel: langLabelMap[lang],
        chapter: l.chapter || `${l.tier} Essentials`,
        title: l.title,
        englishExplanation: primary,
        expectedOutput: expectedOutStr,
      }),
      syntaxBlueprint: buildSyntaxBlueprint(lang, l.title, l.solutionCode || runnableCode),
      commonMistakes: buildCommonMistakes(lang, l.title),
      stepByStepWalkthrough: buildStepByStepWalkthrough(lang, l.solutionCode || runnableCode),
      keyPoints,
      funnyLineGeneral: funnyGeneral,
      funnyLineTamil: l.biteSized?.funnyEgTamil || '',
      exampleNote: buildExampleNote(langLabelMap[lang], l.title, expectedOutStr),
      exampleNoteTamil: buildTamilExampleNote(langLabelMap[lang], l.title, expectedOutStr),
      exampleNoteTanglish: buildTanglishExampleNote(langLabelMap[lang], l.title, expectedOutStr),
      exampleFunnyNote: buildExampleFunnyNote(lang, l.title, funnyGeneral),
      exampleFunnyNoteTamil: buildTamilExampleFunnyNote(lang, l.title),
      exampleFunnyNoteTanglish: buildTanglishExampleFunnyNote(lang, l.title),
      codeExample: runnableCode,
      starterCode: l.starterCode || buildActiveStarterCode(lang, l.title, runnableCode),
      solutionCode: l.solutionCode || runnableCode,
      hints:
        l.hints && l.hints.length >= 3
          ? [l.hints[0], l.hints[1], l.hints[2]]
          : buildProgressiveHints(l.title, primary, expectedOutStr, l.verificationChecks?.[0]?.expectedMessage),
      expectedErrorRoast: l.expectedErrorRoast || inferErrorRoastTag(lang, l.title),
      expectedOutput: expectedOutStr,
    examples: buildMultipleWorkedExamples({
      lang,
      title: l.title,
      codeExample: runnableCode,
      primaryExplanation: l.biteSized?.meaningGeneral || l.biteSized?.meaning || '',
      existingExamples: l.examples,
    }),
    miniQuiz: l.miniQuizQuestion
      ? {
          question: l.miniQuizQuestion.question,
          options: l.miniQuizQuestion.options,
          correctAnswerIndex: l.miniQuizQuestion.correctAnswerIndex,
        }
      : undefined,
      verificationChecks: l.verificationChecks?.map((vc) => ({
        type: vc.type,
        pattern: vc.pattern,
        expectedMessage: vc.expectedMessage,
      })),
    };
  });

  return normalizeAndOrderChapters(standardTopics, lang);
}

const TIER_ORDER: Record<UnifiedTopic['tier'], number> = {
  Beginner: 0,
  Intermediate: 1,
  Expert: 2,
  Interview: 3,
};

function parseChapterNumber(chapterTitle: string): number {
  const match = chapterTitle.match(/^Chapter\s+(\d+)\s*:/i);
  return match ? parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER;
}

function stripChapterPrefix(chapterTitle: string): string {
  return chapterTitle.replace(/^(?:Chapter\s+\d+\s*:\s*|Chapter\s*:\s*)+/i, '').trim();
}

function consolidateChapterTitle(lang: SupportedTutorialLanguage, cleanTitle: string): string {
  const t = cleanTitle.toLowerCase();
  if (lang === 'javascript') {
    if (t === 'async & modern js') return 'Modern ES6+ & Functional JS';
    if (t === 'algorithms' || t === 'advanced sorting') return 'Sorting & Searching';
  }
  if (lang === 'c') {
    if (t === 'object-oriented patterns in c') return 'Structs, Enums & Memory';
    if (t === 'data structures' || t === 'algorithms') return 'Data Structures & Algorithms';
    if (t === 'c systems & standard library') return 'C Systems & Interview Prep';
  }
  if (lang === 'cpp') {
    if (t === 'c++ stl containers' || t === 'c++ stl & algorithms' || t === 'modern c++ & stl mastery') {
      return 'Modern C++ & STL';
    }
    if (t === 'data structures' || t === 'algorithms') return 'Data Structures & Algorithms';
  }
  if (lang === 'java') {
    if (t === 'java methods' || t === 'java methods deep dive') return 'Java Methods & Overloading';
    if (t === 'java classes & packages') return 'Java OOP Deep Dive';
    if (t === 'java exceptions') return 'Java APIs, Input & Exceptions';
    if (t === 'java apis, input & dates') return 'Java APIs, Input & Exceptions';
    if (t === 'modern java & multiple interfaces' || t === 'modern java & collections' || t === 'streams, threads & lambdas') {
      return 'Modern Java, Streams & Concurrency';
    }
    if (t === 'data structures' || t === 'algorithms' || t === 'java data structures & apis') {
      return 'Data Structures & Algorithms';
    }
  }
  return cleanTitle;
}

function getPedagogicalChapterRank(
  lang: SupportedTutorialLanguage,
  cleanTitle: string,
  chapterNum: number,
  tierRank: number
): number {
  const t = cleanTitle.toLowerCase();

  // TypeScript, Rust, SQL, and Python use globally unique Chapter 1..N numbering
  if (
    chapterNum < Number.MAX_SAFE_INTEGER &&
    (lang === 'typescript' || lang === 'rust' || lang === 'sql' || lang === 'python')
  ) {
    return chapterNum * 10;
  }

  if (/(basics|getting started|absolute basics|syntax & basics)/.test(t)) return 10;
  if (/reserved keywords/.test(t)) return 15;
  if (/(variables|creating tables|special types)/.test(t)) return 20;
  if (/constraints/.test(t)) return 25;
  if (/(expressions|operators|strings, math|essential syntax|querying & filtering)/.test(t)) return 30;
  if (/(control flow|logic & control|ownership|sorting & pagination)/.test(t)) return 40;
  if (/(loops|arrays|tuples|updating & deleting)/.test(t)) return 50;
  if (/(functions|java methods$|aggregate functions)/.test(t)) return 60;
  if (/(built-in functions|built-in data structures|conditional logic)/.test(t)) return 70;
  if (/(c strings|java methods deep|joining multiple)/.test(t)) return 80;
  if (/(^data structures$|two pointers|hash maps|linked lists|stacks|trees|graphs|java data structures)/.test(t)) return 160;
  if (/(pointers|memory & grids|structs|set operations)/.test(t)) return 90;
  if (/(exceptions|ctes & window)/.test(t)) return 100;
  if (/(file|input, math|apis, input|views, indexes)/.test(t)) return 110;
  if (/(object-oriented|oop|classes & packages|dunder)/.test(t)) return 120;
  if (/(modern es6|pythonic mastery|modern c\+\+|stl|modern java|collections & files|streams, threads|advanced data handling)/.test(t)) return 130;
  if (/(async|iteration|metaprogramming|static typing|weird parts)/.test(t)) return 140;
  if (/(big o|logic & math)/.test(t)) return 150;
  if (/(^data structures$|two pointers|hash maps|linked lists|stacks|trees|graphs|java data structures)/.test(t)) return 160;
  if (/(^algorithms$|recursion|sorting|dynamic programming|bit manipulation|advanced algorithms)/.test(t)) return 170;
  if (/(systems|jvm|cpython|data science|machine learning|databases|ctci|system design|interview)/.test(t)) return 180;

  return 100 + tierRank * 20;
}

function normalizeAndOrderChapters(
  topics: UnifiedTopic[],
  lang: SupportedTutorialLanguage
): UnifiedTopic[] {
  const chapterGroups = new Map<
    string,
    {
      rawChapter: string;
      cleanTitle: string;
      tier: UnifiedTopic['tier'];
      tierRank: number;
      chapterNum: number;
      originalIndex: number;
      topics: UnifiedTopic[];
      seenTitles: Set<string>;
    }
  >();

  let indexCounter = 0;
  for (const topic of topics) {
    const cleanTitle = consolidateChapterTitle(lang, stripChapterPrefix(topic.chapter));
    const key = cleanTitle.toLowerCase();
    const tierRank = TIER_ORDER[topic.tier] ?? 99;
    const chapterNum = parseChapterNumber(topic.chapter);

    if (!chapterGroups.has(key)) {
      chapterGroups.set(key, {
        rawChapter: topic.chapter,
        cleanTitle,
        tier: topic.tier,
        tierRank,
        chapterNum,
        originalIndex: indexCounter++,
        topics: [],
        seenTitles: new Set(),
      });
    }
    const group = chapterGroups.get(key)!;
    if (tierRank < group.tierRank) {
      group.tierRank = tierRank;
      group.tier = topic.tier;
    }
    if (chapterNum < group.chapterNum) {
      group.chapterNum = chapterNum;
    }

    const titleKey = topic.title.trim().toLowerCase();
    if (!group.seenTitles.has(titleKey)) {
      group.seenTitles.add(titleKey);
      group.topics.push(topic);
    }
  }

  const sortedGroups = Array.from(chapterGroups.values()).sort((a, b) => {
    const rankA = getPedagogicalChapterRank(lang, a.cleanTitle, a.chapterNum, a.tierRank);
    const rankB = getPedagogicalChapterRank(lang, b.cleanTitle, b.chapterNum, b.tierRank);
    if (rankA !== rankB) return rankA - rankB;
    if (a.tierRank !== b.tierRank) return a.tierRank - b.tierRank;
    return a.originalIndex - b.originalIndex;
  });

  const seenIds = new Set<string>();
  return sortedGroups.flatMap((group, idx) => {
    const normalizedChapter = `Chapter ${idx + 1}: ${group.cleanTitle}`;
    return group.topics.map((topic, tIdx) => {
      let uniqueId = topic.id;
      if (seenIds.has(uniqueId)) {
        uniqueId = `${topic.id}-${idx + 1}-${tIdx + 1}`;
      }
      seenIds.add(uniqueId);
      return {
        ...topic,
        id: uniqueId,
        chapter: normalizedChapter,
      };
    });
  });
}

export function getUnifiedChapters(language: string): UnifiedChapter[] {
  const topics = getUnifiedTopics(language);
  const chapterMap = new Map<string, UnifiedChapter>();

  topics.forEach((topic) => {
    if (!chapterMap.has(topic.chapter)) {
      chapterMap.set(topic.chapter, {
        id: topic.chapter.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: topic.chapter,
        tier: topic.tier,
        topics: [],
      });
    }
    chapterMap.get(topic.chapter)!.topics.push(topic);
  });

  return Array.from(chapterMap.values());
}
