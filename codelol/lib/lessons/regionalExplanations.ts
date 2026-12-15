import type { RegionalLanguage } from '../humorLanguages';
import type { SupportedTutorialLanguage } from './unifiedTopics';

export interface RegionalTopicContent {
  explanationNative: string;
  explanationRomanized: string;
  extendedNative: string;
  extendedRomanized: string;
  exampleNoteNative: string;
  exampleNoteRomanized: string;
  exampleFunnyNative: string;
  exampleFunnyRomanized: string;
  funnyLine: string;
}

type TopicSlot =
  | 'output'
  | 'comment'
  | 'variables'
  | 'operators'
  | 'conditionals'
  | 'loops'
  | 'functions'
  | 'memory'
  | 'collections'
  | 'oop'
  | 'errors'
  | 'async'
  | 'sql'
  | 'general';

function detectSlot(lang: SupportedTutorialLanguage, title: string): TopicSlot {
  if (lang === 'sql') return 'sql';
  const t = title.toLowerCase();
  if (/(print|output|syntax|hello|cout|println)/.test(t)) return 'output';
  if (/comment/.test(t)) return 'comment';
  if (/(variable|constant|define|final|type|cast|sizeof|limit|int|float|double|boolean|bool|keyword|shadow)/.test(t)) return 'variables';
  if (/(operator|arithmetic|bitwise|precedence|ternary|math|increment|decrement|\+\+|nullish|chaining)/.test(t)) return 'operators';
  if (/(if|else|switch|condition|match)/.test(t)) return 'conditionals';
  if (/(while|do-while|do\.\.\.while|for|loop|break|continue|nested|comprehension)/.test(t)) return 'loops';
  if (/(function|method|overload|parameter|return|recursion|closure|lambda|scope|arg|vararg|decorator)/.test(t)) return 'functions';
  if (/(pointer|address|reference|malloc|calloc|realloc|free|memory|struct|union|enum|bit-field|raii|destructor|move|ownership|borrow|lifetime)/.test(t)) return 'memory';
  if (/(array|list|tuple|set|dict|map|hash|string|regex|json|date|matrix|2d|vector|slice)/.test(t)) return 'collections';
  if (/(class|object|oop|constructor|inheritance|interface|polymorphism|encapsulation|abstract|static|generic|mixin|dunder|record|trait)/.test(t)) return 'oop';
  if (/(exception|try|catch|except|finally|throw|raise|error|assert|debug|result|option|optional|panic)/.test(t)) return 'errors';
  if (/(file|csv|fstream|ifstream|stream|async|await|promise|thread|event loop|generator|yield|with statement)/.test(t)) return 'async';
  return 'general';
}

