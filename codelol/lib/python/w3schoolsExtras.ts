// agent-notes: { ctx: "W3Schools Python Tutorial extra lessons merged into pythonCurriculum chapters (keeping 20 chapters and <=6 lessons per chapter)", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const w3schoolsPythonExtras: Record<string, Lesson[]> = {
  ch2: [
    {
      id: "ch2-l4",
      title: "Python Data Types & Casting",
      explanation: "Python sets data types automatically (int, float, str, bool), and you can convert between them using int(), float(), str(), and check types with type().",
      englishExplanation: "Check a variable's type with type() and convert between numbers and strings using int(), float(), and str().",
      codeExample: "x = int(\"42\")\ny = float(3)\nprint(type(x).__name__, x + y)",
      expectedOutput: "int 45.0",
      verificationChecks: [{ description: "Must use type() or casting", pattern: "int\\(|float\\(|str\\(|type\\(", errorMessage: "Use int(), float(), str(), or type()." }],
      miniQuiz: {
        question: "What is the output of type(3.14).__name__ in Python?",
        options: ["int", "double", "float", "decimal"],
        correctAnswerIndex: 2,
        answerIndex: 2
      },
      funnyLineGeneral: "Casting turns text '42' into math-ready 42.",
      funnyLineTamil: "String '42'-va int() pottu number-ah maathuna dhaan math work aagum!"
    },
    {
      id: "ch2-l5",
      title: "String Slicing & Methods",
      explanation: "Slice strings with [start:end] and transform text with .upper(), .lower(), .strip(), and .replace().",
      englishExplanation: "Extract substrings using slicing s[start:end] and clean text with .upper(), .strip(), and .replace().",
      codeExample: "txt = \"  Hello Python!  \"\nclean = txt.strip().upper()\nprint(clean[0:5])",
      expectedOutput: "HELLO",
      verificationChecks: [{ description: "Must slice or call string method", pattern: "\\[.*:.*\\]|\\.strip\\(|\\.upper\\(", errorMessage: "Try slicing [start:end] or .upper()." }],
      miniQuiz: {
        question: "What does \"Python\"[0:2] return?",
        options: ["Pyt", "Py", "yt", "Pytho"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Slicing chops strings cleanly without a kitchen knife.",
      funnyLineTamil: "Mango slice panra maari string-a [0:5] pottu cut pannalam!"
    },
    {
      id: "ch2-l6",
      title: "F-Strings & Escape Characters",
      explanation: "Format strings cleanly by placing f before quotes and embedding variables inside {}. Use \\n and \\\" for escape characters.",
      englishExplanation: "Use f-strings like f\"Score: {score}\" to inject variables directly into strings.",
      codeExample: "name = \"CodeLOL\"\nlevel = 5\nprint(f\"Welcome to {name} Level {level}!\")",
      expectedOutput: "Welcome to CodeLOL Level 5!",
      verificationChecks: [{ description: "Must use f-string", pattern: "f[\"']", errorMessage: "Use an f-string like f\"...\"." }],
      miniQuiz: {
        question: "Which prefix enables inline {variable} formatting in Python strings?",
        options: ["$", "f", "@", "%"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "F-strings are the cleanest way to format text in Python.",
      funnyLineTamil: "Plus (+) pottu strings ottaama, f\"...\" potta smart-ah merge aagum!"
    }
  ],
  ch3: [
    {
      id: "ch3-l4",
      title: "Python Booleans (Truthy & Falsy)",
      explanation: "Booleans represent True or False. Empty strings, 0, None, and empty lists evaluate to False via bool(); almost everything else is True.",
      englishExplanation: "Comparisons return True or False, and bool(value) checks whether a value is truthy or falsy.",
      codeExample: "print(10 > 9)\nprint(bool(\"Hello\"))\nprint(bool(0))",
      expectedOutput: "True\nTrue\nFalse",
      verificationChecks: [{ description: "Must evaluate boolean", pattern: "bool\\(|True|False|>|<|==", errorMessage: "Use bool() or a comparison." }],
      miniQuiz: {
        question: "What does bool(\"\") evaluate to in Python?",
        options: ["True", "False", "None", "Error"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Empty pockets and zero both evaluate to False.",
      funnyLineTamil: "0-vum empty box-um eppovum False dhaan!"
    },
    {
      id: "ch3-l5",
      title: "Logical & Membership Operators",
      explanation: "Combine conditions with and, or, not, and check if an item exists inside a sequence using in and not in.",
      englishExplanation: "Use 'and', 'or', 'not' for logic, and 'in' to check if an item is inside a list or string.",
      codeExample: "fruits = [\"apple\", \"mango\"]\nprint(\"mango\" in fruits and len(fruits) == 2)",
      expectedOutput: "True",
      verificationChecks: [{ description: "Must use logical or membership operator", pattern: "\\b(and|or|not|in)\\b", errorMessage: "Use 'and', 'or', 'not', or 'in'." }],
      miniQuiz: {
        question: "Which operator checks if 'a' exists inside the string 'cat'?",
        options: ["has", "contains", "in", "exists"],
        correctAnswerIndex: 2,
        answerIndex: 2
      },
      funnyLineGeneral: "Python reads almost like plain English.",
      funnyLineTamil: "'mango in fruits' nu English maariye ketkalam!"
    }
  ],
  ch4: [
    {
      id: "ch4-l4",
      title: "While, Do-While Pattern, Break & Continue",
      explanation: "A while loop repeats while a condition is True. Python has no 'do-while' keyword, so emulate do-while with 'while True:' + 'if stop_cond: break'. Use break to exit immediately and continue to skip just the current iteration.",
      englishExplanation: "Repeat with while, emulate do-while using 'while True: ... break', exit early with break, and skip a turn with continue.",
      codeExample: "i = 1\nwhile i <= 5:\n    if i == 3:\n        break\n    print(i)\n    i += 1",
      expectedOutput: "1\n2",
      verificationChecks: [{ description: "Must use while loop", pattern: "while\\s+", errorMessage: "Write a while loop." }],
      miniQuiz: {
        question: "Which keyword skips only the current iteration of a Python loop?",
        options: ["break", "skip", "continue", "pass"],
        correctAnswerIndex: 2,
        answerIndex: 2
      },
      funnyLineGeneral: "Always increment your counter, or live in an infinite loop.",
      funnyLineTamil: "i += 1 poda marandha infinite loop-la maattikuva!"
    },
    {
      id: "ch4-l5",
      title: "For Loops & range()",
      explanation: "Loop over lists, strings, or number sequences generated by range(start, stop, step).",
      englishExplanation: "Use 'for x in range(n):' to repeat a known number of times.",
      codeExample: "for x in range(1, 4):\n    print(\"Step\", x)",
      expectedOutput: "Step 1\nStep 2\nStep 3",
      verificationChecks: [{ description: "Must use for and range", pattern: "for\\s+\\w+\\s+in\\s+", errorMessage: "Write a for loop." }],
      miniQuiz: {
        question: "Which numbers does range(2, 5) generate in Python?",
        options: ["2, 3, 4, 5", "2, 3, 4", "1, 2, 3, 4", "3, 4, 5"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "range(1, 4) stops right before 4.",
      funnyLineTamil: "range(1, 4) na 4-a thodadhu—1, 2, 3 mattum dhaan!"
    }
  ],
  ch5: [
    {
      id: "ch5-l4",
      title: "Python Math (min, max, abs, pow)",
      explanation: "Python includes built-in math helpers min(), max(), abs(), round(), and pow() plus the math module for sqrt() and pi.",
      englishExplanation: "Compute min, max, absolute values, and powers with built-ins or import math.",
      codeExample: "import math\nprint(max(5, 10, 25), int(math.sqrt(64)))",
      expectedOutput: "25 8",
      verificationChecks: [{ description: "Must use math function", pattern: "min\\(|max\\(|abs\\(|math\\.", errorMessage: "Use min(), max(), abs(), or math." }],
      miniQuiz: {
        question: "Which built-in function returns the positive distance of a number from zero?",
        options: ["pos()", "abs()", "fabs()", "plus()"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Built-in math keeps your calculator in the drawer.",
      funnyLineTamil: "Math functions irukkumbodhu kaiyala square root podadhe!"
    },
    {
      id: "ch5-l5",
      title: "Input & String Formatting",
      explanation: "In standard CLI scripts input() reads a string from the user, and .format() or f-strings build clean output.",
      englishExplanation: "Format outputs cleanly with f-strings and convert user inputs when doing math.",
      codeExample: "price = 49\nprint(f\"The price is {price:.2f} dollars\")",
      expectedOutput: "The price is 49.00 dollars",
      verificationChecks: [{ description: "Must use print and formatting", pattern: "print\\(", errorMessage: "Use print() to display formatted text." }],
      miniQuiz: {
        question: "What data type does Python's input() function always return?",
        options: ["int", "float", "str", "bool"],
        correctAnswerIndex: 2,
        answerIndex: 2
      },
      funnyLineGeneral: "input() always hands you text until you cast it.",
      funnyLineTamil: "input() eppovum string-ah dhaan vaangum—number venum na int() podu!"
    }
  ],
  ch7: [
    {
      id: "ch7-l4",
      title: "Tuples (Immutable Sequences)",
      explanation: "Tuples use parentheses () and are ordered but unchangeable (immutable), making them great for fixed coordinates or unpacking.",
      englishExplanation: "Tuples store ordered items that cannot be modified after creation.",
      codeExample: "coords = (10, 20)\nx, y = coords\nprint(x + y)",
      expectedOutput: "30",
      verificationChecks: [{ description: "Must use tuple", pattern: "\\(.*,.*\\)", errorMessage: "Create a tuple using parentheses." }],
      miniQuiz: {
        question: "How does a Python tuple differ from a list?",
        options: ["Tuples cannot hold strings", "Tuples are immutable (cannot be modified)", "Tuples are unordered", "Tuples use {}"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Tuples are lists that refuse to change.",
      funnyLineTamil: "Tuple oru seal potta list—once create aana maatha mudiyaadhu!"
    },
    {
      id: "ch7-l5",
      title: "List & Dictionary Methods",
      explanation: "Master .append(), .sort(), .pop() for lists and .get(), .keys(), .items() for dictionaries.",
      englishExplanation: "Use .get(key, default) on dictionaries to avoid KeyError when a key might be missing.",
      codeExample: "scores = {\"Alice\": 90}\nscores[\"Bob\"] = 85\nprint(scores.get(\"Charlie\", 0), len(scores))",
      expectedOutput: "0 2",
      verificationChecks: [{ description: "Must use dict/list method", pattern: "\\.(get|append|keys|items|sort)\\(", errorMessage: "Use a list or dictionary method." }],
      miniQuiz: {
        question: "Which dict method safely returns a default value instead of crashing on a missing key?",
        options: [".fetch()", ".get()", ".find()", ".lookup()"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: ".get() saves you from embarrassing KeyErrors.",
      funnyLineTamil: ".get() potta key illana kooda crash aagaama safe default tharum!"
    }
  ],
  ch8: [
    {
      id: "ch8-l4",
      title: "Lambda Functions",
      explanation: "A lambda function is a small anonymous function taking any number of arguments with one expression: lambda a, b: a + b.",
      englishExplanation: "Write concise one-line anonymous functions with lambda.",
      codeExample: "double = lambda x: x * 2\nprint(double(7))",
      expectedOutput: "14",
      verificationChecks: [{ description: "Must use lambda", pattern: "\\blambda\\b", errorMessage: "Define a lambda function." }],
      miniQuiz: {
        question: "How many expressions can a Python lambda function body contain?",
        options: ["Unlimited", "Only one expression", "At least two", "None"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Lambda: one line, zero ceremony.",
      funnyLineTamil: "def poda somberi thanam na one-line lambda podu!"
    },
    {
      id: "ch8-l5",
      title: "Variable Scope & global",
      explanation: "Variables created inside a function have local scope; variables outside have global scope. Use 'global' to modify a global inside a function.",
      englishExplanation: "Understand local vs global scope and the global keyword.",
      codeExample: "x = 10\ndef update():\n    global x\n    x = 25\nupdate()\nprint(x)",
      expectedOutput: "25",
      verificationChecks: [{ description: "Must define function", pattern: "def\\s+", errorMessage: "Define a function to test scope." }],
      miniQuiz: {
        question: "Which keyword lets a function modify a variable defined in the outer global scope?",
        options: ["outer", "public", "global", "shared"],
        correctAnswerIndex: 2,
        answerIndex: 2
      },
      funnyLineGeneral: "Local variables stay inside their function walls.",
      funnyLineTamil: "Function-kulla irukkura local variable veliya varadhu—global sonna dhaan kekkum!"
    }
  ],
  ch9: [
    {
      id: "ch9-l4",
      title: "Python Dates & Modules",
      explanation: "Import built-in or custom modules with 'import'. The datetime module handles dates, times, and formatting with strftime().",
      englishExplanation: "Use 'import datetime' to work with dates and format them cleanly.",
      codeExample: "import datetime\nd = datetime.date(2026, 12, 9)\nprint(d.strftime(\"%Y-%m-%d\"))",
      expectedOutput: "2026-12-09",
      verificationChecks: [{ description: "Must import datetime", pattern: "import\\s+datetime", errorMessage: "Import the datetime module." }],
      miniQuiz: {
        question: "Which method formats a Python date/datetime object into a custom string?",
        options: ["formatDate()", "strftime()", "toString()", "parse()"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Modules save you from writing everything from scratch.",
      funnyLineTamil: "datetime module irukkum podhu calendar-a kaiyala ezhudhadhe!"
    },
    {
      id: "ch9-l5",
      title: "Python RegEx (re Module)",
      explanation: "The 're' module lets you search, match, and replace text patterns using re.search(), re.findall(), and re.sub().",
      englishExplanation: "Search and extract patterns in strings using Python's built-in re module.",
      codeExample: "import re\ntxt = \"Learn Python in 2026\"\nprint(re.findall(r\"\\d+\", txt))",
      expectedOutput: "['2026']",
      verificationChecks: [{ description: "Must import re", pattern: "import\\s+re", errorMessage: "Import the 're' module." }],
      miniQuiz: {
        question: "Which re function returns a list containing all pattern matches?",
        options: ["re.search()", "re.findall()", "re.split()", "re.match()"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "RegEx is Ctrl+F with superpowers.",
      funnyLineTamil: "Text-kulla irukkura numbers-a 're.findall' vachi instant-ah pudikkalam!"
    }
  ],
  ch10: [
    {
      id: "ch10-l4",
      title: "Inheritance & super()",
      explanation: "A child class inherits methods and attributes from a parent class: class Dog(Animal):. Use super().__init__() to initialize the parent.",
      englishExplanation: "Reuse parent class behavior with inheritance and super().",
      codeExample: "class Animal:\n    def speak(self): return \"Sound\"\nclass Dog(Animal):\n    def speak(self): return \"Woof\"\nprint(Dog().speak())",
      expectedOutput: "Woof",
      verificationChecks: [{ description: "Must use class inheritance", pattern: "class\\s+\\w+\\(", errorMessage: "Create a subclass inheriting from a parent class." }],
      miniQuiz: {
        question: "What does super() do inside a Python child class?",
        options: ["Deletes the parent class", "Calls methods/constructors of the parent class", "Makes a class static", "Creates a module"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Inheritance lets child classes borrow their parent's superpowers.",
      funnyLineTamil: "Appa-voda property magan-ku kedaikira maari parent class methods child-ku varum!"
    },
    {
      id: "ch10-l5",
      title: "Polymorphism & Iterators",
      explanation: "Different classes can share the same method name (polymorphism). Objects implementing __iter__() and __next__() work in for loops.",
      englishExplanation: "Loop over different objects sharing the same interface cleanly.",
      codeExample: "class Cat:\n    def move(self): return \"Walk\"\nclass Bird:\n    def move(self): return \"Fly\"\nfor pet in (Cat(), Bird()):\n    print(pet.move())",
      expectedOutput: "Walk\nFly",
      verificationChecks: [{ description: "Must define classes with shared method", pattern: "class\\s+", errorMessage: "Define classes demonstrating polymorphism." }],
      miniQuiz: {
        question: "Which two dunder methods make a Python class an iterator?",
        options: ["__start__ and __end__", "__iter__ and __next__", "__loop__ and __step__", "__get__ and __set__"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Same method call, different behavior for every object.",
      funnyLineTamil: "Orey move() call—Cat nadakkum, Bird parakkum!"
    }
  ]
};
