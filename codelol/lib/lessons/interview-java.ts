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
  },
  {
    id: 39,
    chapter: "Chapter 14: Java Collections & Files Deep Dive",
    tier: "Interview",
    title: "Java LinkedList & List Sorting",
    sticker: "🔗",
    codeExample: "import java.util.LinkedList;\nimport java.util.Collections;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> cars = new LinkedList<>();\n        cars.add(\"Volvo\");\n        cars.addFirst(\"BMW\");\n        Collections.sort(cars);\n        System.out.println(cars.getFirst());\n    }\n}",
    expectedOutput: "BMW",
    gifKeyword: "sorting",
    miniQuizQuestion: {
      question: "Which LinkedList method inserts an item at the very beginning of the list?",
      options: ["addStart()", "addFirst()", "pushFront()", "prepend()"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "LinkedList offers addFirst(), addLast(), removeFirst(), and getLast() for fast queue/deque operations, and Collections.sort() sorts lists.",
      funnyEgTamil: "Train engine-ku munnadi pudhu bogie addFirst() pottu fast-ah attach pannalam!",
      funnyEgGeneral: "LinkedList makes inserting at either end effortless."
    }
  },
  {
    id: 40,
    chapter: "Chapter 14: Java Collections & Files Deep Dive",
    tier: "Interview",
    title: "Java Read & Delete Files",
    sticker: "📖",
    codeExample: "import java.io.File;\nimport java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        File myObj = new File(\"notes.txt\");\n        if (myObj.exists()) {\n            System.out.println(\"File: \" + myObj.getName());\n        } else {\n            System.out.println(\"File not found.\");\n        }\n    }\n}",
    expectedOutput: "File not found.",
    gifKeyword: "reading",
    miniQuizQuestion: {
      question: "Which method removes a File from disk in Java?",
      options: ["file.remove()", "file.erase()", "file.delete()", "file.unlink()"],
      correctAnswerIndex: 2
    },
    biteSized: {
      meaning: "Use Scanner(myFile) with hasNextLine()/nextLine() to read files line-by-line, and myObj.delete() to delete a file.",
      funnyEgTamil: "File irundha padikkalam, thevai illana myObj.delete() pottu clean pannalam!",
      funnyEgGeneral: "Read line-by-line with Scanner, delete cleanly with .delete()."
    }
  },
  {
    id: 41,
    chapter: "Chapter 14: Java Collections & Files Deep Dive",
    tier: "Interview",
    title: "Java Exceptions (throw & finally)",
    sticker: "🚨",
    codeExample: "public class Main {\n    static void checkAge(int age) {\n        if (age < 18) { throw new ArithmeticException(\"Access denied\"); }\n        System.out.println(\"Access granted\");\n    }\n    public static void main(String[] args) {\n        try { checkAge(15); } catch (Exception e) { System.out.println(e.getMessage()); } finally { System.out.println(\"Done\"); }\n    }\n}",
    expectedOutput: "Access denied\nDone",
    gifKeyword: "alarm",
    miniQuizQuestion: {
      question: "Which keyword manually creates and raises a custom error in Java?",
      options: ["raise", "throw", "catch", "error"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Use 'throw' to trigger an exception deliberately when validation fails, and 'finally' for cleanup code that always runs.",
      funnyEgTamil: "Age < 18 na gatekeeper 'throw' panni veliya anuppuvanga; 'finally' block eppovum run aagum!",
      funnyEgGeneral: "'throw' raises the red flag; 'finally' always runs at the end."
    }
  },
  {
    id: 42,
    chapter: "Chapter 15: Modern Java & Multiple Interfaces",
    tier: "Interview",
    title: "Multiple Interfaces & var Keyword",
    sticker: "🧩",
    codeExample: "interface First { void myMethod(); }\ninterface Second { void myOtherMethod(); }\nclass Demo implements First, Second {\n    public void myMethod() { System.out.println(\"One\"); }\n    public void myOtherMethod() { System.out.println(\"Two\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        var obj = new Demo();\n        obj.myMethod();\n        obj.myOtherMethod();\n    }\n}",
    expectedOutput: "One\nTwo",
    gifKeyword: "puzzle",
    miniQuizQuestion: {
      question: "How many interfaces can a single Java class implement at once?",
      options: ["Only 1", "Up to 2", "Multiple (separated by commas)", "None"],
      correctAnswerIndex: 2
    },
    biteSized: {
      meaning: "Java classes can only extend one parent class, but can implement multiple interfaces (implements A, B). Java 10+ 'var' infers local variable types.",
      funnyEgTamil: "Oru class-kku oru appa (extends) dhaan, aana pala skills/contracts (implements A, B) irukkalam!",
      funnyEgGeneral: "One parent class, unlimited interfaces, plus 'var' for clean local variables."
    }
  },
  {
    id: 51,
    chapter: "Chapter 12: Java Data Structures & APIs",
    tier: "Interview",
    title: "Linked Nodes & Binary Trees",
    sticker: "🌳",
    codeExample: "class Node {\n    int val;\n    Node left, right;\n    Node(int v) { val = v; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Node root = new Node(10);\n        root.left = new Node(5);\n        System.out.println(root.val + \" -> \" + root.left.val);\n    }\n}",
    expectedOutput: "10 -> 5",
    gifKeyword: "tree branch",
    miniQuizQuestion: {
      question: "In a Binary Search Tree (BST), where are values smaller than the root stored?",
      options: ["Right subtree", "Left subtree", "In a static field", "At the leaves only"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Java classes can hold references to objects of the same class (Node left, right), forming linked lists and binary trees for fast searching and recursion.",
      meaningGeneral: "Self-referential Node classes power linked lists, trees, and graphs in Java.",
      funnyEgTamil: "Oru Node class-kulla adhey Node type-la left & right link vacha adhu dhaan Binary Tree!",
      funnyEgGeneral: "A class pointing to itself? That's how linked lists and trees are born."
    }
  },
  {
    id: 52,
    chapter: "Chapter 12: Java Data Structures & APIs",
    tier: "Interview",
    title: "Comparable & Custom Sorting",
    sticker: "📊",
    codeExample: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = Arrays.asList(\"Zoe\", \"Amy\", \"Leo\");\n        names.sort((a, b) -> a.compareTo(b));\n        System.out.println(names);\n    }\n}",
    expectedOutput: "[Amy, Leo, Zoe]",
    gifKeyword: "sorting",
    miniQuizQuestion: {
      question: "What does a Java Comparator's compare(a, b) method return when `a` should come BEFORE `b`?",
      options: ["A positive integer", "A negative integer", "0", "true"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Implement Comparable<T> for a class's natural sort order, or pass a Comparator lambda `(a, b) -> ...` to Collections.sort() / list.sort() for custom ordering.",
      meaningGeneral: "Use Comparable for default sorting and Comparator lambdas for custom rules.",
      funnyEgTamil: "Custom objects-a height, mark, illa name padi sort panna Comparator lambda podu!",
      funnyEgGeneral: "Comparable is the default rule; Comparator lets you invent any sorting rule on the fly."
    }
  }
];
