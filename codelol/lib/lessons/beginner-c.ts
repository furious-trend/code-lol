// agent-notes: { ctx: "W3Schools-aligned Beginner C lessons covering Syntax, Output, Comments, Variables, Data Types, Constants, Operators, Booleans, If/Else, Switch, and While Loops", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const cBeginnerLessons: Lesson[] = [
  {
    id: 1,
    chapter: "Chapter 1: C Syntax & Basics",
    tier: "Beginner",
    title: "C Syntax & Output",
    sticker: "⚡",
    codeExample: "#include <stdio.h>\n\nint main() {\n    printf(\"Hello C!\\n\");\n    return 0;\n}",
    expectedOutput: "Hello C!",
    gifKeyword: "eating food",
    miniQuizQuestion: {
      question: "Which function is used to print output to the console in C?",
      options: ["console.log()", "print()", "printf()", "System.out.println()"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Print a simple message", code: "#include <stdio.h>\nint main() {\n  printf(\"Hello World!\");\n  return 0;\n}" },
      { explanation: "Print multiple lines using \\n", code: "printf(\"Line 1\\nLine 2\\n\");" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "printf",
        expectedMessage: "You need to use 'printf' to output text in C."
      }
    ],
    biteSized: {
      meaning: "Every C program starts executing inside main(). #include <stdio.h> gives you printf() to print output, and return 0 ends main() cleanly.",
      meaningGeneral: "C starts at main(), and printf() prints text to the screen.",
      funnyEgTamil: "printf pottu output varla na romba kashtam! Semicolon (;) marandha C compiler kovam aagidum.",
      funnyEgGeneral: "If printf doesn't work, nothing works—and never forget that semicolon!"
    }
  },
  {
    id: 2,
    chapter: "Chapter 1: C Syntax & Basics",
    tier: "Beginner",
    title: "C Comments",
    sticker: "💬",
    codeExample: "#include <stdio.h>\n\nint main() {\n    // Single-line comment\n    /* Multi-line comment\n       ignored by the compiler */\n    printf(\"Comments work!\\n\");\n    return 0;\n}",
    expectedOutput: "Comments work!",
    gifKeyword: "secret note",
    miniQuizQuestion: {
      question: "Which syntax creates a multi-line comment in C?",
      options: ["// ... //", "/* ... */", "# ... #", "<!-- ... -->"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Single-line comment", code: "// This explains the line below\nprintf(\"Hi\");" },
      { explanation: "Multi-line comment", code: "/* Skipped by C */\nprintf(\"Clean!\");" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "//|/\\*",
        expectedMessage: "Add a '//' or '/* ... */' comment to your C program."
      }
    ],
    biteSized: {
      meaning: "Comments explain your C code to other programmers and are ignored by the compiler. Use // for one line and /* ... */ for multiple lines.",
      meaningGeneral: "Human notes inside C code that the compiler completely ignores.",
      funnyEgTamil: "Question paper-la side-la pencil-la ezhudhi vekkira clue maari!",
      funnyEgGeneral: "Notes to your future self so you remember why this pointer exists."
    }
  },
  {
    id: 3,
    chapter: "Chapter 1: C Syntax & Basics",
    tier: "Beginner",
    title: "C Variables & Format Specifiers",
    sticker: "📦",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int biryaniCount = 2;\n    printf(\"I ate %d biryanis!\\n\", biryaniCount);\n    return 0;\n}",
    expectedOutput: "I ate 2 biryanis!",
    gifKeyword: "storage box",
    miniQuizQuestion: {
      question: "Which format specifier is used inside printf() to print an int?",
      options: ["%s", "%c", "%d", "%f"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Declare and print an integer", code: "int age = 25;\nprintf(\"Age is %d\", age);" },
      { explanation: "Change variable value", code: "int num = 10;\nnum = 20;\nprintf(\"%d\", num);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "%[dcf]",
        expectedMessage: "Use a format specifier like %d, %f, or %c inside printf."
      }
    ],
    biteSized: {
      meaning: "In C, printf() doesn't automatically know a variable's type—you must use format specifiers like %d (int), %f (float), and %c (char).",
      meaningGeneral: "Placeholders like %d and %c tell printf() how to display your variable.",
      funnyEgTamil: "Dabba-la enna irukku nu %d (number) / %c (letter) solli dhaan printf-kku puriyum!",
      funnyEgGeneral: "%d is a placeholder slot where your integer snaps right in."
    }
  },
  {
    id: 4,
    chapter: "Chapter 1: C Syntax & Basics",
    tier: "Beginner",
    title: "C Data Types & sizeof",
    sticker: "📊",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int age = 22;\n    float weight = 65.5;\n    char grade = 'A';\n    printf(\"Age: %d | Weight: %.1f | Grade: %c\\n\", age, weight, grade);\n    return 0;\n}",
    expectedOutput: "Age: 22 | Weight: 65.5 | Grade: A",
    gifKeyword: "confused math",
    miniQuizQuestion: {
      question: "Which data type is used for a single character in C?",
      options: ["String", "char", "letter", "varchar"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Integer, float, and char", code: "int x = 10;\nfloat pi = 3.14;\nchar c = 'Z';" },
      { explanation: "Check memory size with sizeof", code: "int myInt;\nprintf(\"%d\", sizeof(myInt));" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "char|float|int",
        expectedMessage: "Declare variables using C data types like int, float, or char."
      }
    ],
    biteSized: {
      meaning: "C uses int for whole numbers, float/double for decimals, and char for single characters. sizeof() tells you how many bytes a type uses.",
      meaningGeneral: "Every variable in C has a fixed type and byte size in memory.",
      funnyEgTamil: "Type solli thaan dabba vaanga mudiyum—sizeof() potta dabba size-um theriyum!",
      funnyEgGeneral: "You must label your boxes before using them—C counts every single byte."
    }
  },
  {
    id: 5,
    chapter: "Chapter 1: C Syntax & Basics",
    tier: "Beginner",
    title: "C Constants & Type Conversion",
    sticker: "🔒",
    codeExample: "#include <stdio.h>\n\nint main() {\n    const int MAX_HP = 100;\n    int hits = 5;\n    int total = 2;\n    float avg = (float) hits / total;\n    printf(\"HP: %d | Avg: %.1f\\n\", MAX_HP, avg);\n    return 0;\n}",
    expectedOutput: "HP: 100 | Avg: 2.5",
    gifKeyword: "padlock",
    miniQuizQuestion: {
      question: "Why do we write (float) 5 / 2 in C instead of 5 / 2?",
      options: ["5 / 2 causes a crash", "5 / 2 does integer division (2) instead of 2.5", "C requires float everywhere", "It makes it faster"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Read-only constant", code: "const int YEAR = 2026;\nprintf(\"%d\", YEAR);" },
      { explanation: "Explicit float cast", code: "float res = (float) 7 / 2;\nprintf(\"%.1f\", res);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "const|\\(float\\)|\\(int\\)",
        expectedMessage: "Use 'const' or an explicit type cast like '(float)'."
      }
    ],
    biteSized: {
      meaning: "Use 'const' for values that should never change. Dividing two ints in C drops the decimal unless you explicitly cast one to (float).",
      meaningGeneral: "const locks a variable; (float) stops integer division from chopping off decimals.",
      funnyEgTamil: "5 / 2 panna C '2' nu sollum! '(float)' potta dhaan '2.5' correct-ah kedaikkum.",
      funnyEgGeneral: "C does lazy integer math (5/2 = 2) unless you wake it up with (float)."
    }
  },
  {
    id: 6,
    chapter: "Chapter 2: Operators & Conditions",
    tier: "Beginner",
    title: "C Operators",
    sticker: "➗",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int sum = 10 + 5;\n    int rem = 10 % 3;\n    printf(\"Sum: %d | Rem: %d\\n\", sum, rem);\n    return 0;\n}",
    expectedOutput: "Sum: 15 | Rem: 1",
    gifKeyword: "calculator",
    miniQuizQuestion: {
      question: "What is the result of 10 % 3 in C?",
      options: ["3", "1", "0", "3.33"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Arithmetic and assignment", code: "int x = 10;\nx += 5;\nprintf(\"%d\", x);" },
      { explanation: "Comparison returns 1 or 0", code: "printf(\"%d\", 5 > 3);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "[+\\-*/%]",
        expectedMessage: "Use an arithmetic operator (+, -, *, /, or %)."
      }
    ],
    biteSized: {
      meaning: "C supports arithmetic (+, -, *, /, %, ++, --), assignment (+=), comparison (==, !=, >, <), and logical (&&, ||, !) operators.",
      meaningGeneral: "Operators do math, update values, and compare conditions.",
      funnyEgTamil: "10 idli-ya 3 perukku divide panna meedhi 1—andha meedhi dhaan '%'!",
      funnyEgGeneral: "Modulus (%) gives you the leftover slice after dividing evenly."
    }
  },
  {
    id: 7,
    chapter: "Chapter 2: Operators & Conditions",
    tier: "Beginner",
    title: "C Booleans",
    sticker: "✅",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int isCodingFun = 1;\n    int age = 20;\n    printf(\"Fun: %d | Adult: %d\\n\", isCodingFun, age >= 18);\n    return 0;\n}",
    expectedOutput: "Fun: 1 | Adult: 1",
    gifKeyword: "thumbs up",
    miniQuizQuestion: {
      question: "What integer value represents false in C?",
      options: ["-1", "0", "1", "null"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Comparisons output 1 (true) or 0 (false)", code: "printf(\"%d\", 10 > 9);\nprintf(\"%d\", 10 == 5);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "==|>=|<=|>|<",
        expectedMessage: "Write a comparison expression (like age >= 18)."
      }
    ],
    biteSized: {
      meaning: "In C, boolean logic uses 1 for true and 0 for false. Any comparison like (age >= 18) evaluates to 1 or 0.",
      meaningGeneral: "In C, 1 means true and 0 means false.",
      funnyEgTamil: "C-la True/False nu periya word illa: 1 na YES, 0 na NO, simple!",
      funnyEgGeneral: "C keeps it old-school binary: 1 is true, 0 is false."
    }
  },
  {
    id: 8,
    chapter: "Chapter 2: Operators & Conditions",
    tier: "Beginner",
    title: "C If...Else & Ternary",
    sticker: "🔀",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int marks = 40;\n    if (marks >= 35) {\n        printf(\"Pass!\\n\");\n    } else {\n        printf(\"Fail!\\n\");\n    }\n    return 0;\n}",
    expectedOutput: "Pass!",
    gifKeyword: "success",
    miniQuizQuestion: {
      question: "What is the condition enclosed in?",
      options: ["{}", "[]", "()", "<>"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Basic if/else", code: "int x = 10;\nif (x > 0) { printf(\"Positive\"); } else { printf(\"Zero/Neg\"); }" },
      { explanation: "Short-hand ternary operator", code: "int time = 20;\nprintf(\"%s\", (time < 18) ? \"Day\" : \"Evening\");" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "if\\s*\\(",
        expectedMessage: "You need an 'if' statement."
      }
    ],
    biteSized: {
      meaning: "Use if, else if, and else to branch based on conditions, or use the ternary operator (cond ? a : b) for a compact one-liner.",
      meaningGeneral: "If the condition is true, run this block; otherwise run the else block.",
      funnyEgTamil: "Pass aana briyani, fail aana adi!",
      funnyEgGeneral: "If good grades -> video games. Else -> homework."
    }
  },
  {
    id: 9,
    chapter: "Chapter 2: Operators & Conditions",
    tier: "Beginner",
    title: "C Switch",
    sticker: "🎛️",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int day = 2;\n    switch (day) {\n        case 1:\n            printf(\"Monday\\n\");\n            break;\n        case 2:\n            printf(\"Tuesday\\n\");\n            break;\n        default:\n            printf(\"Other day\\n\");\n    }\n    return 0;\n}",
    expectedOutput: "Tuesday",
    gifKeyword: "switch button",
    miniQuizQuestion: {
      question: "What happens if you omit 'break' inside a C switch case?",
      options: ["Syntax error", "Execution falls through into the next case", "Loop restarts", "Program exits"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Switch with default case", code: "int opt = 5;\nswitch (opt) { case 1: printf(\"One\"); break; default: printf(\"Default\"); }" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "switch\\s*\\(",
        expectedMessage: "Use a 'switch' statement."
      }
    ],
    biteSized: {
      meaning: "switch matches a variable against multiple constant cases. Always end each case with 'break' so C doesn't fall through.",
      meaningGeneral: "A clean multi-branch selector—just don't forget 'break'.",
      funnyEgTamil: "Break podalana Monday-ku apram Tuesday, Wednesday ellam automatic-ah print aayidum!",
      funnyEgGeneral: "Missing 'break' turns your switch into a slippery slide."
    }
  },
  {
    id: 10,
    chapter: "Chapter 2: Operators & Conditions",
    tier: "Beginner",
    title: "C While & Do-While Loops",
    sticker: "🔁",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int i = 1;\n    while (i <= 3) {\n        printf(\"%d\\n\", i);\n        i++;\n    }\n    return 0;\n}",
    expectedOutput: "1\n2\n3",
    gifKeyword: "spinning wheel",
    miniQuizQuestion: {
      question: "Which loop executes its body at least once before checking the condition?",
      options: ["for", "while", "do...while", "switch"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Countdown with while", code: "int n = 3;\nwhile (n > 0) { printf(\"%d \", n); n--; }" },
      { explanation: "Do-while executes once", code: "int x = 10;\ndo { printf(\"%d\", x); } while (x < 5);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "while\\s*\\(",
        expectedMessage: "Use a 'while' loop."
      }
    ],
    biteSized: {
      meaning: "A while loop repeats while a condition is true (non-zero). A do...while loop runs once first and checks the condition afterward.",
      meaningGeneral: "Repeat code until your condition becomes false (0).",
      funnyEgTamil: "i++ poda marandha infinite loop—browser hang aagum!",
      funnyEgGeneral: "Always update your counter inside a while loop."
    }
  },
  {
    id: 41,
    chapter: "Chapter 1: C Syntax & Basics",
    tier: "Beginner",
    title: "Symbolic Constants (#define)",
    sticker: "🏷️",
    codeExample: "#include <stdio.h>\n#define LOWER 0\n#define UPPER 40\n#define STEP 20\n\nint main() {\n    for (int f = LOWER; f <= UPPER; f += STEP) {\n        printf(\"%d \", f);\n    }\n    return 0;\n}",
    expectedOutput: "0 20 40",
    gifKeyword: "name tag",
    miniQuizQuestion: {
      question: "Does a #define symbolic constant end with a semicolon in C?",
      options: ["Yes, always", "No, it is a preprocessor replacement", "Only for integers", "Only inside main()"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Define a constant multiplier", code: "#define TAX_RATE 10\nprintf(\"%d\", 100 + TAX_RATE);" },
      { explanation: "Use uppercase names by convention", code: "#define MAX_USERS 50\nprintf(\"%d\", MAX_USERS);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "#define\\s+",
        expectedMessage: "Use #define to declare a symbolic constant."
      }
    ],
    biteSized: {
      meaning: "#define creates a symbolic constant before compilation—every matching name is replaced with its value, with no semicolon at the end.",
      meaningGeneral: "Give magic numbers readable uppercase names with #define (no semicolon!).",
      funnyEgTamil: "Magic numbers-ku #define name tag potta apram yenga venumnaalum change pannalam!",
      funnyEgGeneral: "Magic numbers confuse future-you; #define gives them a proper name tag."
    }
  },
  {
    id: 42,
    chapter: "Chapter 2: Operators & Conditions",
    tier: "Beginner",
    title: "Prefix vs Postfix (++i vs i++)",
    sticker: "➕",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int a = 5, b = 5;\n    printf(\"%d %d\", ++a, b++);\n    return 0;\n}",
    expectedOutput: "6 5",
    gifKeyword: "level up",
    miniQuizQuestion: {
      question: "If x = 5, what does printf(\"%d\", x++) output?",
      options: ["6", "5", "4", "Compiler error"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Prefix increments before using the value", code: "int i = 3;\nint y = ++i;\nprintf(\"%d %d\", i, y);" },
      { explanation: "Postfix uses the old value first", code: "int i = 3;\nint y = i++;\nprintf(\"%d %d\", i, y);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\+\\+|--",
        expectedMessage: "Use ++ or -- increment/decrement operators."
      }
    ],
    biteSized: {
      meaning: "++i increments i BEFORE its value is used in an expression, while i++ returns the current value FIRST and increments i afterward.",
      meaningGeneral: "++i adds first then uses; i++ uses first then adds.",
      funnyEgTamil: "++i na bill kuduthutu sapdradhu; i++ na sapdutu apram bill kudukkura maari!",
      funnyEgGeneral: "++i levels up before the fight; i++ collects XP after."
    }
  }
];