const NATIVE_CORE: Record<Exclude<RegionalLanguage, 'tamil'>, Record<TopicSlot, (lang: string, title: string) => string>> = {
  kannada: {
    output: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಪ್ರೋಗ್ರಾಂನ ಫಲಿತಾಂಶವನ್ನು (output) ಪರದೆಯ ಮೇಲೆ ತೋರಿಸಲು ಮತ್ತು ಸರಿಯಾದ syntax ಬರೆಯಲು ಬಳಸಲಾಗುತ್ತದೆ.`,
    comment: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಕೋಡ್ ಒಳಗೆ ನಮಗೆ ಅರ್ಥವಾಗುವ ಟಿಪ್ಪಣಿಗಳನ್ನು (notes) ಬರೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ; compiler ಇದನ್ನು run ಮಾಡುವುದಿಲ್ಲ.`,
    variables: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಡೇಟಾವನ್ನು memory ಯಲ್ಲಿ ಹೆಸರಿಟ್ಟು ಸಂಗ್ರಹಿಸಲು ಮತ್ತು ಸರಿಯಾದ data type ಗೆ ಬದಲಾಯಿಸಲು ಉಪಯೋಗವಾಗುತ್ತದೆ.`,
    operators: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಮೌಲ್ಯಗಳನ್ನು ಲೆಕ್ಕಹಾಕಲು, ಹೋಲಿಸಲು ಮತ್ತು ನಿಯಮಗಳ ಪ್ರಕಾರ ಬದಲಾಯಿಸಲು ಬಳಸುವ ಸಾಧನವಾಗಿದೆ.`,
    conditionals: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಒಂದು ಶರತ್ತು (condition) ನಿಜವೇ ಅಥವಾ ಸುಳ್ಳೇ ಎಂದು ಪರಿಶೀಲಿಸಿ ಅದಕ್ಕೆ ತಕ್ಕಂತೆ ಕೋಡ್ ಚಲಾಯಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.`,
    loops: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಒಂದೇ ಕೆಲಸವನ್ನು ಪುನಃ ಪುನಃ ಮಾಡಲು (loop), ಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಲು (break) ಅಥವಾ ಮುಂದಿನ ಹಂತಕ್ಕೆ ಹೋಗಲು (continue) ಬಳಸಲಾಗುತ್ತದೆ.`,
    functions: (l, t) => `${l} ನಲ್ಲಿ "${t}" ದೊಡ್ಡ ಕೋಡ್ ಅನ್ನು ಚಿಕ್ಕ ಭಾಗಗಳಾಗಿ ವಿಭಜಿಸಿ ಮತ್ತೆ ಮತ್ತೆ ಬಳಸಲು (reusable) ಸಹಾಯ ಮಾಡುತ್ತದೆ.`,
    memory: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಕಂಪ್ಯೂಟರ್ memory ವಿಳಾಸವನ್ನು ನೇರವಾಗಿ ನಿರ್ವಹಿಸಲು ಮತ್ತು ಡೇಟಾವನ್ನು ವೇಗವಾಗಿ, ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.`,
    collections: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಹಲವು ಮೌಲ್ಯಗಳು ಅಥವಾ ಪಠ್ಯವನ್ನು ಕ್ರಮಬದ್ಧವಾಗಿ ಸಂಗ್ರಹಿಸಿ ಹುಡುಕಲು ಮತ್ತು ಬದಲಾಯಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.`,
    oop: (l, t) => `${l} ನಲ್ಲಿ "${t}" Object-Oriented Programming (OOP) ಶೈಲಿಯಲ್ಲಿ ಸ್ವಚ್ಛ ಮತ್ತು ಮರುಬಳಕೆ ಮಾಡಬಹುದಾದ ಕೋಡ್ ವಿನ್ಯಾಸಗೊಳಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.`,
    errors: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಪ್ರೋಗ್ರಾಂ ನಡೆಯುವಾಗ ಬರುವ ದೋಷಗಳನ್ನು (errors) crash ಆಗದಂತೆ ಸುರಕ್ಷಿತವಾಗಿ ನಿರ್ವಹಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.`,
    async: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಫೈಲ್‌ಗಳನ್ನು ಓದಲು/ಬರೆಯಲು ಅಥವಾ ಹಲವು ಕೆಲಸಗಳನ್ನು ತಡೆಯಿಲ್ಲದೆ (async/concurrent) ನಡೆಸಲು ಬಳಸಲಾಗುತ್ತದೆ.`,
    sql: (_, t) => `SQL ನಲ್ಲಿ "${t}" ಡೇಟಾಬೇಸ್ ಟೇಬಲ್‌ಗಳಿಂದ ಬೇಕಾದ ಡೇಟಾವನ್ನು ನಿಖರವಾಗಿ ಪಡೆಯಲು, ಫಿಲ್ಟರ್ ಮಾಡಲು ಅಥವಾ ನವೀಕರಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.`,
    general: (l, t) => `${l} ನಲ್ಲಿ "${t}" ಸ್ವಚ್ಛ, ವೇಗ ಮತ್ತು ದೋಷರಹಿತ ಪ್ರೋಗ್ರಾಂ ಬರೆಯಲು ಸಹಾಯ ಮಾಡುವ ಪ್ರಮುಖ ಪರಿಕಲ್ಪನೆಯಾಗಿದೆ.`,
  },
  malayalam: {
    output: (l, t) => `${l}-ൽ "${t}" പ്രോഗ്രാമിന്റെ ഫലം (output) സ്ക്രീനിൽ കാണിക്കാനും ശരിയായ ഘടന എഴുതാനും ഉപയോഗിക്കുന്നു.`,
    comment: (l, t) => `${l}-ൽ "${t}" കോഡിനുള്ളിൽ നമുക്ക് മനസ്സിലാകുന്ന കുറിപ്പുകൾ എഴുതാൻ സഹായിക്കുന്നു; compiler ഇത് run ചെയ്യില്ല.`,
    variables: (l, t) => `${l}-ൽ "${t}" ഡാറ്റയ്ക്ക് ഒരു പേര് നൽകി memory-യിൽ സൂക്ഷിക്കാനും ശരിയായ data type-ലേക്ക് മാറ്റാനും ഉപയോഗിക്കുന്നു.`,
    operators: (l, t) => `${l}-ൽ "${t}" സംഖ്യകളും മൂല്യങ്ങളും കണക്കുകൂട്ടാനും താരതമ്യം ചെയ്യാനും മാറ്റാനും സഹായിക്കുന്ന ഉപകരണമാണ്.`,
    conditionals: (l, t) => `${l}-ൽ "${t}" ഒരു നിബന്ധന (condition) ശരിയാണോ തെറ്റാണോ എന്ന് പരിശോധിച്ച് അതനുസരിച്ച് കോഡ് പ്രവർത്തിപ്പിക്കാൻ ഉപയോഗിക്കുന്നു.`,
    loops: (l, t) => `${l}-ൽ "${t}" ഒരേ ജോലി വീണ്ടും വീണ്ടും ചെയ്യാനും (loop), ആവശ്യമുള്ളപ്പോൾ നിർത്താനും (break) അടുത്തതിലേക്ക് കടക്കാനും (continue) ഉപയോഗിക്കുന്നു.`,
    functions: (l, t) => `${l}-ൽ "${t}" വലിയ കോഡിനെ ചെറിയ ഭാഗങ്ങളാക്കി തിരിച്ച് വീണ്ടും ഉപയോഗിക്കാനും input നൽകി output നേടാനും സഹായിക്കുന്നു.`,
    memory: (l, t) => `${l}-ൽ "${t}" കമ്പ്യൂട്ടർ memory വിലാസം നേരിട്ട് കൈകാര്യം ചെയ്യാനും ഡാറ്റ വേഗത്തിലും സുരക്ഷിതമായും സൂക്ഷിക്കാനും ഉപയോഗിക്കുന്നു.`,
    collections: (l, t) => `${l}-ൽ "${t}" നിരവധി മൂല്യങ്ങളോ വാചകങ്ങളോ ക്രമമായി സൂക്ഷിക്കാനും തിരയാനും മാറ്റാനും സഹായിക്കുന്നു.`,
    oop: (l, t) => `${l}-ൽ "${t}" Object-Oriented Programming (OOP) രീതിയിൽ വൃത്തിയുള്ളതും വീണ്ടും ഉപയോഗിക്കാവുന്നതുമായ കോഡ് നിർമ്മിക്കാൻ സഹായിക്കുന്നു.`,
    errors: (l, t) => `${l}-ൽ "${t}" പ്രോഗ്രാം പ്രവർത്തിക്കുമ്പോൾ വരുന്ന പിഴവുകൾ (errors) crash ആകാതെ സുരക്ഷിതമായി കൈകാര്യം ചെയ്യാൻ ഉപയോഗിക്കുന്നു.`,
    async: (l, t) => `${l}-ൽ "${t}" ഫയലുകൾ വായിക്കാനും എഴുതാനും അല്ലെങ്കിൽ പല ജോലികൾ തടസ്സമില്ലാതെ (async) പ്രവർത്തിപ്പിക്കാനും സഹായിക്കുന്നു.`,
    sql: (_, t) => `SQL-ൽ "${t}" ഡാറ്റാബേസ് ടേബിളുകളിൽ നിന്ന് ആവശ്യമുള്ള ഡാറ്റ കൃത്യമായി എടുക്കാനും ഫിൽട്ടർ ചെയ്യാനും മാറ്റാനും ഉപയോഗിക്കുന്നു.`,
    general: (l, t) => `${l}-ൽ "${t}" വൃത്തിയുള്ളതും വേഗതയേറിയതുമായ പ്രോഗ്രാം എഴുതാൻ സഹായിക്കുന്ന പ്രധാന ആശയമാണ്.`,
  },
  telugu: {
    output: (l, t) => `${l} లో "${t}" ప్రోగ్రామ్ ఫలితాన్ని (output) స్క్రీన్‌పై చూపించడానికి మరియు సరైన syntax రాయడానికి ఉపయోగపడుతుంది.`,
    comment: (l, t) => `${l} లో "${t}" కోడ్ లోపల మనకు అర్థమయ్యే నోట్స్ రాయడానికి సహాయపడుతుంది; compiler దీనిని run చేయదు.`,
    variables: (l, t) => `${l} లో "${t}" డేటాను memory లో పేరు పెట్టి నిల్వ చేయడానికి మరియు సరైన data type లోకి మార్చడానికి ఉపయోగిస్తారు.`,
    operators: (l, t) => `${l} లో "${t}" సంఖ్యలు మరియు విలువలను లెక్కించడానికి, పోల్చడానికి మరియు షరతుల ప్రకారం మార్చడానికి ఉపయోగపడుతుంది.`,
    conditionals: (l, t) => `${l} లో "${t}" ఒక షరతు (condition) నిజమా కాదా అని తనిఖీ చేసి దాని ప్రకారం కోడ్‌ను నడపడానికి ఉపయోగపడుతుంది.`,
    loops: (l, t) => `${l} లో "${t}" ఒకే పనిని మళ్లీ మళ్లీ చేయడానికి (loop), అవసరమైనప్పుడు ఆపడానికి (break) లేదా తదుపరి దశకు వెళ్లడానికి (continue) ఉపయోగిస్తారు.`,
    functions: (l, t) => `${l} లో "${t}" కోడ్‌ను చిన్న భాగాలుగా విభజించి మళ్లీ మళ్లీ ఉపయోగించడానికి మరియు input ఇచ్చి output పొందడానికి సహాయపడుతుంది.`,
    memory: (l, t) => `${l} లో "${t}" కంప్యూటర్ memory చిరునామాను నేరుగా నిర్వహించడానికి మరియు డేటాను వేగంగా, సురక్షితంగా నిల్వ చేయడానికి ఉపయోగపడుతుంది.`,
    collections: (l, t) => `${l} లో "${t}" అనేక విలువలు లేదా టెక్స్ట్‌ను క్రమబద్ధంగా నిల్వ చేసి వెతకడానికి మరియు మార్చడానికి సహాయపడుతుంది.`,
    oop: (l, t) => `${l} లో "${t}" Object-Oriented Programming (OOP) పద్ధతిలో శుభ్రమైన మరియు తిరిగి ఉపయోగించగల కోడ్ రాయడానికి ఉపయోగపడుతుంది.`,
    errors: (l, t) => `${l} లో "${t}" ప్రోగ్రామ్ నడుస్తున్నప్పుడు వచ్చే లోపాలను (errors) crash అవ్వకుండా సురక్షితంగా నిర్వహించడానికి సహాయపడుతుంది.`,
    async: (l, t) => `${l} లో "${t}" ఫైళ్లను చదవడానికి/రాయడానికి లేదా అనేక పనులను ఆటంకం లేకుండా (async) నడపడానికి ఉపయోగపడుతుంది.`,
    sql: (_, t) => `SQL లో "${t}" డేటాబేస్ టేబుల్స్ నుండి కావలసిన డేటాను ఖచ్చితంగా పొందడానికి, ఫిల్టర్ చేయడానికి లేదా అప్‌డేట్ చేయడానికి ఉపయోగపడుతుంది.`,
    general: (l, t) => `${l} లో "${t}" శుభ్రమైన, వేగవంతమైన మరియు లోపాలు లేని ప్రోగ్రామ్ రాయడానికి సహాయపడే ముఖ్యమైన భావన.`,
  },
  hindi: {
    output: (l, t) => `${l} में "${t}" का उपयोग प्रोग्राम का आउटपुट स्क्रीन पर दिखाने और सही बेसिक स्ट्रक्चर लिखने के लिए किया जाता है।`,
    comment: (l, t) => `${l} में "${t}" कोड के अंदर समझने के लिए नोट्स लिखने में मदद करता है; compiler इसे run नहीं करता।`,
    variables: (l, t) => `${l} में "${t}" डेटा को memory में नाम देकर स्टोर करने और सही data type में बदलने के लिए इस्तेमाल होता है।`,
    operators: (l, t) => `${l} में "${t}" संख्याओं और मानों की गणना करने, तुलना करने और शर्तों के अनुसार बदलने का मुख्य साधन है।`,
    conditionals: (l, t) => `${l} में "${t}" यह जांचने के लिए उपयोग होता है कि कोई शर्त (condition) सही है या गलत, और उसी के अनुसार कोड चलता है।`,
    loops: (l, t) => `${l} में "${t}" एक ही काम को बार-बार करने (loop), जरूरत पड़ने पर रोकने (break) या अगले चरण पर जाने (continue) के लिए उपयोग होता है।`,
    functions: (l, t) => `${l} में "${t}" कोड को छोटे reusable हिस्सों में बांटने और input लेकर output देने में मदद करता है।`,
    memory: (l, t) => `${l} में "${t}" कंप्यूटर memory address को सीधे संभालने और डेटा को तेज़ व सुरक्षित रखने के लिए इस्तेमाल होता है।`,
    collections: (l, t) => `${l} में "${t}" कई मानों या टेक्स्ट को व्यवस्थित रूप से स्टोर करने, खोजने और बदलने में मदद करता है।`,
    oop: (l, t) => `${l} में "${t}" Object-Oriented Programming (OOP) तरीके से साफ और दोबारा इस्तेमाल होने वाला कोड बनाने में मदद करता है।`,
    errors: (l, t) => `${l} में "${t}" प्रोग्राम चलते समय आने वाली त्रुटियों (errors) को बिना crash हुए सुरक्षित रूप से संभालने के लिए उपयोग होता है।`,
    async: (l, t) => `${l} में "${t}" फ़ाइलों को पढ़ने/लिखने या कई कामों को बिना रुके (async/concurrent) चलाने के लिए इस्तेमाल होता है।`,
    sql: (_, t) => `SQL में "${t}" डेटाबेस टेबल से सही डेटा निकालने, फ़िल्टर करने या अपडेट करने के लिए उपयोग किया जाता है।`,
    general: (l, t) => `${l} में "${t}" साफ, तेज़ और बिना गलती वाला प्रोग्राम लिखने में मदद करने वाला एक महत्वपूर्ण कॉन्सेप्ट है।`,
  },
};

