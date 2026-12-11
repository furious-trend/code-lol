// agent-notes: { ctx: "W3Schools-aligned Intermediate Java lessons covering Switch, Loops, Arrays, Methods, Classes, Constructors, Inheritance, Interfaces, and Exceptions", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const javaIntermediateLessons: Lesson[] = [
  {
    id: 11,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "Java Switch",
    sticker: "🎛️",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        int day = 3;\n        switch (day) {\n            case 1:\n                System.out.println(\"Monday\");\n                break;\n            case 2:\n                System.out.println(\"Tuesday\");\n                break;\n            case 3:\n                System.out.println(\"Wednesday\");\n                break;\n            default:\n                System.out.println(\"Weekend!\");\n        }\n    }\n}",
    expectedOutput: "Wednesday",
    gifKeyword: "switch button",
    miniQuizQuestion: {
      question: "Which keyword stops Java from falling through to the next switch case?",
      options: ["stop", "return", "break", "exit"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Switch with default fallback", code: "int n = 9;\nswitch (n) { case 1: System.out.println(\"One\"); break; default: System.out.println(\"Other\"); }" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "switch\\s*\\(",
        expectedMessage: "Use a 'switch' statement."
      }
    ],
    biteSized: {
      meaning: "The switch statement selects one of many code blocks to execute based on matching a value, using break to exit after a match.",
      meaningGeneral: "A cleaner alternative to writing ten 'else if' blocks in a row.",
      funnyEgTamil: "TV remote button maari: 1 press panna SunTV, 3 press panna VijayTV, 'break' podalana ella channel-um orey time-la odum!",
      funnyEgGeneral: "Forget 'break' in a switch and Java tumbles through every case like dominoes."
    }
  },
  {
    id: 12,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "Java While & Do-While Loops",
    sticker: "🔁",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        int i = 1;\n        while (i <= 3) {\n            System.out.println(\"Count: \" + i);\n            i++;\n        }\n    }\n}",
    expectedOutput: "Count: 1\nCount: 2\nCount: 3",
    gifKeyword: "spinning wheel",
    miniQuizQuestion: {
      question: "How many times is a do/while loop guaranteed to run even if the condition is false?",
      options: ["0 times", "1 time", "2 times", "Infinite times"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "While countdown", code: "int c = 3;\nwhile (c > 0) { System.out.println(c); c--; }" },
      { explanation: "Do-while runs at least once", code: "int x = 10;\ndo { System.out.println(x); } while (x < 5);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "while\\s*\\(",
        expectedMessage: "Use a 'while' loop."
      }
    ],
    biteSized: {
      meaning: "A while loop repeats as long as a condition is true. A do/while loop runs the code block once first, then checks the condition.",
      meaningGeneral: "Repeat a task until a condition turns false.",
      funnyEgTamil: "Amma 'Saapidu' nu sollitte irukkum varai loop odum; condition false aana stop!",
      funnyEgGeneral: "Don't forget i++ inside a while loop—unless you enjoy freezing your browser forever."
    }
  },
  {
    id: 13,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "Java For Loops & Break",
    sticker: "🔂",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 5; i++) {\n            if (i == 3) { break; }\n            System.out.println(i);\n        }\n    }\n}",
    expectedOutput: "0\n1\n2",
    gifKeyword: "running track",
    miniQuizQuestion: {
      question: "Which statement skips only the current iteration of a loop and moves to the next one?",
      options: ["break", "skip", "continue", "next"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Standard for loop", code: "for (int i = 1; i <= 3; i++) { System.out.println(i); }" },
      { explanation: "Skip an iteration with continue", code: "for (int i = 0; i < 4; i++) { if (i == 2) continue; System.out.println(i); }" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "for\\s*\\(",
        expectedMessage: "Use a 'for' loop."
      }
    ],
    biteSized: {
      meaning: "Use a for loop when you know exactly how many times to repeat. Use 'break' to exit early and 'continue' to skip one iteration.",
      meaningGeneral: "A compact loop with start, condition, and step all in one line.",
      funnyEgTamil: "Gym-la 5 pushups podanum, aana 3-laye 'break' pottu escape aagura maari!",
      funnyEgGeneral: "'break' storms out of the room; 'continue' just skips that one awkward song."
    }
  },
  {
    id: 14,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "Java Arrays",
    sticker: "📚",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        String[] langs = {\"Java\", \"Python\", \"JS\"};\n        System.out.println(langs[0]);\n        System.out.println(\"Total: \" + langs.length);\n    }\n}",
    expectedOutput: "Java\nTotal: 3",
    gifKeyword: "bookshelf",
    miniQuizQuestion: {
      question: "What is the index of the first element in a Java array?",
      options: ["1", "0", "-1", "first"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Loop through an integer array", code: "int[] nums = {10, 20, 30};\nfor (int i = 0; i < nums.length; i++) { System.out.println(nums[i]); }" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\[\\]",
        expectedMessage: "Declare an array using square brackets '[]'."
      }
    ],
    biteSized: {
      meaning: "Arrays store multiple values of the same type in one variable. Access items by 0-based index (arr[0]) and check size with arr.length.",
      meaningGeneral: "A numbered row of lockers holding values of the same type, starting at index 0.",
      funnyEgTamil: "Array index eppovum 0-la dhaan start aagum—normal humans maari 1-la illa!",
      funnyEgGeneral: "Programmers count from 0, so the 1st item is always at index 0."
    }
  },
  {
    id: 15,
    chapter: "Chapter 4: Java Methods",
    tier: "Intermediate",
    title: "Java Methods & Return",
    sticker: "⚙️",
    codeExample: "public class Main {\n    static int addNumbers(int a, int b) {\n        return a + b;\n    }\n    public static void main(String[] args) {\n        System.out.println(addNumbers(5, 7));\n    }\n}",
    expectedOutput: "12",
    gifKeyword: "gears",
    miniQuizQuestion: {
      question: "Which keyword indicates a Java method does NOT return any value?",
      options: ["null", "empty", "void", "none"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Void method with a parameter", code: "static void greet(String name) { System.out.println(\"Hi \" + name); }\ngreet(\"Sam\");" },
      { explanation: "Method returning a value", code: "static int square(int n) { return n * n; }\nSystem.out.println(square(4));" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "static\\s+(void|int|String|double|boolean)",
        expectedMessage: "Define a static method in your class."
      }
    ],
    biteSized: {
      meaning: "Methods are reusable blocks of code that run when called. Pass inputs via parameters and send results back with 'return' (or use 'void' if returning nothing).",
      meaningGeneral: "Write a recipe once as a method, then call it whenever you need it.",
      funnyEgTamil: "Oru tea kadai master maari: order kudutha (parameters) cup-la tea (return value) tharuvar!",
      funnyEgGeneral: "Methods keep you from copy-pasting the same 10 lines everywhere."
    }
  },
  {
    id: 16,
    chapter: "Chapter 5: Java OOP",
    tier: "Intermediate",
    title: "Java Classes & Objects",
    sticker: "🏗️",
    codeExample: "class Car {\n    String brand = \"Tesla\";\n    void honk() {\n        System.out.println(brand + \" goes Beep!\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Car myCar = new Car();\n        myCar.honk();\n    }\n}",
    expectedOutput: "Tesla goes Beep!",
    gifKeyword: "sports car",
    miniQuizQuestion: {
      question: "Which keyword is used to create a new object from a Java class?",
      options: ["create", "make", "new", "object"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Create an object and call its method", code: "class Dog { void bark() { System.out.println(\"Woof!\"); } }\nDog d = new Dog();\nd.bark();" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "\\bnew\\s+[A-Z]",
        expectedMessage: "Create an object using the 'new' keyword."
      }
    ],
    biteSized: {
      meaning: "A class is a blueprint (template), and an object is a real instance created from that blueprint using the 'new' keyword.",
      meaningGeneral: "Class = architectural blueprint. Object = the actual house you build from it.",
      funnyEgTamil: "Idli maavu achhu dhaan Class; adhula irundhu varra ovvoru idli-yum Object!",
      funnyEgGeneral: "A class is the cookie cutter; objects are the cookies."
    }
  },
  {
    id: 17,
    chapter: "Chapter 5: Java OOP",
    tier: "Intermediate",
    title: "Java Constructors",
    sticker: "🛠️",
    codeExample: "class Player {\n    String name;\n    public Player(String playerName) {\n        this.name = playerName;\n    }\n    void introduce() {\n        System.out.println(\"Player: \" + this.name);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Player p = new Player(\"Arjun\");\n        p.introduce();\n    }\n}",
    expectedOutput: "Player: Arjun",
    gifKeyword: "builder",
    miniQuizQuestion: {
      question: "What must a Java constructor have in common with its class?",
      options: ["Must return int", "Exact same name as the class", "Must be private", "Must be static"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Constructor setting initial value", code: "class Box { int size; public Box(int s) { this.size = s; } }\nBox b = new Box(42);\nSystem.out.println(b.size);" }
    ],
    verificationChecks: [
      {
        type: "requires_syntax",
        pattern: "this\\.",
        expectedMessage: "Use 'this.' inside a constructor or method."
      }
    ],
    biteSized: {
      meaning: "A constructor is a special method with the exact same name as the class that runs automatically when an object is created to initialize its fields.",
      meaningGeneral: "Runs automatically when 'new' is called so your object starts with valid data.",
      funnyEgTamil: "New phone buy panna udane initial setup screen varume—adhaan Constructor!",
      funnyEgGeneral: "A constructor is the welcome setup wizard when a new object is born."
    }
  },
  {
    id: 18,
    chapter: "Chapter 5: Java OOP",
    tier: "Intermediate",
    title: "Inheritance",
    sticker: "🧬",
    codeExample: "class Animal {\n    void eat() { System.out.println(\"Eating...\"); }\n}\nclass Dog extends Animal {\n}\npublic class Main {\n    public static void main(String[] args) {\n        Dog d = new Dog();\n        d.eat();\n    }\n}",
    expectedOutput: "Eating...",
    gifKeyword: "dna",
    miniQuizQuestion: {
      question: "Which keyword is used for inheritance in Java?",
      options: ["inherits", "extends", "implements", ":"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Subclass inheriting parent method", code: "class Vehicle { void drive() { System.out.println(\"Vroom\"); } }\nclass Bike extends Vehicle {}\nBike b = new Bike();\nb.drive();" }
    ],
    biteSized: {
      meaning: "One class acquiring the properties and methods of an existing parent class using 'extends'.",
      meaningGeneral: "Child classes reuse code from a parent class via 'extends'.",
      funnyEgTamil: "Appa-voda pazhaya Splendor bike licence kedaichadhum automatic-ah namakku transfer aagura maari dhaan 'extends'!",
      funnyEgGeneral: "Getting your parent's old car when you get your license."
    }
  },
  {
    id: 19,
    chapter: "Chapter 5: Java OOP",
    tier: "Intermediate",
    title: "Interfaces",
    sticker: "🔌",
    codeExample: "interface Animal {\n    void sound();\n}\nclass Dog implements Animal {\n    public void sound() { System.out.println(\"Woof\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Dog d = new Dog();\n        d.sound();\n    }\n}",
    expectedOutput: "Woof",
    gifKeyword: "plug",
    miniQuizQuestion: {
      question: "Which keyword is used when a class uses an interface in Java?",
      options: ["extends", "includes", "implements", "using"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Class implementing an interface method", code: "class Cat implements Animal { public void sound() { System.out.println(\"Meow\"); } }" }
    ],
    biteSized: {
      meaning: "A contract that guarantees a class will provide specific behaviors using 'implements'.",
      meaningGeneral: "A strict contract forcing any implementing class to define specific methods.",
      funnyEgTamil: "House rent agreement sign panra maari: 'sound()' method irukanum nu interface sollichu na, andha class compulsory athai implement panniye theeraanum!",
      funnyEgGeneral: "Signing a gym contract (you must go work out... eventually)."
    }
  },
  {
    id: 20,
    chapter: "Chapter 5: Java Exceptions",
    tier: "Intermediate",
    title: "Try-Catch Blocks",
    sticker: "🛡️",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        try {\n            throw new ArithmeticException(\"Divide by zero!\");\n        } catch (Exception e) {\n            System.out.println(\"Cannot divide by zero!\");\n        }\n    }\n}",
    expectedOutput: "Cannot divide by zero!",
    gifKeyword: "shield",
    miniQuizQuestion: {
      question: "What block always executes regardless of whether an exception occurs?",
      options: ["catch", "try", "finally", "else"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Safe error handling with try/catch", code: "try { System.out.println(\"Safe!\"); } catch (Exception e) { System.out.println(\"Caught\"); }" }
    ],
    biteSized: {
      meaning: "Handling runtime errors gracefully with try/catch without crashing your program.",
      meaningGeneral: "Catch errors safely instead of letting your app blow up.",
      funnyEgTamil: "Keezha vizhundhalum meesaile mann ottaadha maari: code crash aagaama catch block la catch panni safe-ah continue panra trick!",
      funnyEgGeneral: "A safety net catching you when you fall off the tightrope."
    }
  },
  {
    id: 45,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "2D Arrays (Matrices) in Java",
    sticker: "🧮",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        int[][] grid = { {1, 2}, {3, 4} };\n        System.out.println(grid[1][0]);\n    }\n}",
    expectedOutput: "3",
    gifKeyword: "chessboard",
    miniQuizQuestion: {
      question: "In int[][] grid = { {1, 2}, {3, 4} }; what is grid[0][1]?",
      options: ["1", "2", "3", "4"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "A 2D array (int[][]) is an array of arrays organized in rows and columns—access elements with grid[row][col].",
      meaningGeneral: "Store tables, grids, and game boards in Java using int[][] row-and-column arrays.",
      funnyEgTamil: "Excel sheet maari row-um column-um serndha grid[row][col] matrix!",
      funnyEgGeneral: "Think of int[][] as a spreadsheet: row first, column second."
    }
  },
  {
    id: 46,
    chapter: "Chapter 5: Java OOP",
    tier: "Intermediate",
    title: "The this & super Keywords",
    sticker: "🏷️",
    codeExample: "class Parent {\n    String role = \"Parent\";\n}\nclass Child extends Parent {\n    String role = \"Child\";\n    void show() {\n        System.out.println(this.role);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Child c = new Child();\n        c.show();\n    }\n}",
    expectedOutput: "Child",
    gifKeyword: "pointing finger",
    miniQuizQuestion: {
      question: "What does the `this` keyword refer to inside a Java instance method or constructor?",
      options: ["The parent class", "The current object instance", "A static variable", "The main() method"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "`this` refers to the current object instance (useful when parameter names match field names), while `super` accesses the parent class's constructor or overridden methods.",
      meaningGeneral: "'this' means me (current object); 'super' means my parent class.",
      funnyEgTamil: "this na 'naan'; super na 'enga appa (parent class)'—confusion-eh illa!",
      funnyEgGeneral: "'this' points to yourself; 'super' calls your parent."
    }
  },
  {
    id: 47,
    chapter: "Chapter 5: Java OOP",
    tier: "Intermediate",
    title: "Abstract Classes vs Interfaces",
    sticker: "📐",
    codeExample: "abstract class Shape {\n    abstract double area();\n}\ninterface Drawable {\n    void draw();\n}\nclass Circle extends Shape implements Drawable {\n    double radius;\n    Circle(double r) { super(); this.radius = r; }\n    @Override double area() { return 3.14 * radius * radius; }\n    @Override public void draw() { System.out.println(\"Drawing circle\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Circle c = new Circle(5);\n        c.draw();\n    }\n}",
    expectedOutput: "Drawing circle",
    gifKeyword: "blueprint",
    miniQuizQuestion: {
      question: "Can you instantiate an abstract class directly using `new` in Java?",
      options: ["Yes, always", "No—you must subclass it and implement its abstract methods", "Only inside main()", "Only with static"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "An abstract class can hold both implemented methods and abstract (unimplemented) methods, while an interface defines a pure contract that any class can implement.",
      meaningGeneral: "Use abstract classes to share base state/code, and interfaces to define capabilities.",
      funnyEgTamil: "Abstract class na paadhi kattiya veedu (subclass dhaan complete pannanum); Interface na pure agreement!",
      funnyEgGeneral: "An abstract class is a half-built house; an interface is just the rulebook."
    }
  },
  {
    id: 53,
    chapter: "Chapter 3: Loops & Arrays",
    tier: "Intermediate",
    title: "Java Continue & Break Control Flow",
    sticker: "⏭️",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 6; i++) {\n            if (i == 3) continue;\n            if (i == 5) break;\n            System.out.println(i);\n        }\n    }\n}",
    expectedOutput: "1\n2\n4",
    gifKeyword: "skip ahead",
    miniQuizQuestion: {
      question: "What does `continue;` do inside a Java for or while loop?",
      options: ["Exits the entire loop", "Skips the rest of the current iteration and continues with the next", "Exits main()", "Throws an exception"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "In Java loops, `break` terminates the loop immediately, while `continue` skips the remaining statements in the current iteration and jumps to the next step.",
      meaningGeneral: "break exits the loop early; continue skips only the current iteration.",
      funnyEgTamil: "continue na oru station skip panra express train; break na final stop-la nikkuradhu!",
      funnyEgGeneral: "continue skips one turn; break pulls the emergency brake."
    }
  }
];
