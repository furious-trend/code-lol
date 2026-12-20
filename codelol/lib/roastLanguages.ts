export const ROAST_LANGUAGES = [
  'Tamil (Tanglish)',
  'Telugu (Tenglish)',
  'Hindi (Hinglish)',
  'Kannada (Kanglish)',
  'Malayalam (Manglish)',
  'English',
] as const;

export type RoastLanguage = (typeof ROAST_LANGUAGES)[number];

export const DEFAULT_ROAST_LANGUAGE: RoastLanguage = 'Tamil (Tanglish)';
export const ROAST_LANG_STORAGE_KEY = 'codelol_roast_lang';

export function normalizeRoastLanguage(value: unknown): RoastLanguage {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if ((ROAST_LANGUAGES as readonly string[]).includes(trimmed)) {
      return trimmed as RoastLanguage;
    }
    const lower = trimmed.toLowerCase();
    if (lower.includes('tamil') || lower.includes('tanglish')) return 'Tamil (Tanglish)';
    if (lower.includes('telugu') || lower.includes('tenglish')) return 'Telugu (Tenglish)';
    if (lower.includes('hindi') || lower.includes('hinglish')) return 'Hindi (Hinglish)';
    if (lower.includes('kannada') || lower.includes('kanglish')) return 'Kannada (Kanglish)';
    if (lower.includes('malayalam') || lower.includes('manglish')) return 'Malayalam (Manglish)';
    if (lower.includes('english') || lower === 'general') return 'English';
  }
  return DEFAULT_ROAST_LANGUAGE;
}

export const REGIONAL_FALLBACK_ROASTS: Record<
  RoastLanguage,
  { fail: string[]; pass: string[] }
> = {
  'Tamil (Tanglish)': {
    fail: [
      'Onna padika vachathuku naalu maadu vangirukalam!\nCompiler kooda un code paathu azhuthudichu.',
      'Padi da parama!\nSyntax enga nu thedi paakave mudila.',
      'Enna koduma sir idhu!\nOutput varama error thaan blockbuster aaguthu.',
    ],
    pass: [
      'Periya aalu pah nee! Mass panita po.',
      'Neeya pah idhu! Clean ah compile aayidichu.',
      'Semma performance thala! Zero bugs, full mass.',
    ],
  },
  'Telugu (Tenglish)': {
    fail: [
      'Idhi code ah leka comedy ah?\nCompiler kooda shock ayyi stop ayipoyindi.',
      'Orey babu, konchem debug chey ra!\nError list chusi naaku fever vachindi.',
      'Cinema flop ayinattu build kooda flop ayindi!\nSyntax sarigga chusko mama.',
    ],
    pass: [
      'Mass ra mama, next level code!',
      'Keka ra! Okka bug kooda lekunda clean ga run ayindi.',
      'Superb bro, full blockbuster output!',
    ],
  },
  'Hindi (Hinglish)': {
    fail: [
      'Beta tumse na ho payega!\nCompiler ne bhi haar maan li is syntax pe.',
      'Ye kya bawasir likh diya bhai?\nLogic chhod, pehle bracket toh band kar.',
      'Arre bhai bhai bhai, error ki baarish!\nCode chalane se pehle thoda padh le.',
    ],
    pass: [
      'Kya baat hai boss, aag laga di!',
      'Ek number code bhai! Seedha clean run.',
      'Gazab bhai, zero errors, full swag!',
    ],
  },
  'Kannada (Kanglish)': {
    fail: [
      'Yen guru idu, compiler kooda altha ide!\nSyntax nodi computer hang aytu.',
      'Guru idu code aa illa puzzle aa?\nError nodi naane confuse aade.',
      'Swalpa dhyana maadi type maadu guru!\nBuild full flop aagide.',
    ],
    pass: [
      'Guru, benki code hakidya!',
      'Sakkath guru! Zero errors, clean output.',
      'Super macha, full mass compilation!',
    ],
  },
  'Malayalam (Manglish)': {
    fail: [
      'Mone ithokke enthu code aanu?\nCompiler vare pedich poyi ninnu.',
      'Enthuvaade ithu, syntax okke poyi!\nOnnu sradhichu type cheyyu macha.',
      'Scene contra aanallo bro!\nError kandu screen polum karanju.',
    ],
    pass: [
      'Pwoli macha, mass aakki!',
      'Kidu code mone! Clean aayittu run aayi.',
      'Adipoli bro, zero bugs, full power!',
    ],
  },
  English: {
    fail: [
      'Even the compiler needed a coffee break after reading that.\nFix the syntax before it files a complaint.',
      'Bold strategy shipping bugs directly to production.\nThat error message is practically begging for mercy.',
      'Plot twist: your logic took a vacation halfway through.\nTrack down that bug and try another take.',
    ],
    pass: [
      'Standing ovation! Clean code, zero drama.',
      'Box office hit! Compiled on the first try like a pro.',
      'Oscar-worthy execution. Not a single bug in sight.',
    ],
  },
};

export function getRegionalFallback(roastLang: RoastLanguage, passed: boolean): string {
  const bucket = REGIONAL_FALLBACK_ROASTS[roastLang] || REGIONAL_FALLBACK_ROASTS[DEFAULT_ROAST_LANGUAGE];
  const list = passed ? bucket.pass : bucket.fail;
  return list[Math.floor(Math.random() * list.length)];
}
