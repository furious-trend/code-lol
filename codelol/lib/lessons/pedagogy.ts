import type { SupportedTutorialLanguage } from './unifiedTopics';

export interface SyntaxBlueprint {
  pattern: string;
  rule: string;
}

export interface CommonMistake {
  mistake: string;
  why: string;
  fix: string;
}

export interface WalkthroughStep {
  lineNumber: number;
  line: string;
  note: string;
}

export interface WorkedExample {
  title: string;
  explanation: string;
  code: string;
}

type ConceptCategory =
  | 'output'
  | 'variables'
  | 'operators'
  | 'conditionals'
  | 'loops'
  | 'functions'
  | 'collections'
  | 'memory'
  | 'oop'
  | 'errors'
  | 'async'
  | 'sql'
  | 'algorithms'
  | 'generics'
  | 'general';

export function classifyConcept(lang: SupportedTutorialLanguage, title: string): ConceptCategory {
  if (lang === 'sql') return 'sql';
  const t = title.toLowerCase();
  if (/(async|await|promise|event loop|thread|concurrency|channel|mutex|future|generator|yield)/.test(t)) return 'async';
  if (/(pointer|address|reference|malloc|calloc|realloc|free|struct|union|enum|bit-field|raii|destructor|move|borrow|ownership|lifetime|box|rc|refcell|unsafe)/.test(t)) return 'memory';
  if (/(generic|template|trait|interface|type alias|union|narrowing|guard|mapped|conditional|infer|utility type|record|sealed)/.test(t)) return 'generics';
  if (/(class|object|oop|constructor|inheritance|polymorphism|encapsulation|abstract|static|mixin|dunder)/.test(t)) return 'oop';
  if (/(sort|search|tree|graph|linked|stack|queue|heap|priority|memo|tabulation|dp|two pointer|sliding window|recursion|complexity|big o|hash)/.test(t)) return 'algorithms';
  if (/(exception|try|catch|except|finally|throw|raise|error|panic|result|option|optional|assert)/.test(t)) return 'errors';
  if (/(while|do-while|do\.\.\.while|for|loop|break|continue|comprehension|iterator)/.test(t)) return 'loops';
  if (/(if|else|switch|match|ternary|condition|guard)/.test(t)) return 'conditionals';
  if (/(function|method|overload|parameter|return|closure|lambda|scope|decorator|args|kwargs|callback)/.test(t)) return 'functions';
  if (/(array|list|tuple|set|dict|map|vector|slice|string|regex|json|matrix|2d|collection|stream)/.test(t)) return 'collections';
  if (/(operator|arithmetic|bitwise|precedence|math|increment|decrement|nullish|chaining)/.test(t)) return 'operators';
  if (/(variable|constant|define|final|type|cast|sizeof|limit|int|float|double|boolean|bool|shadow|keyword)/.test(t)) return 'variables';
  if (/(print|output|syntax|hello|comment|cout|println)/.test(t)) return 'output';
  return 'general';
}

