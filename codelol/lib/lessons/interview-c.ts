// agent-notes: { ctx: "W3Schools-aligned Interview & Advanced C lessons covering String Functions, Function Prototypes, Memory Addresses, Command Line Args, Static Variables, Bitwise, Linked Lists, and Memory Leaks", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const cInterviewLessons: Lesson[] = [
  {
    id: 31,
    chapter: "Chapter 9: C Strings & Functions Deep Dive",
    tier: "Interview",
    title: "C String Functions (<string.h>)",
    sticker: "🧵",
    codeExample: "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char str1[20] = \"Code\";\n    char str2[] = \"LOL\";\n    strcat(str1, str2);\n    printf(\"%s (len=%zu)\\n\", str1, strlen(str1));\n    return 0;\n}",
    expectedOutput: "CodeLOL (len=7)",
    gifKeyword: "string",
    miniQuizQuestion: {
      question: "Which <string.h> function returns the length of a C string (excluding '\\0')?",
      options: ["sizeof()", "strlen()", "strcount()", "length()"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Compare two strings with strcmp()", code: "if (strcmp(a, b) == 0) printf(\"Equal!\");" },
      { explanation: "Copy string with strcpy()", code: "strcpy(dest, src);" }
    ],
    biteSized: {
      meaning: "Include <string.h> for strlen() (length), strcat() (concatenate), strcpy() (copy), and strcmp() (compare; 0 means equal).",
      funnyEgTamil: "C-la two strings equal-ah nu '==' potta address compare aagum! strcmp(a, b) == 0 dhaan correct.",
      funnyEgGeneral: "Never use == to compare strings in C—always use strcmp() == 0."
    }
  },
  {
    id: 32,
    chapter: "Chapter 9: C Strings & Functions Deep Dive",
    tier: "Interview",
    title: "Function Declarations (Prototypes)",
    sticker: "📋",
    codeExample: "#include <stdio.h>\n\nint myFunction(int x, int y);\n\nint main() {\n    printf(\"%d\\n\", myFunction(5, 3));\n    return 0;\n}\n\nint myFunction(int x, int y) {\n    return x + y;\n}",
    expectedOutput: "8",
    gifKeyword: "blueprint",
    miniQuizQuestion: {
      question: "Why do C programmers put function declarations (prototypes) above main()?",
      options: ["To speed up execution", "So main() knows the function signature before its full definition below", "To allocate heap memory", "Required for printf"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "A function declaration (prototype) tells the compiler the function's name, return type, and parameters above main() while keeping the body below.",
      funnyEgTamil: "Movie trailer munnadi kaattittu apram full movie below podura maari dhaan function prototype!",
      funnyEgGeneral: "Declare the signature at the top, write the implementation below."
    }
  },
  {
    id: 33,
    chapter: "Chapter 9: C Strings & Functions Deep Dive",
    tier: "Interview",
    title: "Static Variables & Storage Classes",
    sticker: "🔋",
    codeExample: "#include <stdio.h>\n\nvoid counter() {\n    static int count = 0;\n    count++;\n    printf(\"%d \", count);\n}\n\nint main() {\n    counter();\n    counter();\n    counter();\n    return 0;\n}",
    expectedOutput: "1 2 3",
    gifKeyword: "battery",
    miniQuizQuestion: {
      question: "What happens to a 'static' local variable after its function returns?",
      options: ["It is destroyed immediately", "It keeps its value across future calls to that function", "It becomes a constant", "It causes a memory leak"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "A static local variable is initialized once and remembers its value across multiple function calls.",
      funnyEgTamil: "Normal local variable function mudinjadhum marandhudum; 'static' variable memory-la lifetime-ku save aagum!",
      funnyEgGeneral: "Normal local variables have amnesia; static ones remember between calls."
    }
  },
  {
    id: 34,
    chapter: "Chapter 10: C Systems & Interview Prep",
    tier: "Interview",
    title: "Command Line Arguments (argc/argv)",
    sticker: "💻",
    codeExample: "#include <stdio.h>\n\nint main(int argc, char *argv[]) {\n    printf(\"Program: %s, Args: %d\\n\", argv[0], argc);\n    return 0;\n}",
    expectedOutput: "Program: ./app, Args: 1",
    gifKeyword: "terminal",
    miniQuizQuestion: {
      question: "What does argv[0] always contain in a C program?",
      options: ["The first user argument", "The name/path of the program itself", "NULL", "Total argument count"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "argc holds the number of command-line arguments passed to the program, and argv[] is an array of argument strings.",
      funnyEgTamil: "Terminal-la './app hello' nu run panna, argc=2, argv[0]='./app', argv[1]='hello'!",
      funnyEgGeneral: "argc counts the CLI words; argv stores each word as a string."
    }
  },
  {
    id: 35,
    chapter: "Chapter 10: C Systems & Interview Prep",
    tier: "Interview",
    title: "Bitwise Operators",
    sticker: "🔢",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int a = 5; // 0101\n    int b = 3; // 0011\n    printf(\"%d\\n\", a & b);\n    return 0;\n}",
    expectedOutput: "1",
    gifKeyword: "hacker",
    miniQuizQuestion: {
      question: "What is 5 & 3 in binary arithmetic?",
      options: ["1", "7", "8", "15"],
      correctAnswerIndex: 0
    },
    biteSized: {
      meaning: "Manipulating individual bits directly at the silicon level using &, |, ^, ~, <<, and >>.",
      funnyEgTamil: "Switch board-la irukkura switches-ah lightning speed-la on-off panra hacker feel idhu!",
      funnyEgGeneral: "Flipping individual 1s and 0s inside CPU registers."
    }
  },
  {
    id: 36,
    chapter: "Chapter 10: C Systems & Interview Prep",
    tier: "Interview",
    title: "Linked Lists",
    sticker: "🔗",
    codeExample: "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node { int data; struct Node* next; };\n\nint main() {\n    struct Node* head = (struct Node*)malloc(sizeof(struct Node));\n    head->data = 1; head->next = NULL;\n    printf(\"%d\\n\", head->data);\n    free(head);\n    return 0;\n}",
    expectedOutput: "1",
    gifKeyword: "chain",
    miniQuizQuestion: {
      question: "What does the last node of a linked list point to?",
      options: ["The first node", "NULL", "Itself", "Memory address 0x1"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "A linear data structure where elements (nodes) are connected by pointers instead of contiguous memory.",
      funnyEgTamil: "Treasure hunt game maari: ovvoru clue kitta innoru clue location irukkum, kadaisi clue-la NULL!",
      funnyEgGeneral: "A treasure hunt where each clue points to the next clue."
    }
  },
  {
    id: 37,
    chapter: "Chapter 10: C Systems & Interview Prep",
    tier: "Interview",
    title: "Memory Leaks & Const Pointers",
    sticker: "💧",
    codeExample: "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int*)malloc(sizeof(int));\n    *ptr = 100;\n    free(ptr);\n    ptr = NULL;\n    printf(\"Clean memory!\\n\");\n    return 0;\n}",
    expectedOutput: "Clean memory!",
    gifKeyword: "leak",
    miniQuizQuestion: {
      question: "How do you prevent a memory leak in C?",
      options: ["Always use global variables", "Use the garbage collector", "Call free() on dynamically allocated memory", "Close the terminal"],
      correctAnswerIndex: 2
    },
    biteSized: {
      meaning: "Always pair every malloc/calloc with free(), and set freed pointers to NULL to avoid dangling pointer bugs.",
      funnyEgTamil: "Bathroom tap-ah moodaama thoonga pora maari leak vidama free() panni close pannu!",
      funnyEgGeneral: "Never leave heap memory running—always free() and NULL your pointer."
    }
  }
];