const ROMANIZED_CORE: Record<Exclude<RegionalLanguage, 'tamil'>, Record<TopicSlot, (lang: string, title: string) => string>> = {
  kannada: {
    output: (l, t) => `${l} nalli "${t}" andre program-na output screen mele torisoke mattu correct syntax bariyoke use aagutte.`,
    comment: (l, t) => `${l} nalli "${t}" andre code olage namage artha aaguvanta notes bariyoke use aagutte; compiler idanna run maadalla.`,
    variables: (l, t) => `${l} nalli "${t}" andre data-vanna memory nalli hesaru kottu store maadoke mattu correct data type ge change maadoke use aagutte.`,
    operators: (l, t) => `${l} nalli "${t}" andre numbers mattu values calculate maadoke, compare maadoke use aagura main tool.`,
    conditionals: (l, t) => `${l} nalli "${t}" andre ondu condition true aa false aa anta check maadi aa prakara code run maadoke use aagutte.`,
    loops: (l, t) => `${l} nalli "${t}" andre onde kelasa matte matte maadoke (loop), bekaadaga stop maadoke (break), illa next step ge hogoke (continue) use aagutte.`,
    functions: (l, t) => `${l} nalli "${t}" andre code-anna chikka reusable parts aagi divide maadi input kottu output tegedukolloke help maadutte.`,
    memory: (l, t) => `${l} nalli "${t}" andre computer memory address-anna direct aagi handle maadoke mattu data fast aagi store maadoke use aagutte.`,
    collections: (l, t) => `${l} nalli "${t}" andre tumba values illa text-anna neat aagi store maadi search mattu update maadoke use aagutte.`,
    oop: (l, t) => `${l} nalli "${t}" andre Object-Oriented Programming (OOP) style nalli clean mattu reusable code design maadoke help maadutte.`,
    errors: (l, t) => `${l} nalli "${t}" andre program run aaguvaga baruva errors-anna crash aagade safe aagi handle maadoke use aagutte.`,
    async: (l, t) => `${l} nalli "${t}" andre files read/write maadoke illa multiple tasks block aagade (async) run maadoke use aagutte.`,
    sql: (_, t) => `SQL nalli "${t}" andre database tables inda bekaada data exact aagi fetch, filter illa update maadoke use aagutte.`,
    general: (l, t) => `${l} nalli "${t}" andre clean, fast mattu error-free program bariyoke help maaduva mukhya concept.`,
  },
  malayalam: {
    output: (l, t) => `${l}-il "${t}" ennal program-inte output screen-il kaanikkanum correct syntax ezhuthanum upayogikkunnu.`,
    comment: (l, t) => `${l}-il "${t}" ennal code-inullil namukku manasilakuna notes ezhuthan sahayikkum; compiler ithu run cheyyilla.`,
    variables: (l, t) => `${l}-il "${t}" ennal data-ku oru peru nalki memory-il store cheyyanum correct data type-lekk maattanum upayogikkunnu.`,
    operators: (l, t) => `${l}-il "${t}" ennal numbers-um values-um calculate cheyyanum compare cheyyanum upayogikkunna tool aanu.`,
    conditionals: (l, t) => `${l}-il "${t}" ennal oru condition true aano false aano ennu check cheythu athinu anusarichu code run cheyyan upayogikkunnu.`,
    loops: (l, t) => `${l}-il "${t}" ennal ore karyam veendum veendum cheyyanum (loop), vendappol nirthanum (break) adutha round-ilekk pokanum (continue) upayogikkunnu.`,
    functions: (l, t) => `${l}-il "${t}" ennal code-ine cheriya reusable pieces aakki input koduthu output edukkan sahayikkunnu.`,
    memory: (l, t) => `${l}-il "${t}" ennal computer memory address direct aayi handle cheyyanum data fast & safe aayi store cheyyanum upayogikkunnu.`,
    collections: (l, t) => `${l}-il "${t}" ennal kure values allengil text neat aayi store cheythu search & update cheyyan sahayikkunnu.`,
    oop: (l, t) => `${l}-il "${t}" ennal Object-Oriented Programming (OOP) reethiyil clean & reusable code design cheyyan upayogikkunnu.`,
    errors: (l, t) => `${l}-il "${t}" ennal program run aakumbol varunna errors crash aakathe safe aayi handle cheyyan sahayikkunnu.`,
    async: (l, t) => `${l}-il "${t}" ennal files read/write cheyyanum pala tasks block aakathe (async) run cheyyanum upayogikkunnu.`,
    sql: (_, t) => `SQL-il "${t}" ennal database tables-il ninnu vendunna data krithyamayi edukkanum filter/update cheyyanum upayogikkunnu.`,
    general: (l, t) => `${l}-il "${t}" ennal clean, fast, error-illatha program ezhuthan sahayikkunna pradhana concept aanu.`,
  },
  telugu: {
    output: (l, t) => `${l} lo "${t}" ante program output ni screen meeda chupinchadaniki mariyu correct syntax rayadaniki use chestaru.`,
    comment: (l, t) => `${l} lo "${t}" ante code lopala manaku artham ayye notes rayadaniki help chestundi; compiler deenni run cheyadu.`,
    variables: (l, t) => `${l} lo "${t}" ante data ni memory lo oka peru petti store cheyadaniki mariyu correct data type ki marchadaniki use avutundi.`,
    operators: (l, t) => `${l} lo "${t}" ante numbers mariyu values ni calculate cheyadaniki, compare cheyadaniki upayogapade tool.`,
    conditionals: (l, t) => `${l} lo "${t}" ante oka condition true aa false aa ani check chesi daani prakaram code run cheyadaniki use avutundi.`,
    loops: (l, t) => `${l} lo "${t}" ante okate pani malli malli cheyadaniki (loop), avasaram unnappudu aapadaniki (break) leda next step ki velladaniki (continue) use chestaru.`,
    functions: (l, t) => `${l} lo "${t}" ante code ni chinna reusable blocks ga divide chesi input ichi output teesukovadaniki help chestundi.`,
    memory: (l, t) => `${l} lo "${t}" ante computer memory address ni direct ga handle cheyadaniki mariyu data fast & safe ga store cheyadaniki use avutundi.`,
    collections: (l, t) => `${l} lo "${t}" ante chala values leda text ni neat ga store chesi search & update cheyadaniki help chestundi.`,
    oop: (l, t) => `${l} lo "${t}" ante Object-Oriented Programming (OOP) style lo clean & reusable code design cheyadaniki use avutundi.`,
    errors: (l, t) => `${l} lo "${t}" ante program run ayyetappudu vache errors ni crash avvakunda safe ga handle cheyadaniki use chestaru.`,
    async: (l, t) => `${l} lo "${t}" ante files read/write cheyadaniki leda multiple tasks block avvakunda (async) run cheyadaniki use avutundi.`,
    sql: (_, t) => `SQL lo "${t}" ante database tables nundi kavalsina data ni exact ga fetch, filter leda update cheyadaniki use chestaru.`,
    general: (l, t) => `${l} lo "${t}" ante clean, fast & error-free program rayadaniki help chese important concept.`,
  },
  hindi: {
    output: (l, t) => `${l} mein "${t}" ka matlab program ka output screen par dikhana aur sahi basic syntax likhna hai.`,
    comment: (l, t) => `${l} mein "${t}" code ke andar samajhne ke liye notes likhne mein help karta hai; compiler ise run nahi karta.`,
    variables: (l, t) => `${l} mein "${t}" data ko memory mein ek naam dekar store karne aur sahi data type mein badalne ke liye use hota hai.`,
    operators: (l, t) => `${l} mein "${t}" numbers aur values ko calculate karne, compare karne aur conditions ke hisaab se badalne ka main tool hai.`,
    conditionals: (l, t) => `${l} mein "${t}" check karta hai ki condition true hai ya false, aur usi hisaab se code ka sahi path run karta hai.`,
    loops: (l, t) => `${l} mein "${t}" ek hi kaam baar-baar karne (loop), zaroorat par rokne (break) ya agle step par jaane (continue) ke liye use hota hai.`,
    functions: (l, t) => `${l} mein "${t}" code ko chhote reusable parts mein todne aur input lekar output return karne mein madad karta hai.`,
    memory: (l, t) => `${l} mein "${t}" computer memory address ko directly handle karne aur data fast & safe store karne ke liye use hota hai.`,
    collections: (l, t) => `${l} mein "${t}" bahut saari values ya text ko cleanly store, search aur update karne mein help karta hai.`,
    oop: (l, t) => `${l} mein "${t}" Object-Oriented Programming (OOP) style mein clean aur reusable code design karne ke liye use hota hai.`,
    errors: (l, t) => `${l} mein "${t}" program chalte waqt aane wale errors ko crash hue bina safely handle karne ke liye use hota hai.`,
    async: (l, t) => `${l} mein "${t}" files read/write karne ya multiple tasks ko bina block kiye (async) chalane mein help karta hai.`,
    sql: (_, t) => `SQL mein "${t}" database tables se zaroori data exact tarike se fetch, filter ya update karne ke liye use hota hai.`,
    general: (l, t) => `${l} mein "${t}" clean, fast aur bug-free program likhne mein madad karne wala ek important concept hai.`,
  },
};