export function buildSyntaxBlueprint(
  lang: SupportedTutorialLanguage,
  title: string,
  codeExample: string
): SyntaxBlueprint {
  const cat = classifyConcept(lang, title);

  if (lang === 'sql') {
    const t = title.toLowerCase();
    if (/join/.test(t)) {
      return {
        pattern: 'SELECT cols FROM table_a INNER|LEFT JOIN table_b ON table_a.key = table_b.key;',
        rule: 'Always qualify overlapping column names with table aliases and specify the join condition in ON.',
      };
    }
    if (/group by|having|aggregate|count|sum|avg/.test(t)) {
      return {
        pattern: 'SELECT group_col, AGG(col) FROM table WHERE row_filter GROUP BY group_col HAVING group_filter;',
        rule: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups afterward.',
      };
    }
    if (/window|row_number|rank|lag|lead|running/.test(t)) {
      return {
        pattern: 'FUNC() OVER (PARTITION BY group_col ORDER BY sort_col)',
        rule: 'Window functions compute values across related rows without collapsing the result set.',
      };
    }
    if (/insert|update|delete|create|alter|conflict/.test(t)) {
      return {
        pattern: 'CREATE TABLE ... / INSERT INTO ... / UPDATE tbl SET col = val WHERE cond;',
        rule: 'Never run UPDATE or DELETE without a WHERE clause unless you intentionally want to modify every row.',
      };
    }
    return {
      pattern: 'SELECT col1, col2 FROM table_name WHERE condition ORDER BY col1 LIMIT n;',
      rule: 'SQL executes FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.',
    };
  }

  const blueprints: Record<ConceptCategory, Partial<Record<SupportedTutorialLanguage, SyntaxBlueprint>>> = {
    output: {
      python: { pattern: 'print(value1, value2, sep=" ", end="\\n")', rule: 'Strings must be wrapped in single or double quotes; print() automatically adds a newline.' },
      javascript: { pattern: 'console.log(value1, value2);', rule: 'Use template literals (`Hello ${name}`) for clean inline interpolation.' },
      typescript: { pattern: 'console.log(value as string);', rule: 'TypeScript checks types at compile time and strips annotations before running JS.' },
      c: { pattern: 'printf("Format: %d %s\\n", intVar, strVar);', rule: 'Match every format specifier (%d, %f, %s) to the exact argument type.' },
      cpp: { pattern: 'std::cout << value << std::endl;', rule: 'Include <iostream> and chain values with <<.' },
      java: { pattern: 'System.out.println(value);', rule: 'Every Java program runs inside a class with public static void main(String[] args).' },
      rust: { pattern: 'println!("Value: {}", value);', rule: 'println! is a macro (note the !) that validates format placeholders at compile time.' },
      sql: { pattern: 'SELECT expression AS alias;', rule: 'Terminate statements with a semicolon.' },
    },
    variables: {
      python: { pattern: 'name = value  # dynamically typed reference', rule: 'Variables bind names to objects; use snake_case and avoid reserved keywords.' },
      javascript: { pattern: 'const fixed = 10; let mutable = 20;', rule: 'Prefer const by default; use let only when reassignment is required.' },
      typescript: { pattern: 'const name: Type = value;', rule: 'Let TypeScript infer obvious literals, and annotate function boundaries explicitly.' },
      c: { pattern: 'const type name = initial_value;', rule: 'Always initialize C variables before reading them to avoid garbage stack values.' },
      cpp: { pattern: 'const auto name = value;', rule: 'Prefer braced initialization or auto with const to prevent narrowing conversions.' },
      java: { pattern: 'final Type name = value;', rule: 'Primitive types store raw values; reference types store object references.' },
      rust: { pattern: 'let name: Type = value;  // or let mut name = value;', rule: 'Bindings are immutable by default; add mut only when mutation is needed.' },
      sql: { pattern: 'CAST(expr AS TYPE)', rule: 'SQLite uses dynamic typing with type affinity (INTEGER, TEXT, REAL).' },
    },
    operators: {
      python: { pattern: 'a + b, a // b (floor div), a ** b (power), a == b, a and b', rule: 'Use // for integer division and is only for None/identity checks.' },
      javascript: { pattern: 'a === b, a ?? fallback, obj?.prop, cond ? x : y', rule: 'Always prefer strict equality === over == to avoid silent type coercion.' },
      typescript: { pattern: 'val ?? defaultVal, obj?.nested?.field', rule: 'Nullish coalescing (??) only falls back on null/undefined, preserving 0 and "".' },
      c: { pattern: 'a / b, a % b, (cond ? x : y), a & b, a << n', rule: 'Integer / integer truncates toward zero; cast one operand to double for decimals.' },
      cpp: { pattern: 'static_cast<double>(a) / b', rule: 'Use C++ static_cast<T>() instead of C-style casts for compile-time safety.' },
      java: { pattern: 'a == b (primitives) vs str1.equals(str2) (objects)', rule: 'Never compare Java Strings with ==; always use .equals().' },
      rust: { pattern: '(a as f64) / (b as f64)', rule: 'Rust forbids implicit numeric conversions; use explicit `as` casting.' },
      sql: { pattern: 'COALESCE(col, default), col BETWEEN low AND high', rule: 'NULL comparisons require IS NULL / IS NOT NULL, never = NULL.' },
    },
    conditionals: {
      python: { pattern: 'if cond:\n    ...\nelif other:\n    ...\nelse:\n    ...', rule: '4-space indentation defines code blocks; colons (:) end every branch header.' },
      javascript: { pattern: 'if (cond) { ... } else if (other) { ... } else { ... }', rule: 'In switch statements, include break unless fallthrough is intentional.' },
      typescript: { pattern: 'if (typeof x === "string") { /* narrowed to string */ }', rule: 'TypeScript narrows union types automatically inside if/switch blocks.' },
      c: { pattern: 'if (cond) { ... } else { ... }', rule: '0 is false, any non-zero integer is true; never write = when you mean ==.' },
      cpp: { pattern: 'if (auto val = init(); val > 0) { ... }', rule: 'C++17+ allows scoped init-statements directly inside if().' },
      java: { pattern: 'if (cond) { ... } else { ... }', rule: 'Condition must strictly evaluate to boolean (integers are not booleans in Java).' },
      rust: { pattern: 'let x = if cond { a } else { b };', rule: 'if and match are expressions in Rust—all arms must return the same type.' },
      sql: { pattern: 'CASE WHEN cond THEN val1 ELSE val2 END', rule: 'CASE evaluates conditions top-to-bottom and returns the first match.' },
    },
    loops: {
      python: { pattern: 'for item in iterable:\n    if skip: continue\n    if stop: break', rule: 'Use enumerate(items) for index + value, and comprehensions for concise transforms.' },
      javascript: { pattern: 'for (const item of items) { ... }', rule: 'Use for...of for array/iterable values and for...in only for object keys.' },
      typescript: { pattern: 'for (const item of items) { /* item is strongly typed */ }', rule: 'Typed iterables preserve element types automatically inside loops.' },
      c: { pattern: 'for (int i = 0; i < n; i++) { ... }', rule: 'Guard array bounds strictly (0 <= i < n) to avoid undefined memory access.' },
      cpp: { pattern: 'for (const auto& item : container) { ... }', rule: 'Range-based for with const auto& avoids copying elements.' },
      java: { pattern: 'for (Type item : collection) { ... }', rule: 'Enhanced for-each is cleanest when you do not need to modify the index.' },
      rust: { pattern: 'for item in items.iter() { ... }  // or 0..n / 0..=n', rule: 'Use .iter() to borrow elements so the collection remains usable afterward.' },
      sql: { pattern: 'WITH RECURSIVE cte AS (base UNION ALL step) SELECT * FROM cte;', rule: 'Always include a termination condition in recursive CTEs.' },
    },
    functions: {
      python: { pattern: 'def name(param, *args, **kwargs):\n    return result', rule: 'Never use mutable defaults like def f(x=[]); default to None and initialize inside.' },
      javascript: { pattern: 'const fn = (param = defaultVal) => { return result; };', rule: 'Closures capture variables from their lexical scope even after outer functions return.' },
      typescript: { pattern: 'function fn<T>(arg: T, opt?: string): ReturnType { ... }', rule: 'Declare parameter and return types so callers get instant IDE & compiler checks.' },
      c: { pattern: 'return_type name(type param1, type param2); // prototype + definition', rule: 'Declare prototypes before main() or in header files.' },
      cpp: { pattern: 'template <typename T> T fn(const T& x) { return x; }', rule: 'Pass large objects by const reference (const T&) to avoid expensive copies.' },
      java: { pattern: 'public static ReturnType methodName(ParamType arg) { return val; }', rule: 'Every method lives inside a class and declares its exact return type or void.' },
      rust: { pattern: 'fn name(param: &Type) -> ReturnType { expression }', rule: 'The final expression without a semicolon is automatically returned.' },
      sql: { pattern: 'SELECT FUNC(col) FROM table;', rule: 'Scalar functions transform each row; aggregate functions summarize groups.' },
    },
    collections: {
      python: { pattern: '[expr for x in items if cond]  # list | {k: v} dict | {a, b} set', rule: 'Use dict/set for O(1) lookups instead of scanning lists repeatedly.' },
      javascript: { pattern: 'items.filter(x => cond).map(x => transform)', rule: 'map/filter return new arrays without mutating the original array.' },
      typescript: { pattern: 'const list: readonly Item[] = [...items];', rule: 'Use ReadonlyArray<T> or readonly T[] to prevent accidental mutations.' },
      c: { pattern: 'char str[32] = "text";  // null-terminated with \\0', rule: 'C strings require +1 byte for the trailing null terminator \\0.' },
      cpp: { pattern: 'std::vector<int> v = {1, 2, 3}; std::unordered_map<string, int> m;', rule: 'Prefer std::vector and std::string over raw C arrays and char*.' },
      java: { pattern: 'List<T> list = new ArrayList<>(); Map<K, V> map = new HashMap<>();', rule: 'Program to the interface (List, Map, Set) rather than the concrete implementation.' },
      rust: { pattern: 'let mut v: Vec<i32> = vec![1, 2, 3];  // or HashMap::new()', rule: 'Use .get(idx) for safe bounds-checked Option<&T> access without panicking.' },
      sql: { pattern: 'GROUP BY / STRING_AGG / JSON', rule: 'Normalize repeating groups into related tables joined by foreign keys.' },
    },
    memory: {
      python: { pattern: 'with open("file.txt") as f: data = f.read()', rule: 'Python manages memory with reference counting + GC; `with` guarantees cleanup.' },
      javascript: { pattern: 'const copy = { ...original };', rule: 'Spread ({...obj}) makes a shallow copy; nested objects still share references.' },
      typescript: { pattern: 'Readonly<T> / const obj = { ... } as const;', rule: 'Compile-time immutability catches unintended mutations early.' },
      c: { pattern: 'int *p = malloc(n * sizeof(int)); ... free(p); p = NULL;', rule: 'Every malloc/calloc must have a matching free(), and check for NULL first.' },
      cpp: { pattern: 'auto ptr = std::make_unique<Type>(args);', rule: 'Use RAII smart pointers (unique_ptr/shared_ptr) instead of raw new/delete.' },
      java: { pattern: 'try (var res = new Resource()) { ... }', rule: 'Try-with-resources closes AutoCloseable resources automatically even on exceptions.' },
      rust: { pattern: 'fn borrow(s: &str) { ... }  // vs mut borrow: &mut String', rule: 'At any time: either one mutable reference OR any number of immutable references.' },
      sql: { pattern: 'BEGIN; ... COMMIT; / ROLLBACK;', rule: 'Wrap multi-step writes in a transaction for all-or-nothing atomicity.' },
    },
    oop: {
      python: { pattern: 'class Child(Parent):\n    def __init__(self, x): super().__init__(x)', rule: 'Every instance method takes `self` as its first parameter.' },
      javascript: { pattern: 'class Child extends Parent { constructor(x) { super(x); } }', rule: 'Call super() in derived constructors before accessing `this`.' },
      typescript: { pattern: 'class Service implements Contract { constructor(private readonly id: string) {} }', rule: 'Parameter properties (`private readonly`) declare and assign fields in one step.' },
      c: { pattern: 'typedef struct { int x; int y; } Point;', rule: 'Group related fields in structs and pass struct pointers (`p->x`) to helper functions.' },
      cpp: { pattern: 'class Derived : public Base { void act() override; };', rule: 'Mark polymorphic base methods `virtual` and derived overrides `override`.' },
      java: { pattern: 'public class Impl extends Base implements Contract { @Override ... }', rule: 'Keep fields `private` and expose validated behavior through methods.' },
      rust: { pattern: 'struct User { name: String }\nimpl Summary for User { fn summarize(&self) -> String { ... } }', rule: 'Rust composes behavior via structs + traits rather than class inheritance.' },
      sql: { pattern: 'CREATE VIEW v AS SELECT ...;', rule: 'Encapsulate reusable joins and projections in views or CTEs.' },
    },
    errors: {
      python: { pattern: 'try:\n    ...\nexcept ValueError as e:\n    ...\nfinally:\n    ...', rule: 'Catch specific exceptions rather than bare `except:` so bugs are not hidden.' },
      javascript: { pattern: 'try { ... } catch (err) { console.error(err); } finally { ... }', rule: 'Always check `err instanceof Error` before reading `err.message`.' },
      typescript: { pattern: 'try { ... } catch (err: unknown) { if (err instanceof Error) ... }', rule: 'Caught errors in strict TypeScript are `unknown`, requiring narrowing before use.' },
      c: { pattern: 'if (ptr == NULL) { perror("error"); return 1; }', rule: 'Check return codes and NULL pointers immediately after every system/alloc call.' },
      cpp: { pattern: 'try { ... } catch (const std::exception& e) { ... }', rule: 'Catch exceptions by `const` reference to avoid object slicing.' },
      java: { pattern: 'try { ... } catch (SpecificException e) { ... } finally { ... }', rule: 'Order catch blocks from most specific exception subclass to most general.' },
      rust: { pattern: 'fn parse() -> Result<i32, ParseIntError> { let n = s.parse()?; Ok(n) }', rule: 'Use Result<T, E> + `?` for recoverable errors; reserve `panic!` for unrecoverable bugs.' },
      sql: { pattern: 'ON CONFLICT(col) DO UPDATE SET ...', rule: 'Use constraints and transactions to keep data valid on failures.' },
    },
    async: {
      python: { pattern: 'def gen(): yield value  # or async def fetch(): await ...', rule: 'Generators yield lazily one item at a time without loading everything in RAM.' },
      javascript: { pattern: 'async function load() { try { const res = await task(); } catch (e) {} }', rule: 'Microtasks (Promises) drain before the next macrotask (setTimeout).' },
      typescript: { pattern: 'async function getData(): Promise<User> { return await fetchUser(); }', rule: 'An async function always wraps its return value in Promise<T>.' },
      c: { pattern: '// Non-blocking state machines or POSIX threads', rule: 'Synchronize shared memory carefully to avoid data races.' },
      cpp: { pattern: 'std::thread t(fn); t.join();', rule: 'Always join() or detach() threads before std::thread goes out of scope.' },
      java: { pattern: 'Thread t = new Thread(() -> { ... }); t.start(); t.join();', rule: 'Protect shared mutable state with synchronization or concurrent collections.' },
      rust: { pattern: 'let handle = std::thread::spawn(move || { ... }); handle.join().unwrap();', rule: 'Rust Send/Sync traits prevent data races at compile time.' },
      sql: { pattern: 'BEGIN TRANSACTION; ... COMMIT;', rule: 'Transactions isolate concurrent writes safely.' },
    },
    algorithms: {
      python: { pattern: 'low, high = 0, len(arr) - 1\nwhile low <= high: mid = (low + high) // 2', rule: 'Always identify base cases, invariants, and time/space complexity (Big O).' },
      javascript: { pattern: 'const seen = new Map(); // O(1) lookup for O(N) total time', rule: 'Trading O(N) space for a hash map often turns O(N^2) loops into O(N).' },
      typescript: { pattern: 'function binarySearch<T>(arr: readonly T[], target: T): number', rule: 'Write generic algorithms once and verify edge cases (empty, 1 element, duplicates).' },
      c: { pattern: 'qsort(arr, n, sizeof(int), cmp);', rule: 'Avoid integer overflow in midpoint calculation: use `low + (high - low) / 2`.' },
      cpp: { pattern: 'std::sort(v.begin(), v.end()); std::binary_search(v.begin(), v.end(), x);', rule: 'Prefer standard STL algorithms over hand-rolled loops when available.' },
      java: { pattern: 'Arrays.sort(arr); // or PriorityQueue<Integer> pq = new PriorityQueue<>();', rule: 'Use Deque (ArrayDeque) instead of legacy Stack for LIFO/FIFO operations.' },
      rust: { pattern: 'arr.sort(); arr.binary_search(&target)', rule: 'Iterators and slice methods compile down to zero-cost machine loops.' },
      sql: { pattern: 'CREATE INDEX idx_name ON table(col);', rule: 'Indexes turn O(N) full table scans into O(log N) B-Tree lookups.' },
    },
    generics: {
      python: { pattern: 'from typing import TypeVar, Generic\nT = TypeVar("T")', rule: 'Type hints document contracts clearly for readers and static checkers.' },
      javascript: { pattern: '// Duck typing: if it walks like a duck and quacks()', rule: 'Validate runtime shapes explicitly at system boundaries.' },
      typescript: { pattern: 'type Box<T extends object> = { value: T };', rule: 'Use `extends` constraints to restrict generics to types with required properties.' },
      c: { pattern: 'void* generic_ptr; // type-erased pointer with sizeof(elem)', rule: 'Track element byte size explicitly when writing generic C utilities.' },
      cpp: { pattern: 'template <typename T> class Box { T value; };', rule: 'Templates instantiate specialized machine code for each concrete type at compile time.' },
      java: { pattern: 'public class Box<T extends Comparable<T>> { ... }', rule: 'Generics enforce compile-time type safety without manual casts.' },
      rust: { pattern: 'fn largest<T: PartialOrd>(list: &[T]) -> &T', rule: 'Trait bounds guarantee at compile time that T supports the required operations.' },
      sql: { pattern: 'CREATE TABLE ... CHECK(...) UNIQUE(...)', rule: 'Constraints enforce data invariants at the database engine level.' },
    },
    sql: {
      sql: { pattern: 'SELECT col FROM tbl WHERE cond;', rule: 'SQL executes FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.' },
    },
    general: {
      python: { pattern: codeExample.split('\n')[0] || 'print("Hello")', rule: 'Keep functions small, readable, and tested with edge cases.' },
      javascript: { pattern: codeExample.split('\n')[0] || 'console.log("Hello");', rule: 'Prefer pure functions and immutable updates where practical.' },
      typescript: { pattern: codeExample.split('\n')[0] || 'const x: string = "Hello";', rule: 'Eliminate `any` where possible so the compiler catches bugs early.' },
      c: { pattern: codeExample.split('\n')[0] || '#include <stdio.h>', rule: 'Check bounds, return values, and memory ownership on every line.' },
      cpp: { pattern: codeExample.split('\n')[0] || '#include <iostream>', rule: 'Favor RAII, const-correctness, and standard library containers.' },
      java: { pattern: codeExample.split('\n')[0] || 'public class Main {}', rule: 'Design clear class boundaries with explicit types and null checks.' },
      rust: { pattern: codeExample.split('\n')[0] || 'fn main() {}', rule: 'Listen to compiler diagnostics—Rust errors tell you how to fix ownership.' },
      sql: { pattern: codeExample.split('\n')[0] || 'SELECT 1;', rule: 'Keep queries readable with uppercase keywords and clear aliases.' },
    },
  };

  return blueprints[cat]?.[lang] || blueprints.general[lang] || { pattern: codeExample.split('\n')[0] || '', rule: 'Practice with the examples below.' };
}

export function enrichConceptExplanation(
  lang: SupportedTutorialLanguage,
  langLabel: string,
  title: string,
  primary: string
): string {
  const clean = primary.trim();
  if (clean.length >= 110) return clean;
  const blueprint = buildSyntaxBlueprint(lang, title, '');
  const cat = classifyConcept(lang, title);
  const roleMap: Record<ConceptCategory, string> = {
    output: 'It lets your program communicate results, debug values, and verify behavior immediately.',
    variables: 'Variables store named values in memory so you can read, update, and reuse data across your program.',
    operators: 'Operators combine and compare values to compute results and drive program decisions.',
    conditionals: 'Conditionals inspect boolean expressions so your code can choose different paths at runtime.',
    loops: 'Loops repeat a block of logic cleanly over collections or ranges without duplicating code.',
    functions: 'Functions package reusable logic with clear inputs and return values so programs stay modular.',
    collections: 'Collections organize multiple values together so you can iterate, filter, and look up data efficiently.',
    memory: 'Understanding references and memory ownership prevents accidental mutations, leaks, and crashes.',
    oop: 'Object-oriented patterns group state and behavior into clean, reusable blueprints.',
    errors: 'Structured error handling catches invalid states gracefully instead of letting the program crash.',
    async: 'Asynchronous execution lets your code wait on slow work without blocking other tasks.',
    sql: 'SQL queries declare the exact rows, joins, and aggregations you want from relational tables.',
    algorithms: 'Algorithms pair smart data access with step-by-step invariants to solve problems quickly.',
    generics: 'Type parameters and contracts catch mismatches at compile time while keeping code reusable.',
    general: `Mastering "${title}" helps you write cleaner, more reliable ${langLabel} code.`,
  };
  return clean
    ? `${clean} ${roleMap[cat]} (${blueprint.rule})`
    : `${title} in ${langLabel}: ${roleMap[cat]} (${blueprint.rule})`;
}

