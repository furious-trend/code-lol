// agent-notes: { ctx: "W3Schools-aligned Intermediate C++ lessons covering Loops, Arrays, Pointers/References, Functions, Overloading, Classes, Constructors, Encapsulation, and Inheritance", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const cppIntermediateLessons: Lesson[] = [
  {
    id: 11,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "C++ While & Do-While Loops",
    sticker: "🔁",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = 1;\n    while (i <= 3) {\n        cout << i << endl;\n        i++;\n    }\n    return 0;\n}",
    expectedOutput: "1\n2\n3",
    gifKeyword: "spinning wheel",
    miniQuizQuestion: {
      question: "How many times does a do/while loop run if the condition starts false?",
      options: ["0 times", "1 time", "2 times", "Forever"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Do-while runs at least once", code: "int x = 10;\ndo { cout << x << endl; } while (x < 5);" }
    ],
    biteSized: {
      meaning: "A while loop repeats as long as a condition stays true. A do/while loop runs its body once before checking.",
      funnyEgTamil: "Condition true-ah irukkum varai loop odikitte irukkum!",
      funnyEgGeneral: "Keep looping until the condition turns false."
    }
  },
  {
    id: 12,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "C++ For Loops & Break",
    sticker: "🔂",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 0; i < 5; i++) {\n        if (i == 3) { break; }\n        cout << i << endl;\n    }\n    return 0;\n}",
    expectedOutput: "0\n1\n2",
    gifKeyword: "running track",
    miniQuizQuestion: {
      question: "Which keyword skips only the current iteration of a loop?",
      options: ["break", "skip", "continue", "pass"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "For loop with continue", code: "for (int i = 0; i < 4; i++) { if (i == 1) continue; cout << i << \" \"; }" }
    ],
    biteSized: {
      meaning: "for loops combine counter setup, condition, and step. break exits early; continue skips just the current turn.",
      funnyEgTamil: "5 round oda sonna 3-la break pottu juice kudikka pora maari!",
      funnyEgGeneral: "break walks out; continue skips just one turn."
    }
  },
  {
    id: 13,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "C++ Arrays",
    sticker: "📚",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int nums[4] = {10, 20, 30, 40};\n    cout << nums[0] << \" | \" << nums[2] << endl;\n    return 0;\n}",
    expectedOutput: "10 | 30",
    gifKeyword: "bookshelf",
    miniQuizQuestion: {
      question: "What index accesses the 3rd element of a C++ array `nums`?",
      options: ["nums[3]", "nums[2]", "nums[1]", "nums[4]"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Loop through an array", code: "int a[3] = {5, 10, 15};\nfor (int i = 0; i < 3; i++) { cout << a[i] << \" \"; }" }
    ],
    biteSized: {
      meaning: "Arrays hold multiple values of the same type in fixed-size slots, indexed starting at 0.",
      funnyEgTamil: "Index 0-la dhaan start aagum—first item eppovum [0]!",
      funnyEgGeneral: "Zero-indexed lockers in memory."
    }
  },
  {
    id: 14,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "C++ Pointers & Addresses",
    sticker: "👉",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int food = 50;\n    int *ptr = &food;\n    *ptr = 99;\n    cout << food << \" | \" << *ptr << endl;\n    return 0;\n}",
    expectedOutput: "99 | 99",
    gifKeyword: "pointing",
    miniQuizQuestion: {
      question: "Which operator gets the memory address of a variable in C++?",
      options: ["*", "&", "->", "::"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Create a pointer to a variable", code: "int x = 10;\nint *p = &x;\ncout << *p;" }
    ],
    biteSized: {
      meaning: "The & operator gets a variable's memory address, and a pointer (*ptr) stores it so you can read or modify the original value.",
      funnyEgTamil: "Friend veetu address (&food) ezhudhi vekkira maari pointer (*)!",
      funnyEgGeneral: "A pointer holds the memory address of a variable."
    }
  },
  {
    id: 15,
    chapter: "Chapter 4: Functions",
    tier: "Intermediate",
    title: "C++ Functions & Parameters",
    sticker: "⚙️",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint multiply(int a, int b) {\n    return a * b;\n}\n\nint main() {\n    cout << multiply(6, 7) << endl;\n    return 0;\n}",
    expectedOutput: "42",
    gifKeyword: "gears",
    miniQuizQuestion: {
      question: "Which return type means a function does not return any value?",
      options: ["null", "void", "empty", "none"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Void function", code: "void hi() { cout << \"Hello!\"; }\nint main() { hi(); return 0; }" }
    ],
    biteSized: {
      meaning: "Functions package reusable logic with typed parameters and a return type (or void if returning nothing).",
      funnyEgTamil: "Function-ku input kudutha output return pannum—reuse panna super easy!",
      funnyEgGeneral: "Write once, call anywhere."
    }
  },
  {
    id: 16,
    chapter: "Chapter 4: Functions",
    tier: "Intermediate",
    title: "C++ Function Return Values",
    sticker: "🎭",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint plusTwo(int x, int y) {\n    return x + y;\n}\n\nint plusThree(int x, int y, int z) {\n    return x + y + z;\n}\n\nint main() {\n    cout << plusTwo(8, 5) << \" | \" << plusThree(1, 2, 3) << endl;\n    return 0;\n}",
    expectedOutput: "13 | 6",
    gifKeyword: "multitasking",
    miniQuizQuestion: {
      question: "Which keyword sends a computed result back from a C++ function?",
      options: ["yield", "send", "return", "output"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Return a sum from a function", code: "int add(int a, int b) { return a + b; }\ncout << add(4, 9);" }
    ],
    biteSized: {
      meaning: "Functions can accept multiple parameters and send a computed value back to the caller using the 'return' keyword.",
      funnyEgTamil: "Function-kulla calculation panni 'return' potta main()-kulla answer vandhudum!",
      funnyEgGeneral: "Pass inputs in, get a clean result back with return."
    }
  },
  {
    id: 17,
    chapter: "Chapter 4: Functions",
    tier: "Intermediate",
    title: "C++ Recursion",
    sticker: "🪞",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint sumTo(int k) {\n    if (k > 0) {\n        return k + sumTo(k - 1);\n    }\n    return 0;\n}\n\nint main() {\n    cout << sumTo(4) << endl;\n    return 0;\n}",
    expectedOutput: "10",
    gifKeyword: "mirror",
    miniQuizQuestion: {
      question: "What stops a recursive function from calling itself forever?",
      options: ["A base case condition", "A global variable", "A switch statement", "endl"],
      correctAnswerIndex: 0
    },
    biteSized: {
      meaning: "Recursion is when a function calls itself on a smaller problem until it reaches a base case.",
      funnyEgTamil: "Kannadi munnadi innoru kannadi vacha maari—stop panna base case venum!",
      funnyEgGeneral: "A function calling itself until it hits the stopping condition."
    }
  },
  {
    id: 18,
    chapter: "Chapter 5: Memory & Grids",
    tier: "Intermediate",
    title: "C++ Pass by Pointer (Swap)",
    sticker: "🔄",
    codeExample: "#include <iostream>\nusing namespace std;\n\nvoid swapNums(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 10;\n    int y = 99;\n    swapNums(&x, &y);\n    cout << x << \" | \" << y << endl;\n    return 0;\n}",
    expectedOutput: "99 | 10",
    gifKeyword: "swap",
    miniQuizQuestion: {
      question: "Why pass &x and &y to swapNums()?",
      options: ["To copy values", "To modify the original variables directly via pointers", "To avoid return", "To speed up cout"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Passing memory addresses (&x, &y) lets a function swap or update the caller's original variables.",
      funnyEgTamil: "Address kudutha direct-ah original variable-aye update pannalam!",
      funnyEgGeneral: "Pass pointers so the function edits the original variables."
    }
  },
  {
    id: 19,
    chapter: "Chapter 5: Memory & Grids",
    tier: "Intermediate",
    title: "C++ 2D Arrays (Matrices)",
    sticker: "🔲",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int matrix[2][3] = { {1, 4, 2}, {3, 6, 8} };\n    cout << matrix[0][2] << endl;\n    return 0;\n}",
    expectedOutput: "2",
    gifKeyword: "grid",
    miniQuizQuestion: {
      question: "How do you access row 1, column 0 in a 2D array `grid`?",
      options: ["grid[0][1]", "grid[1][0]", "grid(1,0)", "grid[1,0]"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "A 2D array stores rows and columns—great for grids, matrices, and game maps.",
      funnyEgTamil: "Theatre seat matrix maari: first row, second column!",
      funnyEgGeneral: "Rows first, columns second."
    }
  },
  {
    id: 20,
    chapter: "Chapter 5: Memory & Grids",
    tier: "Intermediate",
    title: "C++ Variable Scope",
    sticker: "🔭",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint globalScore = 100;\n\nvoid showScore() {\n    int localBonus = 25;\n    cout << globalScore + localBonus << endl;\n}\n\nint main() {\n    showScore();\n    return 0;\n}",
    expectedOutput: "125",
    gifKeyword: "telescope",
    miniQuizQuestion: {
      question: "Where can a local variable declared inside a function be used?",
      options: ["Anywhere", "Only inside that function", "Only in main()", "In all files"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Local variables live only inside their function, while global variables declared outside functions can be read anywhere.",
      funnyEgTamil: "Room-kulla irukkura snacks local scope; dining hall water global scope!",
      funnyEgGeneral: "Local variables stay inside their function."
    }
  },
  {
    id: 42,
    chapter: "Chapter 4: Functions",
    tier: "Intermediate",
    title: "Function Overloading & Default Args",
    sticker: "🎭",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint add(int a, int b = 10) {\n    return a + b;\n}\n\ndouble add(double a, double b) {\n    return a + b;\n}\n\nint main() {\n    cout << add(5) << \" \" << add(2.5, 3.5) << endl;\n    return 0;\n}",
    expectedOutput: "15 6",
    gifKeyword: "multitask",
    miniQuizQuestion: {
      question: "What allows two C++ functions to share the same name?",
      options: ["Different return types only", "Different parameter types or parameter counts (overloading)", "Different comments", "Different file names"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Default parameter fallback", code: "int power(int base, int exp = 2) {\n  int res = 1;\n  for (int i = 0; i < exp; i++) res *= base;\n  return res;\n}" }
    ],
    biteSized: {
      meaning: "C++ lets multiple functions share the same name as long as their parameter lists differ (overloading), and default arguments fill in omitted trailing parameters.",
      meaningGeneral: "One function name, multiple parameter signatures—plus optional default values.",
      funnyEgTamil: "Orey peru 'add' aana int kudutha int add pannum, double kudutha double add pannum!",
      funnyEgGeneral: "Same function name, smart enough to pick the right version by argument types."
    }
  },
  {
    id: 43,
    chapter: "Chapter 5: Memory & Grids",
    tier: "Intermediate",
    title: "References (&) vs Pointers (*)",
    sticker: "🔗",
    codeExample: "#include <iostream>\nusing namespace std;\n\nvoid addTen(int &val) {\n    val += 10;\n}\n\nint main() {\n    int score = 40;\n    int *ptr = &score;\n    addTen(score);\n    cout << \"Ref: \" << score << \" | Ptr: \" << *ptr << endl;\n    return 0;\n}",
    expectedOutput: "Ref: 50 | Ptr: 50",
    gifKeyword: "nickname",
    miniQuizQuestion: {
      question: "Which statement is true about a C++ reference (int &ref = x;)?",
      options: ["It can be NULL", "It must be initialized when declared and acts as an alias for x", "It needs * to read the value", "It copies x"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Alias variable with reference", code: "int x = 10;\nint &alias = x;\nalias = 99;\ncout << x;" }
    ],
    biteSized: {
      meaning: "A C++ reference (&) is an alias for an existing variable—it cannot be null and doesn't need * dereferencing, making pass-by-reference cleaner and safer than raw pointers.",
      meaningGeneral: "References are safe aliases to existing variables—zero pointer syntax needed.",
      funnyEgTamil: "Pointer address card maari; Reference na direct nickname—alias maathuna original-um maarum!",
      funnyEgGeneral: "A reference is a nickname for a variable; change the nickname, change the variable."
    }
  },
  {
    id: 44,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "Prefix/Postfix & Loop Continue",
    sticker: "⏩",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) continue;\n        cout << i << \" \";\n    }\n    return 0;\n}",
    expectedOutput: "1 2 4 5",
    gifKeyword: "skip button",
    miniQuizQuestion: {
      question: "In a for loop, what does 'continue' do?",
      options: ["Stops the loop completely", "Skips the current iteration and jumps to the loop update (++i)", "Restarts main()", "Deletes the counter"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Skip multiples of 2", code: "for (int i = 1; i <= 5; i++) {\n  if (i % 2 == 0) continue;\n  cout << i << \" \";\n}" }
    ],
    biteSized: {
      meaning: "continue skips the rest of the current loop body and jumps straight to the next iteration, while break exits the loop entirely.",
      meaningGeneral: "Use continue to skip one round and break to exit the loop early.",
      funnyEgTamil: "continue na oru ad skip panra maari; break na TV-ye off panradhu!",
      funnyEgGeneral: "continue skips one iteration; break walks out of the loop."
    }
  }
];
