// agent-notes: { ctx: "W3Schools-aligned Intermediate C lessons covering For Loops, Arrays, Strings, Functions, Recursion, Pointers, malloc/free, Structs, and Enums", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const cIntermediateLessons: Lesson[] = [
  {
    id: 11,
    chapter: "Chapter 3: Loops, Arrays & Strings",
    tier: "Intermediate",
    title: "C For Loops & Break",
    sticker: "🔂",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int i;\n    for (i = 0; i < 5; i++) {\n        if (i == 3) { break; }\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
    expectedOutput: "0\n1\n2",
    gifKeyword: "running track",
    miniQuizQuestion: {
      question: "Which keyword exits a C loop immediately?",
      options: ["continue", "stop", "break", "return 0"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Count 1 to 3", code: "int i;\nfor (i = 1; i <= 3; i++) { printf(\"%d \", i); }" },
      { explanation: "Skip an iteration with continue", code: "int i;\nfor (i = 0; i < 4; i++) { if (i == 2) continue; printf(\"%d \", i); }" }
    ],
    biteSized: {
      meaning: "The for loop puts initialization, condition, and increment in one line. Use break to exit early and continue to skip one step.",
      funnyEgTamil: "5 round oda sonna 3rd round-la break pottu juice kudikka pora maari!",
      funnyEgGeneral: "'break' quits the loop; 'continue' skips just this turn."
    }
  },
  {
    id: 12,
    chapter: "Chapter 3: Loops, Arrays & Strings",
    tier: "Intermediate",
    title: "C Arrays",
    sticker: "📚",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int nums[] = {10, 20, 30};\n    printf(\"First: %d\\n\", nums[0]);\n    nums[1] = 25;\n    printf(\"Second: %d\\n\", nums[1]);\n    return 0;\n}",
    expectedOutput: "First: 10\nSecond: 25",
    gifKeyword: "bookshelf",
    miniQuizQuestion: {
      question: "What is the index of the first item in a C array?",
      options: ["1", "0", "-1", "sizeof"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Loop through an array", code: "int a[] = {5, 10, 15};\nint i;\nfor (i = 0; i < 3; i++) { printf(\"%d \", a[i]); }" }
    ],
    biteSized: {
      meaning: "Arrays store multiple values of the same type in contiguous memory. Access elements by 0-based index like nums[0].",
      funnyEgTamil: "Row-la irukkura hostel rooms maari: Room 0, Room 1, Room 2!",
      funnyEgGeneral: "A row of numbered lockers starting at 0."
    }
  },
  {
    id: 13,
    chapter: "Chapter 3: Loops, Arrays & Strings",
    tier: "Intermediate",
    title: "C Strings",
    sticker: "🧵",
    codeExample: "#include <stdio.h>\n\nint main() {\n    char greeting[] = \"Hello C!\";\n    printf(\"%s\\n\", greeting);\n    return 0;\n}",
    expectedOutput: "Hello C!",
    gifKeyword: "string",
    miniQuizQuestion: {
      question: "How are strings represented in C?",
      options: ["A built-in String object", "An array of characters ending with '\\0'", "An int pointer", "A struct"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Access a single character in a string", code: "char word[] = \"Code\";\nprintf(\"%c\", word[0]);" }
    ],
    biteSized: {
      meaning: "C doesn't have a String type—instead, a string is a char array terminated by a null character '\\0' and printed with %s.",
      funnyEgTamil: "C-la String nu thani type kidaiyaadhu—ellam char dabba-oda train dhaan!",
      funnyEgGeneral: "In C, a string is just characters holding hands in a char array."
    }
  },
  {
    id: 14,
    chapter: "Chapter 4: Functions",
    tier: "Intermediate",
    title: "C Functions & Parameters",
    sticker: "⚙️",
    codeExample: "#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    printf(\"%d\\n\", add(4, 6));\n    return 0;\n}",
    expectedOutput: "10",
    gifKeyword: "gears",
    miniQuizQuestion: {
      question: "Which return type is used for a C function that returns no value?",
      options: ["null", "empty", "void", "none"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Void helper function", code: "void greet() { printf(\"Vanakkam!\\n\"); }\nint main() { greet(); return 0; }" }
    ],
    biteSized: {
      meaning: "Functions break your C program into reusable blocks. Declare functions above main() (or via a prototype) and specify parameter and return types.",
      funnyEgTamil: "C compiler top-to-bottom padikkum—so function-a main()-ku mela ezhudhu!",
      funnyEgGeneral: "Define your helper functions before calling them in main()."
    }
  },
  {
    id: 15,
    chapter: "Chapter 4: Functions",
    tier: "Intermediate",
    title: "C Recursion",
    sticker: "🪞",
    codeExample: "#include <stdio.h>\n\nint sumTo(int k) {\n    if (k > 0) {\n        return k + sumTo(k - 1);\n    }\n    return 0;\n}\n\nint main() {\n    printf(\"%d\\n\", sumTo(4));\n    return 0;\n}",
    expectedOutput: "10",
    gifKeyword: "mirror",
    miniQuizQuestion: {
      question: "What stops a recursive function from calling itself forever?",
      options: ["A global variable", "A base case condition", "A switch statement", "A header file"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Recursive countdown", code: "void count(int n) { if (n <= 0) return; printf(\"%d \", n); count(n - 1); }" }
    ],
    biteSized: {
      meaning: "Recursion is when a function calls itself on a smaller input until it hits a stopping condition (base case).",
      funnyEgTamil: "Kannadi munnadi innoru kannadi vacha maari—stop panna base case romba mukkiyam!",
      funnyEgGeneral: "A function calling itself until it hits the base case and climbs back out."
    }
  },
  {
    id: 16,
    chapter: "Chapter 5: Pointers, Memory & Structs",
    tier: "Intermediate",
    title: "Intro to Pointers",
    sticker: "👉",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int var = 20;\n    int *ptr = &var;\n    printf(\"Value: %d\\n\", *ptr);\n    return 0;\n}",
    expectedOutput: "Value: 20",
    gifKeyword: "pointing",
    miniQuizQuestion: {
      question: "Which operator is used to get the memory address of a variable?",
      options: ["*", "&", "->", "@"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Modify value via pointer", code: "int x = 5;\nint *p = &x;\n*p = 99;\nprintf(\"%d\", x);" }
    ],
    biteSized: {
      meaning: "A pointer stores the memory address of another variable (&var), and *ptr dereferences it to read or change the value.",
      funnyEgTamil: "Friend kitta direct-ah briyani dabba irukkaadhu, aana andha dabba entha cupboard-la irukku nu address mattum thalaila irukkum!",
      funnyEgGeneral: "Like giving someone a treasure map instead of the actual treasure."
    }
  },
  {
    id: 17,
    chapter: "Chapter 5: Pointers, Memory & Structs",
    tier: "Intermediate",
    title: "Pointers & Arrays",
    sticker: "🧭",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int nums[] = {10, 20, 30};\n    int *p = nums;\n    printf(\"%d %d\\n\", *p, *(p + 1));\n    return 0;\n}",
    expectedOutput: "10 20",
    gifKeyword: "compass",
    miniQuizQuestion: {
      question: "In C, what does the name of an array (like `nums`) decay to?",
      options: ["The last element", "A pointer to its first element", "The array length", "NULL"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Pointer arithmetic", code: "int a[] = {7, 8};\nprintf(\"%d\", *(a + 1));" }
    ],
    biteSized: {
      meaning: "In C, an array name points to its first element. Adding +1 to an int pointer advances it to the next integer in memory.",
      funnyEgTamil: "First room address therinja, +1 pottu pakkathu room-kulla ezhudhaam!",
      funnyEgGeneral: "Arrays and pointers are best friends—*(p + 1) jumps straight to index 1."
    }
  },
  {
    id: 18,
    chapter: "Chapter 5: Pointers & Scope",
    tier: "Intermediate",
    title: "Pass by Reference (Swap)",
    sticker: "🔄",
    codeExample: "#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 10;\n    int y = 99;\n    swap(&x, &y);\n    printf(\"x=%d y=%d\\n\", x, y);\n    return 0;\n}",
    expectedOutput: "x=99 y=10",
    gifKeyword: "swap",
    miniQuizQuestion: {
      question: "Why do we pass &x and &y to swap() in C?",
      options: ["To copy their values", "So swap() can modify the original variables via pointers", "To make it run faster", "To allocate heap memory"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Passing pointers (&x, &y) lets a function modify the caller's original variables directly.",
      funnyEgTamil: "Xerox copy kudutha original maaraadhu; address (&x) kudutha direct-ah original-aye update pannalam!",
      funnyEgGeneral: "Passing a copy edits the copy; passing an address edits the real thing."
    }
  },
  {
    id: 19,
    chapter: "Chapter 5: Pointers & Scope",
    tier: "Intermediate",
    title: "2D Arrays (Matrices)",
    sticker: "🔲",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int matrix[2][3] = { {1, 4, 2}, {3, 6, 8} };\n    printf(\"%d\\n\", matrix[0][2]);\n    return 0;\n}",
    expectedOutput: "2",
    gifKeyword: "grid",
    miniQuizQuestion: {
      question: "How do you access row 1, column 0 of a 2D array `grid`?",
      options: ["grid[0][1]", "grid[1][0]", "grid(1, 0)", "grid[1, 0]"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "A 2D array is an array of arrays—perfect for grids, tables, and game boards.",
      funnyEgTamil: "Theatre seat matrix maari: first bracket row, second bracket seat number!",
      funnyEgGeneral: "Rows first, columns second—just like a spreadsheet."
    }
  },
  {
    id: 20,
    chapter: "Chapter 5: Pointers & Scope",
    tier: "Intermediate",
    title: "Variable Scope",
    sticker: "🔭",
    codeExample: "#include <stdio.h>\n\nint globalScore = 100;\n\nvoid showScore() {\n    int localBonus = 25;\n    printf(\"%d\\n\", globalScore + localBonus);\n}\n\nint main() {\n    showScore();\n    return 0;\n}",
    expectedOutput: "125",
    gifKeyword: "telescope",
    miniQuizQuestion: {
      question: "Where can a variable declared inside a function be accessed?",
      options: ["Anywhere in the program", "Only inside that function (local scope)", "In all header files", "Only in main()"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Local variables only exist inside their own function/block, while global variables declared outside functions are accessible everywhere.",
      funnyEgTamil: "Hostel room inside irukkura snacks local scope; dining hall-la irukkura water global scope!",
      funnyEgGeneral: "Local variables stay in their room; global variables live in the hallway."
    }
  },
  {
    id: 43,
    chapter: "Chapter 3: Loops, Arrays & Strings",
    tier: "Intermediate",
    title: "Continue & Break Control Flow",
    sticker: "⏭️",
    codeExample: "#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 6; i++) {\n        if (i == 3) continue;\n        if (i == 5) break;\n        printf(\"%d \", i);\n    }\n    return 0;\n}",
    expectedOutput: "1 2 4",
    gifKeyword: "skip ahead",
    miniQuizQuestion: {
      question: "What does the 'continue' statement do inside a C loop?",
      options: ["Exits the entire loop", "Skips the rest of the current iteration and starts the next", "Restarts main()", "Pauses for input"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Skip even numbers with continue", code: "for (int i = 0; i < 5; i++) {\n  if (i % 2 == 0) continue;\n  printf(\"%d \", i);\n}" }
    ],
    biteSized: {
      meaning: "break exits the innermost loop immediately, whereas continue skips the remaining statements in the current iteration and jumps to the next step.",
      meaningGeneral: "break quits the loop; continue skips just this one round.",
      funnyEgTamil: "continue na boring song-a skip panradhu; break na speaker-aye off panradhu!",
      funnyEgGeneral: "continue skips one song; break turns off the whole playlist."
    }
  },
  {
    id: 44,
    chapter: "Chapter 4: Functions",
    tier: "Intermediate",
    title: "Call by Value in C Functions",
    sticker: "📨",
    codeExample: "#include <stdio.h>\n\nvoid tryDouble(int x) {\n    x = x * 2;\n}\n\nint main() {\n    int n = 10;\n    tryDouble(n);\n    printf(\"%d\", n);\n    return 0;\n}",
    expectedOutput: "10",
    gifKeyword: "photocopy",
    miniQuizQuestion: {
      question: "In C, when you pass an int variable to a function by value, what happens to the caller's variable?",
      options: ["It changes permanently", "It stays unchanged because the function receives a copy", "It becomes 0", "It causes a crash"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Return the new value instead", code: "int doubled(int x) { return x * 2; }\nprintf(\"%d\", doubled(10));" }
    ],
    biteSized: {
      meaning: "C passes function arguments by value—the function gets a private copy of the variable, so modifying the parameter does not affect the caller unless you pass a pointer.",
      meaningGeneral: "Functions in C receive photocopies of your variables unless you pass an address.",
      funnyEgTamil: "Xerox copy-la pen-la edit panna original paper maaruma? Adhey dhaan Call by Value!",
      funnyEgGeneral: "Scribbling on a photocopy never changes the original document."
    }
  },
  {
    id: 45,
    chapter: "Chapter 5: Pointers & Scope",
    tier: "Intermediate",
    title: "Pointer Arithmetic (*(p + i))",
    sticker: "🧭",
    codeExample: "#include <stdio.h>\n\nint main() {\n    int nums[3] = {10, 20, 30};\n    int *p = nums;\n    printf(\"%d %d\", *p, *(p + 2));\n    return 0;\n}",
    expectedOutput: "10 30",
    gifKeyword: "stepping stones",
    miniQuizQuestion: {
      question: "If int *p points to nums[0], what does *(p + 2) access?",
      options: ["2 bytes after p", "nums[2]", "The address of nums", "Undefined garbage"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Advance pointer with p++", code: "int a[2] = {7, 9};\nint *p = a;\np++;\nprintf(\"%d\", *p);" }
    ],
    biteSized: {
      meaning: "Adding 1 to a pointer (p + 1) advances it by sizeof(*p) bytes—straight to the next array element, not just 1 byte.",
      meaningGeneral: "p + 1 automatically steps by one full element size in memory.",
      funnyEgTamil: "Pointer + 1 na 1 byte illa—oru full int size jump pannum!",
      funnyEgGeneral: "Pointer math knows your shoe size and steps one element at a time."
    }
  }
];