export function buildDeepConceptExplanation(params: {
  lang: SupportedTutorialLanguage;
  langLabel: string;
  title: string;
  primary: string;
  extraNotes?: string[];
  expectedOutput?: string;
}): { en: string; ta: string; tanglish: string } {
  const { lang, langLabel, title, primary, extraNotes = [], expectedOutput } = params;
  const cat = classifyConcept(lang, title);

  const categoryInsights: Record<ConceptCategory, { en: string; ta: string; tanglish: string }> = {
    output: {
      en: `Under the hood, output statements write bytes to Standard Output (stdout), which the terminal or test runner captures line by line. Understanding exact formatting, quotes, and newline behavior prevents subtle mismatch bugs in automated tests.`,
      ta: `உள்ளே என்ன நடக்கிறது: Output கட்டளைகள் உங்கள் தகவலை Standard Output (stdout)-க்கு அனுப்புகின்றன. Quotes, இடைவெளி (spacing), மற்றும் newline (\n) சரியாக இருந்தால் மட்டுமே test cases exact-ஆக pass ஆகும்.`,
      tanglish: `Ulla enna nadakkudhu: Output statements data-va Standard Output (stdout)-ku anuppum. Quotes, spacing, and newline (\n) exact-ah irundha dhaan automated test cases pass aagum.`,
    },
    variables: {
      en: `At runtime, variables map human-readable names to memory slots or object references. Choosing the right mutability (const/final/immutable vs mutable) and exact data type prevents accidental overwrites, precision loss, and silent bugs.`,
      ta: `உள்ளே என்ன நடக்கிறது: Variables கணினியின் memory-ல் மதிப்புகளைச் சேமிக்கும் பெயரிடப்பட்ட இடங்கள். சரியான data type மற்றும் immutability (மாற்ற முடியாத நிலை) பயன்படுத்தினால் எதிர்பாராத பிழைகளைத் தவிர்க்கலாம்.`,
      tanglish: `Ulla enna nadakkudhu: Variables memory-la values-a store panra named slots. Correct data type-um immutability-um (const/let mut/final) use panna unexpected bugs varadhu.`,
    },
    operators: {
      en: `Operators follow strict precedence and associativity rules before expressions collapse into a single value. Paying attention to integer vs floating-point division, short-circuiting logical operators (&& / ||), and strict equality avoids classic logic bugs.`,
      ta: `உள்ளே என்ன நடக்கிறது: Operators குறிப்பிட்ட முன்னுரிமை (precedence) வரிசையில் கணக்கிடப்படுகின்றன. Integer division, short-circuit logic (&& / ||), மற்றும் strict equality (=== / .equals) ஆகியவற்றைச் சரியாகப் பயன்படுத்துவது அவசியம்.`,
      tanglish: `Ulla enna nadakkudhu: Operators oru strict precedence order-la execute aagum. Integer vs float division, short-circuiting, and strict equality gavanama use pannanum.`,
    },
    conditionals: {
      en: `Control flow branches evaluate boolean conditions top-to-bottom and execute only the first matching path. Ordering conditions from most specific to most general—and using early returns—keeps nested logic flat and readable.`,
      ta: `உள்ளே என்ன நடக்கிறது: Conditionals மேலிருந்து கீழாகச் சோதித்து, முதலில் பொருந்தும் பாதையை மட்டுமே இயக்கும். மிகவும் குறிப்பிட்ட நிபந்தனையை முதலில் எழுதினால் தவறான branch run ஆவதைத் தடுக்கலாம்.`,
      tanglish: `Ulla enna nadakkudhu: Conditionals top-to-bottom check panni first match aagura path-a mattum run pannum. Specific condition-a first-la ezhudhuna logic clean-ah irukkum.`,
    },
    loops: {
      en: `Every loop needs three guarantees: valid initialization, an accurate continuation condition, and a state update that moves toward termination. Use break to exit early once a target is found, and continue to skip invalid items cleanly.`,
      ta: `உள்ளே என்ன நடக்கிறது: ஒவ்வொரு loop-க்கும் ஆரம்ப மதிப்பு, முடியும் நிபந்தனை, மற்றும் மாற்றம் (step) மிக முக்கியம். இலக்கு கிடைத்தவுடன் break செய்யவும், தேவையற்றதைத் தவிர்க்க continue பயன்படுத்தவும்.`,
      tanglish: `Ulla enna nadakkudhu: Ovvoru loop-kum start, stop condition, and step update correct-ah irukkanum—illaina infinite loop aagidum. Target kidaicha udane break pannunga.`,
    },
    functions: {
      en: `Functions encapsulate reusable behavior behind clear inputs (parameters) and outputs (return values). Pure functions that avoid hidden global mutations are dramatically easier to test, compose, and debug.`,
      ta: `உள்ளே என்ன நடக்கிறது: Functions பெரிய வேலையைச் சிறிய மறுபயன்பாட்டுத் துண்டுகளாகப் பிரிக்கின்றன. உள்ளீடு (parameters) பெற்று வெளியீடு (return) தரும் சுத்தமான functions எழுதினால் debug செய்வது எளிது.`,
      tanglish: `Ulla enna nadakkudhu: Functions code-a chinna reusable blocks-ah pirikkum. Clear inputs vaangi return value kudukkura pure functions ezhudhuna test pannavum debug pannavum romba easy.`,
    },
    collections: {
      en: `Picking the right collection determines both code clarity and performance: contiguous arrays/lists give O(1) index access, while hash-based maps and sets give O(1) average lookup and deduplication.`,
      ta: `உள்ளே என்ன நடக்கிறது: சரியான collection தேர்வு செய்வது வேகத்தை நிர்ணயிக்கும்: Array/List வரிசைப் பயன்பாட்டிற்கும், Map/Dictionary/Set உடனடித் தேடலுக்கும் (O(1) lookup) சிறந்தவை.`,
      tanglish: `Ulla enna nadakkudhu: Correct collection choose panradhu speed-a decide pannum: Array/List index access-ku best, Map/Dict/Set instant O(1) lookup and duplicates remove panna best.`,
    },
    memory: {
      en: `Understanding stack vs heap allocation, ownership, and resource lifetimes explains why references mutate shared data and why cleanup (free, RAII, try-with-resources, or Rust's borrow checker) prevents leaks and crashes.`,
      ta: `உள்ளே என்ன நடக்கிறது: Stack மற்றும் Heap memory எவ்வாறு செயல்படுகிறது என்பதைப் புரிந்துகொண்டால் memory leaks, dangling pointers, மற்றும் தேவையற்ற data நகல்களைத் (copies) தவிர்க்கலாம்.`,
      tanglish: `Ulla enna nadakkudhu: Stack vs Heap memory eppadi work aagudhu nu purinjikitta memory leaks, dangling pointers, and accidental mutations-a easy-ah avoid pannalam.`,
    },
    oop: {
      en: `Object-Oriented design bundles state with the methods that protect its invariants. Prefer composition and interfaces/traits over deep inheritance hierarchies so components stay loosely coupled and easy to swap.`,
      ta: `உள்ளே என்ன நடக்கிறது: OOP data-வையும் அதற்கான செயல்பாடுகளையும் (methods) ஒன்றாகப் பாதுகாப்பாக இணைக்கிறது. ஆழமான inheritance-ஐ விட interfaces மற்றும் composition பயன்படுத்துவது நல்ல வடிவமைப்பு.`,
      tanglish: `Ulla enna nadakkudhu: OOP data-vum adha handle panra methods-um oru class/struct-kulla safe-ah vechikkum. Deep inheritance-a vida interfaces and composition romba flexible.`,
    },
    errors: {
      en: `Robust programs fail loudly and safely instead of silently corrupting data. Catch or propagate specific error types at boundaries, preserve context in messages, and always release acquired resources in cleanup blocks.`,
      ta: `உள்ளே என்ன நடக்கிறது: நல்ல program பிழை வந்தால் crash ஆகாமல், சரியான error-ஐப் பிடித்து பயனுள்ள தகவலைக் காட்டும். குறிப்பிட்ட error வகைகளை மட்டும் கையாள்வது பாதுகாப்பானது.`,
      tanglish: `Ulla enna nadakkudhu: Strong programs error vandha crash aagama safe-ah handle pannum. Specific errors-a catch panni clear message kaattunga, resources-a close pannunga.`,
    },
    async: {
      en: `Asynchronous and concurrent patterns keep applications responsive while waiting on I/O or splitting CPU work. Always handle rejections/errors inside async flows and synchronize shared state to prevent race conditions.`,
      ta: `உள்ளே என்ன நடக்கிறது: Async மற்றும் concurrency வேலைகள் காத்திருக்கும் நேரத்தை வீணாக்காமல் மற்ற வேலைகளை இயக்க உதவுகின்றன. Async-ல் error handling மற்றும் thread safety மிக முக்கியம்.`,
      tanglish: `Ulla enna nadakkudhu: Async & concurrency wait panra time-a waste pannaama matha tasks-a run panna help pannum. Always async errors-a handle panni race conditions avoid pannunga.`,
    },
    sql: {
      en: `SQL is declarative: you describe *what* rows you want, and the query planner decides *how* to fetch them using scans, indexes, and join strategies. Knowing the logical execution order (FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT) makes complex queries effortless.`,
      ta: `உள்ளே என்ன நடக்கிறது: SQL என்பது "எப்படி" என்பதற்குப் பதிலாக "என்ன data வேண்டும்" என்று கேட்கும் மொழி. Query இயங்கும் வரிசை (FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY) தெரிந்தால் எந்தக் கேள்வியையும் எளிதாக எழுதலாம்.`,
      tanglish: `Ulla enna nadakkudhu: SQL-la "eppadi fetch pannanum" nu sollama "enna data venum" nu solluvom. Logical execution order (FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY) therinja complex queries romba easy.`,
    },
    algorithms: {
      en: `Algorithms turn brute-force O(N^2) loops into scalable O(N log N) or O(N) solutions using invariants like sorted halves (Binary Search), sliding windows, hash lookups, or overlapping subproblems (DP).`,
      ta: `உள்ளே என்ன நடக்கிறது: Algorithms மெதுவான code-ஐ வேகமாக மாற்றும் வழிகள். Binary Search, Hash Map, Sliding Window, மற்றும் DP போன்ற நுட்பங்கள் பெரிய data-வையும் நொடியில் தீர்க்க உதவுகின்றன.`,
      tanglish: `Ulla enna nadakkudhu: Algorithms slow-ana brute-force code-a super fast O(N) / O(log N) solutions-ah maathum. Edge cases (empty input, duplicates) eppovum test pannunga.`,
    },
    generics: {
      en: `Type parameterization and constraints let you write one reusable implementation that works across many types while keeping full compile-time safety—catching mismatches before the program ever runs.`,
      ta: `உள்ளே என்ன நடக்கிறது: Generics மற்றும் Type Constraints ஒரே code-ஐப் பல data types-க்கு பாதுகாப்பாகப் பயன்படுத்த உதவுகின்றன. Program run ஆகும் முன்பே type பிழைகள் பிடிக்கப்படுகின்றன.`,
      tanglish: `Ulla enna nadakkudhu: Generics & constraints orey code-a pala data types-ku type-safe-ah reuse panna udhavum. Run aaguradhukku munnadiye compiler bugs-a pidichidum.`,
    },
    general: {
      en: `Mastering "${title}" in ${langLabel} builds the foundation for writing clean, maintainable code in real projects and technical interviews.`,
      ta: `${langLabel}-ல் "${title}" கருத்தைத் தெளிவாகப் புரிந்துகொள்வது பெரிய projects மற்றும் interview கேள்விகளை எளிதாகத் தீர்க்க உதவும்.`,
      tanglish: `${langLabel}-la "${title}" concept-a clear-ah purinjikitta real projects and interview problems-a easy-ah solve pannalam.`,
    },
  };

  const extraFiltered = extraNotes
    .map((n) => n.trim())
    .filter((n) => n.length > 0 && n !== primary.trim());

  const outputContext = expectedOutput
    ? ` When executed with the default example, this produces "${expectedOutput.split('\n')[0].trim()}".`
    : '';

  const en = [
    ...extraFiltered,
    `${categoryInsights[cat].en}${outputContext}`,
  ].join('\n\n');

  const ta = `${categoryInsights[cat].ta}\n\nநடைமுறை குறிப்பு: கீழே உள்ள Worked Examples-ஐப் படித்துவிட்டு, Interactive Compiler-ல் starter code-ஐ நீங்களே முடித்து run செய்து பாருங்கள்.`;
  const tanglish = `${categoryInsights[cat].tanglish}\n\nPractical Tip: Keezha irukkura Worked Examples-a paathutu, Interactive Compiler-la starter code-a neengale complete panni run panni paarunga.`;

  return { en, ta, tanglish };
}

