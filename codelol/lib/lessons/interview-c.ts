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
  },
  {
    id: 38,
    chapter: "Chapter 11: C Files, Memory & Real-Life Examples",
    tier: "Interview",
    title: "C Memory Address (%p & &)",
    sticker: "📍",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int myAge = 23;\n    printf(\"%p\\n\", (void*)&myAge);\n    return 0;\n}",
    expectedOutput: "0x7ffd...",
    gifKeyword: "gps",
    miniQuizQuestion: {
      question: "Which format specifier prints a hexadecimal memory address in C?",
      options: ["%d", "%x", "%p", "%a"],
      correctAnswerIndex: 2
    },
    biteSized: {
      meaning: "Every C variable lives at a hexadecimal RAM address. Use &var with %p to inspect its exact location in memory.",
      funnyEgTamil: "GPS location maari un variable RAM-la entha veetla irukku nu %p kaattum!",
      funnyEgGeneral: "& gives the GPS coordinates of your variable in RAM."
    }
  },
  {
    id: 39,
    chapter: "Chapter 11: C Files, Memory & Real-Life Examples",
    tier: "Interview",
    title: "C Read & Append Files",
    sticker: "📖",
    codeExample: "#include <stdio.h>\n\nint main() {\n    FILE *fptr = fopen(\"log.txt\", \"a\");\n    if (fptr != NULL) {\n        fprintf(fptr, \"New line\\n\");\n        fclose(fptr);\n    }\n    printf(\"Appended safely!\\n\");\n    return 0;\n}",
    expectedOutput: "Appended safely!",
    gifKeyword: "reading",
    miniQuizQuestion: {
      question: "What does fopen(\"log.txt\", \"r\") return if the file does not exist?",
      options: ["An empty string", "0", "NULL", "It creates the file"],
      correctAnswerIndex: 2
    },
    biteSized: {
      meaning: "Always check if fopen() returned NULL before reading with a while(fgets(...)) loop, and use mode \"a\" to append without erasing existing data.",
      funnyEgTamil: "File illana fopen() NULL tharum—check pannama padicha segmentation fault!",
      funnyEgGeneral: "Always check `fptr != NULL` before reading or writing a file."
    }
  },
  {
    id: 40,
    chapter: "Chapter 11: C Files, Memory & Real-Life Examples",
    tier: "Interview",
    title: "C Null Checks & Defensive Allocation",
    sticker: "🛡️",
    codeExample: "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *arr = (int*)malloc(5 * sizeof(int));\n    if (arr == NULL) {\n        printf(\"Allocation failed\\n\");\n        return 1;\n    }\n    arr[0] = 7;\n    printf(\"%d\\n\", arr[0]);\n    free(arr);\n    return 0;\n}",
    expectedOutput: "7",
    gifKeyword: "shield",
    miniQuizQuestion: {
      question: "What should your C program do immediately after calling malloc()?",
      options: ["Call free() right away", "Check if the returned pointer is NULL", "Print it with %s", "Cast it to char"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "If the OS runs out of RAM, malloc() returns NULL. Checking `if (ptr == NULL)` prevents instant crashes.",
      funnyEgTamil: "Hotel room kedaikkala na (NULL) ullaye pogaama safe-ah return aagura maari!",
      funnyEgGeneral: "Never dereference a pointer from malloc without checking for NULL first."
    }
  },
  {
    id: 49,
    chapter: "Chapter 11: C Systems & Interview Prep",
    tier: "Interview",
    title: "Variable-Length Arguments (<stdarg.h>)",
    sticker: "🧺",
    codeExample: "#include <stdio.h>\n#include <stdarg.h>\n\nint sumAll(int count, ...) {\n    va_list args;\n    va_start(args, count);\n    int total = 0;\n    for (int i = 0; i < count; i++) total += va_arg(args, int);\n    va_end(args);\n    return total;\n}\n\nint main() {\n    printf(\"Sum: %d\\n\", sumAll(3, 10, 20, 30));\n    return 0;\n}",
    expectedOutput: "Sum: 60",
    gifKeyword: "shopping basket",
    miniQuizQuestion: {
      question: "Which macro initializes a va_list to start reading variadic arguments in C?",
      options: ["va_begin", "va_start", "va_open", "va_init"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Functions like printf() accept any number of arguments using <stdarg.h>: declare `...`, initialize with va_start(), read with va_arg(), and clean up with va_end().",
      meaningGeneral: "Accept flexible argument counts in C functions using va_list, va_start, and va_arg.",
      funnyEgTamil: "printf() evlo arguments kuduthalum vaangikidhu la? Adhukku pinnadi <stdarg.h> dhaan!",
      funnyEgGeneral: "Ever wondered how printf accepts 1 or 10 arguments? Meet <stdarg.h>."
    }
  },
  {
    id: 50,
    chapter: "Chapter 11: C Systems & Interview Prep",
    tier: "Interview",
    title: "Type Limits (<limits.h> & <float.h>)",
    sticker: "📏",
    codeExample: "#include <stdio.h>\n#include <limits.h>\n\nint main() {\n    printf(\"INT_MIN=%d INT_MAX=%d\\n\", INT_MIN, INT_MAX);\n    return 0;\n}",
    expectedOutput: "INT_MIN=-2147483648 INT_MAX=2147483647",
    gifKeyword: "ruler",
    miniQuizQuestion: {
      question: "Which standard header defines INT_MAX and CHAR_BIT in C?",
      options: ["<stdlib.h>", "<limits.h>", "<stdint.h>", "<math.h>"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "C integer sizes depend on your CPU and compiler. Always check <limits.h> (INT_MAX, INT_MIN) and <float.h> (FLT_MAX) instead of hardcoding magic bounds.",
      meaningGeneral: "Use INT_MAX and INT_MIN from <limits.h> instead of guessing integer bounds.",
      funnyEgTamil: "INT_MAX thaandi +1 potta number minus-ku jump aagidum—adhaan integer overflow!",
      funnyEgGeneral: "Add 1 to INT_MAX and watch your odometer wrap straight into negative land."
    }
  }
];
