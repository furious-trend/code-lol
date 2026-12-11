// agent-notes: { ctx: "Core CS lesson extensions adding Keywords, Data Structures, Algorithms, and Object-Oriented Programming across languages", deps: ["./types"], state: "active", last: "antigravity@2026-12-11" }
import type { Lesson } from './types';
import type { SupportedTutorialLanguage } from './unifiedTopics';

const KEYWORDS_LESSONS: Partial<Record<SupportedTutorialLanguage, Lesson>> = {
  python: {
    id: 9001,
    language: 'python',
    chapter: 'Chapter: Reserved Keywords',
    tier: 'Beginner',
    title: 'Python Keywords & Reserved Words',
    sticker: '🔑',
    codeExample: "import keyword\nprint('Total Python keywords:', len(keyword.kwlist))\nprint('First 5:', keyword.kwlist[:5])",
    expectedOutput: 'Total Python keywords:',
    gifKeyword: 'secret keys',
    miniQuizQuestion: {
      question: 'Which of these is a reserved Python keyword that CANNOT be used as a variable name?',
      options: ['total', 'def', 'score', 'name'],
      correctAnswerIndex: 1,
    },
    biteSized: {
      meaning: 'Keywords are special reserved words built into Python (like if, else, for, while, def, class, return, import, True, False, None). You cannot name variables after keywords.',
      meaningGeneral: 'Python reserves ~35 keywords for syntax—never use them as variable names.',
      funnyEgTamil: 'Keywords na VIP seat maari — def, class, if nu variable name vecha Python immediately error adikkum!',
      funnyEgGeneral: 'Naming a variable `class` or `for` in Python is like naming your dog "Stop"—everyone gets confused.',
    },
  },
  javascript: {
    id: 9002,
    language: 'javascript',
    chapter: 'Chapter: Reserved Keywords',
    tier: 'Beginner',
    title: 'JavaScript Keywords & Reserved Words',
    sticker: '🔑',
    codeExample: "const keywords = ['let', 'const', 'function', 'return', 'if', 'else', 'for', 'class'];\nconsole.log('Core JS keywords:', keywords.join(', '));",
    expectedOutput: 'Core JS keywords:',
    gifKeyword: 'secret keys',
    miniQuizQuestion: {
      question: 'Which keyword declares a block-scoped constant in modern JavaScript?',
      options: ['var', 'const', 'static', 'define'],
      correctAnswerIndex: 1,
    },
    biteSized: {
      meaning: 'JavaScript reserves words like let, const, function, return, if, else, switch, for, while, class, async, await, and try/catch for language grammar.',
      meaningGeneral: 'JS reserved keywords control variables, flow, functions, classes, and async logic.',
      funnyEgTamil: 'let, const, function laam JS-oda VIP words — adha variable name-ah use panna koodadhu!',
      funnyEgGeneral: 'Even if `let let = 5;` sounds poetic, JavaScript will politely throw a SyntaxError.',
    },
  },
  c: {
    id: 9003,
    language: 'c',
    chapter: 'Chapter: Reserved Keywords',
    tier: 'Beginner',
    title: 'C Keywords (32 Classic Reserved Words)',
    sticker: '🔑',
    codeExample: "#include <stdio.h>\n\nint main() {\n    const int MAX = 32;\n    printf(\"C has %d classic ANSI keywords!\\n\", MAX);\n    return 0;\n}",
    expectedOutput: 'C has 32 classic ANSI keywords!',
    gifKeyword: 'secret keys',
    miniQuizQuestion: {
      question: 'Which C keyword defines a custom structured data type?',
      options: ['class', 'struct', 'def', 'object'],
      correctAnswerIndex: 1,
    },
    biteSized: {
      meaning: 'ANSI C has 32 core keywords: auto, break, case, char, const, continue, default, do, double, else, enum, extern, float, for, goto, if, int, long, register, return, short, signed, sizeof, static, struct, switch, typedef, union, unsigned, void, volatile, while.',
      meaningGeneral: 'C packs its entire power into 32 compact keywords like int, struct, sizeof, static, and return.',
      funnyEgTamil: 'Verum 32 keywords vachu OS-ey ezhudha mudiyum — adhaan C-oda mass!',
      funnyEgGeneral: 'C only needs 32 keywords to build operating systems—meanwhile you still forget semicolons.',
    },
  },
  cpp: {
    id: 9004,
    language: 'cpp',
    chapter: 'Chapter: Reserved Keywords',
    tier: 'Beginner',
    title: 'C++ Keywords & Modern Specifiers',
    sticker: '🔑',
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    auto score = 100;\n    const bool ready = true;\n    cout << \"Score: \" << score << \" Ready: \" << ready << endl;\n    return 0;\n}",
    expectedOutput: 'Score: 100 Ready: 1',
    gifKeyword: 'secret keys',
    miniQuizQuestion: {
      question: 'Which C++ keyword lets the compiler automatically deduce a variable’s type?',
      options: ['var', 'auto', 'let', 'infer'],
      correctAnswerIndex: 1,
    },
    biteSized: {
      meaning: 'C++ includes all C keywords plus OOP & modern keywords like class, public, private, protected, virtual, override, template, typename, namespace, using, auto, nullptr, new, delete, and try/catch.',
      meaningGeneral: 'C++ extends C keywords with class, template, auto, namespace, and virtual.',
      funnyEgTamil: 'C keywords + OOP + templates = C++ keywords power pack!',
      funnyEgGeneral: 'In C++, `auto` saves you from typing 60-character iterator types by hand.',
    },
  },
  java: {
    id: 9005,
    language: 'java',
    chapter: 'Chapter: Reserved Keywords',
    tier: 'Beginner',
    title: 'Java Keywords & Modifiers',
    sticker: '🔑',
    codeExample: "public class Main {\n    public static void main(String[] args) {\n        final int PASS_MARK = 50;\n        System.out.println(\"Final keyword constant: \" + PASS_MARK);\n    }\n}",
    expectedOutput: 'Final keyword constant: 50',
    gifKeyword: 'secret keys',
    miniQuizQuestion: {
      question: 'Which Java keyword prevents a variable from being reassigned (constant)?',
      options: ['const', 'final', 'static', 'locked'],
      correctAnswerIndex: 1,
    },
    biteSized: {
      meaning: 'Java has 50+ reserved keywords including class, interface, extends, implements, public, private, protected, static, final, void, abstract, synchronized, try, catch, and throws.',
      meaningGeneral: 'Java keywords enforce strict types, visibility (public/private), and OOP contracts.',
      funnyEgTamil: 'Java-la `final` potta adha yaarum maatha mudiyadhu — lock pottadhu maari!',
      funnyEgGeneral: 'Fun fact: `goto` and `const` are reserved in Java even though you are not allowed to use them.',
    },
  },
  sql: {
    id: 9006,
    language: 'sql',
    chapter: 'Chapter 1: SQL Basics & Getting Started',
    tier: 'Beginner',
    title: 'SQL Reserved Keywords & Clauses',
    sticker: '🔑',
    codeExample: "SELECT 'SELECT, FROM, WHERE, JOIN, GROUP BY, ORDER BY' AS core_sql_keywords;",
    expectedOutput: 'SELECT, FROM, WHERE',
    gifKeyword: 'secret keys',
    miniQuizQuestion: {
      question: 'What is the best practice if a column name happens to match a SQL keyword like "order"?',
      options: ['Delete the column', 'Avoid keyword names or quote identifiers safely', 'Write it in lowercase', 'Use a comment'],
      correctAnswerIndex: 1,
    },
    biteSized: {
      meaning: 'SQL reserves keywords such as SELECT, FROM, WHERE, INSERT, UPDATE, DELETE, CREATE, ALTER, DROP, JOIN, ON, GROUP BY, HAVING, ORDER BY, LIMIT, DISTINCT, NULL, AND, OR, and WITH.',
      meaningGeneral: 'SQL keywords are case-insensitive (SELECT = select), but uppercase makes queries readable.',
      funnyEgTamil: 'Table column-ku `select` or `order` nu peru vecha SQL kuzhambidum — clear names use pannunga!',
      funnyEgGeneral: 'Never name a SQL table `user` or `order` unless you enjoy fighting syntax errors.',
    },
  },
};

