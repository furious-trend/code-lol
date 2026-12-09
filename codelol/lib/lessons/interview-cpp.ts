// agent-notes: { ctx: "W3Schools-aligned Interview & STL C++ lessons covering Structs & Enums, std::string Methods, Templates, List/Set/Deque, Sorting, Maps, Date/Time, and Lambdas", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const cppInterviewLessons: Lesson[] = [
  {
    id: 31,
    chapter: "Chapter 9: C++ Structs, Enums & Strings",
    tier: "Interview",
    title: "C++ Structures (struct) & Enums",
    sticker: "🏗️",
    codeExample: "#include <iostream>\nusing namespace std;\n\nstruct Car {\n    string brand;\n    int year;\n};\nenum Level { LOW = 1, MEDIUM = 2, HIGH = 3 };\n\nint main() {\n    Car myCar = {\"Toyota\", 2024};\n    Level lvl = HIGH;\n    cout << myCar.brand << \" | \" << lvl << endl;\n    return 0;\n}",
    expectedOutput: "Toyota | 3",
    gifKeyword: "building",
    miniQuizQuestion: {
      question: "What is the main difference between a struct and a class in C++?",
      options: ["Structs cannot have methods", "Struct members are public by default; class members are private by default", "Structs cannot hold strings", "Classes are faster"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Create a struct with fields", code: "struct User { string name; int xp; };\nUser u = {\"Sam\", 150};" }
    ],
    biteSized: {
      meaning: "Structs group related variables of different types (public by default), and enums define named integer constants.",
      funnyEgTamil: "Struct na ellam public-ah irukkura open plate; Class na private lock potta tiffin box!",
      funnyEgGeneral: "Structs default to public; classes default to private."
    }
  },
  {
    id: 32,
    chapter: "Chapter 9: C++ Structs, Enums & Strings",
    tier: "Interview",
    title: "C++ std::string & getline()",
    sticker: "📜",
    codeExample: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string txt = \"CodeLOL\";\n    cout << txt.length() << \" | \" << txt[0] << endl;\n    return 0;\n}",
    expectedOutput: "7 | C",
    gifKeyword: "typing",
    miniQuizQuestion: {
      question: "Why use getline(cin, fullName) instead of cin >> fullName in C++?",
      options: ["cin >> stops reading at whitespace/spaces", "getline is faster", "cin doesn't work with strings", "getline removes vowels"],
      correctAnswerIndex: 0
    },
    examples: [
      { explanation: "Read a full line with spaces", code: "string fullName;\ngetline(cin, fullName);" }
    ],
    biteSized: {
      meaning: "std::string provides .length(), .append(), and character indexing [0]. Use getline(cin, s) whenever input has spaces.",
      funnyEgTamil: "'cin >>' space paathale stop aagidum! Full sentence venum na 'getline(cin, s)' use pannu.",
      funnyEgGeneral: "cin >> stops at spaces; getline() grabs the whole line."
    }
  },
  {
    id: 33,
    chapter: "Chapter 9: C++ Structs, Enums & Strings",
    tier: "Interview",
    title: "C++ Templates (Generic Programming)",
    sticker: "🧩",
    codeExample: "#include <iostream>\nusing namespace std;\n\ntemplate <typename T>\nT getMax(T a, T b) {\n    return (a > b) ? a : b;\n}\n\nint main() {\n    cout << getMax(3, 7) << \" | \" << getMax(3.5, 2.1) << endl;\n    return 0;\n}",
    expectedOutput: "7 | 3.5",
    gifKeyword: "puzzle",
    miniQuizQuestion: {
      question: "What do C++ templates enable?",
      options: ["HTML rendering", "Writing generic functions/classes that work with any data type", "Faster file reading", "Manual garbage collection"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Templates let you write a single function or class using a placeholder type <typename T> that works for int, double, or string.",
      funnyEgTamil: "Orey function template ezhudha int-kum work aagum, double-kum work aagum—copy-paste illa!",
      funnyEgGeneral: "Write one generic blueprint that adapts to any data type."
    }
  },
  {
    id: 34,
    chapter: "Chapter 10: C++ STL & Algorithms",
    tier: "Interview",
    title: "Sorting & Iterators with STL",
    sticker: "🗂️",
    codeExample: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {3, 1, 4, 2};\n    sort(v.begin(), v.end());\n    cout << v[0] << endl;\n    return 0;\n}",
    expectedOutput: "1",
    gifKeyword: "sorting",
    miniQuizQuestion: {
      question: "What is the time complexity of std::sort?",
      options: ["O(n)", "O(n^2)", "O(n log n)", "O(1)"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Loop using an iterator", code: "for (auto it = v.begin(); it != v.end(); ++it) { cout << *it << \" \"; }" }
    ],
    biteSized: {
      meaning: "STL algorithms like sort() and find() work across containers via iterators (begin() and end()).",
      funnyEgTamil: "Bubble sort ezhudhi thalavali vara vekkaama, ready-made std::sort() podu!",
      funnyEgGeneral: "Use std::sort(v.begin(), v.end()) instead of reinventing sorting."
    }
  },
  {
    id: 35,
    chapter: "Chapter 10: C++ STL & Algorithms",
    tier: "Interview",
    title: "Maps, Sets & Unordered Maps",
    sticker: "🗺️",
    codeExample: "#include <iostream>\n#include <map>\n#include <set>\nusing namespace std;\n\nint main() {\n    map<string, int> ages;\n    ages[\"Alice\"] = 25;\n    set<int> uniq = {1, 1, 2};\n    cout << ages[\"Alice\"] << \" | \" << uniq.size() << endl;\n    return 0;\n}",
    expectedOutput: "25 | 2",
    gifKeyword: "map",
    miniQuizQuestion: {
      question: "How are elements ordered in a std::map?",
      options: ["Insertion order", "Randomly", "By Key (ascending)", "By Value"],
      correctAnswerIndex: 2
    },
    biteSized: {
      meaning: "std::map stores sorted key-value pairs (O(log n)); std::set stores unique sorted items; unordered_map gives O(1) hash lookups.",
      funnyEgTamil: "Phone contact list maari: name (key) kudutha number (value) instant-ah kedaikkum!",
      funnyEgGeneral: "Maps pair keys to values; sets automatically remove duplicates."
    }
  },
  {
    id: 36,
    chapter: "Chapter 10: C++ STL & Algorithms",
    tier: "Interview",
    title: "Lambda Expressions & Date/Time",
    sticker: "λ",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    auto add = [](int a, int b) { return a + b; };\n    cout << add(3, 4) << endl;\n    return 0;\n}",
    expectedOutput: "7",
    gifKeyword: "fast",
    miniQuizQuestion: {
      question: "What is a lambda in C++?",
      options: ["An anonymous inline function", "A type of loop", "A smart pointer", "A macro"],
      correctAnswerIndex: 0
    },
    examples: [
      { explanation: "Get current timestamp with <ctime>", code: "#include <ctime>\ntime_t now = time(NULL);" }
    ],
    biteSized: {
      meaning: "Lambdas ([](params) { body }) create inline anonymous functions for callbacks and STL algorithms, while <ctime> handles timestamps.",
      funnyEgTamil: "Thaniya function declare pannaama spot-la ezhudhi mudikkura use-and-throw function!",
      funnyEgGeneral: "An inline mini-function right where you need it."
    }
  },
  {
    id: 37,
    chapter: "Chapter 11: C++ Advanced OOP & STL",
    tier: "Interview",
    title: "C++ Multiple & Multilevel Inheritance",
    sticker: "🧬",
    codeExample: "#include <iostream>\nusing namespace std;\n\nclass Father { public: void skillA() { cout << \"Code \"; } };\nclass Mother { public: void skillB() { cout << \"Design\"; } };\nclass Child : public Father, public Mother {};\n\nint main() {\n    Child c;\n    c.skillA();\n    c.skillB();\n    return 0;\n}",
    expectedOutput: "Code Design",
    gifKeyword: "dna",
    miniQuizQuestion: {
      question: "Does C++ allow a single class to inherit from more than one base class?",
      options: ["No, never", "Yes, using comma-separated base classes", "Only with structs", "Only with templates"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Unlike Java, C++ supports multiple inheritance (`class Child : public A, public B`) as well as multilevel chains and `protected` access.",
      funnyEgTamil: "Appa skill + Amma skill rendu-me orey Child class-kulla inherit aagum!",
      funnyEgGeneral: "C++ lets a class inherit traits from multiple parents at once."
    }
  },
  {
    id: 38,
    chapter: "Chapter 11: C++ Advanced OOP & STL",
    tier: "Interview",
    title: "C++ List, Deque & Queue (STL)",
    sticker: "📬",
    codeExample: "#include <iostream>\n#include <deque>\n#include <queue>\nusing namespace std;\n\nint main() {\n    deque<int> dq = {2, 3};\n    dq.push_front(1);\n    queue<string> q;\n    q.push(\"First\");\n    cout << dq.front() << \" | \" << q.front() << endl;\n    return 0;\n}",
    expectedOutput: "1 | First",
    gifKeyword: "queue",
    miniQuizQuestion: {
      question: "Which STL container allows fast push and pop at BOTH the front and back?",
      options: ["stack", "vector", "deque", "set"],
      correctAnswerIndex: 2
    },
    biteSized: {
      meaning: "deque (double-ended queue) supports fast front and back inserts; list is doubly-linked; queue follows strict FIFO order.",
      funnyEgTamil: "Bus line-la front-layum back-layum enter aagura VIP pass dhaan deque!",
      funnyEgGeneral: "Deque opens doors at both ends; queue strictly serves first-come, first-served."
    }
  },
  {
    id: 39,
    chapter: "Chapter 11: C++ Advanced OOP & STL",
    tier: "Interview",
    title: "C++ Read Files (ifstream & getline)",
    sticker: "📖",
    codeExample: "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ifstream MyFile(\"notes.txt\");\n    string line;\n    if (getline(MyFile, line)) { cout << line << endl; }\n    else { cout << \"Ready to read files!\" << endl; }\n    MyFile.close();\n    return 0;\n}",
    expectedOutput: "Ready to read files!",
    gifKeyword: "reading",
    miniQuizQuestion: {
      question: "Which <fstream> class is used specifically to READ from a file in C++?",
      options: ["ofstream", "ifstream", "readstream", "iostream"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Use ifstream with a `while (getline(MyFile, line))` loop to read a file line by line, then call MyFile.close().",
      funnyEgTamil: "ofstream na write (Output), ifstream na read (Input)—letter 'o' and 'i' nyabagam vachiko!",
      funnyEgGeneral: "ofstream writes out; ifstream reads in."
    }
  },
  {
    id: 48,
    chapter: "Chapter 10: C++ STL & Algorithms",
    tier: "Interview",
    title: "Move Semantics (std::move)",
    sticker: "🚚",
    codeExample: "#include <iostream>\n#include <string>\n#include <utility>\nusing namespace std;\n\nint main() {\n    string a = \"CodeLOL\";\n    string b = move(a);\n    cout << b << \" (len=\" << a.size() << \")\" << endl;\n    return 0;\n}",
    expectedOutput: "CodeLOL (len=0)",
    gifKeyword: "moving truck",
    miniQuizQuestion: {
      question: "What does std::move(obj) actually do at runtime?",
      options: ["Copies the object deeply", "Casts obj to an rvalue reference so its resources can be transferred instead of copied", "Deletes obj immediately", "Sorts a vector"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Move semantics let C++ transfer ownership of heap buffers (like huge strings or vectors) in O(1) time instead of deep-copying every byte.",
      meaningGeneral: "std::move transfers ownership instead of making expensive deep copies.",
      funnyEgTamil: "Veedu shift pannumbodhu xerox edukkama box-a apdiye thookittu poradhu dhaan std::move!",
      funnyEgGeneral: "Why photocopy an entire library when you can just hand over the keys?"
    }
  },
  {
    id: 49,
    chapter: "Chapter 11: C++ Advanced OOP & STL",
    tier: "Interview",
    title: "Namespaces & Header Guards",
    sticker: "🗂️",
    codeExample: "#include <iostream>\nnamespace Game {\n    int score() { return 100; }\n}\n\nint main() {\n    std::cout << Game::score() << std::endl;\n    return 0;\n}",
    expectedOutput: "100",
    gifKeyword: "folders",
    miniQuizQuestion: {
      question: "Why should you avoid 'using namespace std;' inside C++ header (.h) files?",
      options: ["It causes syntax errors in main()", "It pollutes the global namespace of every file that #includes the header", "It disables templates", "It slows down loops"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Namespaces prevent name collisions across large C++ projects, and header guards (#pragma once or #ifndef) prevent duplicate definitions when headers are included multiple times.",
      meaningGeneral: "Group symbols cleanly with namespaces and guard headers with #pragma once.",
      funnyEgTamil: "Header file-la 'using namespace std;' potta ella file-kum name clash spread aagidum!",
      funnyEgGeneral: "Namespaces keep your functions from fighting over the same name."
    }
  }
];