const REGIONAL_FUNNY_QUIPS: Record<Exclude<RegionalLanguage, 'tamil'>, { native: string; romanized: string; funnyLine: string }> = {
  kannada: {
    native: 'ಪ್ರೋ ಟಿಪ್: ಕೋಡ್ ಒಂದೊಂದೇ ಸಾಲಾಗಿ ಬದಲಾಯಿಸಿ Run ಮಾಡಿ ನೋಡಿ — ತಪ್ಪು ಬಂದರೆ Bugsy ತಕ್ಷಣ ದಾರಿ ತೋರಿಸುತ್ತದೆ!',
    romanized: 'Pro tip: Code-anna ondonde line edit maadi Run maadi nodi — error bandre Bugsy immediate guide maadutte!',
    funnyLine: 'Code clean aagiddre compiler-u khushi, neevu-u khushi! Chikka chikka step alli test maadi.',
  },
  malayalam: {
    native: 'പ്രോ ടിപ്പ്: കോഡിൽ ചെറിയ മാറ്റങ്ങൾ വരുത്തി Run ചെയ്തു നോക്കൂ — എന്തെങ്കിലും പിഴവ് വന്നാൽ Bugsy ഉടനെ സഹായിക്കും!',
    romanized: 'Pro tip: Code-il cheriya changes cheythu Run cheythu nokkoo — error vannaal Bugsy udane guide cheyyum!',
    funnyLine: 'Syntax correct aayal code rocket pole odum—step-by-step aayi try cheyyoo!',
  },
  telugu: {
    native: 'ప్రో టిప్: కోడ్‌లో చిన్న చిన్న మార్పులు చేసి Run చేసి చూడండి — ఏదైనా తప్పు వస్తే Bugsy వెంటనే గైడ్ చేస్తుంది!',
    romanized: 'Pro tip: Code lo chinna chinna changes chesi Run chesi choodandi — error vaste Bugsy ventane guide chestundi!',
    funnyLine: 'Syntax correct ga unte code rocket laaga parugedutundi—step by step try cheyandi!',
  },
  hindi: {
    native: 'प्रो टिप: कोड में छोटे-छोटे बदलाव करके Run करें — कोई भी गलती आने पर Bugsy तुरंत सही रास्ता बताएगा!',
    romanized: 'Pro tip: Code mein chhote-chhote changes karke Run karke dekho — error aaye toh Bugsy turant guide karega!',
    funnyLine: 'Syntax sahi rakho aur step-by-step test karo—bug khud bhaag jayega!',
  },
};

