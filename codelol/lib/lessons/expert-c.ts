// agent-notes: { ctx: "W3Schools-aligned Expert C lessons covering User Input, Math, Structures, Unions, Files, and Advanced Pointers", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const cExpertLessons: Lesson[] = [
  {
    id: 21,
    chapter: "Chapter 6: C Input, Math & Files",
    tier: "Expert",
    title: "C User Input (scanf & fgets)",
    sticker: "⌨️",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int myNum = 10;\n    // scanf(\"%d\", &myNum);\n    printf(\"You entered: %d\\n\", myNum);\n    return 0;\n}",
    expectedOutput: "You entered: 10",
    gifKeyword: "keyboard",
    miniQuizQuestion: {
      question: "Why do we pass &myNum (with &) to scanf(\"%d\", &myNum)?",
      options: ["To print it faster", "Because scanf needs the variable's memory address to store input", "To make it constant", "Syntax decoration"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Read an integer with scanf", code: "int age;\nscanf(\"%d\", &age);" },
      { explanation: "Read a full line of text safely", code: "char fullName[30];\nfgets(fullName, sizeof(fullName), stdin);" }
    ],
    biteSized: {
      meaning: "Use scanf(\"%d\", &var) to read single values and fgets() to safely read full strings containing spaces.",
      funnyEgTamil: "scanf-kitta '&' kudukkala na adhu enga store panradhu nu theriyama crash aagidum!",
      funnyEgGeneral: "Always give scanf the address (&) of where to drop the user's input."
    }
  },
  {
    id: 22,
    chapter: "Chapter 6: C Input, Math & Files",
    tier: "Expert",
    title: "C Math Functions (<math.h>)",
    sticker: "📐",
    codeExample: "#include <stdio.h>\n#include <math.h>\n\nint main() {\n    printf(\"%.0f | %.0f\\n\", sqrt(16), pow(2, 3));\n    return 0;\n}",
    expectedOutput: "4 | 8",
    gifKeyword: "math",
    miniQuizQuestion: {
      question: "Which header file provides sqrt(), ceil(), floor(), and pow() in C?",
      options: ["<stdio.h>", "<stdlib.h>", "<math.h>", "<string.h>"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Round up and down", code: "printf(\"%f %f\", ceil(1.4), floor(1.4));" }
    ],
    biteSized: {
      meaning: "Include <math.h> for standard C math functions like sqrt(x), ceil(x), floor(x), and pow(base, exp).",
      funnyEgTamil: "Square root-a kaiyala podama <math.h> kitta kodutha second-la answer!",
      funnyEgGeneral: "<math.h> saves you from writing square-root loops by hand."
    }
  },
  {
    id: 23,
    chapter: "Chapter 6: C Input, Math & Files",
    tier: "Expert",
    title: "C File Handling (fopen, fprintf, fgets)",
    sticker: "📁",
    codeExample: "#include <stdio.h>\n\nint main() {\n    FILE *fptr = fopen(\"filename.txt\", \"w\");\n    if (fptr != NULL) {\n        fprintf(fptr, \"Some text\");\n        fclose(fptr);\n    }\n    printf(\"File operation done!\\n\");\n    return 0;\n}",
    expectedOutput: "File operation done!",
    gifKeyword: "folder",
    miniQuizQuestion: {
      question: "Which mode in fopen(\"data.txt\", mode) opens a file for appending without erasing existing content?",
      options: ["\"w\"", "\"r\"", "\"a\"", "\"x\""],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Read lines from a file", code: "FILE *f = fopen(\"data.txt\", \"r\");\nchar buf[100];\nfgets(buf, 100, f);\nfclose(f);" }
    ],
    biteSized: {
      meaning: "C handles files via a FILE* pointer using fopen() (modes: r, w, a), fprintf()/fgets(), and fclose().",
      funnyEgTamil: "File open panna apram fclose() pannala na OS un file-a lock panni vachidum!",
      funnyEgGeneral: "Open with fopen(), write/read, and always finish with fclose()."
    }
  },
  {
    id: 24,
    chapter: "Chapter 7: Structs, Enums & Memory",
    tier: "Expert",
    title: "C Structures (struct) & typedef",
    sticker: "🏗️",
    codeExample: "#include <stdio.h>\n\nstruct Point {\n    int x, y;\n};\n\nint main() {\n    struct Point p1 = {10, 20};\n    printf(\"Point at %d, %d\\n\", p1.x, p1.y);\n    return 0;\n}",
    expectedOutput: "Point at 10, 20",
    gifKeyword: "building",
    miniQuizQuestion: {
      question: "How do you access a member of a struct variable `p`?",
      options: ["p->x", "p[x]", "p.x", "p:x"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Shorthand with typedef", code: "typedef struct { int id; } User;\nUser u1 = {1};" }
    ],
    biteSized: {
      meaning: "Structs bundle multiple variables under one custom type. Pair with 'typedef' so you don't have to repeat the 'struct' keyword.",
      funnyEgTamil: "Thali meal-la sambar, rasam, kootu ellatheyum orey plate-la serve panra maari dhaan struct!",
      funnyEgGeneral: "Group related fields into one clean blueprint."
    }
  },
  {
    id: 25,
    chapter: "Chapter 7: Structs, Enums & Memory",
    tier: "Expert",
    title: "C Enums & Unions",
    sticker: "🎚️",
    codeExample: "#include <stdio.h>\n\nenum Level { LOW = 1, MEDIUM = 2, HIGH = 3 };\n\nint main() {\n    enum Level myVar = MEDIUM;\n    printf(\"%d\\n\", myVar);\n    return 0;\n}",
    expectedOutput: "2",
    gifKeyword: "levels",
    miniQuizQuestion: {
      question: "How does a union differ from a struct in C?",
      options: ["Unions cannot hold ints", "All members of a union share the same memory location", "Unions are slower", "Unions are immutable"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Enums assign readable names to integer constants, while unions let different fields share the exact same memory space to save RAM.",
      funnyEgTamil: "Struct-la ovvoru room-um thani; Union-la orey room-a shift basis-la ellarum share pannuvanga!",
      funnyEgGeneral: "Enums name your constants; unions share one memory slot."
    }
  },
  {
    id: 26,
    chapter: "Chapter 7: Structs, Enums & Memory",
    tier: "Expert",
    title: "Dynamic Memory (malloc, calloc, realloc)",
    sticker: "🧠",
    codeExample: "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int*)calloc(4, sizeof(int));\n    ptr = (int*)realloc(ptr, 6 * sizeof(int));\n    ptr[0] = 42;\n    printf(\"%d\\n\", ptr[0]);\n    free(ptr);\n    return 0;\n}",
    expectedOutput: "42",
    gifKeyword: "brain expanding",
    miniQuizQuestion: {
      question: "What does calloc() do that malloc() does NOT?",
      options: ["Frees memory automatically", "Initializes all allocated bytes to zero", "Allocates on the stack", "Resizes an existing block"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "malloc allocates uninitialized heap memory, calloc zeroes it out, realloc resizes it, and free() releases it.",
      funnyEgTamil: "malloc empty room tharum; calloc room-a clean panni zero-voda tharum; realloc perusaakkum!",
      funnyEgGeneral: "malloc grabs memory, calloc cleans it first, realloc expands it."
    }
  },
  {
    id: 27,
    chapter: "Chapter 8: Advanced Pointers & Macros",
    tier: "Expert",
    title: "Double Pointers",
    sticker: "🪞",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int val = 10;\n    int *ptr = &val;\n    int **pptr = &ptr;\n    printf(\"%d\\n\", **pptr);\n    return 0;\n}",
    expectedOutput: "10",
    gifKeyword: "mirror",
    miniQuizQuestion: {
      question: "What does `int **pptr` declare?",
      options: ["A pointer to a pointer", "An array of pointers", "A 2D array", "A syntax error"],
      correctAnswerIndex: 0
    },
    biteSized: {
      meaning: "A pointer that points to another pointer.",
      funnyEgTamil: "Oru locker kulla innoru locker-oda key irukku, second locker-la thaan un cash-e irukku!",
      funnyEgGeneral: "Inception, but for computer memory: an address of another address."
    }
  },
  {
    id: 28,
    chapter: "Chapter 8: Advanced Pointers & Macros",
    tier: "Expert",
    title: "Function Pointers & Macros",
    sticker: "🎯",
    codeExample: "#include <stdio.h>\n#define SQUARE(x) ((x) * (x))\n\nvoid sayHello() { printf(\"Hello!\\n\"); }\n\nint main() {\n    void (*funcPtr)() = sayHello;\n    funcPtr();\n    printf(\"%d\\n\", SQUARE(5));\n    return 0;\n}",
    expectedOutput: "Hello!\n25",
    gifKeyword: "magic",
    miniQuizQuestion: {
      question: "Why should you wrap macro arguments in parentheses like ((x) * (x))?",
      options: ["To prevent operator precedence bugs", "Required by stdio.h", "To allocate memory", "To run faster"],
      correctAnswerIndex: 0
    },
    biteSized: {
      meaning: "Function pointers store function addresses for callbacks, and #define macros perform text substitution before compilation.",
      funnyEgTamil: "Macro parenthesis podalana 2+3 square 2+3*2+3 aagi Vadivelu comedy aayidum!",
      funnyEgGeneral: "Always parenthesize macros and use function pointers for callbacks."
    }
  },
  {
    id: 46,
    chapter: "Chapter 8: Structs, Enums & Memory",
    tier: "Expert",
    title: "Pointers to Structures (-> Operator)",
    sticker: "🏹",
    codeExample: "#include <stdio.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nvoid moveRight(struct Point *p) {\n    p->x += 5;\n}\n\nint main() {\n    struct Point pt = {10, 20};\n    moveRight(&pt);\n    printf(\"%d %d\\n\", pt.x, pt.y);\n    return 0;\n}",
    expectedOutput: "15 20",
    gifKeyword: "arrow target",
    miniQuizQuestion: {
      question: "If ptr is a pointer to a struct, what is ptr->x equivalent to?",
      options: ["*ptr.x", "(*ptr).x", "&ptr.x", "ptr.x"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Passing a pointer to a large struct avoids copying all its fields. Use the arrow operator (ptr->field) as clean shorthand for (*ptr).field.",
      meaningGeneral: "Use ptr->field to access struct members through a pointer cleanly.",
      funnyEgTamil: "(*ptr).x nu kastama ezhudhama ptr->x arrow potta neat-ah irukkum!",
      funnyEgGeneral: "The arrow operator -> saves your pinky finger from typing (*ptr).field."
    }
  },
  {
    id: 47,
    chapter: "Chapter 8: Structs, Enums & Memory",
    tier: "Expert",
    title: "Bit-Fields in Structures",
    sticker: "🎛️",
    codeExample: "#include <stdio.h>\n\nstruct Flags {\n    unsigned int isAdmin : 1;\n    unsigned int isActive : 1;\n    unsigned int role : 2;\n};\n\nint main() {\n    struct Flags f = {1, 1, 3};\n    printf(\"Admin=%u Role=%u\\n\", f.isAdmin, f.role);\n    return 0;\n}",
    expectedOutput: "Admin=1 Role=3",
    gifKeyword: "switches",
    miniQuizQuestion: {
      question: "What does ': 1' mean after a struct member like 'unsigned int isReady : 1;'?",
      options: ["Initial value is 1", "It uses exactly 1 bit of storage", "It is an array of size 1", "It is private"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Bit-fields pack multiple small flags into a single integer inside a struct—essential for embedded hardware registers and network packet headers.",
      meaningGeneral: "Pack tiny 1-bit or 2-bit flags tightly inside a struct using ': width'.",
      funnyEgTamil: "Oru 1-bit flag-ku full 4-byte int waste pannama bit-field-la tight-ah pack pannalam!",
      funnyEgGeneral: "Why rent a 4-byte mansion for a 1-bit boolean?"
    }
  },
  {
    id: 48,
    chapter: "Chapter 9: Advanced Pointers & Macros",
    tier: "Expert",
    title: "Conditional Compilation (#ifdef / #ifndef)",
    sticker: "🛡️",
    codeExample: "#include <stdio.h>\n#define DEBUG_MODE 1\n\nint main() {\n#ifdef DEBUG_MODE\n    printf(\"Debug logging enabled\\n\");\n#else\n    printf(\"Production mode\\n\");\n#endif\n    return 0;\n}",
    expectedOutput: "Debug logging enabled",
    gifKeyword: "toggle switch",
    miniQuizQuestion: {
      question: "Why do C header files commonly wrap their contents in #ifndef HEADER_H ... #define HEADER_H ... #endif?",
      options: ["To speed up printf", "To prevent double-inclusion errors (include guards)", "To encrypt the file", "To allocate heap memory"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "#ifdef and #ifndef let the preprocessor include or skip code blocks at compile time—used for debug toggles, OS-specific code, and header include guards.",
      meaningGeneral: "Include or exclude code blocks before compilation using #ifdef and #ifndef.",
      funnyEgTamil: "#ifndef include guard illana oru header rendu vaati vandhu compiler-a confuse pannidum!",
      funnyEgGeneral: "Include guards are the bouncer stopping the same header from entering twice."
    }
  }
];
