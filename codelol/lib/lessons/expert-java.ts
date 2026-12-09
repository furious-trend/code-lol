// agent-notes: { ctx: "W3Schools-aligned Expert Java lessons covering Modifiers, Encapsulation, Polymorphism, Abstraction, Inner Classes, Enums, User Input, Dates, File Handling, and Collections", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const javaExpertLessons: Lesson[] = [
  {
    id: 21,
    chapter: "Chapter 6: Java OOP Deep Dive",
    tier: "Expert",
    title: "Java Modifiers (final, static, abstract)",
    sticker: "🔐",
    codeExample: "public class Main {\n    final int x = 10;\n    static void myStaticMethod() {\n        System.out.println(\"Static methods can be called without creating objects!\");\n    }\n    public static void main(String[] args) {\n        myStaticMethod();\n    }\n}",
    expectedOutput: "Static methods can be called without creating objects!",
    gifKeyword: "lock",
    miniQuizQuestion: {
      question: "Which modifier allows a method to be called without creating an instance of the class?",
      options: ["final", "private", "static", "abstract"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Access modifiers: public vs private", code: "private int secret = 42;\npublic int open = 10;" },
      { explanation: "Non-access modifier: final", code: "final double PI = 3.14159;" }
    ],
    biteSized: {
      meaning: "Access modifiers (public, private, protected) control visibility, while non-access modifiers (final, static, abstract) control behavior.",
      funnyEgTamil: "VIP pass (public) vs Hostel room key (private) vs College notice board (static)!",
      funnyEgGeneral: "Modifiers decide who gets to touch your variables and how."
    }
  },
  {
    id: 22,
    chapter: "Chapter 6: Java OOP Deep Dive",
    tier: "Expert",
    title: "Java Encapsulation (Getters & Setters)",
    sticker: "🛡️",
    codeExample: "class Person {\n    private String name;\n    public String getName() { return name; }\n    public void setName(String newName) { this.name = newName; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Person p = new Person();\n        p.setName(\"Priya\");\n        System.out.println(p.getName());\n    }\n}",
    expectedOutput: "Priya",
    gifKeyword: "shield",
    miniQuizQuestion: {
      question: "How do you safely expose a private field for reading in Java?",
      options: ["Make it public", "Provide a public getter method", "Use static", "Use extends"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Getter and Setter pair", code: "private int age;\npublic int getAge() { return age; }\npublic void setAge(int a) { if (a > 0) age = a; }" }
    ],
    biteSized: {
      meaning: "Encapsulation hides sensitive class fields with 'private' and provides controlled 'public' get/set methods.",
      funnyEgTamil: "ATM cash box private; PIN pottu get/set panra button mattum public!",
      funnyEgGeneral: "Hide the messy internals behind clean getter and setter methods."
    }
  },
  {
    id: 23,
    chapter: "Chapter 6: Java OOP Deep Dive",
    tier: "Expert",
    title: "Java Polymorphism & Abstraction",
    sticker: "🎭",
    codeExample: "abstract class Animal {\n    public abstract void animalSound();\n    public void sleep() { System.out.println(\"Zzz\"); }\n}\nclass Pig extends Animal {\n    public void animalSound() { System.out.println(\"The pig says: wee wee\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Pig myPig = new Pig();\n        myPig.animalSound();\n        myPig.sleep();\n    }\n}",
    expectedOutput: "The pig says: wee wee\nZzz",
    gifKeyword: "mask",
    miniQuizQuestion: {
      question: "Can you instantiate an abstract class directly using 'new'?",
      options: ["Yes", "No, you must extend it with a subclass", "Only if it has a main method", "Only with static"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Polymorphic method overriding", code: "class Dog extends Animal { public void animalSound() { System.out.println(\"Bow wow\"); } }" }
    ],
    biteSized: {
      meaning: "Polymorphism means 'many forms' (subclasses overriding parent methods), and abstraction hides implementation details using abstract classes.",
      funnyEgTamil: "Orey 'Play' button dhaan—YouTube-la video odum, Spotify-la paattu odum!",
      funnyEgGeneral: "One shared interface, many different behaviors underneath."
    }
  },
  {
    id: 24,
    chapter: "Chapter 6: Java OOP Deep Dive",
    tier: "Expert",
    title: "Java Enums & Inner Classes",
    sticker: "🎚️",
    codeExample: "enum Level {\n    LOW, MEDIUM, HIGH\n}\npublic class Main {\n    public static void main(String[] args) {\n        Level myVar = Level.MEDIUM;\n        System.out.println(myVar);\n    }\n}",
    expectedOutput: "MEDIUM",
    gifKeyword: "levels",
    miniQuizQuestion: {
      question: "What is a Java enum best used for?",
      options: ["Dynamic database rows", "Fixed sets of constants like days, directions, or difficulty levels", "Floating point math", "File reading"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Enum inside switch", code: "switch (myVar) { case LOW: System.out.println(\"Low\"); break; case HIGH: System.out.println(\"High\"); break; }" }
    ],
    biteSized: {
      meaning: "An enum represents a fixed group of constants, while inner classes nest helper classes cleanly inside an outer class.",
      funnyEgTamil: "Days of the week-ah String-la thappa type panradhukku badhila Enum-la lock pannidalam!",
      funnyEgGeneral: "Enums prevent typos by turning options into compile-time constants."
    }
  },
  {
    id: 25,
    chapter: "Chapter 7: Java APIs, Input & Dates",
    tier: "Expert",
    title: "Java User Input (Scanner) & Date",
    sticker: "⌨️",
    codeExample: "import java.util.Scanner;\nimport java.time.LocalDate;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String name = sc.nextLine();\n        LocalDate today = LocalDate.now();\n        System.out.println(\"Hello \" + name + \" on \" + today);\n    }\n}",
    expectedOutput: "Hello User on 2026-12-09",
    gifKeyword: "keyboard",
    miniQuizQuestion: {
      question: "Which class from java.util reads keyboard input in Java?",
      options: ["InputReader", "Scanner", "ConsoleIn", "Prompt"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Read integer and string with Scanner", code: "Scanner myObj = new Scanner(System.in);\nint age = myObj.nextInt();" },
      { explanation: "Get current date & time", code: "import java.time.LocalDateTime;\nLocalDateTime dt = LocalDateTime.now();" }
    ],
    biteSized: {
      meaning: "Use java.util.Scanner to read user input (nextLine(), nextInt()) and java.time.LocalDate / LocalTime for modern date & time.",
      funnyEgTamil: "User enna type panraanga nu Scanner vachi pudikkalam; LocalDate vachi innaikki date paakalam!",
      funnyEgGeneral: "Scanner listens to your keyboard; java.time tracks the calendar."
    }
  },
  {
    id: 26,
    chapter: "Chapter 8: Java Collections & Files",
    tier: "Expert",
    title: "ArrayList vs LinkedList",
    sticker: "📚",
    codeExample: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add(\"Java\");\n        list.add(\"Python\");\n        Collections.sort(list);\n        System.out.println(list.get(0));\n    }\n}",
    expectedOutput: "Java",
    gifKeyword: "books",
    miniQuizQuestion: {
      question: "Which collection is faster for random access by index?",
      options: ["LinkedList", "ArrayList", "They are the same", "HashSet"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Sort an ArrayList alphabetically", code: "Collections.sort(cars);" }
    ],
    biteSized: {
      meaning: "ArrayList uses a dynamic array for fast O(1) index reads; LinkedList uses doubly-linked nodes for fast head/tail inserts.",
      funnyEgTamil: "ArrayList book-la direct-ah page 50 open panra maari; LinkedList cassette rewind panra maari!",
      funnyEgGeneral: "ArrayList jumps straight to index 50; LinkedList walks node by node."
    }
  },
  {
    id: 27,
    chapter: "Chapter 8: Java Collections & Files",
    tier: "Expert",
    title: "HashSet, Iterator & Wrapper Classes",
    sticker: "🧺",
    codeExample: "import java.util.HashSet;\nimport java.util.Iterator;\n\npublic class Main {\n    public static void main(String[] args) {\n        HashSet<Integer> nums = new HashSet<>();\n        nums.add(10);\n        nums.add(10);\n        nums.add(20);\n        Iterator<Integer> it = nums.iterator();\n        System.out.println(it.next());\n    }\n}",
    expectedOutput: "10",
    gifKeyword: "basket",
    miniQuizQuestion: {
      question: "What is special about a HashSet in Java?",
      options: ["It sorts elements", "Every item is unique (duplicates are ignored)", "It allows primitive int directly", "It keeps insertion order"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Wrapper classes for primitives", code: "Integer myInt = 5;\nDouble myDouble = 5.99;" }
    ],
    biteSized: {
      meaning: "HashSet stores unique items only. Collections require Wrapper classes (Integer, Double) instead of primitives, and Iterator loops safely.",
      funnyEgTamil: "Orey friend rendu dhadava party-kku vandha HashSet 'No duplicate entry!' nu veliya anuppidum!",
      funnyEgGeneral: "HashSet is a bouncer that rejects duplicates at the door."
    }
  },
  {
    id: 28,
    chapter: "Chapter 8: Java Collections & Files",
    tier: "Expert",
    title: "Java File Handling (Create, Write, Read)",
    sticker: "📁",
    codeExample: "import java.io.File;\nimport java.io.FileWriter;\nimport java.io.IOException;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            FileWriter writer = new FileWriter(\"notes.txt\");\n            writer.write(\"Java Files are awesome!\");\n            writer.close();\n            System.out.println(\"Successfully wrote to file.\");\n        } catch (IOException e) {\n            System.out.println(\"An error occurred.\");\n        }\n    }\n}",
    expectedOutput: "Successfully wrote to file.",
    gifKeyword: "folder",
    miniQuizQuestion: {
      question: "Why should you always call writer.close() after writing to a FileWriter?",
      options: ["To delete the file", "To flush buffered data and release OS file resources", "To compile faster", "To encrypt the file"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Check if a file exists", code: "File f = new File(\"notes.txt\");\nSystem.out.println(f.exists());" }
    ],
    biteSized: {
      meaning: "The java.io package provides File, FileWriter, and Scanner(file) to create, write, read, and delete files safely inside try/catch.",
      funnyEgTamil: "Notebook-la ezhudhitu mooda marandha (close()) ink kaanju pogum!",
      funnyEgGeneral: "Always close() your files so your writes actually save to disk."
    }
  },
  {
    id: 29,
    chapter: "Chapter 9: Streams, Threads & Lambdas",
    tier: "Expert",
    title: "Java Streams & Lambda Expressions",
    sticker: "🌊",
    codeExample: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> nums = Arrays.asList(1, 2, 3, 4);\n        nums.stream().filter(n -> n % 2 == 0).forEach(System.out::println);\n    }\n}",
    expectedOutput: "2\n4",
    gifKeyword: "river",
    miniQuizQuestion: {
      question: "What does the filter method in Streams do?",
      options: ["Modifies every element", "Keeps elements matching the condition and drops the rest", "Sorts the elements", "Limits the size"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Lambdas (n -> n % 2 == 0) provide concise inline functions, and Streams chain filter, map, and collect cleanly.",
      funnyEgTamil: "Tea filter maari: nalla tea decoction mattum cup-kulla pogum, waste ellam filter aayidum!",
      funnyEgGeneral: "A functional conveyor belt for transforming lists."
    }
  },
  {
    id: 30,
    chapter: "Chapter 9: Streams, Threads & Lambdas",
    tier: "Expert",
    title: "Multithreading & RegEx",
    sticker: "🧵",
    codeExample: "class MyThread extends Thread {\n    public void run() { System.out.println(\"Running...\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        MyThread t = new MyThread();\n        t.start();\n    }\n}",
    expectedOutput: "Running...",
    gifKeyword: "multitasking",
    miniQuizQuestion: {
      question: "How do you start a new thread so it runs concurrently?",
      options: ["t.run()", "t.start()", "t.begin()", "t.execute()"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Threads run multiple tasks concurrently using t.start(), while java.util.regex (Pattern & Matcher) validates text patterns.",
      funnyEgTamil: "Orey nerathula phone pesikitte, tea kudikkira multitasking hero feel dhaan multithreading!",
      funnyEgGeneral: "Texting, eating pizza, and compiling code all at once."
    }
  },
  {
    id: 48,
    chapter: "Chapter 7: Java OOP Deep Dive",
    tier: "Expert",
    title: "Static vs Instance Members",
    sticker: "🏛️",
    codeExample: "class Counter {\n    static int total = 0;\n    Counter() { total++; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Counter();\n        new Counter();\n        System.out.println(Counter.total);\n    }\n}",
    expectedOutput: "2",
    gifKeyword: "shared scoreboard",
    miniQuizQuestion: {
      question: "Who owns a `static` field in a Java class?",
      options: ["Each individual object separately", "The class itself (shared across all instances)", "Only main()", "Only subclasses"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Instance fields belong to each separate object, whereas `static` fields and methods belong to the class itself and are shared by every instance.",
      meaningGeneral: "static belongs to the class as a whole; non-static belongs to each object.",
      funnyEgTamil: "Instance variable na unga personal phone; static variable na hostel notice board—ellarukkum common!",
      funnyEgGeneral: "Instance fields are personal lockers; static fields are the classroom whiteboard."
    }
  },
  {
    id: 49,
    chapter: "Chapter 8: Java APIs, Input & Dates",
    tier: "Expert",
    title: "Assertions & Defensive Programming",
    sticker: "🛡️",
    codeExample: "public class Main {\n    static int squareRootFloor(int n) {\n        if (n < 0) throw new IllegalArgumentException(\"Negative input\");\n        return (int) Math.sqrt(n);\n    }\n    public static void main(String[] args) {\n        System.out.println(squareRootFloor(25));\n    }\n}",
    expectedOutput: "5",
    gifKeyword: "shield",
    miniQuizQuestion: {
      question: "What is a precondition in Java defensive programming?",
      options: ["A condition that must be true before a method is called", "A comment at the end of a file", "A loop counter", "A garbage collector flag"],
      correctAnswerIndex: 0
    },
    biteSized: {
      meaning: "Validate method preconditions early with IllegalArgumentException (and use `assert` during testing) so bugs fail loudly right where they happen.",
      meaningGeneral: "Check preconditions up front with IllegalArgumentException instead of failing mysteriously later.",
      funnyEgTamil: "Thappana argument vandha starting gate-laye stop pannidradhu dhaan defensive coding!",
      funnyEgGeneral: "Check inputs at the door so bad data never enters your method."
    }
  },
  {
    id: 50,
    chapter: "Chapter 9: Java Collections & Files",
    tier: "Expert",
    title: "Generics (<T>) & Type Safety",
    sticker: "📦",
    codeExample: "class Box<T> {\n    T value;\n    Box(T v) { value = v; }\n    T get() { return value; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Box<String> b = new Box<>(\"CodeLOL\");\n        System.out.println(b.get());\n    }\n}",
    expectedOutput: "CodeLOL",
    gifKeyword: "labeled box",
    miniQuizQuestion: {
      question: "Why do Java collections like ArrayList<String> use Generics?",
      options: ["To skip compilation", "To catch wrong-type insertions at compile time without manual casts", "To make Strings mutable", "To disable loops"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Generics (<T>) let you write one reusable class or method that works with any object type while guaranteeing compile-time type safety.",
      meaningGeneral: "Generics give you reusable containers with compile-time type checking.",
      funnyEgTamil: "Box<String> na adhula String mattum dhaan podanum—Integer potta compiler-eh thittidum!",
      funnyEgGeneral: "Generics label your boxes so nobody accidentally puts an Integer in a String box."
    }
  }
];
