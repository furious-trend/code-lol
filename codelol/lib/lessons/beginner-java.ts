// agent-notes: { ctx: "W3Schools-aligned Beginner Java lessons covering Syntax, Output, Comments, Variables, Data Types, Type Casting, Operators, Strings, Math, Booleans, and If/Else", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const javaBeginnerLessons: Lesson[] = [
  {
    id: 1,
    chapter: "Chapter 1: Java Syntax & Basics",
    tier: "Beginner",
    title: "Java Syntax & Output",
    sticker: "☕",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}",
    expectedOutput: "Hello, Java!",
    gifKeyword: "drinking coffee",
    miniQuizQuestion: {
      question: "Which method is used to print output with a newline in Java?",
      options: ["print()", "printf()", "println()", "console.log()"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Print text with a newline", code: "System.out.println(\"Hello World\");" },
      { explanation: "Print numbers directly", code: "System.out.println(42);" },
      { explanation: "Perform math inside println", code: "System.out.println(10 + 5);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "System\\.out\\.print",
        expectedMessage: "Use 'System.out.println(...)' to output text."
      }
    ],
    biteSized: {
      meaning: "Every Java program lives inside a class and starts running from the main() method. System.out.println() prints a line of text to the console.",
      meaningGeneral: "Every Java app starts in main(), and System.out.println() prints text on screen.",
      funnyEgTamil: "Java la 'Hi' solla kooda oru class, oru main() method ellam form fill panra maari podanum!",
      funnyEgGeneral: "Java makes you wear a suit and tie just to say 'Hello World'."
    }
  },
  {
    id: 2,
    chapter: "Chapter 1: Java Syntax & Basics",
    tier: "Beginner",
    title: "Java Comments",
    sticker: "💬",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        // Single-line comment: ignored by Java\n        /* Multi-line comment\n           spanning two lines */\n        System.out.println(\"Comments work!\");\n    }\n}",
    expectedOutput: "Comments work!",
    gifKeyword: "secret note",
    miniQuizQuestion: {
      question: "Which symbol starts a single-line comment in Java?",
      options: ["#", "//", "<!--", "--"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Single-line comment", code: "// This is a note\nSystem.out.println(\"Hi\");" },
      { explanation: "Multi-line comment", code: "/* Hidden note */\nSystem.out.println(100);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "//|/\\*",
        expectedMessage: "Add a '//' or '/* ... */' comment to your Java code."
      }
    ],
    biteSized: {
      meaning: "Comments explain Java code to humans and are completely ignored when the code runs. Use // for single lines and /* ... */ for multi-line blocks.",
      meaningGeneral: "Notes inside your code for humans; Java skips them when running.",
      funnyEgTamil: "Exam hall-la teacher paakaama bench-la pencil-la ezhudhura hint maari!",
      funnyEgGeneral: "Sticky notes for future-you so you don't cry reading your own code next month."
    }
  },
  {
    id: 3,
    chapter: "Chapter 1: Java Syntax & Basics",
    tier: "Beginner",
    title: "Java Variables & Final",
    sticker: "📦",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        int cupsOfCoffee = 3;\n        final int MAX_CUPS = 5;\n        System.out.println(\"Drank \" + cupsOfCoffee + \" of \" + MAX_CUPS + \" cups!\");\n    }\n}",
    expectedOutput: "Drank 3 of 5 cups!",
    gifKeyword: "storage box",
    miniQuizQuestion: {
      question: "Which keyword makes a Java variable constant (cannot be reassigned)?",
      options: ["const", "static", "final", "fixed"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Declare and print an integer variable", code: "int myNum = 15;\nSystem.out.println(myNum);" },
      { explanation: "Use final to lock a value", code: "final int BIRTH_YEAR = 2000;\nSystem.out.println(BIRTH_YEAR);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\b(int|String|final)\\b",
        expectedMessage: "Declare a Java variable using a type like 'int' or 'String'."
      }
    ],
    biteSized: {
      meaning: "Variables are labeled containers for storing data values. Add the 'final' keyword in front of a variable to make it read-only (constant).",
      meaningGeneral: "Variables store data; 'final' locks a variable so nobody can change it.",
      funnyEgTamil: "Normal dabba na maathi maathi podalam; 'final' dabba na weld panni seal pannadhu maari!",
      funnyEgGeneral: "'final' is like carving a variable in stone—no take-backs."
    }
  },
  {
    id: 4,
    chapter: "Chapter 1: Java Syntax & Basics",
    tier: "Beginner",
    title: "Java Data Types",
    sticker: "🏷️",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        int level = 10;\n        double gpa = 9.5;\n        char grade = 'A';\n        boolean passed = true;\n        String hero = \"Bugsy\";\n        System.out.println(hero + \" Level \" + level + \" Grade \" + grade);\n    }\n}",
    expectedOutput: "Bugsy Level 10 Grade A",
    gifKeyword: "labels",
    miniQuizQuestion: {
      question: "Which Java data type is used to store true or false values?",
      options: ["bool", "boolean", "flag", "bit"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Primitive numeric types", code: "int num = 5;\ndouble price = 19.99;\nSystem.out.println(num + price);" },
      { explanation: "Character and boolean", code: "char letter = 'J';\nboolean isFun = true;\nSystem.out.println(letter);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\b(int|double|boolean|char|String)\\b",
        expectedMessage: "Include Java data types like int, double, char, boolean, or String."
      }
    ],
    biteSized: {
      meaning: "Java is strongly typed: every variable must declare its type—primitive types (int, double, char, boolean) or reference types like String.",
      meaningGeneral: "Java checks types strictly: int for whole numbers, double for decimals, boolean for true/false, String for text.",
      funnyEgTamil: "Coffee cup-la sambar oothuna epdi irukkum? Adhaan Java la ovvoru type-kum thani container!",
      funnyEgGeneral: "You wouldn't pour soup into a toaster—Java insists every value sits in the right container."
    }
  },
  {
    id: 5,
    chapter: "Chapter 1: Java Syntax & Basics",
    tier: "Beginner",
    title: "Java Type Casting",
    sticker: "🔄",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        int myInt = 9;\n        double myDouble = myInt;\n        double rawScore = 9.78;\n        int roundedDown = (int) rawScore;\n        System.out.println(myDouble + \" -> \" + roundedDown);\n    }\n}",
    expectedOutput: "9.0 -> 9",
    gifKeyword: "magic transform",
    miniQuizQuestion: {
      question: "What type of casting requires placing (int) manually in front of a double?",
      options: ["Widening casting", "Narrowing casting", "Auto boxing", "Dynamic casting"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Widening casting (automatic)", code: "int a = 7;\ndouble b = a;\nSystem.out.println(b);" },
      { explanation: "Narrowing casting (manual)", code: "double pi = 3.14;\nint whole = (int) pi;\nSystem.out.println(whole);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\(int\\)|\\(double\\)",
        expectedMessage: "Use explicit casting like '(int)' in your code."
      }
    ],
    biteSized: {
      meaning: "Widening casting (int -> double) happens automatically. Narrowing casting (double -> int) must be done manually with (int) and drops the decimal.",
      meaningGeneral: "Converting smaller types to larger ones is automatic; shrinking a double to an int requires (int).",
      funnyEgTamil: "Chinna box-a periya box-kulla vekkardhu easy; periya box-a chinna box-la thinikka '(int)' force venum!",
      funnyEgGeneral: "Pouring a small cup into a bucket is easy; stuffing a watermelon into a teacup loses some juice."
    }
  },
  {
    id: 6,
    chapter: "Chapter 2: Operators, Strings & Logic",
    tier: "Beginner",
    title: "Java Operators",
    sticker: "➗",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        int sum = 10 + 5;\n        int remainder = 10 % 3;\n        System.out.println(\"Sum: \" + sum + \", Rem: \" + remainder);\n    }\n}",
    expectedOutput: "Sum: 15, Rem: 1",
    gifKeyword: "calculator",
    miniQuizQuestion: {
      question: "What does the % (modulus) operator return in Java?",
      options: ["Percentage", "Division quotient", "Division remainder", "Exponent"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Arithmetic & increment", code: "int x = 10;\nx += 5;\nSystem.out.println(x);" },
      { explanation: "Logical operators", code: "int age = 20;\nSystem.out.println(age > 18 && age < 65);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "[+\\-*/%]",
        expectedMessage: "Use an arithmetic operator (+, -, *, /, or %)."
      }
    ],
    biteSized: {
      meaning: "Operators perform math (+, -, *, /, %), assignments (+=), comparisons (==, >, <), and logical checks (&&, ||, !).",
      meaningGeneral: "Symbols that do math, compare values, or combine true/false conditions.",
      funnyEgTamil: "10 chocolate-a 3 perukku divide panna meedhi evlo? Andha meedhi dhaan '%' (modulo)!",
      funnyEgGeneral: "The % operator is just asking: 'What's left over after sharing evenly?'"
    }
  },
  {
    id: 7,
    chapter: "Chapter 2: Operators, Strings & Logic",
    tier: "Beginner",
    title: "Java Strings & Methods",
    sticker: "📜",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        String txt = \"CodeLOL\";\n        System.out.println(txt.toUpperCase());\n        System.out.println(\"Length: \" + txt.length());\n    }\n}",
    expectedOutput: "CODELOL\nLength: 7",
    gifKeyword: "typing fast",
    miniQuizQuestion: {
      question: "Which method returns the number of characters in a Java String?",
      options: ["size()", "count()", "length()", "len()"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Convert case", code: "String s = \"Java\";\nSystem.out.println(s.toLowerCase());" },
      { explanation: "Find text position", code: "String msg = \"Learn Java fast\";\nSystem.out.println(msg.indexOf(\"Java\"));" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "String",
        expectedMessage: "Declare and use a 'String' variable."
      }
    ],
    biteSized: {
      meaning: "A String in Java is an object with built-in methods like length(), toUpperCase(), toLowerCase(), and indexOf().",
      meaningGeneral: "Strings are objects with handy tools to measure length, change case, or search text.",
      funnyEgTamil: "Capital 'S' pottu String ezhudhu, illana Java compiler unna class eduthudum!",
      funnyEgGeneral: "Always capitalize String—it's a fancy object, not a lowly primitive."
    }
  },
  {
    id: 8,
    chapter: "Chapter 2: Operators, Strings & Logic",
    tier: "Beginner",
    title: "Java Math",
    sticker: "📐",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.max(5, 10));\n        System.out.println(Math.sqrt(64));\n    }\n}",
    expectedOutput: "10\n8.0",
    gifKeyword: "math genius",
    miniQuizQuestion: {
      question: "Which method returns the highest value between x and y?",
      options: ["Math.top(x, y)", "Math.max(x, y)", "Math.high(x, y)", "Math.big(x, y)"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Find minimum value", code: "System.out.println(Math.min(5, 10));" },
      { explanation: "Absolute positive value", code: "System.out.println(Math.abs(-4.7));" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "Math\\.",
        expectedMessage: "Use the built-in 'Math' class (e.g. Math.max or Math.sqrt)."
      }
    ],
    biteSized: {
      meaning: "The Java Math class gives you ready-made math helpers like Math.max(x, y), Math.min(x, y), Math.sqrt(x), and Math.abs(x).",
      meaningGeneral: "Built-in math shortcuts so you never have to compute square roots by hand.",
      funnyEgTamil: "Calculator theda vendam—Math.sqrt() ku kudutha instant-ah answer ready!",
      funnyEgGeneral: "Why do square roots in your head when Math.sqrt() works for free?"
    }
  },
  {
    id: 9,
    chapter: "Chapter 2: Operators, Strings & Logic",
    tier: "Beginner",
    title: "Java Booleans",
    sticker: "✅",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        boolean isJavaFun = true;\n        int x = 10;\n        System.out.println(isJavaFun);\n        System.out.println(x > 5);\n    }\n}",
    expectedOutput: "true\ntrue",
    gifKeyword: "thumbs up",
    miniQuizQuestion: {
      question: "What does the expression (10 == 15) evaluate to in Java?",
      options: ["true", "false", "10", "Error"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Boolean variable", code: "boolean isCoding = true;\nSystem.out.println(isCoding);" },
      { explanation: "Boolean comparison", code: "int myAge = 25;\nSystem.out.println(myAge >= 18);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "boolean|==|>|<",
        expectedMessage: "Use a boolean value or comparison expression."
      }
    ],
    biteSized: {
      meaning: "A boolean stores only two values: true or false. Comparison expressions like x > 5 and x == 10 also produce boolean results.",
      meaningGeneral: "Booleans are simple YES/NO (true/false) switches that power every decision in code.",
      funnyEgTamil: "Exam pass-ah fail-ah? Only 2 answers—adhaan boolean!",
      funnyEgGeneral: "Light switch: ON (true) or OFF (false). No maybe."
    }
  },
  {
    id: 10,
    chapter: "Chapter 2: Operators, Strings & Logic",
    tier: "Beginner",
    title: "Java If...Else & Ternary",
    sticker: "🔀",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        int battery = 15;\n        if (battery <= 20) {\n            System.out.println(\"Low Battery!\");\n        } else {\n            System.out.println(\"All Good.\");\n        }\n    }\n}",
    expectedOutput: "Low Battery!",
    gifKeyword: "low battery",
    miniQuizQuestion: {
      question: "What is printed if battery is 50?",
      options: ["Low Battery!", "All Good.", "Nothing", "Error"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "If / Else If / Else", code: "int time = 14;\nif (time < 12) { System.out.println(\"Morning\"); } else { System.out.println(\"Afternoon\"); }" },
      { explanation: "Short-hand ternary operator", code: "int score = 80;\nString msg = (score >= 50) ? \"Pass\" : \"Fail\";\nSystem.out.println(msg);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "if\\s*\\(",
        expectedMessage: "You need an 'if' statement."
      }
    ],
    biteSized: {
      meaning: "Use if, else if, and else to run different code blocks based on conditions, or the ternary operator (cond ? a : b) as a one-line shortcut.",
      meaningGeneral: "If a condition is true, do this; otherwise do that.",
      funnyEgTamil: "Charge 20% ku keezha irundha 'Low Battery', illana 'Chill pannu'!",
      funnyEgGeneral: "If it's raining, grab an umbrella. Else, wear sunglasses."
    }
  },
  {
    id: 43,
    chapter: "Chapter 1: Java Syntax & Basics",
    tier: "Beginner",
    title: "Increment, Decrement & Shorthand (+=)",
    sticker: "➕",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        int score = 10;\n        score += 5;\n        score++;\n        System.out.println(score);\n    }\n}",
    expectedOutput: "16",
    gifKeyword: "score up",
    miniQuizQuestion: {
      question: "What does `score += 5;` mean in Java?",
      options: ["score = 5;", "score = score + 5;", "score == 5;", "score * 5;"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Decrement with --", code: "int lives = 3;\nlives--;\nSystem.out.println(lives);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\+\\+|--|\\+=",
        expectedMessage: "Use ++, --, or += shorthand operators."
      }
    ],
    biteSized: {
      meaning: "Java provides shorthand operators like +=, -=, ++ (add 1), and -- (subtract 1) to update numeric variables cleanly.",
      meaningGeneral: "Update counters quickly with ++, --, and += instead of repeating variable names.",
      funnyEgTamil: "score = score + 1 nu neelama ezhudhama score++ potta instant shortcut!",
      funnyEgGeneral: "score++ is the lazy-genius way to add 1."
    }
  },
  {
    id: 44,
    chapter: "Chapter 2: Operators, Strings & Logic",
    tier: "Beginner",
    title: "String Equality (.equals() vs ==)",
    sticker: "🪞",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        String a = \"Java\";\n        String b = \"Java\";\n        System.out.println(a.equals(b));\n    }\n}",
    expectedOutput: "true",
    gifKeyword: "twins",
    miniQuizQuestion: {
      question: "Which is the safest way to compare two String contents in Java?",
      options: ["s1 == s2", "s1.equals(s2)", "s1 = s2", "s1.same(s2)"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Case-insensitive comparison", code: "String a = \"Hello\";\nSystem.out.println(a.equalsIgnoreCase(\"hello\"));" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\.equals\\(",
        expectedMessage: "Use .equals() to compare String values."
      }
    ],
    biteSized: {
      meaning: "In Java, == checks whether two variables point to the exact same object reference in memory, whereas .equals() compares the actual characters inside the Strings.",
      meaningGeneral: "Always use .equals() to compare String text; == only checks memory addresses.",
      funnyEgTamil: "== na rendu perum orey veetla irukkangala nu paakum; .equals() na avanga peru onna nu paakum!",
      funnyEgGeneral: "== checks if they share the same house; .equals() checks if they have the same name."
    }
  }
];
