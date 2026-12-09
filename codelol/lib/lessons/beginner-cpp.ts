// agent-notes: { ctx: "W3Schools-aligned Beginner C++ lessons covering Syntax, Output, Comments, Variables, Data Types, Operators, Strings, Math, Booleans, If/Else, and Switch", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const cppBeginnerLessons: Lesson[] = [
  {
    id: 1,
    chapter: "Chapter 1: C++ Syntax & Basics",
    tier: "Beginner",
    title: "C++ Syntax & Output",
    sticker: "🔷",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello C++!\" << endl;\n    return 0;\n}",
    expectedOutput: "Hello C++!",
    gifKeyword: "hello world",
    miniQuizQuestion: {
      question: "Which operator is used with cout to output data in C++?",
      options: [">>", "<<", "::", "++"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Print text using cout", code: "cout << \"Hello World!\" << endl;" },
      { explanation: "Print numbers and math", code: "cout << 10 + 5 << endl;" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "cout",
        expectedMessage: "You need to use 'cout' to output text in C++."
      }
    ],
    biteSized: {
      meaning: "C++ programs start inside main(). #include <iostream> gives you cout (character output) and << inserts text onto the screen.",
      meaningGeneral: "cout prints text to the console using the << operator.",
      funnyEgTamil: "cout potta dhaan screen-la theriyum—<< arrow-va right side illa, cout pakkam thiruppu!",
      funnyEgGeneral: "cout is your megaphone to the world."
    }
  },
  {
    id: 2,
    chapter: "Chapter 1: C++ Syntax & Basics",
    tier: "Beginner",
    title: "C++ Comments",
    sticker: "💬",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Single-line comment\n    /* Multi-line\n       comment */\n    cout << \"Comments work!\" << endl;\n    return 0;\n}",
    expectedOutput: "Comments work!",
    gifKeyword: "secret note",
    miniQuizQuestion: {
      question: "Which symbol begins a single-line comment in C++?",
      options: ["#", "//", "--", "/*"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Single-line comment", code: "// Note for humans\ncout << \"Hi\";" },
      { explanation: "Multi-line comment", code: "/* Skipped */\ncout << 42;" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "//|/\\*",
        expectedMessage: "Add a '//' or '/* ... */' comment."
      }
    ],
    biteSized: {
      meaning: "Comments document your C++ code for humans and are ignored by the compiler.",
      meaningGeneral: "Use // for one line or /* ... */ for multi-line notes.",
      funnyEgTamil: "Exam paper-la side-la pencil-la ezhudhi vekkira hint maari!",
      funnyEgGeneral: "Notes so future-you understands what past-you was thinking."
    }
  },
  {
    id: 3,
    chapter: "Chapter 1: C++ Syntax & Basics",
    tier: "Beginner",
    title: "C++ Variables & Constants",
    sticker: "📦",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int slices = 4;\n    const int MAX_SLICES = 8;\n    cout << \"I ate \" << slices << \" of \" << MAX_SLICES << \" slices!\" << endl;\n    return 0;\n}",
    expectedOutput: "I ate 4 of 8 slices!",
    gifKeyword: "eating pizza",
    miniQuizQuestion: {
      question: "Which keyword makes a C++ variable read-only (cannot be modified)?",
      options: ["final", "readonly", "const", "fixed"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Declare and reassign a variable", code: "int score = 10;\nscore = 25;\ncout << score;" },
      { explanation: "Lock a value with const", code: "const int YEAR = 2026;\ncout << YEAR;" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\b(int|const|double)\\b",
        expectedMessage: "Declare a C++ variable using int, double, or const."
      }
    ],
    biteSized: {
      meaning: "Variables store data values with a specific type. Adding 'const' locks a variable so it cannot be changed later.",
      meaningGeneral: "Variables hold values; const makes them unchangeable.",
      funnyEgTamil: "Normal dabba na maathalam; 'const' na seal potta dabba!",
      funnyEgGeneral: "const is a padlock on your variable."
    }
  },
  {
    id: 4,
    chapter: "Chapter 1: C++ Syntax & Basics",
    tier: "Beginner",
    title: "C++ Data Types",
    sticker: "🏷️",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int level = 5;\n    double gpa = 9.5;\n    char grade = 'A';\n    bool ok = true;\n    cout << level << \" | \" << gpa << \" | \" << grade << \" | \" << ok << endl;\n    return 0;\n}",
    expectedOutput: "5 | 9.5 | A | 1",
    gifKeyword: "labels",
    miniQuizQuestion: {
      question: "Which C++ data type stores decimal numbers like 9.5?",
      options: ["int", "char", "double", "bool"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Numeric and character types", code: "int a = 7;\ndouble b = 3.14;\nchar c = 'Z';" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\b(int|double|char|bool)\\b",
        expectedMessage: "Declare variables using C++ data types."
      }
    ],
    biteSized: {
      meaning: "Core C++ types include int (whole numbers), double (decimals), char (single character in ''), bool (true/false), and string.",
      meaningGeneral: "Pick the right type for numbers, decimals, characters, or true/false.",
      funnyEgTamil: "Ovvoru data-kum correct dabba choose pannu—illana compiler thittum!",
      funnyEgGeneral: "Every value in C++ needs the right-sized box."
    }
  },
  {
    id: 5,
    chapter: "Chapter 1: C++ Syntax & Basics",
    tier: "Beginner",
    title: "C++ Operators",
    sticker: "➗",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int sum = 12 + 8;\n    int rem = 10 % 3;\n    cout << \"Sum: \" << sum << \" | Rem: \" << rem << endl;\n    return 0;\n}",
    expectedOutput: "Sum: 20 | Rem: 1",
    gifKeyword: "calculator",
    miniQuizQuestion: {
      question: "Which operator returns the remainder of integer division in C++?",
      options: ["/", "%", "//", "mod"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Assignment shorthand", code: "int x = 10;\nx += 5;\ncout << x;" },
      { explanation: "Logical AND (&&)", code: "int a = 5;\ncout << (a > 2 && a < 10);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "[+\\-*/%]",
        expectedMessage: "Use an arithmetic operator (+, -, *, /, or %)."
      }
    ],
    biteSized: {
      meaning: "C++ operators cover math (+, -, *, /, %), assignment (+=), comparison (==, !=, >, <), and logic (&&, ||, !).",
      meaningGeneral: "Symbols for math, comparisons, and boolean logic.",
      funnyEgTamil: "10 samosa-va 3 perukku share panna meedhi 1—adhaan '%'!",
      funnyEgGeneral: "% gives you the leftover slice."
    }
  },
  {
    id: 6,
    chapter: "Chapter 2: Strings, Math & Logic",
    tier: "Beginner",
    title: "C++ Strings",
    sticker: "📜",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    char brand[] = \"CodeLOL!\";\n    cout << brand << endl;\n    return 0;\n}",
    expectedOutput: "CodeLOL!",
    gifKeyword: "typing fast",
    miniQuizQuestion: {
      question: "Which header file provides the std::string class in standard C++?",
      options: ["<iostream>", "<string>", "<cmath>", "<cstdio>"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Print a character array string", code: "char word[] = \"C++\";\ncout << word << endl;" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "char|string",
        expectedMessage: "Declare a string using char[] or string."
      }
    ],
    biteSized: {
      meaning: "C++ supports both C-style character arrays (char brand[] = \"CodeLOL!\") and the <string> class for storing and printing text.",
      meaningGeneral: "Strings store sequences of characters in double quotes.",
      funnyEgTamil: "Double quotes \"\" kulla ezhudhuna text ellam string dhaan!",
      funnyEgGeneral: "Put text inside double quotes and cout prints it right out."
    }
  },
  {
    id: 7,
    chapter: "Chapter 2: Strings, Math & Logic",
    tier: "Beginner",
    title: "C++ Math",
    sticker: "📐",
    codeExample: "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n    cout << sqrt(64) << \" | \" << abs(-9) << endl;\n    return 0;\n}",
    expectedOutput: "8 | 9",
    gifKeyword: "math genius",
    miniQuizQuestion: {
      question: "Which header file provides functions like sqrt() and round() in C++?",
      options: ["<math>", "<cmath>", "<calc>", "<numbers>"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Square root and power", code: "#include <cmath>\ncout << sqrt(25) << \" \" << pow(2, 3);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "sqrt|pow|abs|cmath",
        expectedMessage: "Use a C++ math function like sqrt() or abs()."
      }
    ],
    biteSized: {
      meaning: "Include <cmath> for fast math functions like sqrt(), pow(), abs(), ceil(), and floor().",
      meaningGeneral: "<cmath> gives you built-in square roots, powers, and rounding.",
      funnyEgTamil: "Calculator theda vendam—<cmath> include panna podhum!",
      funnyEgGeneral: "Let <cmath> do the heavy arithmetic for you."
    }
  },
  {
    id: 8,
    chapter: "Chapter 2: Strings, Math & Logic",
    tier: "Beginner",
    title: "C++ Booleans",
    sticker: "✅",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    bool isCppFast = true;\n    int x = 10;\n    cout << isCppFast << \" | \" << (x > 20) << endl;\n    return 0;\n}",
    expectedOutput: "1 | 0",
    gifKeyword: "thumbs up",
    miniQuizQuestion: {
      question: "By default, what does cout print for a boolean value of true?",
      options: ["true", "1", "yes", "T"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Boolean comparisons", code: "int age = 20;\ncout << (age >= 18);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "bool|true|false|>|<|==",
        expectedMessage: "Use a bool variable or comparison expression."
      }
    ],
    biteSized: {
      meaning: "A bool holds true (printed as 1) or false (printed as 0). Comparisons like (x > 20) also evaluate to bool.",
      meaningGeneral: "true prints as 1 and false prints as 0 in C++.",
      funnyEgTamil: "true na 1, false na 0—C++ straight-ah binary pesum!",
      funnyEgGeneral: "C++ prints 1 for true and 0 for false."
    }
  },
  {
    id: 9,
    chapter: "Chapter 2: Strings, Math & Logic",
    tier: "Beginner",
    title: "C++ If...Else & Ternary",
    sticker: "🔀",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int health = 0;\n    if (health > 0) {\n        cout << \"Alive!\" << endl;\n    } else {\n        cout << \"Game Over!\" << endl;\n    }\n    return 0;\n}",
    expectedOutput: "Game Over!",
    gifKeyword: "game over",
    miniQuizQuestion: {
      question: "What is printed if health is 0?",
      options: ["Alive!", "Game Over!", "Nothing", "Error"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "If / Else If / Else", code: "int t = 14;\nif (t < 12) { cout << \"Morning\"; } else { cout << \"Afternoon\"; }" },
      { explanation: "Ternary operator", code: "int s = 80;\ncout << ((s >= 50) ? \"Pass\" : \"Fail\");" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "if\\s*\\(",
        expectedMessage: "You need an 'if' statement."
      }
    ],
    biteSized: {
      meaning: "Use if, else if, and else to make decisions in C++, or the ternary operator (cond ? a : b) for a short one-liner.",
      meaningGeneral: "Run one block if true, or another block if false.",
      funnyEgTamil: "Health 0 aana Game Over, illana Fight continue!",
      funnyEgGeneral: "If health > 0 -> keep playing. Else -> Game Over."
    }
  },
  {
    id: 10,
    chapter: "Chapter 2: Strings, Math & Logic",
    tier: "Beginner",
    title: "C++ Switch",
    sticker: "🎛️",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int day = 3;\n    switch (day) {\n        case 1:\n            cout << \"Mon\" << endl;\n            break;\n        case 2:\n            cout << \"Tue\" << endl;\n            break;\n        case 3:\n            cout << \"Wed\" << endl;\n            break;\n        default:\n            cout << \"Other\" << endl;\n    }\n    return 0;\n}",
    expectedOutput: "Wed",
    gifKeyword: "switch button",
    miniQuizQuestion: {
      question: "Which keyword exits a switch block once a matching case runs?",
      options: ["stop", "break", "exit", "continue"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Switch with default case", code: "int x = 9;\nswitch (x) { case 1: cout << \"One\"; break; default: cout << \"Default\"; }" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "switch\\s*\\(",
        expectedMessage: "Use a 'switch' statement."
      }
    ],
    biteSized: {
      meaning: "switch compares one value against multiple case labels and jumps straight to the match. Use break to avoid falling through.",
      meaningGeneral: "Cleaner than a long chain of else-if checks.",
      funnyEgTamil: "Remote button press panra maari—break podalana ella case-um run aagum!",
      funnyEgGeneral: "Always end each case with break."
    }
  },
  {
    id: 40,
    chapter: "Chapter 1: C++ Syntax & Basics",
    tier: "Beginner",
    title: "C++ Type Casting (static_cast)",
    sticker: "🔄",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int total = 7;\n    int count = 2;\n    double avg = (double)total / count;\n    cout << avg << endl;\n    return 0;\n}",
    expectedOutput: "3.5",
    gifKeyword: "transform",
    miniQuizQuestion: {
      question: "Why is static_cast<double>(x) preferred over C-style (double)x in modern C++?",
      options: ["It is shorter to type", "It is checked at compile time and easier to spot in code", "It skips type checking", "It allocates heap memory"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Modern C++ static_cast", code: "int total = 7;\ndouble avg = static_cast<double>(total) / 2;" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "static_cast<|\\(double\\)",
        expectedMessage: "Use (double) or static_cast<double>(...) to cast types."
      }
    ],
    biteSized: {
      meaning: "Dividing two ints in C++ drops the decimal part (7 / 2 == 3). Use static_cast<double>(total) to convert one operand so C++ performs floating-point division.",
      meaningGeneral: "Convert types safely at compile time with static_cast<new_type>(value).",
      funnyEgTamil: "7 / 2 panna 3 dhaan varum—static_cast<double> potta dhaan 3.5 kedaikkum!",
      funnyEgGeneral: "Integer division chops decimals off unless you cast one number first."
    }
  },
  {
    id: 41,
    chapter: "Chapter 2: Strings, Math & Logic",
    tier: "Beginner",
    title: "C++ Bitwise Operators",
    sticker: "🔌",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 5;\n    int b = 3;\n    cout << (a & b) << \" \" << (a | b) << \" \" << (1 << 3) << endl;\n    return 0;\n}",
    expectedOutput: "1 7 8",
    gifKeyword: "binary switches",
    miniQuizQuestion: {
      question: "What does 1 << 3 evaluate to in C++?",
      options: ["3", "4", "8", "16"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Check if a number is odd with & 1", code: "int n = 7;\ncout << (n & 1);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "<<|>>|&|\\|",
        expectedMessage: "Use bitwise operators (&, |, <<, or >>)."
      }
    ],
    biteSized: {
      meaning: "Bitwise operators (&, |, ^, <<, >>) manipulate individual 0s and 1s inside integers—ideal for permission flags, masks, and fast powers of two.",
      meaningGeneral: "Flip, combine, and shift individual bits directly using &, |, ^, <<, and >>.",
      funnyEgTamil: "1 << 3 na binary-la 3 step left thalluradhu—instant-ah 2 power 3 = 8 varum!",
      funnyEgGeneral: "Left-shifting by 1 is just multiplying by 2 at lightning speed."
    }
  }
];