export function buildCommonMistakes(
  lang: SupportedTutorialLanguage,
  title: string
): CommonMistake[] {
  const cat = classifyConcept(lang, title);

  if (lang === 'sql') {
    return [
      {
        mistake: 'Using `= NULL` instead of `IS NULL` in a WHERE clause',
        why: 'In SQL three-valued logic, `NULL = NULL` evaluates to UNKNOWN (falsy), so no rows match.',
        fix: 'Always write `WHERE column IS NULL` or `WHERE column IS NOT NULL`.',
      },
      {
        mistake: 'Filtering aggregated results inside WHERE instead of HAVING',
        why: 'WHERE runs before GROUP BY, so aggregate functions like COUNT() or SUM() do not exist yet.',
        fix: 'Put row filters in WHERE and aggregate conditions (`HAVING COUNT(*) > 1`) in HAVING.',
      },
    ];
  }

  const byCategory: Partial<Record<ConceptCategory, CommonMistake[]>> = {
    variables: [
      {
        mistake: 'Using uninitialized variables or shadowing outer names accidentally',
        why: 'Reading uninitialized memory in C/C++ causes undefined behavior; shadowing hides outer values silently.',
        fix: 'Initialize every variable at declaration and choose distinct, descriptive names.',
      },
      {
        mistake: 'Using reserved language keywords as variable names',
        why: 'Keywords are parsed as language grammar tokens, causing immediate syntax errors.',
        fix: 'Pick domain-specific names (e.g., `userClass` instead of `class`, `totalSum` instead of `sum`).',
      },
    ],
    operators: [
      {
        mistake: 'Confusing assignment (`=`) with equality comparison (`==` / `===`)',
        why: 'Writing `if (x = 5)` assigns 5 instead of checking if x equals 5.',
        fix: 'Use `===` in JS/TS, `==` in Python/C/C++/Rust, and `.equals()` for objects in Java.',
      },
      {
        mistake: 'Expecting decimal results from integer-only division',
        why: 'In C, C++, Java, and Rust, `5 / 2` evaluates to `2` (integer truncation).',
        fix: 'Make at least one operand floating-point (`5.0 / 2` or `(double)a / b`).',
      },
    ],
    loops: [
      {
        mistake: 'Off-by-one errors (`<= length` instead of `< length`)',
        why: 'Zero-indexed arrays end at `length - 1`; reading index `length` goes out of bounds.',
        fix: 'Loop with `i < arr.length` (or `0..arr.len()` in Rust) and check empty-array cases.',
      },
      {
        mistake: 'Forgetting to update the loop counter inside a `while` loop',
        why: 'If the condition variable never changes, the loop runs forever and triggers a timeout.',
        fix: 'Ensure every branch (especially before `continue`) advances the loop state.',
      },
    ],
    functions: [
      {
        mistake: 'Printing inside a function instead of returning a value',
        why: 'Test suites and callers expect a `return` value; `console.log`/`print` returns `undefined`/`None`.',
        fix: 'Compute and `return` the result from the function, then print at the call site.',
      },
      {
        mistake: 'Mutating input arrays/objects unexpectedly (or mutable default args in Python)',
        why: 'Shared references mean mutations leak across calls and break subsequent test cases.',
        fix: 'Copy collections when needed or use `None` as the default parameter in Python.',
      },
    ],
    memory: [
      {
        mistake: 'Using memory after freeing it (dangling pointer) or forgetting `free()`',
        why: 'Leaked allocations exhaust memory; use-after-free causes unpredictable crashes.',
        fix: 'Set freed C pointers to `NULL`, or prefer RAII smart pointers in C++ and ownership in Rust.',
      },
      {
        mistake: 'Mutating a value in Rust without `let mut` or violating borrow rules',
        why: 'Rust forbids simultaneous mutable and immutable borrows to prevent data races.',
        fix: 'Keep mutable borrows scoped tightly and finish reading before mutating.',
      },
    ],
    errors: [
      {
        mistake: 'Swallowing errors with an empty `catch` / `except` block',
        why: 'Silent catches mask real bugs and make debugging nearly impossible.',
        fix: 'Log or rethrow unexpected errors, and handle only the specific error types you expect.',
      },
    ],
  };

  if (byCategory[cat]) return byCategory[cat]!;

  const langDefault: Record<SupportedTutorialLanguage, CommonMistake[]> = {
    python: [
      {
        mistake: 'Mixing tabs and spaces in indentation',
        why: 'Python relies on consistent whitespace to define blocks and throws `IndentationError`.',
        fix: 'Use 4 spaces consistently for every nested block.',
      },
      {
        mistake: 'Shadowing built-in names like `list`, `dict`, or `str`',
        why: 'Assigning `list = [1, 2]` breaks later calls to `list(...)`.',
        fix: 'Use descriptive names like `items`, `counts`, or `text`.',
      },
    ],
    javascript: [
      {
        mistake: 'Using `==` instead of `===`',
        why: '`==` coerces types silently (`"5" == 5` is true, `"" == 0` is true).',
        fix: 'Always use strict equality `===` and `!==`.',
      },
      {
        mistake: 'Forgetting `await` on an async function call',
        why: 'Without `await`, you get a pending `Promise` object instead of the resolved data.',
        fix: 'Mark the enclosing function `async` and `await` the Promise inside `try/catch`.',
      },
    ],
    typescript: [
      {
        mistake: 'Falling back to `any` to silence compiler errors',
        why: '`any` disables type checking everywhere it spreads.',
        fix: 'Use `unknown` with type narrowing (`typeof`, `instanceof`, or type guards) instead.',
      },
      {
        mistake: 'Assuming `JSON.parse()` returns a typed object automatically',
        why: 'Runtime JSON can have any shape; TypeScript types vanish at runtime.',
        fix: 'Validate parsed data at runtime before narrowing to your interface.',
      },
    ],
    c: [
      {
        mistake: 'Forgetting the null terminator `\\0` when sizing char arrays',
        why: 'String functions like `printf("%s")` and `strlen` read past memory until they hit `\\0`.',
        fix: 'Allocate `length + 1` bytes for every C string.',
      },
      {
        mistake: 'Missing semicolon `;` or format specifier mismatch in `printf`/`scanf`',
        why: 'C requires `;` after statements and exact `%d`/`%f`/`%s` matching.',
        fix: 'Check compiler warnings and match every `%` placeholder to its argument.',
      },
    ],
    cpp: [
      {
        mistake: 'Passing large `std::vector` or `std::string` by value',
        why: 'Pass-by-value copies the entire container on every call.',
        fix: 'Pass read-only inputs by `const auto&` or `const std::string&`.',
      },
      {
        mistake: 'Forgetting `std::` prefix or `#include` headers',
        why: 'Standard types like `vector`, `string`, and `cout` live in the `std` namespace.',
        fix: 'Include the exact header (`<vector>`, `<iostream>`) and qualify `std::`.',
      },
    ],
    java: [
      {
        mistake: 'Comparing Strings with `==` instead of `.equals()`',
        why: '`==` checks object reference identity in memory, not text content.',
        fix: 'Always compare Strings with `Objects.equals(a, b)` or `a.equals(b)`.',
      },
      {
        mistake: 'Mismatched class name or missing `main` signature',
        why: 'The JVM entrypoint requires `public static void main(String[] args)`.',
        fix: 'Keep the public class name aligned with the file name (`Main.java`).',
      },
    ],
    rust: [
      {
        mistake: 'Forgetting `mut` when reassigning or pushing to a collection',
        why: 'All Rust bindings are immutable by default for safety.',
        fix: 'Declare `let mut name = ...` when the value needs to change.',
      },
      {
        mistake: 'Moving a `String` or `Vec` into a function and trying to use it afterward',
        why: 'Passing by value transfers ownership.',
        fix: 'Borrow with `&` (`&str` / `&[T]`) unless the function truly needs ownership.',
      },
    ],
    sql: [],
  };

  return langDefault[lang];
}

