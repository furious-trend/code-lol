// agent-notes: { ctx: "W3Schools-aligned Interview & Advanced Java lessons covering Method Overloading, Scope, Recursion, Inner Classes, Packages, RegEx, Date Formatting, Wrapper Classes, HashMap, StringBuilder, and GC", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const javaInterviewLessons: Lesson[] = [
  {
    id: 31,
    chapter: "Chapter 10: Java Methods Deep Dive",
    tier: "Interview",
    title: "Java Method Overloading",
    sticker: "🎭",
    codeExample: "public class Main {\n    static int plusMethod(int x, int y) { return x + y; }\n    static double plusMethod(double x, double y) { return x + y; }\n    public static void main(String[] args) {\n        System.out.println(plusMethod(8, 5));\n        System.out.println(plusMethod(4.3, 6.26));\n    }\n}",
    expectedOutput: "13\n10.56",
    gifKeyword: "multitasking",
    miniQuizQuestion: {
      question: "What makes Java method overloading valid?",
      options: ["Same name with different parameter types or counts", "Same name and same parameters with different return types", "Using static only", "Using void only"],
      correctAnswerIndex: 0
    },
    examples: [
      { explanation: "Overload by parameter count", code: "static int add(int a, int b) { return a + b; }\nstatic int add(int a, int b, int c) { return a + b + c; }" }
    ],
    biteSized: {
      meaning: "With method overloading, multiple methods can share the same name as long as their parameter types or counts differ.",
      funnyEgTamil: "Orey 'plusMethod' name-la int-um add pannalam, double-um add pannalam!",
      funnyEgGeneral: "Same method name, different ingredient types."
    }
  },
  {
    id: 32,
    chapter: "Chapter 10: Java Methods Deep Dive",
    tier: "Interview",
    title: "Java Scope & Recursion",
    sticker: "🪞",
    codeExample: "public class Main {\n    static int sum(int k) {\n        if (k > 0) { return k + sum(k - 1); }\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(10));\n    }\n}",
    expectedOutput: "55",
    gifKeyword: "mirror",
    miniQuizQuestion: {
      question: "What stops a recursive Java method from causing a StackOverflowError?",
      options: ["A static modifier", "A halting base case condition", "A try-catch block", "A for loop"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Block scope inside curly braces", code: "{ int x = 100; System.out.println(x); } // x is unreachable outside" }
    ],
    biteSized: {
      meaning: "Variables are only accessible inside the block/method where they are declared (scope). Recursion calls a method on itself until a base case stops it.",
      funnyEgTamil: "Stop condition (base case) podalana recursion infinite-ah odi StackOverflowError adikkum!",
      funnyEgGeneral: "Always add a base case so recursion knows when to stop."
    }
  },
  {
    id: 33,
    chapter: "Chapter 11: Java Classes & Packages",
    tier: "Interview",
    title: "Java Inner Classes & Packages",
    sticker: "📦",
    codeExample: "class OuterClass {\n    int x = 10;\n    class InnerClass { int y = 5; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        OuterClass myOuter = new OuterClass();\n        OuterClass.InnerClass myInner = myOuter.new InnerClass();\n        System.out.println(myInner.y + myOuter.x);\n    }\n}",
    expectedOutput: "15",
    gifKeyword: "nesting dolls",
    miniQuizQuestion: {
      question: "Which keyword imports classes from a Java package (like java.util)?",
      options: ["include", "require", "import", "using"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Import a single class vs whole package", code: "import java.util.Scanner;\nimport java.util.*;" }
    ],
    biteSized: {
      meaning: "Inner classes group closely related classes together, while packages organize Java classes into namespaces imported via 'import'.",
      funnyEgTamil: "Periya dabba-kulla chinna dabba vekkira maari InnerClass; kadaila irundhu tool edukkura maari import!",
      funnyEgGeneral: "Packages are folders for classes; inner classes are nested helpers."
    }
  },
  {
    id: 34,
    chapter: "Chapter 12: Java Data Structures & APIs",
    tier: "Interview",
    title: "String vs StringBuilder",
    sticker: "🧵",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"Hello\");\n        sb.append(\" World\");\n        System.out.println(sb.toString());\n    }\n}",
    expectedOutput: "Hello World",
    gifKeyword: "building",
    miniQuizQuestion: {
      question: "Why use StringBuilder instead of String when doing frequent modifications?",
      options: ["It is immutable", "It is faster because it mutates the existing buffer", "It uses less memory inherently", "It is thread-safe"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "StringBuilder mutates the string in place instead of creating wasteful intermediate objects in the heap.",
      funnyEgTamil: "String na pen-la ezhudhi thappana pudhu paper edukkura maari; StringBuilder na pencil-la ezhudhi eraser vachi modify panra maari!",
      funnyEgGeneral: "String is writing in permanent marker. StringBuilder is writing in pencil with a good eraser."
    }
  },
  {
    id: 35,
    chapter: "Chapter 12: Java Data Structures & APIs",
    tier: "Interview",
    title: "HashMap & Key-Value Pairs",
    sticker: "🗺️",
    codeExample: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"Apple\", 1);\n        map.put(\"Banana\", 2);\n        System.out.println(map.get(\"Apple\"));\n    }\n}",
    expectedOutput: "1",
    gifKeyword: "map",
    miniQuizQuestion: {
      question: "What is the average time complexity for getting an element from a HashMap?",
      options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Loop through HashMap keys", code: "for (String k : map.keySet()) { System.out.println(k + \": \" + map.get(k)); }" }
    ],
    biteSized: {
      meaning: "HashMap stores key/value pairs for O(1) instant lookups using put(), get(), remove(), and keySet().",
      funnyEgTamil: "Token counter maari: token number (key) kudutha parcel (value) direct-ah O(1) instant speed-la kedaikkum!",
      funnyEgGeneral: "A coat check system: hand over a key, get your value instantly."
    }
  },
  {
    id: 36,
    chapter: "Chapter 12: Java Data Structures & APIs",
    tier: "Interview",
    title: "Java RegEx & Date Formatting",
    sticker: "🔍",
    codeExample: "import java.util.regex.Matcher;\nimport java.util.regex.Pattern;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern p = Pattern.compile(\"codelol\", Pattern.CASE_INSENSITIVE);\n        Matcher m = p.matcher(\"Learn CodeLOL today!\");\n        System.out.println(m.find());\n    }\n}",
    expectedOutput: "true",
    gifKeyword: "magnifying glass",
    miniQuizQuestion: {
      question: "Which class compiles a regular expression pattern in Java?",
      options: ["Regex", "Pattern", "Matcher", "StringSearch"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Format LocalDateTime with DateTimeFormatter", code: "DateTimeFormatter fmt = DateTimeFormatter.ofPattern(\"dd-MM-yyyy\");" }
    ],
    biteSized: {
      meaning: "java.util.regex (Pattern & Matcher) searches text patterns, while DateTimeFormatter formats LocalDateTime cleanly.",
      funnyEgTamil: "Pattern.compile() vachi secret word thedina Matcher.find() instant-ah true/false sollidum!",
      funnyEgGeneral: "RegEx is a supercharged Ctrl+F for matching patterns in text."
    }
  },
  {
    id: 37,
    chapter: "Chapter 13: JVM & Memory Internals",
    tier: "Interview",
    title: "Wrapper Classes & Autoboxing",
    sticker: "🎁",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        Integer myInt = 100;\n        String myString = myInt.toString();\n        System.out.println(myString.length());\n    }\n}",
    expectedOutput: "3",
    gifKeyword: "gift box",
    miniQuizQuestion: {
      question: "What is the wrapper class for the primitive type 'int' in Java?",
      options: ["Int", "Integer", "NumberInt", "IntObj"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Wrapper classes (Integer, Double, Boolean, Character) wrap primitives into objects so they can be used in ArrayList and HashMap.",
      funnyEgTamil: "int primitive-ku gift wrap pottu Integer object aakkura magic dhaan Autoboxing!",
      funnyEgGeneral: "Wrappers put primitives in an object box so collections can hold them."
    }
  },
  {
    id: 38,
    chapter: "Chapter 13: JVM & Memory Internals",
    tier: "Interview",
    title: "Garbage Collection",
    sticker: "🗑️",
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        String s = new String(\"Garbage\");\n        s = null;\n        System.gc();\n        System.out.println(\"Cleared\");\n    }\n}",
    expectedOutput: "Cleared",
    gifKeyword: "trash",
    miniQuizQuestion: {
      question: "Can you force Garbage Collection in Java?",
      options: ["Yes, absolutely", "No, you can only request it via System.gc()", "Yes, using free()", "Yes, using delete"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Automatic JVM daemon process that reclaims heap memory from unreferenced objects.",
      funnyEgTamil: "Veetla amma namakku theriyama room-la irukkura kuppaiya clean panra maari JVM automatic-ah swipe pannidum!",
      funnyEgGeneral: "An autonomous robot vacuum cleaning up unreferenced objects."
    }
  }
];
