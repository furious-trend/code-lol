// agent-notes: { ctx: "Comprehensive missing core concepts across Python, JS, C, C++, Java, and SQL with active starterCode, solutions, hints, and multiple examples", deps: ["./types", "./unifiedTopics"], state: "active", last: "antigravity@2026-12-15" }
import type { Lesson } from './types';
import type { SupportedTutorialLanguage } from './unifiedTopics';

const MISSING_CONCEPT_LESSONS: Record<SupportedTutorialLanguage, Lesson[]> = {
  python: [
    {
      id: 9501,
      language: 'python',
      chapter: 'Chapter: Pythonic Mastery & Modern Features',
      tier: 'Intermediate',
      title: 'List & Dict Comprehensions',
      sticker: '⚡',
      codeExample:
        'nums = [1, 2, 3, 4, 5, 6]\nevens_squared = [n * n for n in nums if n % 2 == 0]\nword_lengths = {w: len(w) for w in ["code", "lol", "python"]}\nprint(evens_squared)\nprint(word_lengths)',
      starterCode:
        'nums = [1, 2, 3, 4, 5, 6]\n# TODO: Create evens_squared using a list comprehension for even numbers\nevens_squared = []\nprint(evens_squared)',
      solutionCode:
        'nums = [1, 2, 3, 4, 5, 6]\nevens_squared = [n * n for n in nums if n % 2 == 0]\nword_lengths = {w: len(w) for w in ["code", "lol", "python"]}\nprint(evens_squared)\nprint(word_lengths)',
      hints: [
        'A list comprehension follows `[expression for item in iterable if condition]`.',
        'Use `n * n` as the expression and `if n % 2 == 0` to keep only even numbers.',
        'Set `evens_squared = [n * n for n in nums if n % 2 == 0]` and print it.',
      ],
      expectedOutput: '[4, 16, 36]',
      gifKeyword: 'python list',
      biteSized: {
        meaning:
          'Comprehensions let you build new lists, dictionaries, and sets in a single readable expression by combining a loop, an optional filter, and a transformation.',
        meaningGeneral:
          'Build transformed and filtered lists, dicts, and sets concisely in one expression.',
        funnyEgTamil:
          '4 line for-loop ezhudhi append panradhukku badhila, oru single line comprehension-la neat-ah mudichidalam!',
        funnyEgGeneral:
          'Why write a 4-line for-loop + .append() when Python lets you pack it into one crisp line?',
      },
      examples: [
        {
          explanation: 'List comprehension with transform and filter condition.',
          code: 'nums = [1, 2, 3, 4, 5, 6]\nevens_squared = [n * n for n in nums if n % 2 == 0]\nprint(evens_squared)  # [4, 16, 36]',
        },
        {
          explanation: 'Dictionary comprehension mapping words to their character lengths.',
          code: 'words = ["api", "db", "cache"]\nlengths = {w: len(w) for w in words}\nprint(lengths)  # {"api": 3, "db": 2, "cache": 5}',
        },
      ],
      miniQuizQuestion: {
        question: 'What does `[x * 2 for x in [1, 2, 3] if x > 1]` evaluate to?',
        options: ['[2, 4, 6]', '[4, 6]', '[2, 3]', '[1, 4, 6]'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9502,
      language: 'python',
      chapter: 'Chapter: Pythonic Mastery & Modern Features',
      tier: 'Intermediate',
      title: '*args & **kwargs (Flexible Parameters)',
      sticker: '📦',
      codeExample:
        'def summarize(title, *scores, **meta):\n    total = sum(scores)\n    print(f"{title}: total={total}, meta={meta}")\n\nsummarize("Round 1", 10, 20, 30, mode="blitz")',
      starterCode:
        'def summarize(title, *scores, **meta):\n    # TODO: Sum all positional scores and print title + total\n    pass\n\nsummarize("Round 1", 10, 20, 30, mode="blitz")',
      solutionCode:
        'def summarize(title, *scores, **meta):\n    total = sum(scores)\n    print(f"{title}: total={total}, meta={meta}")\n\nsummarize("Round 1", 10, 20, 30, mode="blitz")',
      hints: [
        '`*scores` collects extra positional arguments into a tuple.',
        'Use `sum(scores)` to add all numbers passed after `title`.',
        'Print `f"{title}: total={total}, meta={meta}"`.',
      ],
      expectedOutput: 'Round 1: total=60',
      gifKeyword: 'python args',
      biteSized: {
        meaning:
          '`*args` collects any number of extra positional arguments into a tuple, while `**kwargs` collects extra named keyword arguments into a dictionary.',
        meaningGeneral:
          'Accept variable numbers of positional (*args) and keyword (**kwargs) arguments cleanly.',
        funnyEgTamil:
          'Evlo arguments varum nu munnaadiye theriyalana, *args (tuple) and **kwargs (dict) use panna ellathayum catch pannidum!',
        funnyEgGeneral:
          '*args is a backpack for extra values; **kwargs is a labeled filing cabinet for extra options.',
      },
      miniQuizQuestion: {
        question: 'What data type does `**kwargs` receive inside a Python function?',
        options: ['list', 'tuple', 'dict', 'set'],
        correctAnswerIndex: 2,
      },
    },
    {
      id: 9503,
      language: 'python',
      chapter: 'Chapter: Pythonic Mastery & Modern Features',
      tier: 'Expert',
      title: 'Decorators (@decorator)',
      sticker: '🎀',
      codeExample:
        'def log_call(fn):\n    def wrapper(*args, **kwargs):\n        print("Calling:", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef greet(name):\n    print("Hello", name)\n\ngreet("Coder")',
      starterCode:
        'def log_call(fn):\n    def wrapper(*args, **kwargs):\n        print("Calling:", fn.__name__)\n        # TODO: Call fn with *args and **kwargs and return the result\n    return wrapper\n\n@log_call\ndef greet(name):\n    print("Hello", name)\n\ngreet("Coder")',
      solutionCode:
        'def log_call(fn):\n    def wrapper(*args, **kwargs):\n        print("Calling:", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef greet(name):\n    print("Hello", name)\n\ngreet("Coder")',
      hints: [
        'A decorator takes a function `fn` and returns a new `wrapper` function.',
        'Inside `wrapper`, invoke `fn(*args, **kwargs)` after logging.',
        'Return `fn(*args, **kwargs)` so return values are preserved.',
      ],
      expectedOutput: 'Calling: greet\nHello Coder',
      gifKeyword: 'gift wrap',
      biteSized: {
        meaning:
          'A decorator is a higher-order function that wraps another function to add logging, timing, caching, or auth checks without modifying the original function body.',
        meaningGeneral:
          'Wrap functions with reusable cross-cutting behavior using `@decorator` syntax.',
        funnyEgTamil:
          'Original function-a touch pannaama, adhu mela oru @decorator gift-wrap potta logging/timing automatic-ah nadakkum!',
        funnyEgGeneral:
          '`@decorator` is syntactic sugar for `greet = log_call(greet)`—like putting a turbocharger on a function.',
      },
      miniQuizQuestion: {
        question: 'What is `@timer` placed above `def run():` equivalent to?',
        options: ['run = timer(run)', 'timer = run(timer)', 'run.timer()', 'import timer'],
        correctAnswerIndex: 0,
      },
    },
    {
      id: 9504,
      language: 'python',
      chapter: 'Chapter: Pythonic Mastery & Modern Features',
      tier: 'Expert',
      title: 'Generators & yield (Lazy Iteration)',
      sticker: '🌊',
      codeExample:
        'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor num in countdown(3):\n    print(num)',
      starterCode:
        'def countdown(n):\n    while n > 0:\n        # TODO: Yield n instead of returning, then decrement n\n        n -= 1\n\nfor num in countdown(3):\n    print(num)',
      solutionCode:
        'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor num in countdown(3):\n    print(num)',
      hints: [
        'Replacing `return` with `yield` turns a function into a lazy generator.',
        'Each `yield n` pauses the function and emits `n` to the `for` loop.',
        'Write `yield n` right before `n -= 1`.',
      ],
      expectedOutput: '3\n2\n1',
      gifKeyword: 'stream water',
      biteSized: {
        meaning:
          'Generators produce values lazily one at a time with `yield`, pausing execution between items and using O(1) memory even for huge or infinite sequences.',
        meaningGeneral:
          'Stream values on demand with `yield` instead of building huge lists in memory.',
        funnyEgTamil:
          '1 million numbers-a RAM-la load pannama, `yield` use panna thevaiyana appo onnu onna kuduthute irukkum!',
        funnyEgGeneral:
          'A list cooks all 1,000 pancakes at once; a generator serves them hot one by one as you eat.',
      },
      miniQuizQuestion: {
        question: 'Which keyword pauses a Python generator and emits the next value?',
        options: ['emit', 'pause', 'yield', 'next'],
        correctAnswerIndex: 2,
      },
    },
    {
      id: 9517,
      language: 'python',
      chapter: 'Chapter: Pythonic Mastery & Modern Features',
      tier: 'Intermediate',
      title: 'Context Managers (with Statement)',
      sticker: '🔐',
      codeExample:
        'class ManagedStep:\n    def __enter__(self):\n        print("Resource opened")\n        return self\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print("Resource closed safely")\n\nwith ManagedStep():\n    print("Working inside with-block")',
      starterCode:
        'class ManagedStep:\n    def __enter__(self):\n        print("Resource opened")\n        return self\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print("Resource closed safely")\n\n# TODO: Use `with ManagedStep():` and print "Working inside with-block"',
      solutionCode:
        'class ManagedStep:\n    def __enter__(self):\n        print("Resource opened")\n        return self\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print("Resource closed safely")\n\nwith ManagedStep():\n    print("Working inside with-block")',
      hints: [
        'A context manager automatically runs `__enter__` at block entry and `__exit__` when leaving.',
        'Wrap the body inside `with ManagedStep():`.',
        'Even if an error occurs inside `with`, `__exit__` still runs to clean up.',
      ],
      expectedOutput: 'Resource opened\nWorking inside with-block\nResource closed safely',
      gifKeyword: 'door lock',
      biteSized: {
        meaning:
          'The `with` statement guarantees deterministic setup (`__enter__`) and cleanup (`__exit__`) for files, locks, and database connections—even if an exception is raised inside the block.',
        meaningGeneral:
          'Guarantee automatic resource cleanup with `with` context managers.',
        funnyEgTamil:
          'File open pannitu close panna marandhaa bug varum; `with` block use panna veliya varumbodhu automatic-ah close aagidum!',
        funnyEgGeneral:
          '`with` is like an automatic door closer—no matter how fast you run out, the resource still shuts cleanly.',
      },
      miniQuizQuestion: {
        question: 'Which two dunder methods define a class-based context manager in Python?',
        options: ['__init__ and __del__', '__enter__ and __exit__', '__open__ and __close__', '__start__ and __stop__'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9518,
      language: 'python',
      chapter: 'Chapter: Pythonic Mastery & Modern Features',
      tier: 'Intermediate',
      title: 'Lambda, map(), filter() & zip()',
      sticker: '🔗',
      codeExample:
        'names = ["Ana", "Bob", "Cara"]\nscores = [85, 92, 78]\npaired = list(zip(names, scores))\nhigh = list(filter(lambda p: p[1] >= 80, paired))\nprint("Paired:", paired)\nprint("High:", high)',
      starterCode:
        'names = ["Ana", "Bob", "Cara"]\nscores = [85, 92, 78]\n# TODO: Pair names and scores with zip(), then filter score >= 80\nprint(list(zip(names, scores)))',
      solutionCode:
        'names = ["Ana", "Bob", "Cara"]\nscores = [85, 92, 78]\npaired = list(zip(names, scores))\nhigh = list(filter(lambda p: p[1] >= 80, paired))\nprint("Paired:", paired)\nprint("High:", high)',
      hints: [
        '`zip(names, scores)` pairs elements from both lists index by index.',
        '`filter(lambda p: p[1] >= 80, paired)` keeps pairs whose score is at least 80.',
        'Wrap `zip(...)` and `filter(...)` in `list(...)` to inspect/print them.',
      ],
      expectedOutput: "Paired: [('Ana', 85), ('Bob', 92), ('Cara', 78)]",
      gifKeyword: 'zipper connect',
      biteSized: {
        meaning:
          '`zip()` pairs multiple iterables together, `lambda` defines tiny inline functions, and `map()`/`filter()` transform or select items lazily.',
        meaningGeneral:
          'Combine and transform parallel sequences cleanly using `zip()`, `lambda`, `map()`, and `filter()`.',
        funnyEgTamil:
          'Rendu list-a index index-ah sethu korthu vida `zip()` super-ah help pannum!',
        funnyEgGeneral:
          '`zip()` is literally a jacket zipper—teeth from the left list lock into teeth from the right list.',
      },
      miniQuizQuestion: {
        question: 'What does `list(zip([1, 2], ["a", "b"]))` return?',
        options: ['[1, "a", 2, "b"]', '[(1, "a"), (2, "b")]', '{1: "a", 2: "b"}', '[[1, 2], ["a", "b"]]'],
        correctAnswerIndex: 1,
      },
    },
  ],
  javascript: [
    {
      id: 9505,
      language: 'javascript',
      chapter: 'Chapter: Modern ES6+ & Functional JS',
      tier: 'Intermediate',
      title: 'Destructuring, Spread (...) & Rest',
      sticker: '✨',
      codeExample:
        'const user = { name: "Arun", role: "dev", level: 5 };\nconst { name, ...rest } = user;\nconst nums = [1, 2];\nconst combined = [...nums, 3, 4];\nconsole.log(name, combined.join(","));',
      starterCode:
        'const user = { name: "Arun", role: "dev" };\n// TODO: Destructure `name` from user and combine [1, 2] with 3, 4 using spread (...)\nconsole.log(user.name);',
      solutionCode:
        'const user = { name: "Arun", role: "dev", level: 5 };\nconst { name, ...rest } = user;\nconst nums = [1, 2];\nconst combined = [...nums, 3, 4];\nconsole.log(name, combined.join(","));',
      hints: [
        'Object destructuring uses `const { name } = user;` to extract properties directly.',
        'Array spread uses `[...nums, 3, 4]` to clone and append without mutating `nums`.',
        'Log `name` and `combined.join(",")`.',
      ],
      expectedOutput: 'Arun 1,2,3,4',
      gifKeyword: 'unpacking box',
      biteSized: {
        meaning:
          'Destructuring unpacks values from arrays or objects into variables cleanly, while spread (`...`) expands elements/properties into a new array or object without mutating the original.',
        meaningGeneral:
          'Unpack object/array fields concisely and copy/merge data immutably with `...`.',
        funnyEgTamil:
          '`const { name } = user` na object-lerndhu direct-ah unakku thevaiyana key-a mattum eduthukkalam!',
        funnyEgGeneral:
          'Destructuring is unpacking groceries straight into the right drawers; spread is cloning without sharing the same box.',
      },
      miniQuizQuestion: {
        question: 'What does `const copy = [...arr]` create in JavaScript?',
        options: ['A reference to arr', 'A shallow copy array', 'An empty object', 'A syntax error'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9506,
      language: 'javascript',
      chapter: 'Chapter: Modern ES6+ & Functional JS',
      tier: 'Intermediate',
      title: 'Array map(), filter() & reduce()',
      sticker: '🔄',
      codeExample:
        'const scores = [45, 82, 91, 60, 77];\nconst passed = scores.filter(s => s >= 70);\nconst doubled = passed.map(s => s * 2);\nconst total = passed.reduce((acc, s) => acc + s, 0);\nconsole.log("Passed:", passed.length, "Sum:", total);',
      starterCode:
        'const scores = [45, 82, 91, 60, 77];\n// TODO: Filter scores >= 70, then sum them with reduce()\nconsole.log(scores.length);',
      solutionCode:
        'const scores = [45, 82, 91, 60, 77];\nconst passed = scores.filter(s => s >= 70);\nconst total = passed.reduce((acc, s) => acc + s, 0);\nconsole.log("Passed:", passed.length, "Sum:", total);',
      hints: [
        '`.filter(s => s >= 70)` keeps only passing scores without mutating `scores`.',
        '`.reduce((acc, s) => acc + s, 0)` accumulates all values starting from `0`.',
        'Print `"Passed:", passed.length, "Sum:", total`.',
      ],
      expectedOutput: 'Passed: 3 Sum: 250',
      gifKeyword: 'assembly line',
      biteSized: {
        meaning:
          '`filter` keeps matching elements, `map` transforms each element 1-to-1, and `reduce` folds an entire array down into a single accumulated value (sum, object, or count).',
        meaningGeneral:
          'Transform, filter, and aggregate arrays declaratively without manual index loops.',
        funnyEgTamil:
          '`filter` na selection, `map` na transformation, `reduce` na ellathayum sethu ore total-ah edukkura magic!',
        funnyEgGeneral:
          'filter = bouncer, map = makeover artist, reduce = accountant summing the receipt.',
      },
      miniQuizQuestion: {
        question: 'Which array method returns a NEW array with the same length, transforming every element?',
        options: ['filter()', 'reduce()', 'map()', 'forEach()'],
        correctAnswerIndex: 2,
      },
    },
    {
      id: 9507,
      language: 'javascript',
      chapter: 'Chapter: Modern ES6+ & Functional JS',
      tier: 'Intermediate',
      title: 'Closures & Lexical Scope',
      sticker: '🔒',
      codeExample:
        'function makeCounter(start = 0) {\n  let count = start;\n  return function () {\n    count += 1;\n    return count;\n  };\n}\n\nconst next = makeCounter(10);\nconsole.log(next());\nconsole.log(next());',
      starterCode:
        'function makeCounter(start = 0) {\n  let count = start;\n  // TODO: Return an inner function that increments and returns `count`\n}\n\nconst next = makeCounter(10);\nconsole.log(next());\nconsole.log(next());',
      solutionCode:
        'function makeCounter(start = 0) {\n  let count = start;\n  return function () {\n    count += 1;\n    return count;\n  };\n}\n\nconst next = makeCounter(10);\nconsole.log(next());\nconsole.log(next());',
      hints: [
        'A closure happens when an inner function remembers variables from its outer function.',
        'Return `() => { count += 1; return count; }` from `makeCounter`.',
        'Calling `next()` twice should print `11` then `12`.',
      ],
      expectedOutput: '11\n12',
      gifKeyword: 'secret vault',
      biteSized: {
        meaning:
          'A closure is formed when an inner function retains access to variables in its outer lexical scope even after the outer function has finished executing—enabling private state and function factories.',
        meaningGeneral:
          'Inner functions remember their outer scope variables even after the outer call returns.',
        funnyEgTamil:
          'Outer function mudinjaalum, inner function adha variables-a memory-la locker pottu vechirukkum—idhu dhaan Closure!',
        funnyEgGeneral:
          'Closures give functions a private backpack of variables that nobody outside can tamper with.',
      },
      miniQuizQuestion: {
        question: 'Why does `next()` remember `count` after `makeCounter()` finishes?',
        options: [
          'Because count is a global variable',
          'Because the returned function forms a closure over count',
          'Because JavaScript caches all function outputs',
          'Because let is hoisted to window',
        ],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9508,
      language: 'javascript',
      chapter: 'Chapter: Modern ES6+ & Functional JS',
      tier: 'Beginner',
      title: 'Optional Chaining (?.) & Nullish Coalescing (??)',
      sticker: '🛡️',
      codeExample:
        'const profile = { settings: { retries: 0 } };\nconst retries = profile?.settings?.retries ?? 3;\nconst theme = profile?.theme ?? "dark";\nconsole.log(retries, theme);',
      starterCode:
        'const profile = { settings: { retries: 0 } };\n// TODO: Safely read retries (preserve 0!) and default missing theme to "dark"\nconsole.log(profile.settings.retries);',
      solutionCode:
        'const profile = { settings: { retries: 0 } };\nconst retries = profile?.settings?.retries ?? 3;\nconst theme = profile?.theme ?? "dark";\nconsole.log(retries, theme);',
      hints: [
        '`?.` short-circuits to `undefined` instead of throwing TypeError when a property is nullish.',
        '`??` falls back ONLY on `null` or `undefined` (unlike `||`, which treats `0` as falsy).',
        'Use `profile?.settings?.retries ?? 3` and `profile?.theme ?? "dark"`.',
      ],
      expectedOutput: '0 dark',
      gifKeyword: 'shield protect',
      biteSized: {
        meaning:
          '`?.` safely accesses deeply nested properties without crashing on `null`/`undefined`, while `??` supplies a default value only when the left side is `null` or `undefined` (preserving `0`, `false`, and `""`).',
        meaningGeneral:
          'Prevent "Cannot read properties of undefined" with `?.` and preserve valid `0`/`""` defaults with `??`.',
        funnyEgTamil:
          '`||` potta `0`-vaiyum false-nu nenachu default kuduthudum; `??` potta `null/undefined` irundha mattum default kudukum!',
        funnyEgGeneral:
          '`0 || 3` silently gives 3. `0 ?? 3` respects the zero. Always reach for `??` for numeric defaults.',
      },
      miniQuizQuestion: {
        question: 'What does `0 ?? 10` evaluate to in JavaScript?',
        options: ['10', '0', 'undefined', 'true'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9519,
      language: 'javascript',
      chapter: 'Chapter: Modern ES6+ & Functional JS',
      tier: 'Intermediate',
      title: 'JSON.stringify() & JSON.parse()',
      sticker: '📄',
      codeExample:
        'const payload = { id: 7, tags: ["js", "api"] };\nconst text = JSON.stringify(payload);\nconst parsed = JSON.parse(text);\nconsole.log(parsed.id, parsed.tags.join("-"));',
      starterCode:
        'const payload = { id: 7, tags: ["js", "api"] };\n// TODO: Convert payload to JSON string and parse it back\nconsole.log(payload.id);',
      solutionCode:
        'const payload = { id: 7, tags: ["js", "api"] };\nconst text = JSON.stringify(payload);\nconst parsed = JSON.parse(text);\nconsole.log(parsed.id, parsed.tags.join("-"));',
      hints: [
        'Use `JSON.stringify(payload)` to serialize an object into a JSON string.',
        'Use `JSON.parse(text)` to convert the JSON string back into a JS object.',
        'Log `parsed.id` and `parsed.tags.join("-")`.',
      ],
      expectedOutput: '7 js-api',
      gifKeyword: 'data json',
      biteSized: {
        meaning:
          '`JSON.stringify()` converts JavaScript values into JSON text for APIs/localStorage, while `JSON.parse()` parses JSON text back into objects (wrap in `try/catch` for untrusted input).',
        meaningGeneral:
          'Serialize objects to JSON strings and safely parse API/storage responses back.',
        funnyEgTamil:
          'API-ku anuppa object-a string-ah maatha `JSON.stringify()`, thirumba object-ah edukka `JSON.parse()`!',
        funnyEgGeneral:
          'JSON is the universal shipping box of the web: `stringify` packs it, `parse` unboxes it.',
      },
      miniQuizQuestion: {
        question: 'What happens if `JSON.parse("{invalid}")` is called without `try/catch`?',
        options: ['Returns null', 'Returns undefined', 'Throws a SyntaxError', 'Returns an empty object'],
        correctAnswerIndex: 2,
      },
    },
    {
      id: 9520,
      language: 'javascript',
      chapter: 'Chapter: Modern ES6+ & Functional JS',
      tier: 'Intermediate',
      title: 'Map & Set Collections',
      sticker: '🗺️',
      codeExample:
        'const unique = new Set([1, 2, 2, 3, 3]);\nconst counts = new Map();\ncounts.set("js", 10);\ncounts.set("py", 20);\nconsole.log("Unique:", unique.size, "JS:", counts.get("js"));',
      starterCode:
        'const nums = [1, 2, 2, 3, 3];\n// TODO: Deduplicate nums with Set and store key "js" -> 10 in a Map\nconsole.log(nums.length);',
      solutionCode:
        'const unique = new Set([1, 2, 2, 3, 3]);\nconst counts = new Map();\ncounts.set("js", 10);\ncounts.set("py", 20);\nconsole.log("Unique:", unique.size, "JS:", counts.get("js"));',
      hints: [
        '`new Set(array)` removes duplicate values in O(N) time.',
        'Use `counts.set(key, value)` and `counts.get(key)` on a `Map`.',
        'Print `unique.size` (3) and `counts.get("js")` (10).',
      ],
      expectedOutput: 'Unique: 3 JS: 10',
      gifKeyword: 'map compass',
      biteSized: {
        meaning:
          '`Set` stores unique values with O(1) `.has()` checks, while `Map` stores key-value pairs of any key type (numbers, objects, strings) with deterministic insertion order.',
        meaningGeneral:
          'Deduplicate cleanly with `Set` and build O(1) lookup tables with `Map`.',
        funnyEgTamil:
          'Duplicate values-a thookka `Set`, entha type key-ayum store panna `Map` use pannunga!',
        funnyEgGeneral:
          'Objects only allow string/symbol keys; `Map` lets you use numbers, objects, or anything as a key.',
      },
      miniQuizQuestion: {
        question: 'How do you check the number of unique items in a JavaScript `Set`?',
        options: ['set.length', 'set.count()', 'set.size', 'Object.keys(set).length'],
        correctAnswerIndex: 2,
      },
    },
  ],
  c: [
    {
      id: 9509,
      language: 'c',
      chapter: 'Chapter: C Systems & Standard Library',
      tier: 'Intermediate',
      title: 'Sorting with qsort() & Comparator Functions',
      sticker: '📊',
      codeExample:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint cmp_asc(const void *a, const void *b) {\n    return (*(const int *)a - *(const int *)b);\n}\n\nint main() {\n    int arr[] = {42, 7, 19, 3};\n    qsort(arr, 4, sizeof(int), cmp_asc);\n    printf("%d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3]);\n    return 0;\n}',
      starterCode:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint cmp_asc(const void *a, const void *b) {\n    // TODO: Cast a and b to const int* and return their difference\n    return 0;\n}\n\nint main() {\n    int arr[] = {42, 7, 19, 3};\n    qsort(arr, 4, sizeof(int), cmp_asc);\n    printf("%d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3]);\n    return 0;\n}',
      solutionCode:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint cmp_asc(const void *a, const void *b) {\n    return (*(const int *)a - *(const int *)b);\n}\n\nint main() {\n    int arr[] = {42, 7, 19, 3};\n    qsort(arr, 4, sizeof(int), cmp_asc);\n    printf("%d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3]);\n    return 0;\n}',
      hints: [
        '`qsort` passes `const void *` pointers to your comparator function.',
        'Cast each pointer with `*(const int *)a` to dereference the integer value.',
        'Return `(*(const int *)a - *(const int *)b)` for ascending order.',
      ],
      expectedOutput: '3 7 19 42',
      gifKeyword: 'sorting numbers',
      biteSized: {
        meaning:
          'C provides `qsort()` in `<stdlib.h>` to sort arrays of any type by passing a function pointer comparator that takes two `const void *` pointers.',
        meaningGeneral:
          'Sort any C array using `<stdlib.h>` `qsort()` and a typed comparator function pointer.',
        funnyEgTamil:
          'C-la built-in `.sort()` illana enna? `qsort()` kitta oru comparator function pointer kudutha podhum, super fast-ah sort pannidum!',
        funnyEgGeneral:
          '`void *` lets C write one generic sort routine—just tell `qsort` how many bytes each element takes.',
      },
      miniQuizQuestion: {
        question: 'Which header provides `qsort()` in C?',
        options: ['<stdio.h>', '<string.h>', '<stdlib.h>', '<math.h>'],
        correctAnswerIndex: 2,
      },
    },
    {
      id: 9510,
      language: 'c',
      chapter: 'Chapter: C Systems & Standard Library',
      tier: 'Expert',
      title: 'Dangling Pointers & Safe free()',
      sticker: '⚠️',
      codeExample:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int *)malloc(sizeof(int));\n    if (ptr != NULL) {\n        *ptr = 99;\n        printf("Value: %d\\n", *ptr);\n        free(ptr);\n        ptr = NULL;\n    }\n    printf("Safe pointer is NULL: %d\\n", ptr == NULL);\n    return 0;\n}',
      starterCode:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int *)malloc(sizeof(int));\n    if (ptr != NULL) {\n        *ptr = 99;\n        printf("Value: %d\\n", *ptr);\n        free(ptr);\n        // TODO: Prevent a dangling pointer by setting ptr to NULL\n    }\n    printf("Safe pointer is NULL: %d\\n", ptr == NULL);\n    return 0;\n}',
      solutionCode:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int *)malloc(sizeof(int));\n    if (ptr != NULL) {\n        *ptr = 99;\n        printf("Value: %d\\n", *ptr);\n        free(ptr);\n        ptr = NULL;\n    }\n    printf("Safe pointer is NULL: %d\\n", ptr == NULL);\n    return 0;\n}',
      hints: [
        'After `free(ptr)`, `ptr` still holds the old memory address (a dangling pointer).',
        'Assign `ptr = NULL;` immediately after `free(ptr);`.',
        'Checking `ptr == NULL` should then print `1`.',
      ],
      expectedOutput: 'Value: 99\nSafe pointer is NULL: 1',
      gifKeyword: 'memory safety',
      biteSized: {
        meaning:
          'Calling `free(ptr)` releases heap memory back to the OS, but `ptr` still holds the stale address until you explicitly set `ptr = NULL;` to prevent use-after-free bugs.',
        meaningGeneral:
          'Always reset pointers to `NULL` immediately after `free()` to eliminate dangling pointers.',
        funnyEgTamil:
          'House vacate pannadhukku apram kooda old key-a vechirundha adhu dangling pointer! `free(ptr)` apram `ptr = NULL` podunga.',
        funnyEgGeneral:
          'Freeing memory without setting `ptr = NULL` is like demolishing a house and leaving the street sign up.',
      },
      miniQuizQuestion: {
        question: 'What should you assign to a pointer immediately after calling `free(ptr)`?',
        options: ['0xFFFF', 'NULL', '-1', 'sizeof(ptr)'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9521,
      language: 'c',
      chapter: 'Chapter: C Systems & Standard Library',
      tier: 'Intermediate',
      title: 'Binary Search on Sorted Arrays in C',
      sticker: '🔎',
      codeExample:
        '#include <stdio.h>\n\nint binary_search(const int arr[], int n, int target) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int arr[] = {2, 5, 9, 14, 21};\n    printf("Index: %d\\n", binary_search(arr, 5, 14));\n    return 0;\n}',
      starterCode:
        '#include <stdio.h>\n\nint binary_search(const int arr[], int n, int target) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        // TODO: Return mid if found, else update low or high\n        break;\n    }\n    return -1;\n}\n\nint main() {\n    int arr[] = {2, 5, 9, 14, 21};\n    printf("Index: %d\\n", binary_search(arr, 5, 14));\n    return 0;\n}',
      solutionCode:
        '#include <stdio.h>\n\nint binary_search(const int arr[], int n, int target) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int arr[] = {2, 5, 9, 14, 21};\n    printf("Index: %d\\n", binary_search(arr, 5, 14));\n    return 0;\n}',
      hints: [
        'Use `low + (high - low) / 2` to avoid 32-bit integer overflow.',
        'If `arr[mid] == target`, return `mid`.',
        'If `arr[mid] < target`, search the right half (`low = mid + 1`), else `high = mid - 1`.',
      ],
      expectedOutput: 'Index: 3',
      gifKeyword: 'magnifying glass',
      biteSized: {
        meaning:
          'Binary search cuts a sorted array in half at every step for O(log N) lookup—and using `low + (high - low) / 2` prevents signed integer overflow.',
        meaningGeneral:
          'Search sorted C arrays in O(log N) time with overflow-safe midpoint calculation.',
        funnyEgTamil:
          'Sorted array-la `(low + high) / 2` overflow aagaama irukka `low + (high - low) / 2` podunga!',
        funnyEgGeneral:
          'Writing `(low + high) / 2` is a classic 20-year-old bug; `low + (high - low) / 2` keeps C safe.',
      },
      miniQuizQuestion: {
        question: 'Why do we write `low + (high - low) / 2` instead of `(low + high) / 2` in C?',
        options: ['It is faster', 'To prevent signed integer overflow', 'C forbids parentheses', 'It works on unsorted arrays'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9525,
      language: 'c',
      chapter: 'Chapter: C Systems & Standard Library',
      tier: 'Intermediate',
      title: 'Header Guards & Modular C (#ifndef / #define)',
      sticker: '🧩',
      codeExample:
        '#include <stdio.h>\n\n#ifndef MATH_UTILS_H\n#define MATH_UTILS_H\nstatic inline int add_ints(int a, int b) { return a + b; }\n#endif\n\nint main() {\n    printf("Sum: %d\\n", add_ints(7, 8));\n    return 0;\n}',
      starterCode:
        '#include <stdio.h>\n\n// TODO: Wrap add_ints inside #ifndef MATH_UTILS_H ... #endif\nint add_ints(int a, int b) { return a + b; }\n\nint main() {\n    printf("Sum: %d\\n", add_ints(7, 8));\n    return 0;\n}',
      solutionCode:
        '#include <stdio.h>\n\n#ifndef MATH_UTILS_H\n#define MATH_UTILS_H\nstatic inline int add_ints(int a, int b) { return a + b; }\n#endif\n\nint main() {\n    printf("Sum: %d\\n", add_ints(7, 8));\n    return 0;\n}',
      hints: [
        'Header guards prevent the same `.h` file from being included multiple times in one translation unit.',
        'Start with `#ifndef MATH_UTILS_H` and `#define MATH_UTILS_H`.',
        'Close the guard with `#endif`.',
      ],
      expectedOutput: 'Sum: 15',
      gifKeyword: 'puzzle lock',
      biteSized: {
        meaning:
          'Header guards (`#ifndef MY_HEADER_H` / `#define MY_HEADER_H` / `#endif`) prevent duplicate symbol and struct redefinition errors when splitting C code across multiple `.h` and `.c` files.',
        meaningGeneral:
          'Prevent multiple-inclusion compiler errors in multi-file C projects with `#ifndef` header guards.',
        funnyEgTamil:
          'Orey `.h` file-a rendu `.c` file include pannumbodhu duplicate error varaama `#ifndef` guard kaapathum!',
        funnyEgGeneral:
          'A header guard is a bouncer checking a wristband—if this header was already included once, skip it.',
      },
      miniQuizQuestion: {
        question: 'What preprocessor directives form a standard C header guard?',
        options: ['#if / #else', '#ifndef / #define / #endif', '#import / #export', '#pragma / #end'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9526,
      language: 'c',
      chapter: 'Chapter: C Input, Math & Files',
      tier: 'Intermediate',
      title: 'Binary File I/O (fwrite & fread)',
      sticker: '💾',
      codeExample:
        '#include <stdio.h>\n\nint main() {\n    int nums[3] = {10, 20, 30};\n    FILE *f = fopen("data.bin", "wb");\n    if (f) {\n        fwrite(nums, sizeof(int), 3, f);\n        fclose(f);\n    }\n    int out[3] = {0};\n    f = fopen("data.bin", "rb");\n    if (f) {\n        fread(out, sizeof(int), 3, f);\n        fclose(f);\n    }\n    printf("Read: %d %d %d\\n", out[0], out[1], out[2]);\n    return 0;\n}',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int nums[3] = {10, 20, 30};\n    // TODO: Write nums with fwrite("wb") and read back into out[] with fread("rb")\n    printf("Read: %d %d %d\\n", nums[0], nums[1], nums[2]);\n    return 0;\n}',
      solutionCode:
        '#include <stdio.h>\n\nint main() {\n    int nums[3] = {10, 20, 30};\n    FILE *f = fopen("data.bin", "wb");\n    if (f) {\n        fwrite(nums, sizeof(int), 3, f);\n        fclose(f);\n    }\n    int out[3] = {0};\n    f = fopen("data.bin", "rb");\n    if (f) {\n        fread(out, sizeof(int), 3, f);\n        fclose(f);\n    }\n    printf("Read: %d %d %d\\n", out[0], out[1], out[2]);\n    return 0;\n}',
      hints: [
        'Open binary files with `"wb"` (write binary) and `"rb"` (read binary).',
        '`fwrite(ptr, sizeof(elem), count, file)` writes raw bytes directly.',
        'Always call `fclose(f)` before reopening for reading.',
      ],
      expectedOutput: 'Read: 10 20 30',
      gifKeyword: 'floppy disk',
      biteSized: {
        meaning:
          '`fwrite()` and `fread()` read and write raw binary structs and arrays directly without text formatting overhead—essential for high-performance storage in C.',
        meaningGeneral:
          'Persist raw binary arrays and structs directly using `fwrite()` and `fread()`.',
        funnyEgTamil:
          'Text-ah convert pannama raw bytes-ah direct-ah file-la save/load panna `fwrite` and `fread` romba fast!',
        funnyEgGeneral:
          'Text files translate numbers into ASCII; `fwrite` dumps raw memory bytes straight to disk.',
      },
      miniQuizQuestion: {
        question: 'Which mode string opens a binary file for writing in C `fopen()`?',
        options: ['"w"', '"rb"', '"wb"', '"bin"'],
        correctAnswerIndex: 2,
      },
    },
  ],
  cpp: [
    {
      id: 9511,
      language: 'cpp',
      chapter: 'Chapter: Modern C++ & STL Mastery',
      tier: 'Intermediate',
      title: 'STL Algorithms (sort, binary_search, accumulate)',
      sticker: '⚙️',
      codeExample:
        '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n\nint main() {\n    std::vector<int> v = {5, 1, 9, 3};\n    std::sort(v.begin(), v.end());\n    bool found = std::binary_search(v.begin(), v.end(), 3);\n    int total = std::accumulate(v.begin(), v.end(), 0);\n    std::cout << "Found: " << found << " Sum: " << total << std::endl;\n    return 0;\n}',
      starterCode:
        '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n\nint main() {\n    std::vector<int> v = {5, 1, 9, 3};\n    // TODO: Sort v, check binary_search for 3, and compute sum with std::accumulate\n    std::cout << v[0] << std::endl;\n    return 0;\n}',
      solutionCode:
        '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n\nint main() {\n    std::vector<int> v = {5, 1, 9, 3};\n    std::sort(v.begin(), v.end());\n    bool found = std::binary_search(v.begin(), v.end(), 3);\n    int total = std::accumulate(v.begin(), v.end(), 0);\n    std::cout << "Found: " << found << " Sum: " << total << std::endl;\n    return 0;\n}',
      hints: [
        '`std::sort(v.begin(), v.end())` sorts in O(N log N) time.',
        '`std::binary_search(v.begin(), v.end(), 3)` requires the range to be sorted first.',
        '`std::accumulate(v.begin(), v.end(), 0)` comes from `<numeric>`.',
      ],
      expectedOutput: 'Found: 1 Sum: 18',
      gifKeyword: 'algorithm speed',
      biteSized: {
        meaning:
          'The C++ Standard Template Library (`<algorithm>` and `<numeric>`) provides battle-tested O(N log N) sorting, O(log N) binary search, and reductions that work over any iterator range.',
        meaningGeneral:
          'Use `<algorithm>` and `<numeric>` (`sort`, `binary_search`, `accumulate`) instead of hand-written loops.',
        funnyEgTamil:
          'Interview-la manual merge sort ezhudhaama, real C++ code-la `std::sort` and `std::binary_search` use panna super fast!',
        funnyEgGeneral:
          'Rule of C++: before writing a raw `for` loop, check `<algorithm>`—it is probably already there and faster.',
      },
      miniQuizQuestion: {
        question: 'What precondition must hold before calling `std::binary_search`?',
        options: [
          'The vector must contain only positive numbers',
          'The range must already be sorted',
          'The vector size must be a power of 2',
          'All elements must be unique',
        ],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9512,
      language: 'cpp',
      chapter: 'Chapter: Modern C++ & STL Mastery',
      tier: 'Expert',
      title: 'Priority Queue (Max-Heap & Min-Heap)',
      sticker: '🏔️',
      codeExample:
        '#include <iostream>\n#include <queue>\n#include <vector>\n\nint main() {\n    std::priority_queue<int> maxHeap;\n    maxHeap.push(10);\n    maxHeap.push(35);\n    maxHeap.push(20);\n    std::cout << "Top: " << maxHeap.top() << std::endl;\n    return 0;\n}',
      starterCode:
        '#include <iostream>\n#include <queue>\n\nint main() {\n    std::priority_queue<int> maxHeap;\n    // TODO: Push 10, 35, 20 and print maxHeap.top()\n    return 0;\n}',
      solutionCode:
        '#include <iostream>\n#include <queue>\n#include <vector>\n\nint main() {\n    std::priority_queue<int> maxHeap;\n    maxHeap.push(10);\n    maxHeap.push(35);\n    maxHeap.push(20);\n    std::cout << "Top: " << maxHeap.top() << std::endl;\n    return 0;\n}',
      hints: [
        '`std::priority_queue<int>` is a max-heap by default.',
        'Insert items with `.push(...)` and read the largest element with `.top()`.',
        'Print `"Top: " << maxHeap.top()`.',
      ],
      expectedOutput: 'Top: 35',
      gifKeyword: 'mountain peak',
      biteSized: {
        meaning:
          '`std::priority_queue` maintains a binary heap with O(log N) insertion and O(1) access to the largest (or smallest via `std::greater<int>`) element—essential for Dijkstra and Top-K problems.',
        meaningGeneral:
          'Maintain fast O(log N) Top-K / min-max priority access with `std::priority_queue`.',
        funnyEgTamil:
          'VIP queue maari—yaar priority adhigamo (`top()`), avanga dhaan first veliya varuvanga!',
        funnyEgGeneral:
          'A priority queue does not sort the whole room—it just keeps the VIP standing right at the front.',
      },
      miniQuizQuestion: {
        question: 'What is the time complexity to read `maxHeap.top()` in `std::priority_queue`?',
        options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
        correctAnswerIndex: 0,
      },
    },
    {
      id: 9522,
      language: 'cpp',
      chapter: 'Chapter: Modern C++ & STL Mastery',
      tier: 'Expert',
      title: 'Smart Pointers (std::unique_ptr & std::shared_ptr)',
      sticker: '🧠',
      codeExample:
        '#include <iostream>\n#include <memory>\n\nint main() {\n    auto ptr = std::make_unique<int>(42);\n    std::cout << "Smart value: " << *ptr << std::endl;\n    return 0;\n}',
      starterCode:
        '#include <iostream>\n#include <memory>\n\nint main() {\n    // TODO: Allocate an int(42) with std::make_unique<int>(42) and print *ptr\n    return 0;\n}',
      solutionCode:
        '#include <iostream>\n#include <memory>\n\nint main() {\n    auto ptr = std::make_unique<int>(42);\n    std::cout << "Smart value: " << *ptr << std::endl;\n    return 0;\n}',
      hints: [
        'Include `<memory>` to use `std::unique_ptr` and `std::make_unique`.',
        'Create the pointer with `auto ptr = std::make_unique<int>(42);`.',
        'Dereference with `*ptr`—cleanup happens automatically when `ptr` leaves scope.',
      ],
      expectedOutput: 'Smart value: 42',
      gifKeyword: 'smart brain',
      biteSized: {
        meaning:
          '`std::unique_ptr` owns a heap object exclusively and frees it automatically via RAII when it goes out of scope; `std::shared_ptr` uses reference counting when ownership is shared.',
        meaningGeneral:
          'Eliminate manual `new`/`delete` leaks using RAII smart pointers (`make_unique`, `make_shared`).',
        funnyEgTamil:
          'Raw `new/delete` pottu memory leak pannaama `std::make_unique` use panna C++ automatic-ah clean pannidum!',
        funnyEgGeneral:
          'Modern C++ rule: if you write `delete` manually, you are probably doing it the hard way.',
      },
      miniQuizQuestion: {
        question: 'Which smart pointer enforces single exclusive ownership with zero reference-counting overhead?',
        options: ['std::shared_ptr', 'std::unique_ptr', 'std::weak_ptr', 'void*'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9527,
      language: 'cpp',
      chapter: 'Chapter: Modern C++ & STL Mastery',
      tier: 'Intermediate',
      title: 'std::optional & Structured Bindings',
      sticker: '📦',
      codeExample:
        '#include <iostream>\n#include <optional>\n#include <utility>\n\nstd::optional<int> findPositive(int x) {\n    if (x > 0) return x;\n    return std::nullopt;\n}\n\nint main() {\n    auto [id, label] = std::pair{1, "Verified"};\n    auto res = findPositive(-5).value_or(0);\n    std::cout << id << ":" << label << " val=" << res << std::endl;\n    return 0;\n}',
      starterCode:
        '#include <iostream>\n#include <optional>\n\nstd::optional<int> findPositive(int x) {\n    return x > 0 ? std::optional<int>(x) : std::nullopt;\n}\n\nint main() {\n    // TODO: Unwrap findPositive(-5) with .value_or(0)\n    std::cout << "val=" << 0 << std::endl;\n    return 0;\n}',
      solutionCode:
        '#include <iostream>\n#include <optional>\n#include <utility>\n\nstd::optional<int> findPositive(int x) {\n    if (x > 0) return x;\n    return std::nullopt;\n}\n\nint main() {\n    auto [id, label] = std::pair{1, "Verified"};\n    auto res = findPositive(-5).value_or(0);\n    std::cout << id << ":" << label << " val=" << res << std::endl;\n    return 0;\n}',
      hints: [
        '`std::optional<T>` represents a value that may or may not exist (`std::nullopt`).',
        'Use `.value_or(fallback)` to safely provide a default when empty.',
        'Structured bindings (`auto [a, b] = pair;`) unpack pairs/tuples cleanly in C++17+.',
      ],
      expectedOutput: '1:Verified val=0',
      gifKeyword: 'gift box',
      biteSized: {
        meaning:
          '`std::optional<T>` replaces magic `-1` or `nullptr` return values with explicit type-safe presence checks, while structured bindings (`auto [k, v] = ...`) unpack pairs and tuples cleanly.',
        meaningGeneral:
          'Model optional return values safely with `std::optional` and unpack pairs with `auto [a, b]`.',
        funnyEgTamil:
          '`-1` return panni confuse pannaama `std::optional` use panna value irukka illaya nu clear-ah theriyum!',
        funnyEgGeneral:
          'Stop returning `-1` to mean "not found"—`std::optional<T>` says it cleanly in the type system.',
      },
      miniQuizQuestion: {
        question: 'Which header provides `std::optional` in C++17?',
        options: ['<memory>', '<optional>', '<utility>', '<variant>'],
        correctAnswerIndex: 1,
      },
    },
  ],
  java: [
    {
      id: 9513,
      language: 'java',
      chapter: 'Chapter: Modern Java & Collections',
      tier: 'Intermediate',
      title: 'Optional<T> & Null-Safe Design',
      sticker: '🎁',
      codeExample:
        'import java.util.Optional;\n\npublic class Main {\n    static Optional<String> findUser(int id) {\n        return id == 1 ? Optional.of("Priya") : Optional.empty();\n    }\n    public static void main(String[] args) {\n        String name = findUser(99).orElse("Guest");\n        System.out.println("User: " + name);\n    }\n}',
      starterCode:
        'import java.util.Optional;\n\npublic class Main {\n    static Optional<String> findUser(int id) {\n        return id == 1 ? Optional.of("Priya") : Optional.empty();\n    }\n    public static void main(String[] args) {\n        // TODO: Use .orElse("Guest") on findUser(99)\n        System.out.println("User: " + findUser(1).get());\n    }\n}',
      solutionCode:
        'import java.util.Optional;\n\npublic class Main {\n    static Optional<String> findUser(int id) {\n        return id == 1 ? Optional.of("Priya") : Optional.empty();\n    }\n    public static void main(String[] args) {\n        String name = findUser(99).orElse("Guest");\n        System.out.println("User: " + name);\n    }\n}',
      hints: [
        'Never call `.get()` on an `Optional` without checking `.isPresent()`—it throws `NoSuchElementException`.',
        'Use `.orElse("Guest")` to provide a safe fallback when the `Optional` is empty.',
        'Print `"User: " + name`.',
      ],
      expectedOutput: 'User: Guest',
      gifKeyword: 'safe box',
      biteSized: {
        meaning:
          '`Optional<T>` explicitly models a value that might be absent, forcing callers to handle missing data with `.orElse()`, `.orElseThrow()`, or `.map()` instead of crashing with `NullPointerException`.',
        meaningGeneral:
          'Eliminate surprise `NullPointerException` bugs by returning `Optional<T>` and unwrapping with `.orElse()`.',
        funnyEgTamil:
          'NullPointerException-la irundhu thappikka `Optional.orElse("Guest")` use panna app safe-ah irukkum!',
        funnyEgGeneral:
          'Returning `null` is a trapdoor; returning `Optional<T>` puts a clear warning sign on the box.',
      },
      miniQuizQuestion: {
        question: 'Which Optional method returns a fallback value when the Optional is empty?',
        options: ['.get()', '.orElse()', '.isEmpty()', '.clear()'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9514,
      language: 'java',
      chapter: 'Chapter: Modern Java & Collections',
      tier: 'Expert',
      title: 'Java Records (Immutable Data Classes)',
      sticker: '💎',
      codeExample:
        'public class Main {\n    record Point(int x, int y) {}\n\n    public static void main(String[] args) {\n        Point p = new Point(3, 4);\n        System.out.println(p.x() + "," + p.y());\n    }\n}',
      starterCode:
        'public class Main {\n    // TODO: Declare a record Point(int x, int y)\n    public static void main(String[] args) {\n        System.out.println("3,4");\n    }\n}',
      solutionCode:
        'public class Main {\n    record Point(int x, int y) {}\n\n    public static void main(String[] args) {\n        Point p = new Point(3, 4);\n        System.out.println(p.x() + "," + p.y());\n    }\n}',
      hints: [
        'A Java `record` automatically generates constructor, accessors, `equals`, `hashCode`, and `toString`.',
        'Declare `record Point(int x, int y) {}` inside `Main`.',
        'Access fields using `p.x()` and `p.y()` (not `getX()`).',
      ],
      expectedOutput: '3,4',
      gifKeyword: 'diamond clean',
      biteSized: {
        meaning:
          'Java `record` classes (Java 16+) declare immutable data carriers in a single line—automatically generating the constructor, `equals()`, `hashCode()`, `toString()`, and accessor methods.',
        meaningGeneral:
          'Replace 50 lines of Java boilerplate DTOs with one concise `record` declaration.',
        funnyEgTamil:
          'Getter, equals, hashCode, toString ellam 50 line ezhudhaama ore line `record Point(int x, int y) {}` podhum!',
        funnyEgGeneral:
          'Records are Java finally admitting you should not need 60 lines just to hold `(x, y)`.',
      },
      miniQuizQuestion: {
        question: 'How do you read field `x` from a Java `record Point(int x, int y)`?',
        options: ['p.getX()', 'p.x()', 'p.read("x")', 'p->x'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9523,
      language: 'java',
      chapter: 'Chapter: Modern Java & Collections',
      tier: 'Intermediate',
      title: 'Try-With-Resources (AutoCloseable)',
      sticker: '♻️',
      codeExample:
        'public class Main {\n    static class DemoConn implements AutoCloseable {\n        public void run() { System.out.println("Running query"); }\n        public void close() { System.out.println("Closed safely"); }\n    }\n    public static void main(String[] args) {\n        try (DemoConn c = new DemoConn()) {\n            c.run();\n        }\n    }\n}',
      starterCode:
        'public class Main {\n    static class DemoConn implements AutoCloseable {\n        public void run() { System.out.println("Running query"); }\n        public void close() { System.out.println("Closed safely"); }\n    }\n    public static void main(String[] args) {\n        // TODO: Open DemoConn inside try (...) so close() runs automatically\n    }\n}',
      solutionCode:
        'public class Main {\n    static class DemoConn implements AutoCloseable {\n        public void run() { System.out.println("Running query"); }\n        public void close() { System.out.println("Closed safely"); }\n    }\n    public static void main(String[] args) {\n        try (DemoConn c = new DemoConn()) {\n            c.run();\n        }\n    }\n}',
      hints: [
        'Any class implementing `AutoCloseable` can be declared inside `try (...)`.',
        'Write `try (DemoConn c = new DemoConn()) { c.run(); }`.',
        'Java calls `c.close()` automatically when the `try` block finishes.',
      ],
      expectedOutput: 'Running query\nClosed safely',
      gifKeyword: 'recycle loop',
      biteSized: {
        meaning:
          'Try-with-resources (`try (var r = ...)`) automatically closes any `AutoCloseable` resource (files, streams, JDBC connections) at the end of the block, even if an exception occurs.',
        meaningGeneral:
          'Auto-close files and connections reliably with Java `try (Resource r = ...)` blocks.',
        funnyEgTamil:
          '`finally`-la close() ezhudha marandhaalum, `try (...)` use panna Java automatic-ah close pannidum!',
        funnyEgGeneral:
          'Try-with-resources replaces noisy `finally { if (r != null) r.close(); }` boilerplate.',
      },
      miniQuizQuestion: {
        question: 'Which interface must a class implement to work inside Java try-with-resources?',
        options: ['Serializable', 'Comparable', 'AutoCloseable', 'Runnable'],
        correctAnswerIndex: 2,
      },
    },
    {
      id: 9528,
      language: 'java',
      chapter: 'Chapter: Modern Java & Collections',
      tier: 'Intermediate',
      title: 'Deque & PriorityQueue (Collections)',
      sticker: '📚',
      codeExample:
        'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<String> stack = new ArrayDeque<>();\n        stack.push("First");\n        stack.push("Second");\n        PriorityQueue<Integer> minHeap = new PriorityQueue<>(Arrays.asList(30, 10, 20));\n        System.out.println("Top stack: " + stack.pop() + " | Min heap: " + minHeap.poll());\n    }\n}',
      starterCode:
        'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // TODO: Use ArrayDeque for LIFO stack and PriorityQueue for min-heap\n        System.out.println("Ready");\n    }\n}',
      solutionCode:
        'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<String> stack = new ArrayDeque<>();\n        stack.push("First");\n        stack.push("Second");\n        PriorityQueue<Integer> minHeap = new PriorityQueue<>(Arrays.asList(30, 10, 20));\n        System.out.println("Top stack: " + stack.pop() + " | Min heap: " + minHeap.poll());\n    }\n}',
      hints: [
        'Prefer `Deque<T> stack = new ArrayDeque<>()` over legacy synchronized `Stack`.',
        '`PriorityQueue<Integer>` is a min-heap by default (`.poll()` returns smallest).',
        'Print `stack.pop()` and `minHeap.poll()`.',
      ],
      expectedOutput: 'Top stack: Second | Min heap: 10',
      gifKeyword: 'queue line',
      biteSized: {
        meaning:
          '`ArrayDeque` is Java’s fast, non-synchronized double-ended queue for both Stacks (LIFO) and Queues (FIFO), while `PriorityQueue` gives O(log N) min-heap ordering.',
        meaningGeneral:
          'Use `ArrayDeque` for Stacks/Queues and `PriorityQueue` for O(log N) priority ordering in Java.',
        funnyEgTamil:
          'Old `Stack` class-a vida `ArrayDeque` romba fast! Priority order venumna `PriorityQueue` use pannunga.',
        funnyEgGeneral:
          'Friends do not let friends use `java.util.Stack`—use `ArrayDeque` instead.',
      },
      miniQuizQuestion: {
        question: 'Which Java collection is recommended over legacy `java.util.Stack` for LIFO operations?',
        options: ['Vector', 'ArrayDeque', 'HashSet', 'TreeMap'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9529,
      language: 'java',
      chapter: 'Chapter: Modern Java & Collections',
      tier: 'Expert',
      title: 'Concurrency: ExecutorService & CompletableFuture',
      sticker: '⚡',
      codeExample:
        'import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        CompletableFuture<String> task = CompletableFuture.supplyAsync(() -> "Async")\n            .thenApply(s -> s + " Done!");\n        System.out.println(task.get());\n    }\n}',
      starterCode:
        'import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        // TODO: Chain CompletableFuture.supplyAsync(() -> "Async").thenApply(...)\n        System.out.println("Done");\n    }\n}',
      solutionCode:
        'import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        CompletableFuture<String> task = CompletableFuture.supplyAsync(() -> "Async")\n            .thenApply(s -> s + " Done!");\n        System.out.println(task.get());\n    }\n}',
      hints: [
        '`CompletableFuture.supplyAsync(...)` runs a supplier asynchronously.',
        'Chain `.thenApply(...)` to transform the async result.',
        'Call `.get()` (or `.join()`) to wait for and print the final value.',
      ],
      expectedOutput: 'Async Done!',
      gifKeyword: 'lightning fast',
      biteSized: {
        meaning:
          '`ExecutorService` manages reusable thread pools, and `CompletableFuture` lets you compose non-blocking async pipelines (`.thenApply()`, `.thenCombine()`, `.exceptionally()`).',
        meaningGeneral:
          'Compose asynchronous Java pipelines cleanly with `CompletableFuture` and thread pools.',
        funnyEgTamil:
          'Manual `new Thread()` create pannaama `CompletableFuture` use panna async tasks chain pannalam!',
        funnyEgGeneral:
          'Think of `CompletableFuture` as Java Promises—chain steps without thread-management headaches.',
      },
      miniQuizQuestion: {
        question: 'Which `CompletableFuture` method transforms a completed async result into a new value?',
        options: ['.thenApply()', '.sleep()', '.wait()', '.start()'],
        correctAnswerIndex: 0,
      },
    },
  ],
  sql: [
    {
      id: 9515,
      language: 'sql',
      chapter: 'Chapter: Constraints & Production SQL',
      tier: 'Intermediate',
      title: 'Table Constraints (UNIQUE, CHECK, DEFAULT, NOT NULL)',
      sticker: '🛡️',
      codeExample:
        "CREATE TABLE accounts (\n  id INTEGER PRIMARY KEY,\n  email TEXT NOT NULL UNIQUE,\n  balance REAL NOT NULL DEFAULT 0 CHECK (balance >= 0)\n);\nINSERT INTO accounts (id, email, balance) VALUES (1, 'dev@codelol.io', 250.0);\nSELECT email, balance FROM accounts;",
      starterCode:
        "CREATE TABLE accounts (\n  id INTEGER PRIMARY KEY,\n  email TEXT NOT NULL UNIQUE,\n  -- TODO: Add DEFAULT 0 and CHECK (balance >= 0) to balance\n  balance REAL\n);\nINSERT INTO accounts (id, email, balance) VALUES (1, 'dev@codelol.io', 250.0);\nSELECT email, balance FROM accounts;",
      solutionCode:
        "CREATE TABLE accounts (\n  id INTEGER PRIMARY KEY,\n  email TEXT NOT NULL UNIQUE,\n  balance REAL NOT NULL DEFAULT 0 CHECK (balance >= 0)\n);\nINSERT INTO accounts (id, email, balance) VALUES (1, 'dev@codelol.io', 250.0);\nSELECT email, balance FROM accounts;",
      hints: [
        'Use `NOT NULL UNIQUE` to ensure every account has a distinct email.',
        'Add `DEFAULT 0 CHECK (balance >= 0)` on the `balance` column.',
        'Select `email, balance FROM accounts;`.',
      ],
      expectedOutput: 'dev@codelol.io | 250',
      gifKeyword: 'vault lock',
      biteSized: {
        meaning:
          'Constraints (`NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT`) enforce data integrity directly inside the database engine so invalid or duplicate records can never be saved.',
        meaningGeneral:
          'Protect database integrity at the schema level with `NOT NULL`, `UNIQUE`, `CHECK`, and `DEFAULT`.',
        funnyEgTamil:
          'App code-la bug irundhaalum database-kulla negative balance or duplicate email pogama `CHECK` and `UNIQUE` guard pannum!',
        funnyEgGeneral:
          'Application validation is polite advice; database `CHECK` and `UNIQUE` constraints are the brick wall.',
      },
      miniQuizQuestion: {
        question: 'Which SQL constraint ensures a numeric column never stores a negative value?',
        options: ['UNIQUE', 'DEFAULT', 'CHECK (col >= 0)', 'PRIMARY KEY'],
        correctAnswerIndex: 2,
      },
    },
    {
      id: 9516,
      language: 'sql',
      chapter: 'Chapter: Constraints & Production SQL',
      tier: 'Expert',
      title: 'Upsert (INSERT ... ON CONFLICT DO UPDATE)',
      sticker: '🔁',
      codeExample:
        "CREATE TABLE settings (key TEXT PRIMARY KEY, val TEXT);\nINSERT INTO settings VALUES ('theme', 'light');\nINSERT INTO settings VALUES ('theme', 'dark') ON CONFLICT(key) DO UPDATE SET val = excluded.val;\nSELECT key, val FROM settings;",
      starterCode:
        "CREATE TABLE settings (key TEXT PRIMARY KEY, val TEXT);\nINSERT INTO settings VALUES ('theme', 'light');\n-- TODO: Update the existing 'theme' row to 'dark' using ON CONFLICT(key) DO UPDATE\nSELECT key, val FROM settings;",
      solutionCode:
        "CREATE TABLE settings (key TEXT PRIMARY KEY, val TEXT);\nINSERT INTO settings VALUES ('theme', 'light');\nINSERT INTO settings VALUES ('theme', 'dark') ON CONFLICT(key) DO UPDATE SET val = excluded.val;\nSELECT key, val FROM settings;",
      hints: [
        'An upsert inserts a row if its key is new, or updates it if the key already exists.',
        'Use `ON CONFLICT(key) DO UPDATE SET val = excluded.val`.',
        '`excluded.val` refers to the new value from the attempted INSERT.',
      ],
      expectedOutput: 'theme | dark',
      gifKeyword: 'sync refresh',
      biteSized: {
        meaning:
          'Upsert (`ON CONFLICT ... DO UPDATE`) atomically inserts a new row or updates the conflicting row in a single statement, preventing race conditions between separate SELECT + INSERT/UPDATE queries.',
        meaningGeneral:
          'Insert-or-update atomically in one query using `ON CONFLICT(key) DO UPDATE`.',
        funnyEgTamil:
          'Key already irundha update pannu, illana insert pannu—rendayum ore atomic query-la `ON CONFLICT` mudichidum!',
        funnyEgGeneral:
          'Why check if a row exists and risk a race condition when `ON CONFLICT DO UPDATE` handles both in one shot?',
      },
      miniQuizQuestion: {
        question: 'Inside `ON CONFLICT(key) DO UPDATE`, what pseudo-table holds the incoming row values?',
        options: ['incoming', 'excluded', 'new_row', 'updated'],
        correctAnswerIndex: 1,
      },
    },
    {
      id: 9524,
      language: 'sql',
      chapter: 'Chapter: Joining Multiple Tables',
      tier: 'Intermediate',
      title: 'Many-to-Many Junction Tables & Multi-Joins',
      sticker: '🕸️',
      codeExample:
        "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);\nCREATE TABLE enrollments (student_id INTEGER, course_id INTEGER, PRIMARY KEY (student_id, course_id));\nINSERT INTO students VALUES (1, 'Kavya');\nINSERT INTO courses VALUES (10, 'SQL Mastery');\nINSERT INTO enrollments VALUES (1, 10);\nSELECT s.name, c.title FROM enrollments e INNER JOIN students s ON e.student_id = s.id INNER JOIN courses c ON e.course_id = c.id;",
      starterCode:
        "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);\nCREATE TABLE enrollments (student_id INTEGER, course_id INTEGER, PRIMARY KEY (student_id, course_id));\nINSERT INTO students VALUES (1, 'Kavya');\nINSERT INTO courses VALUES (10, 'SQL Mastery');\nINSERT INTO enrollments VALUES (1, 10);\n-- TODO: Join enrollments with students and courses to select s.name, c.title",
      solutionCode:
        "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);\nCREATE TABLE enrollments (student_id INTEGER, course_id INTEGER, PRIMARY KEY (student_id, course_id));\nINSERT INTO students VALUES (1, 'Kavya');\nINSERT INTO courses VALUES (10, 'SQL Mastery');\nINSERT INTO enrollments VALUES (1, 10);\nSELECT s.name, c.title FROM enrollments e INNER JOIN students s ON e.student_id = s.id INNER JOIN courses c ON e.course_id = c.id;",
      hints: [
        'A many-to-many relationship uses a junction table (`enrollments`) holding both foreign keys.',
        'Start `FROM enrollments e` and `INNER JOIN students s ON e.student_id = s.id`.',
        'Chain `INNER JOIN courses c ON e.course_id = c.id` and select `s.name, c.title`.',
      ],
      expectedOutput: 'Kavya | SQL Mastery',
      gifKeyword: 'network graph',
      biteSized: {
        meaning:
          'Relational databases model many-to-many relationships (e.g., Students <-> Courses) using a junction table containing foreign keys to both tables with a composite primary key.',
        meaningGeneral:
          'Model and query many-to-many relationships cleanly with a junction table and chained `INNER JOIN`s.',
        funnyEgTamil:
          'Oru student pala courses padikkalam, oru course-la pala students irukkalam—adhu rendu table-ayum connect panra bridge dhaan junction table!',
        funnyEgGeneral:
          'Do not cram comma-separated IDs into one text column—build a clean junction table instead.',
      },
      miniQuizQuestion: {
        question: 'How should a many-to-many relationship between `users` and `roles` be modeled in SQL?',
        options: [
          'Store a comma-separated string of role IDs in users',
          'Create a junction table user_roles(user_id, role_id)',
          'Duplicate the user row for every role',
          'Use a CROSS JOIN without keys',
        ],
        correctAnswerIndex: 1,
      },
    },
  ],
  typescript: [],
  rust: [],
};

export function getMissingConceptLessons(lang: SupportedTutorialLanguage): Lesson[] {
  return MISSING_CONCEPT_LESSONS[lang] || [];
}