export function buildStepByStepWalkthrough(
  lang: SupportedTutorialLanguage,
  codeExample: string
): WalkthroughStep[] {
  const rawLines = codeExample.split('\n');
  const steps: WalkthroughStep[] = [];

  rawLines.forEach((raw, idx) => {
    const line = raw.trim();
    if (!line || line === '{' || line === '}' || line === '};') return;
    if (line.startsWith('//') || line.startsWith('# ') || line.startsWith('--') || line.startsWith('/*')) {
      return;
    }
    if (steps.length >= 6) return;

    let note = 'Executes this statement in sequence.';
    if (/^(#include|import |using |from )/.test(line)) {
      note = 'Imports required library modules or headers so their symbols are available.';
    } else if (/^(def |function |fn |public static |async function )/.test(line)) {
      note = 'Defines a reusable function/method signature with its parameters.';
    } else if (/^(class |struct |interface |type |enum |trait |impl )/.test(line)) {
      note = 'Declares a custom data structure, type contract, or implementation block.';
    } else if (/^(for |while |do\b|loop\b)/.test(line)) {
      note = 'Starts a loop to repeat the indented/braced block until the stop condition is met.';
    } else if (/^(if |else|elif |switch |match )/.test(line)) {
      note = 'Evaluates a condition to choose which execution branch to run.';
    } else if (/^(try|catch|except|finally)/.test(line)) {
      note = 'Sets up safe error handling around potentially failing operations.';
    } else if (/^(return |yield )/.test(line)) {
      note = 'Sends the computed result back to the caller (or yields the next item).';
    } else if (/(console\.log|print\(|printf\(|cout|System\.out|println!)/.test(line)) {
      note = 'Prints the evaluated value(s) to standard output so we can verify the result.';
    } else if (/^(SELECT|INSERT|UPDATE|DELETE|CREATE|WITH|FROM|WHERE|JOIN|GROUP BY|ORDER BY)/i.test(line)) {
      note = `SQL clause: ${line.split(/\s+/)[0].toUpperCase()} processes the targeted table/result rows.`;
    } else if (/=/.test(line)) {
      note = 'Evaluates the right-hand expression and binds/assigns the result to the variable.';
    }

    steps.push({
      lineNumber: idx + 1,
      line,
      note,
    });
  });

  if (steps.length === 0 && rawLines[0]) {
    steps.push({
      lineNumber: 1,
      line: rawLines[0].trim(),
      note: `Entry expression for ${lang.toUpperCase()}.`,
    });
  }

  return steps;
}

export function buildMultipleWorkedExamples(params: {
  lang: SupportedTutorialLanguage;
  title: string;
  codeExample: string;
  primaryExplanation: string;
  existingExamples?: Array<{ title?: string; explanation: string; code: string }>;
}): WorkedExample[] {
  const { lang, title, codeExample, primaryExplanation, existingExamples } = params;

  const customDistinct = (existingExamples || []).filter(
    (ex) => ex.code && ex.code.trim() && ex.code.trim() !== codeExample.trim()
  );

  const firstExample: WorkedExample = {
    title: `1. Core Pattern — ${title}`,
    explanation: primaryExplanation || `Minimal runnable demonstration of ${title}.`,
    code: codeExample,
  };

  if (customDistinct.length > 0) {
    return [
      firstExample,
      ...customDistinct.slice(0, 2).map((ex, i) => ({
        title: ex.title || `${i + 2}. Practical Variation`,
        explanation: ex.explanation,
        code: ex.code,
      })),
    ];
  }

  const cat = classifyConcept(lang, title);
  const t = title.toLowerCase();

  if (lang === 'sql') {
    if (/join/.test(t)) {
      return [
        firstExample,
        {
          title: '2. Handling Unmatched Rows with LEFT JOIN + COALESCE',
          explanation: 'Use LEFT JOIN when you want to keep parent rows even when no child rows exist.',
          code: `CREATE TABLE depts (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE staff (id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER);\nINSERT INTO depts VALUES (1, 'Eng'), (2, 'Design');\nINSERT INTO staff VALUES (1, 'Asha', 1);\nSELECT d.name AS dept, COALESCE(s.name, 'Unassigned') AS member FROM depts d LEFT JOIN staff s ON d.id = s.dept_id;`,
        },
      ];
    }
    if (/group by|having|aggregate|count|sum|avg|min|max/.test(t)) {
      return [
        firstExample,
        {
          title: '2. Filtering Groups with HAVING vs WHERE',
          explanation: 'WHERE filters raw rows first; HAVING filters groups after COUNT/SUM.',
          code: `CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, amount REAL);\nINSERT INTO orders VALUES (1, 'Abi', 120), (2, 'Abi', 80), (3, 'Bala', 50);\nSELECT customer, COUNT(*) AS order_count, SUM(amount) AS total FROM orders WHERE amount >= 50 GROUP BY customer HAVING SUM(amount) >= 100;`,
        },
      ];
    }
    if (/window|row_number|rank|lag|lead|running/.test(t)) {
      return [
        firstExample,
        {
          title: '2. Top-N per Category Using PARTITION BY',
          explanation: 'Rank rows independently inside each department without collapsing rows.',
          code: `CREATE TABLE scores (team TEXT, player TEXT, pts INTEGER);\nINSERT INTO scores VALUES ('Red', 'Anu', 90), ('Red', 'Dev', 85), ('Blue', 'Sam', 95);\nSELECT team, player, pts, ROW_NUMBER() OVER (PARTITION BY team ORDER BY pts DESC) AS team_rank FROM scores;`,
        },
      ];
    }
    if (/cte|with |subquery|exists|recursive/.test(t)) {
      return [
        firstExample,
        {
          title: '2. Multi-Step Analysis with a CTE',
          explanation: 'Break complex filtering into a readable named temporary result set using WITH.',
          code: `CREATE TABLE sales (rep TEXT, total REAL);\nINSERT INTO sales VALUES ('Kiran', 300), ('Maya', 500), ('Leo', 200);\nWITH avg_cte AS (SELECT AVG(total) AS avg_total FROM sales)\nSELECT s.rep, s.total FROM sales s, avg_cte WHERE s.total >= avg_cte.avg_total;`,
        },
      ];
    }
    if (/create|insert|update|delete|alter|constraint|conflict|transaction|trigger/.test(t)) {
      return [
        firstExample,
        {
          title: '2. Safe Schema & Filtered Mutation',
          explanation: 'Always enforce constraints at table creation and filter UPDATE/DELETE with WHERE.',
          code: `CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER DEFAULT 0);\nINSERT INTO tasks (id, title) VALUES (1, 'Write tests'), (2, 'Deploy');\nUPDATE tasks SET done = 1 WHERE id = 1;\nSELECT id, title, done FROM tasks ORDER BY id;`,
        },
      ];
    }
    return [
      firstExample,
      {
        title: '2. Filtered & Sorted Projection',
        explanation: 'Combine column aliases, WHERE conditions, and deterministic ORDER BY + LIMIT.',
        code: `CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL);\nINSERT INTO products VALUES (1, 'Keyboard', 45), (2, 'Mouse', 25), (3, 'Monitor', 220);\nSELECT name, price FROM products WHERE price >= 40 ORDER BY price DESC LIMIT 2;`,
      },
    ];
  }

  const examplesByCategory: Partial<Record<ConceptCategory, Partial<Record<SupportedTutorialLanguage, WorkedExample[]>>>> = {
    output: {
      python: [{ title: '2. Formatted Output with f-strings & sep', explanation: 'Format values inline and control separators cleanly.', code: 'lang = "Python"\nversion = 3.12\nprint(f"Learning {lang} v{version}", "Ready!", sep=" | ")' }],
      javascript: [{ title: '2. Template Literals & Multi-Value Logging', explanation: 'Interpolate expressions directly inside backtick strings.', code: 'const user = "Coders";\nconst level = 2;\nconsole.log(`Welcome ${user} -> Level ${level}`);' }],
      typescript: [{ title: '2. Typed Template Output', explanation: 'Format strongly typed values with template literals.', code: 'const topic: string = "Output";\nconst count: number = 3;\nconsole.log(`${topic}: ${count} items`);' }],
      c: [{ title: '2. Multiple Format Specifiers in printf()', explanation: 'Print integers, floats, and strings together with width formatting.', code: '#include <stdio.h>\nint main() {\n    int level = 1;\n    double score = 98.5;\n    printf("Level %d | Score: %.1f\\n", level, score);\n    return 0;\n}' }],
      cpp: [{ title: '2. Chaining Output with std::cout', explanation: 'Chain strings and numbers seamlessly with <<.', code: '#include <iostream>\nint main() {\n    int level = 1;\n    std::cout << "Level: " << level << " | Ready!" << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. Formatted Output with System.out.printf', explanation: 'Use printf for aligned numbers alongside println.', code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.printf("Level %d: %s%n", 1, "Ready");\n    }\n}' }],
      rust: [{ title: '2. Positional & Debug Formatting in println!', explanation: 'Use {} for Display and {:?} for Debug output.', code: 'fn main() {\n    let nums = [1, 2, 3];\n    println!("Count: {} | Items: {:?}", nums.len(), nums);\n}' }],
    },
    variables: {
      python: [{ title: '2. Dynamic Rebinding & Multiple Assignment', explanation: 'Unpack multiple variables in one line and inspect types.', code: 'x, y = 10, 20\nx, y = y, x  # Pythonic swap\nprint(f"x={x}, y={y}, type={type(x).__name__}")' }],
      javascript: [{ title: '2. const vs let Reassignment', explanation: 'Use const for fixed bindings and let only when values change.', code: 'const maxLives = 3;\nlet currentLives = maxLives;\ncurrentLives -= 1;\nconsole.log("Lives:", currentLives, "Max:", maxLives);' }],
      typescript: [{ title: '2. Explicit Annotations & Inference', explanation: 'Combine inferred constants with explicit type annotations.', code: 'const title = "TypeScript";\nlet score: number = 100;\nscore += 25;\nconsole.log(title, score);' }],
      c: [{ title: '2. Constants, sizeof & Variable Initialization', explanation: 'Always initialize variables and check byte sizes with sizeof.', code: '#include <stdio.h>\nint main() {\n    const int MAX = 100;\n    int val = 42;\n    printf("val=%d, MAX=%d, bytes=%zu\\n", val, MAX, sizeof(val));\n    return 0;\n}' }],
      cpp: [{ title: '2. const, auto & Braced Initialization', explanation: 'Braced initialization prevents accidental narrowing conversions.', code: '#include <iostream>\nint main() {\n    const auto ratio{2.5};\n    int count{4};\n    std::cout << "Total: " << count * ratio << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. Primitive vs final Constants', explanation: 'Use final for constants and explicit types for primitives.', code: 'public class Main {\n    public static void main(String[] args) {\n        final int MAX_USERS = 50;\n        int active = 12;\n        System.out.println("Active: " + active + "/" + MAX_USERS);\n    }\n}' }],
      rust: [{ title: '2. Immutable vs let mut & Shadowing', explanation: 'Shadowing lets you transform a variable without mutating the original.', code: 'fn main() {\n    let spaces = "   ";\n    let spaces = spaces.len();\n    let mut score = 10;\n    score += 5;\n    println!("spaces={}, score={}", spaces, score);\n}' }],
    },
    operators: {
      python: [{ title: '2. Floor Division (//), Modulo (%) & Power (**)', explanation: 'Compare true division / against integer floor division //.', code: 'print("7 / 2 =", 7 / 2)\nprint("7 // 2 =", 7 // 2, "rem =", 7 % 2)\nprint("2 ** 5 =", 2 ** 5)' }],
      javascript: [{ title: '2. Strict Equality (===) & Ternary Operator', explanation: 'Avoid type coercion bugs with === and write concise ternaries.', code: 'const input = "5";\nconsole.log("Strict:", input === 5);\nconst label = Number(input) >= 5 ? "Pass" : "Fail";\nconsole.log("Label:", label);' }],
      typescript: [{ title: '2. Nullish Coalescing & Typed Arithmetic', explanation: 'Combine typed math with safe nullish defaults.', code: 'const bonus: number | undefined = 0;\nconst total: number = 100 + (bonus ?? 10);\nconsole.log("Total:", total);' }],
      c: [{ title: '2. Integer vs Floating-Point Division', explanation: 'Cast one operand to double to avoid integer truncation.', code: '#include <stdio.h>\nint main() {\n    int a = 5, b = 2;\n    printf("int=%d, float=%.1f\\n", a / b, (double)a / b);\n    return 0;\n}' }],
      cpp: [{ title: '2. static_cast<double> & Compound Assignment', explanation: 'Use static_cast for explicit, readable numeric conversions.', code: '#include <iostream>\nint main() {\n    int a = 7, b = 2;\n    double exact = static_cast<double>(a) / b;\n    std::cout << "Exact: " << exact << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. .equals() vs == & Modulo Check', explanation: 'Use .equals() for String content and % for divisibility.', code: 'public class Main {\n    public static void main(String[] args) {\n        String s1 = new String("hi");\n        String s2 = "hi";\n        System.out.println("equals=" + s1.equals(s2) + ", even=" + (10 % 2 == 0));\n    }\n}' }],
      rust: [{ title: '2. Explicit Numeric Casting with as', explanation: 'Rust requires explicit `as` casts when mixing integer and float types.', code: 'fn main() {\n    let a = 7;\n    let b = 2;\n    println!("exact = {}", (a as f64) / (b as f64));\n}' }],
    },
    conditionals: {
      python: [{ title: '2. Multi-Branch if / elif / else Guard', explanation: 'Order conditions from strictest threshold down to fallback.', code: 'score = 84\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelse:\n    grade = "C"\nprint("Grade:", grade)' }],
      javascript: [{ title: '2. Switch Statement & Early Return Guard', explanation: 'Keep conditional branches flat with early returns.', code: 'function getRoleBadge(role) {\n  switch (role) {\n    case "admin": return "Admin";\n    case "mod": return "Moderator";\n    default: return "Member";\n  }\n}\nconsole.log(getRoleBadge("mod"));' }],
      typescript: [{ title: '2. Type Narrowing Inside if/else', explanation: 'TypeScript narrows union types inside typeof checks.', code: 'function formatId(id: string | number): string {\n  if (typeof id === "number") return `#${id.toFixed(0)}`;\n  return id.toUpperCase();\n}\nconsole.log(formatId(42), formatId("abc"));' }],
      c: [{ title: '2. Nested Conditionals & Ternary Expression', explanation: 'Combine if/else branches with the ternary operator.', code: '#include <stdio.h>\nint main() {\n    int temp = 28;\n    const char *state = (temp >= 30) ? "Hot" : "Mild";\n    printf("Weather: %s\\n", state);\n    return 0;\n}' }],
      cpp: [{ title: '2. if / else if & Switch Branching', explanation: 'Match discrete integer or enum cases cleanly with switch.', code: '#include <iostream>\nint main() {\n    int code = 2;\n    switch (code) {\n        case 1: std::cout << "Start\\n"; break;\n        case 2: std::cout << "Run\\n"; break;\n        default: std::cout << "Idle\\n";\n    }\n    return 0;\n}' }],
      java: [{ title: '2. Boolean Guard & Switch Expression', explanation: 'Validate preconditions early before executing main logic.', code: 'public class Main {\n    static String classify(int n) {\n        if (n < 0) return "Negative";\n        if (n == 0) return "Zero";\n        return "Positive";\n    }\n    public static void main(String[] args) {\n        System.out.println(classify(7));\n    }\n}' }],
      rust: [{ title: '2. if as an Expression & match', explanation: 'Assign values directly from if/else and match expressions.', code: 'fn main() {\n    let num = 5;\n    let kind = if num % 2 == 0 { "even" } else { "odd" };\n    println!("{} is {}", num, kind);\n}' }],
    },
    loops: {
      python: [{ title: '2. Loop Control with break, continue & enumerate', explanation: 'Skip negative numbers with continue and stop early with break.', code: 'nums = [4, -2, 7, 0, 9]\nfor idx, n in enumerate(nums):\n    if n < 0:\n        continue\n    if n == 0:\n        break\n    print(f"idx={idx}, val={n}")' }],
      javascript: [{ title: '2. for...of with break & continue', explanation: 'Iterate values cleanly and exit early when target is reached.', code: 'const items = ["a", "skip", "b", "stop", "c"];\nfor (const item of items) {\n  if (item === "skip") continue;\n  if (item === "stop") break;\n  console.log(item);\n}' }],
      typescript: [{ title: '2. Typed Array Iteration & Accumulation', explanation: 'Sum typed items using for...of without index bugs.', code: 'const prices: number[] = [12, 18, 5];\nlet total = 0;\nfor (const p of prices) total += p;\nconsole.log("Total:", total);' }],
      c: [{ title: '2. while vs for with break & continue', explanation: 'Skip even numbers and stop when reaching the limit.', code: '#include <stdio.h>\nint main() {\n    for (int i = 1; i <= 6; i++) {\n        if (i % 2 == 0) continue;\n        if (i > 5) break;\n        printf("%d ", i);\n    }\n    return 0;\n}' }],
      cpp: [{ title: '2. Range-Based for & Countdown while', explanation: 'Iterate cleanly with const auto& and control flow.', code: '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v = {2, 4, 6};\n    for (const auto& x : v) std::cout << x << " ";\n    std::cout << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. Enhanced for-each & Loop Control', explanation: 'Use continue to skip elements and break to exit early.', code: 'public class Main {\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5};\n        for (int n : arr) {\n            if (n == 2) continue;\n            if (n == 4) break;\n            System.out.println(n);\n        }\n    }\n}' }],
      rust: [{ title: '2. Range Loops (0..5) & loop Returning a Value', explanation: 'Break out of a Rust loop with a computed return value.', code: 'fn main() {\n    let mut n = 0;\n    let res = loop {\n        n += 1;\n        if n == 3 { break n * 10; }\n    };\n    println!("Result: {}", res);\n}' }],
    },
    functions: {
      python: [{ title: '2. Default Parameters & Multiple Return Values', explanation: 'Return a tuple of results and unpack it at the call site.', code: 'def min_max(nums, default=0):\n    if not nums:\n        return default, default\n    return min(nums), max(nums)\n\nlo, hi = min_max([8, 2, 15])\nprint("Min:", lo, "Max:", hi)' }],
      javascript: [{ title: '2. Arrow Functions, Default Args & Callbacks', explanation: 'Pass a small callback function to customize behavior.', code: 'const applyTwice = (x, fn = (n) => n + 1) => fn(fn(x));\nconsole.log(applyTwice(5, (n) => n * 2));' }],
      typescript: [{ title: '2. Typed Function Signatures & Optional Params', explanation: 'Make optional parameters explicit and return a guaranteed type.', code: 'function greet(name: string, title?: string): string {\n  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;\n}\nconsole.log(greet("Dev", "Dr."));\nconsole.log(greet("Sam"));' }],
      c: [{ title: '2. Function Prototype & Pass by Value', explanation: 'Declare prototypes above main() so callers know the signature.', code: '#include <stdio.h>\nint square(int n);\nint main() {\n    printf("5^2 = %d\\n", square(5));\n    return 0;\n}\nint square(int n) { return n * n; }' }],
      cpp: [{ title: '2. Function Overloading & Default Arguments', explanation: 'Provide clean defaults or overload for different types.', code: '#include <iostream>\nint add(int a, int b = 10) { return a + b; }\ndouble add(double a, double b) { return a + b; }\nint main() {\n    std::cout << add(5) << " " << add(2.5, 3.5) << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. Overloaded Static Methods', explanation: 'Overload methods by parameter count or type.', code: 'public class Main {\n    static int area(int side) { return side * side; }\n    static int area(int w, int h) { return w * h; }\n    public static void main(String[] args) {\n        System.out.println(area(4) + " " + area(4, 5));\n    }\n}' }],
      rust: [{ title: '2. Expression Returns & Borrowing Slices', explanation: 'Functions borrow slices with &[i32] and return the final expression.', code: 'fn sum_slice(nums: &[i32]) -> i32 {\n    nums.iter().sum()\n}\nfn main() {\n    println!("Sum: {}", sum_slice(&[3, 4, 5]));\n}' }],
    },
    collections: {
      python: [{ title: '2. Dictionary Counting & Set Deduplication', explanation: 'Count frequencies in O(N) using dict.get() and deduplicate with set().', code: 'words = ["py", "js", "py", "sql"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint("Unique:", len(set(words)), "Counts:", counts)' }],
      javascript: [{ title: '2. Filtering, Mapping & Joining Arrays', explanation: 'Chain immutable array methods without mutating the original list.', code: 'const nums = [1, 2, 3, 4, 5];\nconst evenDoubled = nums.filter(n => n % 2 === 0).map(n => n * 2);\nconsole.log("Original:", nums.length, "Result:", evenDoubled);' }],
      typescript: [{ title: '2. Typed Readonly Arrays & Map<K, V>', explanation: 'Enforce immutability on arrays and type keys/values in Map.', code: 'const tags: readonly string[] = ["ts", "safe"];\nconst counts = new Map<string, number>();\ntags.forEach((t, i) => counts.set(t, i + 1));\nconsole.log(counts.get("ts"), counts.size);' }],
      c: [{ title: '2. Array Traversal & String Length', explanation: 'Track array length explicitly and respect the null terminator \\0.', code: '#include <stdio.h>\n#include <string.h>\nint main() {\n    char word[] = "CodeLOL";\n    printf("Len=%zu, First=%c\\n", strlen(word), word[0]);\n    return 0;\n}' }],
      cpp: [{ title: '2. std::vector & std::unordered_map Lookup', explanation: 'Use vector for dynamic arrays and unordered_map for O(1) lookup.', code: '#include <iostream>\n#include <unordered_map>\nint main() {\n    std::unordered_map<std::string, int> xp{{"cpp", 50}};\n    std::cout << "XP: " << xp["cpp"] << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. ArrayList & HashMap Frequency Lookup', explanation: 'Store dynamic lists in ArrayList and fast key lookups in HashMap.', code: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put("java", 100);\n        System.out.println("Score: " + map.getOrDefault("java", 0));\n    }\n}' }],
      rust: [{ title: '2. Vec<T> & Safe .get() Indexing', explanation: 'Use .get() to handle out-of-bounds access safely without panics.', code: 'fn main() {\n    let mut v = vec![10, 20];\n    v.push(30);\n    println!("Third: {:?}, Missing: {:?}", v.get(2), v.get(9));\n}' }],
    },
    memory: {
      python: [{ title: '2. Shallow Copy vs Reference Aliasing', explanation: 'Assigning a list aliases it; slicing [:] or .copy() creates a new list.', code: 'a = [1, 2]\nb = a.copy()\nb.append(3)\nprint("a:", a, "b:", b)' }],
      javascript: [{ title: '2. Object Reference vs Shallow Clone', explanation: 'Use spread {...obj} to avoid mutating the original object.', code: 'const base = { hp: 100 };\nconst clone = { ...base, hp: 80 };\nconsole.log("base:", base.hp, "clone:", clone.hp);' }],
      typescript: [{ title: '2. Readonly Properties & Immutability', explanation: 'Prevent accidental mutations at compile time with Readonly<T>.', code: 'type Point = Readonly<{ x: number; y: number }>;\nconst p: Point = { x: 3, y: 4 };\nconsole.log(p.x + p.y);' }],
      c: [{ title: '2. Dynamic Heap Allocation with NULL Check & free', explanation: 'Always verify malloc() is non-NULL and free() when finished.', code: '#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int *arr = (int *)calloc(3, sizeof(int));\n    if (arr == NULL) return 1;\n    arr[1] = 25;\n    printf("arr[1]=%d\\n", arr[1]);\n    free(arr);\n    arr = NULL;\n    return 0;\n}' }],
      cpp: [{ title: '2. Pass by Reference (&) Without Copying', explanation: 'Mutate caller state directly or read large objects via const&.', code: '#include <iostream>\nvoid boost(int& score) { score += 10; }\nint main() {\n    int s = 90;\n    boost(s);\n    std::cout << "Score: " << s << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. Passing Object References Safely', explanation: 'Objects live on the heap; methods receive a copy of the reference.', code: 'public class Main {\n    static class Box { int val = 10; }\n    static void addFive(Box b) { b.val += 5; }\n    public static void main(String[] args) {\n        Box b = new Box();\n        addFive(b);\n        System.out.println(b.val);\n    }\n}' }],
      rust: [{ title: '2. Immutable Borrow (&) vs Mutable Borrow (&mut)', explanation: 'Borrow without transferring ownership so the caller keeps the value.', code: 'fn append_tag(s: &mut String) {\n    s.push_str("-verified");\n}\nfn main() {\n    let mut text = String::from("rust");\n    append_tag(&mut text);\n    println!("{}", text);\n}' }],
    },
    oop: {
      python: [{ title: '2. Class, __init__, Method & Inheritance', explanation: 'Override a base method cleanly while reusing super().__init__.', code: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return "..."\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name}: Woof!"\n\nprint(Dog("Rex").speak())' }],
      javascript: [{ title: '2. Class Inheritance with extends & super()', explanation: 'Call super() in child constructors before accessing this.', code: 'class User {\n  constructor(name) { this.name = name; }\n}\nclass Admin extends User {\n  constructor(name) { super(name); }\n  badge() { return `Admin:${this.name}`; }\n}\nconsole.log(new Admin("Maya").badge());' }],
      typescript: [{ title: '2. Interface Contract & Parameter Properties', explanation: 'Enforce class shape with implements and private readonly fields.', code: 'interface Printable { label(): string; }\nclass Card implements Printable {\n  constructor(private readonly title: string) {}\n  label() { return `[${this.title}]`; }\n}\nconsole.log(new Card("OOP").label());' }],
      c: [{ title: '2. Struct Encapsulation & Pointer Arrow (->)', explanation: 'Bundle data in a struct and pass struct pointers to helper functions.', code: '#include <stdio.h>\ntypedef struct { int x; int y; } Point;\nvoid shift(Point *p, int dx) { p->x += dx; }\nint main() {\n    Point p = {2, 5};\n    shift(&p, 3);\n    printf("Point(%d, %d)\\n", p.x, p.y);\n    return 0;\n}' }],
      cpp: [{ title: '2. Encapsulation, Constructor & Method Override', explanation: 'Keep state private and expose virtual polymorphic behavior.', code: '#include <iostream>\nclass Shape {\npublic:\n    virtual int area() const { return 0; }\n};\nclass Square : public Shape {\n    int s;\npublic:\n    Square(int side) : s(side) {}\n    int area() const override { return s * s; }\n};\nint main() {\n    Square sq(5);\n    std::cout << "Area: " << sq.area() << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. Encapsulation with Private Fields & Getters', explanation: 'Protect invariants inside setters instead of exposing public fields.', code: 'public class Main {\n    static class Account {\n        private int balance;\n        public void deposit(int amt) { if (amt > 0) balance += amt; }\n        public int getBalance() { return balance; }\n    }\n    public static void main(String[] args) {\n        Account a = new Account();\n        a.deposit(150);\n        System.out.println(a.getBalance());\n    }\n}' }],
      rust: [{ title: '2. Struct Methods (impl) & Trait Behavior', explanation: 'Implement shared traits across structs without class inheritance.', code: 'trait Greet { fn hello(&self) -> String; }\nstruct Dev { name: String }\nimpl Greet for Dev {\n    fn hello(&self) -> String { format!("Hi, {}!", self.name) }\n}\nfn main() {\n    let d = Dev { name: String::from("Rustacean") };\n    println!("{}", d.hello());\n}' }],
    },
    errors: {
      python: [{ title: '2. Specific except + finally Cleanup', explanation: 'Catch specific exceptions like ZeroDivisionError and run finally always.', code: 'try:\n    res = 10 / 0\nexcept ZeroDivisionError as e:\n    print("Caught:", e)\nfinally:\n    print("Cleanup done")' }],
      javascript: [{ title: '2. Throwing & Narrowing Errors in try/catch', explanation: 'Check err instanceof Error before reading err.message.', code: 'try {\n  throw new Error("Invalid input");\n} catch (err) {\n  const msg = err instanceof Error ? err.message : String(err);\n  console.log("Handled:", msg);\n}' }],
      typescript: [{ title: '2. Safe unknown Error Narrowing', explanation: 'Strict TypeScript types caught errors as unknown.', code: 'try {\n  JSON.parse("{bad}");\n} catch (err: unknown) {\n  console.log(err instanceof Error ? "Error caught" : "Unknown");\n}' }],
      c: [{ title: '2. Defensive Return Codes & NULL Guards', explanation: 'Return explicit error codes and validate pointers before dereferencing.', code: '#include <stdio.h>\nint safe_div(int a, int b, int *out) {\n    if (b == 0 || out == NULL) return -1;\n    *out = a / b;\n    return 0;\n}\nint main() {\n    int res = 0;\n    if (safe_div(10, 0, &res) != 0) printf("Handled divide by zero\\n");\n    return 0;\n}' }],
      cpp: [{ title: '2. Catching std::runtime_error by const Reference', explanation: 'Throw standard exceptions and catch by const std::exception&.', code: '#include <iostream>\n#include <stdexcept>\nint main() {\n    try {\n        throw std::runtime_error("Bad state");\n    } catch (const std::exception& e) {\n        std::cout << "Caught: " << e.what() << std::endl;\n    }\n    return 0;\n}' }],
      java: [{ title: '2. Specific Exception Handling & finally', explanation: 'Catch specific runtime exceptions and always run cleanup.', code: 'public class Main {\n    public static void main(String[] args) {\n        try {\n            int x = 10 / 0;\n        } catch (ArithmeticException e) {\n            System.out.println("Caught: " + e.getMessage());\n        } finally {\n            System.out.println("Done");\n        }\n    }\n}' }],
      rust: [{ title: '2. Recoverable Errors with Result<T, E> & ?', explanation: 'Propagate errors cleanly with ? instead of panicking.', code: 'fn parse_port(s: &str) -> Result<u16, std::num::ParseIntError> {\n    let p: u16 = s.parse()?;\n    Ok(p)\n}\nfn main() {\n    println!("{:?}", parse_port("8080"));\n}' }],
    },
    async: {
      python: [{ title: '2. Generator Pipeline for Lazy Streaming', explanation: 'Chain generators without allocating intermediate lists.', code: 'nums = (n * n for n in range(1, 5))\nprint("Sum of squares:", sum(nums))' }],
      javascript: [{ title: '2. async / await with try / catch', explanation: 'Await Promises cleanly and handle rejections in try/catch.', code: 'async function fetchScore() {\n  return Promise.resolve(95);\n}\n(async () => {\n  try {\n    const s = await fetchScore();\n    console.log("Score:", s);\n  } catch (e) { console.error(e); }\n})();' }],
      typescript: [{ title: '2. Typed Promise<T> & async Function', explanation: 'Annotate async return types with Promise<T>.', code: 'async function loadCount(): Promise<number> {\n  return 3;\n}\nloadCount().then((n) => console.log("Count:", n));' }],
      cpp: [{ title: '2. Joining a std::thread Safely', explanation: 'Always call join() before std::thread leaves scope.', code: '#include <iostream>\n#include <thread>\nint main() {\n    std::thread t([]() { std::cout << "Worker done\\n"; });\n    t.join();\n    return 0;\n}' }],
      java: [{ title: '2. Starting and Joining a Thread', explanation: 'Use Thread.join() to wait for background work to finish.', code: 'public class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread t = new Thread(() -> System.out.println("Async task"));\n        t.start();\n        t.join();\n    }\n}' }],
      rust: [{ title: '2. Spawning a Thread with move', explanation: 'Transfer owned data into threads safely with move closures.', code: 'use std::thread;\nfn main() {\n    let msg = String::from("Worker");\n    let h = thread::spawn(move || println!("{} ready", msg));\n    h.join().unwrap();\n}' }],
    },
    algorithms: {
      python: [{ title: '2. O(N) Hash Lookup vs Nested Loops', explanation: 'Use a set/dict to solve Two-Sum style lookups in linear time.', code: 'nums = [2, 7, 11, 15]\ntarget = 9\nseen = {}\nfor i, n in enumerate(nums):\n    if target - n in seen:\n        print("Pair:", [seen[target - n], i])\n    seen[n] = i' }],
      javascript: [{ title: '2. O(N) Frequency Map Pattern', explanation: 'Use Map for fast O(1) frequency counting.', code: 'const text = "banana";\nconst freq = new Map();\nfor (const ch of text) freq.set(ch, (freq.get(ch) ?? 0) + 1);\nconsole.log("a count:", freq.get("a"));' }],
      typescript: [{ title: '2. Generic Binary Search Helper', explanation: 'Write reusable O(log N) search with type safety.', code: 'function findIndex(arr: readonly number[], target: number): number {\n  let l = 0, r = arr.length - 1;\n  while (l <= r) {\n    const m = (l + r) >> 1;\n    if (arr[m] === target) return m;\n    if (arr[m] < target) l = m + 1; else r = m - 1;\n  }\n  return -1;\n}\nconsole.log(findIndex([1, 4, 9, 16], 9));' }],
      c: [{ title: '2. Linear Scan for Max Element', explanation: 'Handle array bounds carefully in a single O(N) pass.', code: '#include <stdio.h>\nint main() {\n    int a[] = {4, 19, 7, 12};\n    int best = a[0];\n    for (int i = 1; i < 4; i++) if (a[i] > best) best = a[i];\n    printf("Max: %d\\n", best);\n    return 0;\n}' }],
      cpp: [{ title: '2. Sorting + Binary Search with STL', explanation: 'Combine std::sort and std::lower_bound.', code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{9, 2, 7, 4};\n    std::sort(v.begin(), v.end());\n    std::cout << "Found 7: " << std::binary_search(v.begin(), v.end(), 7) << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. Stack LIFO Traversal with ArrayDeque', explanation: 'Prefer ArrayDeque over legacy Stack for LIFO algorithms.', code: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> stack = new ArrayDeque<>();\n        stack.push(10); stack.push(20);\n        System.out.println("Pop: " + stack.pop());\n    }\n}' }],
      rust: [{ title: '2. Built-in Slice Sort & Binary Search', explanation: 'Slices provide zero-overhead sort and binary_search.', code: 'fn main() {\n    let mut v = vec![8, 3, 12, 5];\n    v.sort();\n    println!("Index of 8: {:?}", v.binary_search(&8));\n}' }],
    },
    generics: {
      typescript: [{ title: '2. Generic Constraint (<T extends { length: number }>)', explanation: 'Constrain generics so only compatible shapes are accepted.', code: 'function longest<T extends { length: number }>(a: T, b: T): T {\n  return a.length >= b.length ? a : b;\n}\nconsole.log(longest("rust", "typescript"));' }],
      cpp: [{ title: '2. Generic Template Function', explanation: 'Write one template that works for int, double, or string.', code: '#include <iostream>\ntemplate <typename T>\nT pickMax(T a, T b) { return (a > b) ? a : b; }\nint main() {\n    std::cout << pickMax(3, 9) << " " << pickMax(2.5, 1.5) << std::endl;\n    return 0;\n}' }],
      java: [{ title: '2. Generic Box<T> Class', explanation: 'Parameterize classes with <T> for compile-time type safety.', code: 'public class Main {\n    static class Box<T> {\n        private final T val;\n        Box(T val) { this.val = val; }\n        T get() { return val; }\n    }\n    public static void main(String[] args) {\n        System.out.println(new Box<>("TypeSafe").get());\n    }\n}' }],
      rust: [{ title: '2. Generic Function with Trait Bound', explanation: 'Require PartialOrd so generic comparisons compile safely.', code: 'fn max_val<T: PartialOrd>(a: T, b: T) -> T {\n    if a >= b { a } else { b }\n}\nfn main() {\n    println!("Max: {}", max_val(12, 25));\n}' }],
    },
    general: {},
  };

  const categoryMatches = examplesByCategory[cat]?.[lang];
  if (categoryMatches && categoryMatches.length > 0) {
    return [firstExample, ...categoryMatches];
  }

  // Fallback to output examples if a specific language/category combo isn't specialized above
  const fallback = examplesByCategory.output?.[lang] || [];
  return [firstExample, ...fallback];
}

const JS_RUNNABLE_CODE_OVERRIDES: Record<string, { code: string; expectedOutput: string }> = {
  'Encapsulation (Private Fields)': {
    code: `class BankAccount {\n  #balance = 0;\n  deposit(amt) { if (amt > 0) this.#balance += amt; }\n  getBalance() { return this.#balance; }\n}\n\nconst acc = new BankAccount();\nacc.deposit(250);\nconsole.log("Balance:", acc.getBalance());`,
    expectedOutput: 'Balance: 250',
  },
  'String Manipulation: Anagrams': {
    code: `const isAnagram = (a, b) =>\n  a.toLowerCase().split("").sort().join("") === b.toLowerCase().split("").sort().join("");\n\nconsole.log("listen/silent:", isAnagram("listen", "silent"));\nconsole.log("hello/world:", isAnagram("hello", "world"));`,
    expectedOutput: 'listen/silent: true\nhello/world: false',
  },
  'String Manipulation: Palindromes': {
    code: `const isPalindrome = (s) => {\n  const clean = s.toLowerCase();\n  return clean === clean.split("").reverse().join("");\n};\n\nconsole.log("racecar:", isPalindrome("racecar"));\nconsole.log("coding:", isPalindrome("coding"));`,
    expectedOutput: 'racecar: true\ncoding: false',
  },
  'Space Complexity': {
    code: `// O(1) Space: fixed number of variables\nfunction sumArray(nums) {\n  let total = 0;\n  for (const n of nums) total += n;\n  return total;\n}\n\n// O(N) Space: allocates a new array of size N\nconst doubled = [1, 2, 3].map(n => n * 2);\nconsole.log("O(1) sum:", sumArray([1, 2, 3]), "| O(N) copy:", doubled.join(","));`,
    expectedOutput: 'O(1) sum: 6 | O(N) copy: 2,4,6',
  },
  'Two Pointers': {
    code: `function hasPairWithSum(arr, target) {\n  let left = 0, right = arr.length - 1;\n  while (left < right) {\n    const sum = arr[left] + arr[right];\n    if (sum === target) return [arr[left], arr[right]];\n    if (sum < target) left++;\n    else right--;\n  }\n  return null;\n}\n\nconsole.log("Pair for 9:", JSON.stringify(hasPairWithSum([1, 2, 4, 5, 8], 9)));`,
    expectedOutput: 'Pair for 9: [1,8]',
  },
  'Sliding Window': {
    code: `function maxWindowSum(arr, k) {\n  let windowSum = 0;\n  for (let i = 0; i < k; i++) windowSum += arr[i];\n  let best = windowSum;\n  for (let i = k; i < arr.length; i++) {\n    windowSum += arr[i] - arr[i - k];\n    best = Math.max(best, windowSum);\n  }\n  return best;\n}\n\nconsole.log("Max sum (k=3):", maxWindowSum([2, 1, 5, 1, 3, 2], 3));`,
    expectedOutput: 'Max sum (k=3): 9',
  },
  'Singly Linked Lists': {
    code: `class Node {\n  constructor(val) {\n    this.val = val;\n    this.next = null;\n  }\n}\n\nconst head = new Node(10);\nhead.next = new Node(20);\nhead.next.next = new Node(30);\n\nlet curr = head, out = [];\nwhile (curr) { out.push(curr.val); curr = curr.next; }\nconsole.log("List:", out.join(" -> "));`,
    expectedOutput: 'List: 10 -> 20 -> 30',
  },
  'Fast & Slow Pointers (Tortoise & Hare)': {
    code: `class Node { constructor(val, next = null) { this.val = val; this.next = next; } }\nconst head = new Node(1, new Node(2, new Node(3, new Node(4, new Node(5)))));\n\nlet slow = head, fast = head;\nwhile (fast && fast.next) {\n  slow = slow.next;\n  fast = fast.next.next;\n}\nconsole.log("Middle node:", slow.val);`,
    expectedOutput: 'Middle node: 3',
  },
  'Binary Trees': {
    code: `class TreeNode {\n  constructor(val, left = null, right = null) {\n    this.val = val; this.left = left; this.right = right;\n  }\n}\n\nconst root = new TreeNode(1, new TreeNode(2), new TreeNode(3));\nconsole.log("Root:", root.val, "Left:", root.left.val, "Right:", root.right.val);`,
    expectedOutput: 'Root: 1 Left: 2 Right: 3',
  },
  'Binary Search Trees (BST)': {
    code: `class TreeNode { constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; } }\nfunction searchBST(root, val) {\n  if (!root) return false;\n  if (root.val === val) return true;\n  return val < root.val ? searchBST(root.left, val) : searchBST(root.right, val);\n}\n\nconst bst = new TreeNode(10, new TreeNode(5), new TreeNode(15));\nconsole.log("Found 15:", searchBST(bst, 15), "| Found 7:", searchBST(bst, 7));`,
    expectedOutput: 'Found 15: true | Found 7: false',
  },
  'Graph Basics': {
    code: `const graph = {\n  Alice: ["Bob", "Charlie"],\n  Bob: ["Alice"],\n  Charlie: ["Alice"]\n};\n\nconsole.log("Alice neighbors:", graph.Alice.join(", "));`,
    expectedOutput: 'Alice neighbors: Bob, Charlie',
  },
  'Intro to Recursion': {
    code: `function countdown(n) {\n  if (n === 0) return "Wake up!";\n  return n + " -> " + countdown(n - 1);\n}\n\nconsole.log(countdown(3));`,
    expectedOutput: '3 -> 2 -> 1 -> Wake up!',
  },
  'The Call Stack': {
    code: `function third() { return "Inside third()"; }\nfunction second() { return "second -> " + third(); }\nfunction first() { return "first -> " + second(); }\n\nconsole.log(first());`,
    expectedOutput: 'first -> second -> Inside third()',
  },
  'Memoization (Top-Down)': {
    code: `const memo = {};\nfunction fib(n) {\n  if (n <= 1) return n;\n  if (memo[n] !== undefined) return memo[n];\n  memo[n] = fib(n - 1) + fib(n - 2);\n  return memo[n];\n}\n\nconsole.log("fib(10):", fib(10));`,
    expectedOutput: 'fib(10): 55',
  },
  'Tabulation (Bottom-Up)': {
    code: `function fib(n) {\n  const dp = [0, 1];\n  for (let i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];\n  return dp[n];\n}\n\nconsole.log("fib(10):", fib(10));`,
    expectedOutput: 'fib(10): 55',
  },
  'Merge Sort': {
    code: `function merge(left, right) {\n  const res = [];\n  let i = 0, j = 0;\n  while (i < left.length && j < right.length) {\n    res.push(left[i] <= right[j] ? left[i++] : right[j++]);\n  }\n  return [...res, ...left.slice(i), ...right.slice(j)];\n}\nfunction mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = Math.floor(arr.length / 2);\n  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));\n}\n\nconsole.log("Sorted:", JSON.stringify(mergeSort([38, 27, 43, 3, 9, 82, 10])));`,
    expectedOutput: 'Sorted: [3,9,10,27,38,43,82]',
  },
  'Depth First Search (DFS)': {
    code: `class Node { constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; } }\nfunction dfs(node, out = []) {\n  if (!node) return out;\n  out.push(node.val);\n  dfs(node.left, out);\n  dfs(node.right, out);\n  return out;\n}\nconst tree = new Node(1, new Node(2, new Node(4)), new Node(3));\nconsole.log("DFS Pre-order:", dfs(tree).join(" -> "));`,
    expectedOutput: 'DFS Pre-order: 1 -> 2 -> 4 -> 3',
  },
  'Breadth First Search (BFS)': {
    code: `class Node { constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; } }\nfunction bfs(root) {\n  const queue = [root], out = [];\n  while (queue.length) {\n    const node = queue.shift();\n    out.push(node.val);\n    if (node.left) queue.push(node.left);\n    if (node.right) queue.push(node.right);\n  }\n  return out;\n}\nconst tree = new Node(1, new Node(2, new Node(4)), new Node(3));\nconsole.log("BFS Level-order:", bfs(tree).join(" -> "));`,
    expectedOutput: 'BFS Level-order: 1 -> 2 -> 3 -> 4',
  },
  'Graph Traversal': {
    code: `const graph = { Alice: ["Bob", "Charlie"], Bob: ["Alice"], Charlie: ["Alice"] };\nconst visited = new Set();\nfunction dfsGraph(node) {\n  if (visited.has(node)) return;\n  visited.add(node);\n  for (const neighbor of graph[node]) dfsGraph(neighbor);\n}\ndfsGraph("Alice");\nconsole.log("Visited:", [...visited].join(", "));`,
    expectedOutput: 'Visited: Alice, Bob, Charlie',
  },
  'Quick Sort': {
    code: `function quickSort(arr) {\n  if (arr.length <= 1) return arr;\n  const pivot = arr[arr.length - 1];\n  const left = arr.slice(0, -1).filter(x => x <= pivot);\n  const right = arr.slice(0, -1).filter(x => x > pivot);\n  return [...quickSort(left), pivot, ...quickSort(right)];\n}\nconsole.log("QuickSort:", JSON.stringify(quickSort([10, 7, 8, 9, 1, 5])));`,
    expectedOutput: 'QuickSort: [1,5,7,8,9,10]',
  },
  'Advanced Recursion': {
    code: `function subsets(nums) {\n  const res = [];\n  function backtrack(i, path) {\n    if (i === nums.length) { res.push([...path]); return; }\n    backtrack(i + 1, path);\n    path.push(nums[i]);\n    backtrack(i + 1, path);\n    path.pop();\n  }\n  backtrack(0, []);\n  return res;\n}\nconsole.log("Subsets of [1,2]:", JSON.stringify(subsets([1, 2])));`,
    expectedOutput: 'Subsets of [1,2]: [[],[2],[1],[1,2]]',
  },
  'N-Queens Problem': {
    code: `function solveNQueens(n) {\n  let solutions = 0;\n  const cols = new Set(), diag1 = new Set(), diag2 = new Set();\n  function place(r) {\n    if (r === n) { solutions++; return; }\n    for (let c = 0; c < n; c++) {\n      if (cols.has(c) || diag1.has(r - c) || diag2.has(r + c)) continue;\n      cols.add(c); diag1.add(r - c); diag2.add(r + c);\n      place(r + 1);\n      cols.delete(c); diag1.delete(r - c); diag2.delete(r + c);\n    }\n  }\n  place(0);\n  return solutions;\n}\nconsole.log("4-Queens solutions:", solveNQueens(4));`,
    expectedOutput: '4-Queens solutions: 2',
  },
  'Heaps & Priority Queues': {
    code: `class MinHeap {\n  constructor() { this.h = []; }\n  push(v) {\n    this.h.push(v);\n    let i = this.h.length - 1;\n    while (i > 0) {\n      const p = Math.floor((i - 1) / 2);\n      if (this.h[p] <= this.h[i]) break;\n      [this.h[p], this.h[i]] = [this.h[i], this.h[p]];\n      i = p;\n    }\n  }\n  peek() { return this.h[0]; }\n}\nconst pq = new MinHeap();\n[20, 5, 15, 3].forEach(x => pq.push(x));\nconsole.log("Min element:", pq.peek());`,
    expectedOutput: 'Min element: 3',
  },
  'Heap Sort': {
    code: `function heapify(arr, n, i) {\n  let largest = i, l = 2 * i + 1, r = 2 * i + 2;\n  if (l < n && arr[l] > arr[largest]) largest = l;\n  if (r < n && arr[r] > arr[largest]) largest = r;\n  if (largest !== i) {\n    [arr[i], arr[largest]] = [arr[largest], arr[i]];\n    heapify(arr, n, largest);\n  }\n}\nfunction heapSort(arr) {\n  const n = arr.length;\n  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(arr, n, i);\n  for (let i = n - 1; i > 0; i--) {\n    [arr[0], arr[i]] = [arr[i], arr[0]];\n    heapify(arr, i, 0);\n  }\n  return arr;\n}\nconsole.log("HeapSort:", JSON.stringify(heapSort([12, 11, 13, 5, 6, 7])));`,
    expectedOutput: 'HeapSort: [5,6,7,11,12,13]',
  },
  'Tries (Prefix Trees)': {
    code: `class Trie {\n  constructor() { this.root = {}; }\n  insert(word) {\n    let node = this.root;\n    for (const ch of word) node = node[ch] = node[ch] || {};\n    node.end = true;\n  }\n  startsWith(prefix) {\n    let node = this.root;\n    for (const ch of prefix) { if (!node[ch]) return false; node = node[ch]; }\n    return true;\n  }\n}\nconst trie = new Trie();\ntrie.insert("apple");\nconsole.log("startsWith app:", trie.startsWith("app"), "| startsWith bat:", trie.startsWith("bat"));`,
    expectedOutput: 'startsWith app: true | startsWith bat: false',
  },
  'DP: 1D': {
    code: `function climbStairs(n) {\n  if (n <= 2) return n;\n  let a = 1, b = 2;\n  for (let i = 3; i <= n; i++) [a, b] = [b, a + b];\n  return b;\n}\nconsole.log("Ways for 5 stairs:", climbStairs(5));`,
    expectedOutput: 'Ways for 5 stairs: 8',
  },
  'DP: 2D': {
    code: `function uniquePaths(m, n) {\n  const dp = Array.from({ length: m }, () => Array(n).fill(1));\n  for (let r = 1; r < m; r++) {\n    for (let c = 1; c < n; c++) dp[r][c] = dp[r - 1][c] + dp[r][c - 1];\n  }\n  return dp[m - 1][n - 1];\n}\nconsole.log("3x3 Grid Paths:", uniquePaths(3, 3));`,
    expectedOutput: '3x3 Grid Paths: 6',
  },
  'DP: LCS': {
    code: `function lcs(a, b) {\n  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));\n  for (let i = 1; i <= a.length; i++) {\n    for (let j = 1; j <= b.length; j++) {\n      dp[i][j] = a[i - 1] === b[j - 1] ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);\n    }\n  }\n  return dp[a.length][b.length];\n}\nconsole.log("LCS(abcde, ace):", lcs("abcde", "ace"));`,
    expectedOutput: 'LCS(abcde, ace): 3',
  },
  'Graphs: Dijkstra': {
    code: `const graph = { A: [["B", 2], ["C", 5]], B: [["C", 1], ["D", 4]], C: [["D", 1]], D: [] };\nconst dist = { A: 0, B: Infinity, C: Infinity, D: Infinity };\nconst pq = [["A", 0]];\nwhile (pq.length) {\n  pq.sort((x, y) => x[1] - y[1]);\n  const [u, d] = pq.shift();\n  if (d > dist[u]) continue;\n  for (const [v, w] of graph[u]) {\n    if (d + w < dist[v]) { dist[v] = d + w; pq.push([v, dist[v]]); }\n  }\n}\nconsole.log("Shortest A->D:", dist.D);`,
    expectedOutput: 'Shortest A->D: 4',
  },
  'Graphs: Topo Sort': {
    code: `const adj = { A: ["C"], B: ["C"], C: ["D"], D: [] };\nconst indeg = { A: 0, B: 0, C: 2, D: 1 };\nconst q = Object.keys(indeg).filter(k => indeg[k] === 0), order = [];\nwhile (q.length) {\n  const u = q.shift();\n  order.push(u);\n  for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);\n}\nconsole.log("Topo Order:", order.join(" -> "));`,
    expectedOutput: 'Topo Order: A -> B -> C -> D',
  },
  'Disjoint Set': {
    code: `class UnionFind {\n  constructor(n) { this.p = Array.from({ length: n }, (_, i) => i); }\n  find(x) { return this.p[x] === x ? x : (this.p[x] = this.find(this.p[x])); }\n  union(a, b) { this.p[this.find(a)] = this.find(b); }\n}\nconst uf = new UnionFind(4);\nuf.union(0, 1); uf.union(1, 2);\nconsole.log("0 & 2 connected:", uf.find(0) === uf.find(2), "| 0 & 3:", uf.find(0) === uf.find(3));`,
    expectedOutput: '0 & 2 connected: true | 0 & 3: false',
  },
  'Minimum Spanning Trees': {
    code: `const edges = [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5], [2, 3, 8]].sort((a, b) => a[2] - b[2]);\nconst p = [0, 1, 2, 3];\nconst find = x => (p[x] === x ? x : (p[x] = find(p[x])));\nlet mstWeight = 0;\nfor (const [u, v, w] of edges) {\n  if (find(u) !== find(v)) { p[find(u)] = find(v); mstWeight += w; }\n}\nconsole.log("MST Total Weight:", mstWeight);`,
    expectedOutput: 'MST Total Weight: 8',
  },
  'Advanced Sliding Window': {
    code: `function longestUniqueSubstring(s) {\n  const seen = new Map();\n  let left = 0, best = 0;\n  for (let right = 0; right < s.length; right++) {\n    if (seen.has(s[right]) && seen.get(s[right]) >= left) left = seen.get(s[right]) + 1;\n    seen.set(s[right], right);\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}\nconsole.log("Longest unique (abcabcbb):", longestUniqueSubstring("abcabcbb"));`,
    expectedOutput: 'Longest unique (abcabcbb): 3',
  },
  'Advanced Bit Manipulation': {
    code: `function countSetBits(n) {\n  let count = 0;\n  while (n > 0) { n &= (n - 1); count++; }\n  return count;\n}\nconst isPowerOfTwo = (n) => n > 0 && (n & (n - 1)) === 0;\nconsole.log("Set bits in 29:", countSetBits(29), "| 16 power of 2:", isPowerOfTwo(16));`,
    expectedOutput: 'Set bits in 29: 4 | 16 power of 2: true',
  },
};

export function resolveRunnableLessonExample(
  lang: SupportedTutorialLanguage,
  title: string,
  codeExample: string,
  expectedOutput: string
): { codeExample: string; expectedOutput: string } {
  if (lang === 'python' && title === 'Data Visualization') {
    return {
      codeExample: `data = [("Jan", 3), ("Feb", 6), ("Mar", 4)]\nfor month, val in data:\n    print(f"{month}: {'#' * val} ({val})")`,
      expectedOutput: 'Jan: ### (3)\nFeb: ###### (6)\nMar: #### (4)',
    };
  }
  if (lang === 'javascript' && JS_RUNNABLE_CODE_OVERRIDES[title]) {
    return {
      codeExample: JS_RUNNABLE_CODE_OVERRIDES[title].code,
      expectedOutput: expectedOutput || JS_RUNNABLE_CODE_OVERRIDES[title].expectedOutput,
    };
  }
  return { codeExample, expectedOutput };
}

export function shouldIncludeLessonInLearn(
  lang: SupportedTutorialLanguage,
  chapter: string,
  title: string
): boolean {
  if (lang !== 'javascript') return true;
  if (/^(Workout|Final Workout)\s*:/i.test(title.trim())) return false;
  if (/(CTCI Framework|System Design|Logic & Math)/i.test(chapter)) return false;
  if (/^(Behavioral:|Resume Tips|Whiteboard Interview|Take-Home Assignment|Salary Negotiation|System Design:)/i.test(title.trim())) {
    return false;
  }
  return true;
}