export function buildRegionalContentForLang(params: {
  regionalLang: Exclude<RegionalLanguage, 'tamil'>;
  progLang: SupportedTutorialLanguage;
  langLabel: string;
  chapter: string;
  title: string;
  englishExplanation: string;
  expectedOutput: string;
}): RegionalTopicContent {
  const { regionalLang, progLang, langLabel, chapter, title, englishExplanation, expectedOutput } = params;
  const slot = detectSlot(progLang, title);
  const firstOut = expectedOutput ? expectedOutput.split('\n')[0].trim() : '';

  const nativeCore = NATIVE_CORE[regionalLang][slot](langLabel, title);
  const romanCore = ROMANIZED_CORE[regionalLang][slot](langLabel, title);
  const quip = REGIONAL_FUNNY_QUIPS[regionalLang];

  const outNativeMap: Record<Exclude<RegionalLanguage, 'tamil'>, string> = {
    kannada: firstOut ? ` ಕೆಳಗಿನ ಉದಾಹರಣೆಯನ್ನು Run ಮಾಡಿದರೆ "${firstOut}" ಎಂಬ output ಬರುತ್ತದೆ.` : '',
    malayalam: firstOut ? ` താഴെയുള്ള ഉദാഹരണം Run ചെയ്താൽ "${firstOut}" എന്ന output ലഭിക്കും.` : '',
    telugu: firstOut ? ` క్రింది ఉదాహరణను Run చేస్తే "${firstOut}" అనే output వస్తుంది.` : '',
    hindi: firstOut ? ` नीचे दिए गए उदाहरण को Run करने पर "${firstOut}" आउटपुट मिलेगा।` : '',
  };

  const outRomanMap: Record<Exclude<RegionalLanguage, 'tamil'>, string> = {
    kannada: firstOut ? ` Kelage iruva example Run maadidre "${firstOut}" anta output barutte.` : '',
    malayalam: firstOut ? ` Thazhe ulla example Run cheythal "${firstOut}" ennu output kittum.` : '',
    telugu: firstOut ? ` Kinda unna example Run cheste "${firstOut}" ani output vastundi.` : '',
    hindi: firstOut ? ` Neeche diya example Run karne par "${firstOut}" output aayega.` : '',
  };

  const deepNativeMap: Record<Exclude<RegionalLanguage, 'tamil'>, string> = {
    kannada: `ಏಕೆ ಇದು ಮುಖ್ಯ (${langLabel} — ${chapter}): "${title}" ಕಲಿಯುವಾಗ syntax ಅನ್ನು ಕಂಠಪಾಠ ಮಾಡದೆ, ಪ್ರತಿ ಸಾಲೂ memory ಯಲ್ಲಿ ಏನು ಮಾಡುತ್ತದೆ ಎಂಬುದನ್ನು ಗಮನಿಸಿ.\n\nಸಾರಾಂಶ: ${englishExplanation}`,
    malayalam: `എന്തുകൊണ്ട് ഇത് പ്രധാനമാണ് (${langLabel} — ${chapter}): "${title}" പഠിക്കുമ്പോൾ syntax കാണാതെ പഠിക്കാതെ, ഓരോ വരിയും memory-യിൽ എന്താണ് ചെയ്യുന്നതെന്ന് ശ്രദ്ധിക്കൂ.\n\nചുരുക്കം: ${englishExplanation}`,
    telugu: `ఇది ఎందుకు ముఖ్యం (${langLabel} — ${chapter}): "${title}" నేర్చుకునేటప్పుడు syntax ను బట్టీ పట్టకుండా, ప్రతి లైన్ memory లో ఏం చేస్తుందో గమనించండి.\n\nసారాంశం: ${englishExplanation}`,
    hindi: `यह क्यों ज़रूरी है (${langLabel} — ${chapter}): "${title}" सीखते समय syntax रटने के बजाय यह समझें कि हर लाइन memory में क्या बदलती है।\n\nसारांश: ${englishExplanation}`,
  };

  const deepRomanMap: Record<Exclude<RegionalLanguage, 'tamil'>, string> = {
    kannada: `Idhu yake mukhya (${langLabel} — ${chapter}): "${title}" kaliyuvaga syntax batti hodede, prathi line memory nalli enu maadutte anta nodi.\n\nSummary: ${englishExplanation}`,
    malayalam: `Ithu enthukond mukhyam (${langLabel} — ${chapter}): "${title}" padikkumbol syntax mug-up cheyyathe, oro line-um memory-il enthu cheyyunnu ennu sradhikkoo.\n\nSummary: ${englishExplanation}`,
    telugu: `Idi enduku mukhyam (${langLabel} — ${chapter}): "${title}" nerchukunetappudu syntax batti kottakunda, prathi line memory lo em chestundo gamaninchandi.\n\nSummary: ${englishExplanation}`,
    hindi: `Yeh kyun zaroori hai (${langLabel} — ${chapter}): "${title}" seekhte waqt syntax ratne ke bajay har line memory mein kya karti hai yeh samjho.\n\nSummary: ${englishExplanation}`,
  };

  const exNoteNativeMap: Record<Exclude<RegionalLanguage, 'tamil'>, string> = {
    kannada: firstOut
      ? `ಈ ${langLabel} "${title}" ಉದಾಹರಣೆಯನ್ನು Run ಮಾಡಿ ನೋಡಿ — ಮೌಲ್ಯಗಳನ್ನು ಬದಲಾಯಿಸಿದರೆ "${firstOut}" output ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ಎಂದು ಲೈವ್ ಆಗಿ ನೋಡಬಹುದು.`
      : `ಈ ${langLabel} "${title}" ಉದಾಹರಣೆಯಲ್ಲಿನ ಮೌಲ್ಯಗಳನ್ನು ಬದಲಾಯಿಸಿ Live Compiler ನಲ್ಲಿ Run ಮಾಡಿ ನೋಡಿ.`,
    malayalam: firstOut
      ? `ഈ ${langLabel} "${title}" ഉദാഹരണം Run ചെയ്തു നോക്കൂ — മൂല്യങ്ങൾ മാറ്റിയാൽ "${firstOut}" output എങ്ങനെ മാറുന്നു എന്ന് തത്സമയം കാണാം.`
      : `ഈ ${langLabel} "${title}" ഉദാഹരണത്തിലെ മൂല്യങ്ങൾ മാറ്റി Live Compiler-ൽ Run ചെയ്തു നോക്കൂ.`,
    telugu: firstOut
      ? `ఈ ${langLabel} "${title}" ఉదాహరణను Run చేసి చూడండి — విలువలను మార్చితే "${firstOut}" output ఎలా మారుతుందో లైవ్‌లో చూడవచ్చు.`
      : `ఈ ${langLabel} "${title}" ఉదాహరణలోని విలువలను మార్చి Live Compiler లో Run చేసి చూడండి.`,
    hindi: firstOut
      ? `इस ${langLabel} "${title}" उदाहरण को Run करके देखें — मान बदलने पर "${firstOut}" आउटपुट कैसे बदलता है, लाइव देखें।`
      : `इस ${langLabel} "${title}" उदाहरण के मान बदलकर Live Compiler में Run करके देखें।`,
  };

  const exNoteRomanMap: Record<Exclude<RegionalLanguage, 'tamil'>, string> = {
    kannada: firstOut
      ? `Ee ${langLabel} "${title}" example Run maadi nodi — values change maadidre "${firstOut}" output hege change aagutte anta live nodabahudu.`
      : `Ee ${langLabel} "${title}" example nalli values change maadi Live Compiler nalli Run maadi nodi.`,
    malayalam: firstOut
      ? `Ee ${langLabel} "${title}" example Run cheythu nokkoo — values maattiyal "${firstOut}" output engane maarunnu ennu live kaanam.`
      : `Ee ${langLabel} "${title}" example-ile values maatti Live Compiler-il Run cheythu nokkoo.`,
    telugu: firstOut
      ? `Ee ${langLabel} "${title}" example Run chesi choodandi — values marchite "${firstOut}" output ela marutundo live choodavachu.`
      : `Ee ${langLabel} "${title}" example lo values marchi Live Compiler lo Run chesi choodandi.`,
    hindi: firstOut
      ? `Is ${langLabel} "${title}" example ko Run karke dekho — values change karne par "${firstOut}" output kaise badalta hai live dikhega.`
      : `Is ${langLabel} "${title}" example ki values badalkar Live Compiler mein Run karke dekho.`,
  };

  return {
    explanationNative: `${nativeCore}${outNativeMap[regionalLang]}`,
    explanationRomanized: `${romanCore}${outRomanMap[regionalLang]}`,
    extendedNative: deepNativeMap[regionalLang],
    extendedRomanized: deepRomanMap[regionalLang],
    exampleNoteNative: exNoteNativeMap[regionalLang],
    exampleNoteRomanized: exNoteRomanMap[regionalLang],
    exampleFunnyNative: quip.native,
    exampleFunnyRomanized: quip.romanized,
    funnyLine: quip.funnyLine,
  };
}

export function buildAllRegionalContent(params: {
  progLang: SupportedTutorialLanguage;
  langLabel: string;
  chapter: string;
  title: string;
  englishExplanation: string;
  expectedOutput: string;
}): Record<Exclude<RegionalLanguage, 'tamil'>, RegionalTopicContent> {
  return {
    kannada: buildRegionalContentForLang({ ...params, regionalLang: 'kannada' }),
    malayalam: buildRegionalContentForLang({ ...params, regionalLang: 'malayalam' }),
    telugu: buildRegionalContentForLang({ ...params, regionalLang: 'telugu' }),
    hindi: buildRegionalContentForLang({ ...params, regionalLang: 'hindi' }),
  };
}
