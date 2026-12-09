// agent-notes: { ctx: "Extended Python lessons inspired by OpenStax Introduction to Python Programming (CC BY 4.0) in original CodeLOL voice", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const openstaxPythonExtras: Record<string, Lesson[]> = {
  ch1: [
    {
      id: "ch1-l4",
      title: "Reading Error Messages & Debugging",
      explanation: "Python raises SyntaxError before running if punctuation or indentation is wrong, and runtime errors (like NameError or TypeError) while executing. Always read the last line of the traceback first.",
      englishExplanation: "Learn to distinguish syntax errors from runtime errors and read Python tracebacks from the bottom line up.",
      codeExample: "name = \"CodeLOL\"\nprint(\"Welcome\", name)\n# Uncommenting next line causes NameError:\n# print(unknown_var)",
      expectedOutput: "Welcome CodeLOL",
      verificationChecks: [
        { description: "Must print a valid variable", pattern: "print\\(", errorMessage: "Use print() with a defined variable." }
      ],
      miniQuiz: {
        question: "Which part of a Python traceback tells you the exact error type and message?",
        options: ["Only the first line", "The last line of the traceback", "The import statement", "The file size"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Read the last line of the traceback first—it literally tells you what broke.",
      funnyLineTamil: "Error vandha bayappadadhe! Traceback-oda kadaisi line-a padicha unmai theriyum."
    },
    {
      id: "ch1-l5",
      title: "Integer Division & Floating-Point Precision",
      explanation: "Use / for true float division (7 / 2 -> 3.5) and // for floor integer division (7 // 2 -> 3). Because computers store floats in binary, tiny rounding quirks like 0.1 + 0.2 = 0.30000000000000004 happen—use round() when displaying money.",
      englishExplanation: "Compare true division (/), floor division (//), and why round() tames binary floating-point quirks.",
      codeExample: "print(7 / 2, 7 // 2)\nprint(round(0.1 + 0.2, 2))",
      expectedOutput: "3.5 3\n0.3",
      verificationChecks: [
        { description: "Must use // or round()", pattern: "//|round\\(", errorMessage: "Try floor division (//) or round()." }
      ],
      miniQuiz: {
        question: "What is the result of 9 // 2 in Python?",
        options: ["4.5", "4", "5", "4.0"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "0.1 + 0.2 is 0.30000000000000004 in binary—round() saves your sanity.",
      funnyLineTamil: "0.1 + 0.2 kooda computer binary-la chinna gap vidum—round() potta neat aagum!"
    },
    {
      id: "ch1-l6",
      title: "The math Module & PEP 8 Style",
      explanation: "Import Python's built-in math module for sqrt(), ceil(), floor(), and math.pi. Follow PEP 8 style: 4-space indentation, lowercase_with_underscores for variables, and spaces around operators.",
      englishExplanation: "Use Python's math module for square roots and rounding, while keeping code clean with PEP 8 formatting.",
      codeExample: "import math\nradius = 3\narea = math.pi * (radius ** 2)\nprint(round(area, 2), int(math.sqrt(49)))",
      expectedOutput: "28.27 7",
      verificationChecks: [
        { description: "Must import math", pattern: "import\\s+math", errorMessage: "Import the built-in math module." }
      ],
      miniQuiz: {
        question: "How many spaces per indentation level does PEP 8 recommend in Python?",
        options: ["2 spaces", "3 spaces", "4 spaces", "8 spaces"],
        correctAnswerIndex: 2,
        answerIndex: 2
      },
      funnyLineGeneral: "PEP 8 is Python's dress code—4 spaces and clean variable names.",
      funnyLineTamil: "math module-um 4-space indentation-um irundha Python code hero maari irukkum!"
    }
  ],
  ch3: [
    {
      id: "ch3-l6",
      title: "Operator Precedence & Ternary Expressions",
      explanation: "Python evaluates parentheses () first, then **, then *, /, //, %, then +, -, then comparisons, and finally not, and, or. For compact one-line decisions, use a conditional expression: value_if_true if condition else value_if_false.",
      englishExplanation: "Understand operator evaluation order and write clean one-line decisions with Python's conditional expression.",
      codeExample: "score = 82\nresult = 2 + 3 * 4\ngrade = \"Pass\" if score >= 50 else \"Retry\"\nprint(result, grade)",
      expectedOutput: "14 Pass",
      verificationChecks: [
        { description: "Must use inline if/else conditional expression", pattern: "\\bif\\b.+\\belse\\b", errorMessage: "Write a one-line 'x if cond else y' expression." }
      ],
      miniQuiz: {
        question: "What does 2 + 3 * 4 evaluate to in Python?",
        options: ["20", "14", "24", "10"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Parentheses beat guessing—when in doubt, wrap it in ().",
      funnyLineTamil: "BODMAS maari Python-kum order irukku—doubt vandha brackets () podu!"
    }
  ],
  ch4: [
    {
      id: "ch4-l6",
      title: "Nested Loops & Matrix Patterns",
      explanation: "Placing one loop inside another lets you walk through rows and columns, grids, or combinations. The inner loop finishes all its iterations for every single step of the outer loop.",
      englishExplanation: "Use nested for loops to process 2D grids, multiplication tables, and coordinate pairs.",
      codeExample: "for row in range(1, 3):\n    for col in range(1, 3):\n        print(f\"({row},{col})\", end=\" \")\n    print()",
      expectedOutput: "(1,1) (1,2) \n(2,1) (2,2)",
      verificationChecks: [
        { description: "Must contain nested loops", pattern: "for\\s+.+:\\s*[\\s\\S]*for\\s+", errorMessage: "Place an inner for loop inside an outer for loop." }
      ],
      miniQuiz: {
        question: "If an outer loop runs 3 times and an inner loop runs 4 times, how many total times does the inner body execute?",
        options: ["7", "12", "3", "4"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Nested loops are a clock: the minute hand spins full circles for every hour.",
      funnyLineTamil: "Outer loop oru step edutha, inner loop full round adikkum!"
    }
  ],
  ch5: [
    {
      id: "ch5-l6",
      title: "Splitting, Joining & dir()/help()",
      explanation: "Turn a sentence into a list of words using .split(), and glue a list of strings back together using separator.join(items). Use dir(obj) to inspect every method an object supports.",
      englishExplanation: "Break text apart with .split(), reassemble it with .join(), and explore methods with dir().",
      codeExample: "tags = \"python,openstax,codelol\".split(\",\")\nprint(\" | \".join(tags))",
      expectedOutput: "python | openstax | codelol",
      verificationChecks: [
        { description: "Must use split() or join()", pattern: "\\.split\\(|\\.join\\(", errorMessage: "Use .split() or .join() on strings." }
      ],
      miniQuiz: {
        question: "What does \"-\".join([\"a\", \"b\", \"c\"]) return?",
        options: ["['a-b-c']", "a-b-c", "abc-", "Error"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "split() chops strings into lists; join() glues them back cleanly.",
      funnyLineTamil: "split() potta pieces aagum, join() potta thirumba orey string aagum!"
    }
  ],
  ch6: [
    {
      id: "ch6-l4",
      title: "try / except / else / finally",
      explanation: "Wrap risky operations in try, catch specific errors in except, run success-only code in else, and put guaranteed cleanup in finally (which always runs whether an error happened or not).",
      englishExplanation: "Handle runtime errors gracefully with try/except/else/finally without crashing your program.",
      codeExample: "try:\n    num = int(\"42\")\nexcept ValueError:\n    print(\"Bad number\")\nelse:\n    print(\"Parsed:\", num)\nfinally:\n    print(\"Done!\")",
      expectedOutput: "Parsed: 42\nDone!",
      verificationChecks: [
        { description: "Must use try and except", pattern: "try:[\\s\\S]*except", errorMessage: "Use try and except blocks." }
      ],
      miniQuiz: {
        question: "Which block in a try/except/else/finally statement ALWAYS executes?",
        options: ["else", "except", "finally", "try only"],
        correctAnswerIndex: 2,
        answerIndex: 2
      },
      funnyLineGeneral: "finally always runs—even when your code tries to bail out early.",
      funnyLineTamil: "try fail aanalum pass aanalum, finally block kandippa run aagum!"
    },
    {
      id: "ch6-l5",
      title: "Raising Exceptions with raise",
      explanation: "Don't let invalid data sneak silently into your functions. Use raise ValueError('message') to fail fast with a clear explanation when arguments break your rules.",
      englishExplanation: "Validate inputs and signal invalid states explicitly using the raise keyword.",
      codeExample: "def set_age(age):\n    if age < 0:\n        raise ValueError(\"Age cannot be negative\")\n    return age\n\nprint(set_age(21))",
      expectedOutput: "21",
      verificationChecks: [
        { description: "Must use raise", pattern: "\\braise\\s+\\w+", errorMessage: "Use raise to throw an exception on invalid input." }
      ],
      miniQuiz: {
        question: "Which keyword is used in Python to manually trigger an exception?",
        options: ["throw", "raise", "error", "except"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Failing fast with raise saves hours of mystery debugging later.",
      funnyLineTamil: "Thappana input vandha silent-ah vidama raise pottu stop pannu!"
    }
  ],
  ch7: [
    {
      id: "ch7-l6",
      title: "Nested Collections & Dict Comprehensions",
      explanation: "Combine lists and dictionaries to model real-world records like user profiles or matrices. Dictionary comprehensions ({k: v for ...}) build transformed lookup tables in a single readable line.",
      englishExplanation: "Access nested lists/dicts cleanly and construct dictionaries dynamically with dict comprehensions.",
      codeExample: "prices = {\"tea\": 10, \"coffee\": 20}\ndoubled = {k: v * 2 for k, v in prices.items()}\nprint(doubled[\"coffee\"])",
      expectedOutput: "40",
      verificationChecks: [
        { description: "Must use dictionary comprehension", pattern: "\\{.+:.+for\\s+", errorMessage: "Use a dictionary comprehension {k: v for ...}." }
      ],
      miniQuiz: {
        question: "Which syntax creates a dictionary comprehension in Python?",
        options: ["[k: v for k in items]", "{k: v for k, v in items}", "(k: v for k in items)", "<k: v for k in items>"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Dict comprehensions turn 5 lines of loops into 1 crisp lookup table.",
      funnyLineTamil: "5 line loop-a 1 line dict comprehension-la mudichidalam!"
    }
  ],
  ch8: [
    {
      id: "ch8-l6",
      title: "Recursion Basics: Base & Recursive Case",
      explanation: "A recursive function solves a big problem by calling itself on a smaller piece until it reaches a stopping condition called the base case. Without a base case, Python stops with RecursionError.",
      englishExplanation: "Write recursive functions safely by always defining a clear base case before the recursive call.",
      codeExample: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))",
      expectedOutput: "120",
      verificationChecks: [
        { description: "Must define a recursive function", pattern: "def\\s+(\\w+)[\\s\\S]*\\1\\(", errorMessage: "Call the function inside itself with a base case." }
      ],
      miniQuiz: {
        question: "What happens if a recursive function has no base case?",
        options: ["It returns None immediately", "It hits RecursionError after exceeding max depth", "It converts into a for loop", "It runs once"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Recursion without a base case is an infinite mirror selfie.",
      funnyLineTamil: "Base case illana function thanne thaane koopttu stack-a overflow pannidum!"
    }
  ],
  ch9: [
    {
      id: "ch9-l6",
      title: "CSV Parsing & __name__ == '__main__'",
      explanation: "Python's csv module parses comma-separated rows cleanly using io.StringIO or open(). Guard script entrypoints with if __name__ == '__main__': so importing your file as a module doesn't auto-run demo code.",
      englishExplanation: "Parse structured CSV rows with Python's csv module and protect module entrypoints with __name__ == '__main__'.",
      codeExample: "import csv, io\ndata = \"name,score\\nAsha,95\\nRavi,88\"\nrows = list(csv.DictReader(io.StringIO(data)))\nprint(rows[0][\"name\"], rows[0][\"score\"])",
      expectedOutput: "Asha 95",
      verificationChecks: [
        { description: "Must import csv", pattern: "import\\s+csv", errorMessage: "Import Python's built-in csv module." }
      ],
      miniQuiz: {
        question: "What is __name__ set to when a Python file is executed directly (not imported)?",
        options: ["'__init__'", "'__main__'", "'root'", "'script'"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "__name__ == '__main__' stops imported helpers from running the whole party.",
      funnyLineTamil: "File-a import pannumbodhu main code auto-run aagama thadukka __name__ == '__main__' poduvom!"
    }
  ],
  ch10: [
    {
      id: "ch10-l6",
      title: "Operator Overloading & Mixin Classes",
      explanation: "Define __add__ or __eq__ so your custom objects work with + and == naturally. Mixin classes bundle small reusable methods (like logging or JSON export) that multiple classes can inherit cleanly.",
      englishExplanation: "Customize +, ==, and reusable capabilities in Python classes using dunder methods and mixins.",
      codeExample: "class Score:\n    def __init__(self, pts):\n        self.pts = pts\n    def __add__(self, other):\n        return Score(self.pts + other.pts)\n\ntotal = Score(10) + Score(25)\nprint(total.pts)",
      expectedOutput: "35",
      verificationChecks: [
        { description: "Must define __add__", pattern: "def\\s+__add__", errorMessage: "Implement __add__(self, other) on your class." }
      ],
      miniQuiz: {
        question: "Which dunder method lets two custom objects use the + operator?",
        options: ["__plus__", "__add__", "__sum__", "__concat__"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "With __add__, even your custom classes know how to do math.",
      funnyLineTamil: "Unoda own class objects-kum + symbol work aaganum na __add__ podu!"
    }
  ],
  "ch17-datascience": [
    {
      id: "ch17-l4",
      title: "Exploratory Data Analysis (EDA)",
      explanation: "Before training any model, summarize your dataset: check min, max, mean, median, and group counts to spot outliers or missing values early.",
      englishExplanation: "Compute summary statistics (mean, median, min, max) to inspect datasets before modeling.",
      codeExample: "import statistics\nscores = [72, 85, 90, 88, 95]\nprint(\"Mean:\", statistics.mean(scores), \"Median:\", statistics.median(scores))",
      expectedOutput: "Mean: 86 Median: 88",
      verificationChecks: [
        { description: "Must compute summary statistics", pattern: "statistics\\.|mean\\(|median\\(", errorMessage: "Calculate mean or median using statistics." }
      ],
      miniQuiz: {
        question: "Why do data scientists perform Exploratory Data Analysis (EDA) before training a model?",
        options: ["To delete all columns", "To understand distributions, spot outliers, and catch missing data", "To skip testing", "To encrypt the CSV"],
        correctAnswerIndex: 1,
        answerIndex: 1
      },
      funnyLineGeneral: "Never trust a dataset you haven't checked for weird outliers first.",
      funnyLineTamil: "Model podradhukku munnadi data-la thappu irukka nu EDA panni paaru!"
    }
  ]
};