function buildMultiLangCsLessons(lang: SupportedTutorialLanguage): Lesson[] {
  const kwLesson = KEYWORDS_LESSONS[lang];
  if (lang === 'sql') {
    return kwLesson ? [kwLesson] : [];
  }

  const out: Lesson[] = kwLesson ? [kwLesson] : [];

  if (lang === 'python') {
    out.push(
      {
        id: 9101,
        language: 'python',
        chapter: 'Chapter: Data Structures',
        tier: 'Intermediate',
        title: 'Python Stacks & Queues',
        sticker: '🥞',
        codeExample: "from collections import deque\nstack = []\nstack.append(10)\nstack.append(20)\nprint('Stack pop (LIFO):', stack.pop())\n\nqueue = deque(['A', 'B'])\nprint('Queue popleft (FIFO):', queue.popleft())",
        expectedOutput: 'Stack pop (LIFO): 20',
        gifKeyword: 'pancake stack',
        miniQuizQuestion: {
          question: 'Which Python module provides O(1) popleft() for queues?',
          options: ['list', 'collections.deque', 'set', 'tuple'],
          correctAnswerIndex: 1,
        },
        biteSized: {
          meaning: 'A Stack (LIFO) removes the last added item first (list.append/pop). A Queue (FIFO) removes the earliest added item first—use collections.deque for O(1) popleft().',
          meaningGeneral: 'Stacks are Last-In First-Out; Queues are First-In First-Out.',
          funnyEgTamil: 'Stack na dosa plate maari (mela irukura dosa first); Queue na ticket counter line!',
          funnyEgGeneral: 'Using list.pop(0) for a big queue shifts everything—deque.popleft() is instant.',
        },
      },
      {
        id: 9102,
        language: 'python',
        chapter: 'Chapter: Data Structures',
        tier: 'Intermediate',
        title: 'Python Linked Lists & Trees Intro',
        sticker: '🌳',
        codeExample: "class Node:\n    def __init__(self, val, nxt=None):\n        self.val = val\n        self.nxt = nxt\n\nhead = Node(1, Node(2, Node(3)))\ncurr = head\nvals = []\nwhile curr:\n    vals.append(curr.val)\n    curr = curr.nxt\nprint('Linked List:', vals)",
        expectedOutput: 'Linked List: [1, 2, 3]',
        gifKeyword: 'tree nodes',
        miniQuizQuestion: {
          question: 'In a singly linked list, what does each node store?',
          options: ['Only an index', 'A value and a reference (pointer) to the next node', 'A sorted dictionary', 'All previous nodes'],
          correctAnswerIndex: 1,
        },
        biteSized: {
          meaning: 'Linked lists connect Node objects via `.nxt` pointers, making O(1) head/tail insertions easy. Trees extend this idea with left/right child pointers for hierarchical data.',
          meaningGeneral: 'Nodes + pointers build Linked Lists and Binary Trees in Python.',
          funnyEgTamil: 'Oru clue-la adutha clue address irukura treasure hunt dhaan Linked List!',
          funnyEgGeneral: 'A Linked List is a train where every car only knows the car right behind it.',
        },
      },
      {
        id: 9201,
        language: 'python',
        chapter: 'Chapter: Algorithms',
        tier: 'Intermediate',
        title: 'Searching & Sorting Algorithms',
        sticker: '⚡',
        codeExample: "def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nnums = sorted([9, 2, 7, 4, 1])\nprint('Sorted:', nums, 'Index of 7:', binary_search(nums, 7))",
        expectedOutput: 'Index of 7: 3',
        gifKeyword: 'binary search',
        miniQuizQuestion: {
          question: 'What is the time complexity of Binary Search on a sorted array of N items?',
          options: ['O(N)', 'O(N^2)', 'O(log N)', 'O(1)'],
          correctAnswerIndex: 2,
        },
        biteSized: {
          meaning: 'Sorting arranges elements in order (O(N log N) via Timsort/Merge Sort). Binary Search halves the search range each step on sorted data for O(log N) lookup.',
          meaningGeneral: 'Sort once in O(N log N), then Binary Search in O(log N).',
          funnyEgTamil: 'Dictionary-la word thedura maari naduvula open panni half-half-ah cut panradhu Binary Search!',
          funnyEgGeneral: 'Binary Search finds 1 name in 1 billion sorted records in just 30 guesses.',
        },
      },
      {
        id: 9202,
        language: 'python',
        chapter: 'Chapter: Algorithms',
        tier: 'Expert',
        title: 'Two Pointers & Dynamic Programming',
        sticker: '🧠',
        codeExample: "def fib_dp(n):\n    dp = [0, 1]\n    for i in range(2, n + 1):\n        dp.append(dp[i - 1] + dp[i - 2])\n    return dp[n]\n\nprint('Fib(10):', fib_dp(10))",
        expectedOutput: 'Fib(10): 55',
        gifKeyword: 'brain gears',
        miniQuizQuestion: {
          question: 'What is the core idea of Dynamic Programming (DP)?',
          options: ['Guessing random answers', 'Storing subproblem results so each subproblem is solved once', 'Deleting arrays', 'Always using bubble sort'],
          correctAnswerIndex: 1,
        },
        biteSized: {
          meaning: 'Two Pointers scan from both ends in O(N) time. Dynamic Programming (Memoization or Tabulation) caches overlapping subproblems to turn exponential recursion into fast O(N) code.',
          meaningGeneral: 'Cache subproblem answers in DP instead of recomputing the same work.',
          funnyEgTamil: 'Ore math sum-ah 100 thadava podama notebook-la note panni vekkira smart trick dhaan DP!',
          funnyEgGeneral: 'DP is just remembering yesterday’s homework so you don’t redo it today.',
        },
      }
    );
  }

  if (lang === 'javascript') {
    out.push(
      {
        id: 9203,
        language: 'javascript',
        chapter: 'Chapter: Algorithms',
        tier: 'Intermediate',
        title: 'JavaScript Binary Search & Sorting',
        sticker: '⚡',
        codeExample: "function binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}\nconst nums = [10, 3, 8, 1].sort((a, b) => a - b);\nconsole.log('Sorted:', nums, 'Idx 8:', binarySearch(nums, 8));",
        expectedOutput: 'Idx 8: 2',
        gifKeyword: 'binary search',
        miniQuizQuestion: {
          question: 'Why must you pass `(a, b) => a - b` to `Array.prototype.sort()` for numbers in JS?',
          options: ['Default sort sorts alphabetically as strings ("10" < "2")', 'JS cannot sort numbers otherwise', 'It makes arrays immutable', 'It reverses the array'],
          correctAnswerIndex: 0,
        },
        biteSized: {
          meaning: 'In JavaScript, `[10, 2].sort()` sorts as strings (`[10, 2]`), so always pass `(a, b) => a - b` for numeric sorting before running Binary Search.',
          meaningGeneral: 'Always use `(a, b) => a - b` when sorting numbers in JavaScript.',
          funnyEgTamil: 'JS-la `.sort()` mattum potta 10-ah vida 2 perusu nu sollum — `(a, b) => a - b` marakkadheenga!',
          funnyEgGeneral: 'JavaScript’s default `.sort()` thinks "10" comes before "2"—classic JS surprise.',
        },
      }
    );
  }

  if (lang === 'c') {
    out.push(
      {
        id: 9103,
        language: 'c',
        chapter: 'Chapter: Data Structures',
        tier: 'Intermediate',
        title: 'C Data Structures: Stack & Structs',
        sticker: '🥞',
        codeExample: "#include <stdio.h>\n\nint main() {\n    int stack[5];\n    int top = -1;\n    stack[++top] = 10;\n    stack[++top] = 25;\n    printf(\"Popped: %d\\n\", stack[top--]);\n    return 0;\n}",
        expectedOutput: 'Popped: 25',
        gifKeyword: 'pancake stack',
        miniQuizQuestion: {
          question: 'What does `top == -1` indicate in an array-based Stack in C?',
          options: ['Stack is full', 'Stack is empty', 'Stack has 1 item', 'Memory leak'],
          correctAnswerIndex: 1,
        },
        biteSized: {
          meaning: 'In C, you build Data Structures directly over arrays and `struct` + pointers: Stacks use an array + `top` index, Queues use `front`/`rear`, and Linked Lists use `struct Node { int data; struct Node* next; };`.',
          meaningGeneral: 'C builds Stacks, Queues, and Linked Lists cleanly with arrays, structs, and pointers.',
          funnyEgTamil: 'C-la built-in Stack illa, aana oru array + `top` variable vachu 5 line-la Stack build pannidalam!',
          funnyEgGeneral: 'In C, you are the standard library—build it with structs and pointers.',
        },
      },
      {
        id: 9204,
        language: 'c',
        chapter: 'Chapter: Algorithms',
        tier: 'Intermediate',
        title: 'C Algorithms: Binary Search & Bubble Sort',
        sticker: '⚡',
        codeExample: "#include <stdio.h>\n\nint binarySearch(int arr[], int n, int target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int a[] = {2, 5, 8, 12, 16};\n    printf(\"Found 12 at index: %d\\n\", binarySearch(a, 5, 12));\n    return 0;\n}",
        expectedOutput: 'Found 12 at index: 3',
        gifKeyword: 'binary search',
        miniQuizQuestion: {
          question: 'Why do C developers write `lo + (hi - lo) / 2` instead of `(lo + hi) / 2`?',
          options: ['It is shorter', 'It prevents signed integer overflow when lo and hi are large', 'C forbids parentheses', 'It runs in O(1)'],
          correctAnswerIndex: 1,
        },
        biteSized: {
          meaning: 'C algorithms run close to hardware speed. Using `lo + (hi - lo) / 2` in Binary Search avoids integer overflow on huge arrays.',
          meaningGeneral: 'Binary Search in C finds elements in O(log N) with zero extra memory.',
          funnyEgTamil: '`lo + (hi - lo) / 2` podalena big array-la int overflow aagidum — pro tip!',
          funnyEgGeneral: 'That one `lo + (hi - lo) / 2` formula has saved countless C interviews.',
        },
      },
      {
        id: 9301,
        language: 'c',
        chapter: 'Chapter: Object-Oriented Patterns in C',
        tier: 'Expert',
        title: 'OOP Concepts in C (Structs & Encapsulation)',
        sticker: '🧱',
        codeExample: "#include <stdio.h>\n\nstruct Player {\n    char name[20];\n    int score;\n};\n\nvoid addScore(struct Player* p, int pts) {\n    p->score += pts;\n}\n\nint main() {\n    struct Player hero = {\"Arjun\", 10};\n    addScore(&hero, 15);\n    printf(\"%s score: %d\\n\", hero.name, hero.score);\n    return 0;\n}",
        expectedOutput: 'Arjun score: 25',
        gifKeyword: 'lego blocks',
        miniQuizQuestion: {
          question: 'How does C simulate Object-Oriented encapsulation and methods without the `class` keyword?',
          options: ['Using `struct` for state and functions taking a pointer `struct T*`', 'Using `def`', 'Using HTML', 'C cannot group data'],
          correctAnswerIndex: 0,
        },
        biteSized: {
          meaning: 'C does not have a `class` keyword, but you can still apply Object-Oriented design: group state inside a `struct`, pass `struct*` to functions (like `this` / `self`), and use function pointers for polymorphism.',
          meaningGeneral: 'In C, `struct` + `struct*` functions mimic objects and methods.',
          funnyEgTamil: 'C-la `class` illana enna? `struct` + pointer-ah vachu OOP style-la code eludhalame!',
          funnyEgGeneral: 'Under the hood, C++ classes and Python objects are basically C structs with superpowers.',
        },
      }
    );
  }

  if (lang === 'cpp') {
    out.push(
      {
        id: 9104,
        language: 'cpp',
        chapter: 'Chapter: Data Structures',
        tier: 'Intermediate',
        title: 'C++ Data Structures (Arrays, Stacks & Vectors)',
        sticker: '🥞',
        codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int stack[5], top = -1;\n    stack[++top] = 100;\n    stack[++top] = 200;\n    cout << \"Top of stack: \" << stack[top] << endl;\n    return 0;\n}",
        expectedOutput: 'Top of stack: 200',
        gifKeyword: 'pancake stack',
        miniQuizQuestion: {
          question: 'Which C++ STL container provides LIFO (Last-In First-Out) behavior?',
          options: ['std::queue', 'std::stack', 'std::set', 'std::map'],
          correctAnswerIndex: 1,
        },
        biteSized: {
          meaning: 'C++ combines raw array speed with STL Data Structures: `std::vector` (dynamic array), `std::stack` (LIFO), `std::queue` (FIFO), `std::unordered_map` (O(1) hash map), and `std::priority_queue` (heap).',
          meaningGeneral: 'C++ STL gives you production-ready vectors, stacks, queues, maps, and heaps.',
          funnyEgTamil: 'Competitive programming-la C++ STL dhaan king — vector, stack, map ellame built-in!',
          funnyEgGeneral: 'C++ STL is why competitive programmers finish before the kettle boils.',
        },
      },
      {
        id: 9205,
        language: 'cpp',
        chapter: 'Chapter: Algorithms',
        tier: 'Intermediate',
        title: 'C++ Algorithms (Binary Search & Sorting)',
        sticker: '⚡',
        codeExample: "#include <iostream>\nusing namespace std;\n\nint binarySearch(int a[], int n, int target) {\n    int l = 0, r = n - 1;\n    while (l <= r) {\n        int m = l + (r - l) / 2;\n        if (a[m] == target) return m;\n        if (a[m] < target) l = m + 1;\n        else r = m - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int a[] = {4, 8, 15, 16, 23};\n    cout << \"Index of 15: \" << binarySearch(a, 5, 15) << endl;\n    return 0;\n}",
        expectedOutput: 'Index of 15: 2',
        gifKeyword: 'binary search',
        miniQuizQuestion: {
          question: 'What is the time complexity of `std::sort` in C++?',
          options: ['O(N^2)', 'O(N log N)', 'O(N)', 'O(1)'],
          correctAnswerIndex: 1,
        },
        biteSized: {
          meaning: 'C++ algorithms (`<algorithm>`) provide `std::sort` (Introsort, O(N log N)), `std::binary_search`, `std::lower_bound`, and `std::reverse`. Writing Binary Search and Two Pointers from scratch builds core intuition.',
          meaningGeneral: 'C++ pairs fast O(N log N) sorting with O(log N) binary search.',
          funnyEgTamil: 'Binary search + Two Pointers therinja 70% coding round sums easy-ah crack pannidalam!',
          funnyEgGeneral: 'When in doubt in an interview, sort in O(N log N) and reach for Binary Search.',
        },
      }
    );
  }

  if (lang === 'java') {
    out.push(
      {
        id: 9105,
        language: 'java',
        chapter: 'Chapter: Data Structures',
        tier: 'Intermediate',
        title: 'Java Data Structures (Arrays, Stack & HashMap)',
        sticker: '🥞',
        codeExample: "public class Main {\n    public static void main(String[] args) {\n        int[] stack = new int[5];\n        int top = -1;\n        stack[++top] = 42;\n        stack[++top] = 99;\n        System.out.println(\"Popped: \" + stack[top--]);\n    }\n}",
        expectedOutput: 'Popped: 99',
        gifKeyword: 'pancake stack',
        miniQuizQuestion: {
          question: 'Which Java Collections class provides O(1) average key-value lookup?',
          options: ['ArrayList', 'LinkedList', 'HashMap', 'TreeSet'],
          correctAnswerIndex: 2,
        },
        biteSized: {
          meaning: 'Java offers fixed arrays plus the Collections Framework: `ArrayList` (dynamic array), `ArrayDeque` (fast Stack/Queue), `LinkedList`, `HashMap` (O(1) key-value), and `PriorityQueue` (Heap).',
          meaningGeneral: 'Java Collections give you ArrayList, ArrayDeque, HashMap, and PriorityQueue.',
          funnyEgTamil: 'Java-la HashMap + ArrayList therinja backend interviews romba easy!',
          funnyEgGeneral: 'In Java, prefer `ArrayDeque` over legacy `Stack` for faster single-threaded stacks.',
        },
      },
      {
        id: 9206,
        language: 'java',
        chapter: 'Chapter: Algorithms',
        tier: 'Intermediate',
        title: 'Java Algorithms (Binary Search & Two Pointers)',
        sticker: '⚡',
        codeExample: "public class Main {\n    static int binarySearch(int[] arr, int target) {\n        int lo = 0, hi = arr.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (arr[mid] == target) return mid;\n            if (arr[mid] < target) lo = mid + 1;\n            else hi = mid - 1;\n        }\n        return -1;\n    }\n    public static void main(String[] args) {\n        int[] nums = {3, 6, 9, 12, 15};\n        System.out.println(\"Found 12 at: \" + binarySearch(nums, 12));\n    }\n}",
        expectedOutput: 'Found 12 at: 3',
        gifKeyword: 'binary search',
        miniQuizQuestion: {
          question: 'Which Java utility method sorts a primitive `int[]` array in-place?',
          options: ['Collections.sort()', 'Arrays.sort()', 'List.order()', 'Math.sort()'],
          correctAnswerIndex: 1,
        },
        biteSized: {
          meaning: 'Java provides `Arrays.sort()` (Dual-Pivot Quicksort for primitives, Timsort for objects) and `Arrays.binarySearch()`. Implementing Binary Search and Two Pointers directly sharpens problem-solving.',
          meaningGeneral: 'Combine `Arrays.sort()` with Binary Search or Two Pointers for O(N log N) solutions.',
          funnyEgTamil: 'Primitive `int[]` na `Arrays.sort()`, Object `List` na `Collections.sort()` — confuse aagadheenga!',
          funnyEgGeneral: 'Memorize `Arrays.sort` vs `Collections.sort`—Java interviews love asking that.',
        },
      }
    );
  }

  return out;
}

export function getCsExtensionLessons(lang: SupportedTutorialLanguage): Lesson[] {
  return buildMultiLangCsLessons(lang);
}
