# CodeLOL — Complete Programming Lessons Curriculum (All Languages)

This document contains every chapter, lesson topic, explanation, code example, and expected output across all 6 languages in CodeLOL (`Python`, `JavaScript`, `C`, `C++`, `Java`, and `SQL`).

## Overview

| Language | Chapters | Lessons |
| --- | ---: | ---: |
| Python | 22 | 95 |
| JavaScript | 29 | 120 |
| TypeScript | 14 | 72 |
| C | 16 | 52 |
| C++ | 14 | 49 |
| Java | 19 | 56 |
| Go | 7 | 24 |
| Rust | 14 | 64 |
| Lua | 4 | 12 |
| SQL | 12 | 47 |
| **Total** | — | **591** |

---

# Python (22 Chapters, 95 Lessons)

## Chapter 1: Python Basics: Your First Code & Printing

### 🐍 Printing Text

**Explanation:** Python reads code from top to bottom. Use print() to display text, and always wrap your words inside single or double quotes.

**Deep Dive:** Teaching a computer to speak using print(). If you forget quotes around your words, Python panics and assumes you are referencing an imaginary variable named after your feelings. Like shouting at a toaster without pressing the lever down and wondering why breakfast isn't ready.

**Key Points:**
- Core concept: print() function
- Core concept: strings and quotes
- Core concept: single vs double quotes
- Core concept: comments (#)
- Where is the print statement?

```python
print("Hello, CodeLOL!")
```

**Expected Output:**
```text
Hello, CodeLOL!
```

### 🐍 Comments & Quotes

**Explanation:** In Python, words go inside quotes. Use '#' to write notes (comments) that Python ignores when running.

**Deep Dive:** Comments & Quotes: Comments are apologies to your future self.

**Key Points:**
- Core concept: print() function
- Core concept: strings and quotes
- Core concept: single vs double quotes
- Core concept: comments (#)
- Add a comment starting with #.

```python
# This is a friendly note
print('Python is easy!')
```

**Expected Output:**
```text
Python is easy!
```

### 🐍 Top to Bottom Execution

**Explanation:** Python runs each line one by one from top to bottom. Write statements in the order you want them executed.

**Deep Dive:** Top to Bottom Execution: Order matters—Python won't skip ahead for you!

**Key Points:**
- Core concept: print() function
- Core concept: strings and quotes
- Core concept: single vs double quotes
- Core concept: comments (#)
- Print both lines.

```python
print('Step 1: Start')
print('Step 2: Finish')
```

**Expected Output:**
```text
Step 1: Start
Step 2: Finish
```

### 🐍 Reading Error Messages & Debugging

**Explanation:** Learn to distinguish syntax errors from runtime errors and read Python tracebacks from the bottom line up.

**Deep Dive:** Reading Error Messages & Debugging: Read the last line of the traceback first—it literally tells you what broke.

**Key Points:**
- Core concept: print() function
- Core concept: strings and quotes
- Core concept: single vs double quotes
- Core concept: comments (#)
- Use print() with a defined variable.

```python
name = "CodeLOL"
print("Welcome", name)
# Uncommenting next line causes NameError:
# print(unknown_var)
```

**Expected Output:**
```text
Welcome CodeLOL
```

### 🐍 Integer Division & Floating-Point Precision

**Explanation:** Compare true division (/), floor division (//), and why round() tames binary floating-point quirks.

**Deep Dive:** Integer Division & Floating-Point Precision: 0.1 + 0.2 is 0.30000000000000004 in binary—round() saves your sanity.

**Key Points:**
- Core concept: print() function
- Core concept: strings and quotes
- Core concept: single vs double quotes
- Core concept: comments (#)
- Try floor division (//) or round().

```python
print(7 / 2, 7 // 2)
print(round(0.1 + 0.2, 2))
```

**Expected Output:**
```text
3.5 3
0.3
```

### 🐍 The math Module & PEP 8 Style

**Explanation:** Use Python's math module for square roots and rounding, while keeping code clean with PEP 8 formatting.

**Deep Dive:** The math Module & PEP 8 Style: PEP 8 is Python's dress code—4 spaces and clean variable names.

**Key Points:**
- Core concept: print() function
- Core concept: strings and quotes
- Core concept: single vs double quotes
- Core concept: comments (#)
- Import the built-in math module.

```python
import math
radius = 3
area = math.pi * (radius ** 2)
print(round(area, 2), int(math.sqrt(49)))
```

**Expected Output:**
```text
28.27 7
```

## Chapter 2: Variables: Named Boxes for Your Data

### 🐍 Creating Variables

**Explanation:** A variable is just a labeled box to store numbers or text using the '=' sign. No need to declare data types manually.

**Deep Dive:** Variables are just sticky notes slapped onto cardboard boxes in memory. Python has commitment issues: you can store an integer, dump it out, and replace it with a paragraph of text two seconds later without batting an eye.

**Key Points:**
- Core concept: Variables
- Core concept: assignment (=)
- Core concept: integers
- Core concept: strings
- Define variables name and age.

```python
name = "Mano"
age = 21
print(name)
print(age)
```

**Expected Output:**
```text
Mano
21
```

### 🐍 Text in Variables

**Explanation:** Variables can hold text (strings inside quotes) or numbers. Python automatically figures out the data type.

**Deep Dive:** Text in Variables: A string is forever, like a bad tattoo.

**Key Points:**
- Core concept: Variables
- Core concept: assignment (=)
- Core concept: integers
- Core concept: strings
- Print with the name variable.

```python
name = "Mano"
print("Hello, " + name)
```

**Expected Output:**
```text
Hello, Mano
```

### 🐍 Updating Variables

**Explanation:** You can change what is inside the box anytime by assigning a new value using '='.

**Deep Dive:** Updating Variables: Variables can change—that's why they are called variables!

**Key Points:**
- Core concept: Variables
- Core concept: assignment (=)
- Core concept: integers
- Core concept: strings
- Update age and print it.

```python
age = 21
age = age + 1
print(age)
```

**Expected Output:**
```text
22
```

### 🐍 Python Data Types & Casting

**Explanation:** Check a variable's type with type() and convert between numbers and strings using int(), float(), and str().

**Deep Dive:** Python Data Types & Casting: Casting turns text '42' into math-ready 42.

**Key Points:**
- Core concept: Variables
- Core concept: assignment (=)
- Core concept: integers
- Core concept: strings
- Use int(), float(), str(), or type().

```python
x = int("42")
y = float(3)
print(type(x).__name__, x + y)
```

**Expected Output:**
```text
int 45.0
```

### 🐍 String Slicing & Methods

**Explanation:** Extract substrings using slicing s[start:end] and clean text with .upper(), .strip(), and .replace().

**Deep Dive:** String Slicing & Methods: Slicing chops strings cleanly without a kitchen knife.

**Key Points:**
- Core concept: Variables
- Core concept: assignment (=)
- Core concept: integers
- Core concept: strings
- Try slicing [start:end] or .upper().

```python
txt = "  Hello Python!  "
clean = txt.strip().upper()
print(clean[0:5])
```

**Expected Output:**
```text
HELLO
```

### 🐍 F-Strings & Escape Characters

**Explanation:** Use f-strings like f"Score: {score}" to inject variables directly into strings.

**Deep Dive:** F-Strings & Escape Characters: F-strings are the cleanest way to format text in Python.

**Key Points:**
- Core concept: Variables
- Core concept: assignment (=)
- Core concept: integers
- Core concept: strings
- Use an f-string like f"...".

```python
name = "CodeLOL"
level = 5
print(f"Welcome to {name} Level {level}!")
```

**Expected Output:**
```text
Welcome to CodeLOL Level 5!
```

## Chapter 3: Expressions & Operators

### 🐍 Arithmetic & Precedence

**Explanation:** PEMDAS applies. Use parentheses to be explicit.

**Deep Dive:** Using == checks if two people are wearing identical clothes; using 'is' checks if they are literally the exact same clone standing in physical space. Confusing them is how you accidentally marry your twin's reflection.

**Key Points:**
- Core concept: Primary expressions
- Core concept: attribute references
- Core concept: subscriptions
- Core concept: slicing
- Do some multiplication.

```python
result = 10 + 2 * 5
print(result)
```

**Expected Output:**
```text
20
```

### 🐍 Identity vs Equality

**Explanation:** == checks value, `is` checks memory identity.

**Deep Dive:** Identity vs Equality: They might look twins, but they live in different houses.

**Key Points:**
- Core concept: Primary expressions
- Core concept: attribute references
- Core concept: subscriptions
- Core concept: slicing
- Use the 'is' keyword.

```python
a = [1]
b = [1]
print(a == b, a is b)
```

**Expected Output:**
```text
True False
```

### 🐍 Walrus Operator

**Explanation:** The := operator assigns and returns a value.

**Deep Dive:** Walrus Operator: It's a walrus. It assigns while it looks at you.

**Key Points:**
- Core concept: Primary expressions
- Core concept: attribute references
- Core concept: subscriptions
- Core concept: slicing
- Use := operator.

```python
if (n := len([1,2,3])) > 2:
    print(n)
```

**Expected Output:**
```text
3
```

### 🐍 Python Booleans (Truthy & Falsy)

**Explanation:** Comparisons return True or False, and bool(value) checks whether a value is truthy or falsy.

**Deep Dive:** Python Booleans (Truthy & Falsy): Empty pockets and zero both evaluate to False.

**Key Points:**
- Core concept: Primary expressions
- Core concept: attribute references
- Core concept: subscriptions
- Core concept: slicing
- Use bool() or a comparison.

```python
print(10 > 9)
print(bool("Hello"))
print(bool(0))
```

**Expected Output:**
```text
True
True
False
```

### 🐍 Logical & Membership Operators

**Explanation:** Use 'and', 'or', 'not' for logic, and 'in' to check if an item is inside a list or string.

**Deep Dive:** Logical & Membership Operators: Python reads almost like plain English.

**Key Points:**
- Core concept: Primary expressions
- Core concept: attribute references
- Core concept: subscriptions
- Core concept: slicing
- Use 'and', 'or', 'not', or 'in'.

```python
fruits = ["apple", "mango"]
print("mango" in fruits and len(fruits) == 2)
```

**Expected Output:**
```text
True
```

### 🐍 Operator Precedence & Ternary Expressions

**Explanation:** Understand operator evaluation order and write clean one-line decisions with Python's conditional expression.

**Deep Dive:** Operator Precedence & Ternary Expressions: Parentheses beat guessing—when in doubt, wrap it in ().

**Key Points:**
- Core concept: Primary expressions
- Core concept: attribute references
- Core concept: subscriptions
- Core concept: slicing
- Write a one-line 'x if cond else y' expression.

```python
score = 82
result = 2 + 3 * 4
grade = "Pass" if score >= 50 else "Retry"
print(result, grade)
```

**Expected Output:**
```text
14 Pass
```

## Chapter 4: Statements & Control Flow

### 🐍 If-Elif-Else

**Explanation:** Branching logic with conditionals.

**Deep Dive:** Decisions and loops dictate execution traffic. An infinite while loop with no exit condition is your brain at 3:00 AM replaying an awkward conversation from 2017 on an endless, un-skippable loop until your battery dies.

**Key Points:**
- Core concept: Expression/assignment
- Core concept: pass
- Core concept: del
- Core concept: return
- Use if statement.

```python
age = 18
if age >= 18:
    print('Adult')
else:
    print('Kid')
```

**Expected Output:**
```text
Adult
```

### 🐍 Loops and Else

**Explanation:** For and while loops can have an else clause if no break happens.

**Deep Dive:** Loops and Else: An else on a loop? Yes, it's a thing.

**Key Points:**
- Core concept: Expression/assignment
- Core concept: pass
- Core concept: del
- Core concept: return
- Use the loop else clause.

```python
for i in range(3):
    pass
else:
    print('Done smoothly')
```

**Expected Output:**
```text
Done smoothly
```

### 🐍 Match/Case

**Explanation:** Structural pattern matching introduced in 3.10.

**Deep Dive:** Match/Case: Match case: finally a switch statement, but cooler.

**Key Points:**
- Core concept: Expression/assignment
- Core concept: pass
- Core concept: del
- Core concept: return
- Use match statement.

```python
status = 404
match status:
    case 404:
        print('Not found')
    case _:
        print('Other')
```

**Expected Output:**
```text
Not found
```

### 🐍 While, Do-While Pattern, Break & Continue

**Explanation:** Repeat with while, emulate do-while using 'while True: ... break', exit early with break, and skip a turn with continue.

**Deep Dive:** While, Do-While Pattern, Break & Continue: Always increment your counter, or live in an infinite loop.

**Key Points:**
- Core concept: Expression/assignment
- Core concept: pass
- Core concept: del
- Core concept: return
- Write a while loop.

```python
i = 1
while i <= 5:
    if i == 3:
        break
    print(i)
    i += 1
```

**Expected Output:**
```text
1
2
```

### 🐍 For Loops & range()

**Explanation:** Use 'for x in range(n):' to repeat a known number of times.

**Deep Dive:** For Loops & range(): range(1, 4) stops right before 4.

**Key Points:**
- Core concept: Expression/assignment
- Core concept: pass
- Core concept: del
- Core concept: return
- Write a for loop.

```python
for x in range(1, 4):
    print("Step", x)
```

**Expected Output:**
```text
Step 1
Step 2
Step 3
```

### 🐍 Nested Loops & Matrix Patterns

**Explanation:** Use nested for loops to process 2D grids, multiplication tables, and coordinate pairs.

**Deep Dive:** Nested Loops & Matrix Patterns: Nested loops are a clock: the minute hand spins full circles for every hour.

**Key Points:**
- Core concept: Expression/assignment
- Core concept: pass
- Core concept: del
- Core concept: return
- Place an inner for loop inside an outer for loop.

```python
for row in range(1, 3):
    for col in range(1, 3):
        print(f"({row},{col})", end=" ")
    print()
```

**Expected Output:**
```text
(1,1) (1,2) 
(2,1) (2,2)
```

## Chapter 5: Built-in Functions

### 🐍 Enumerate

**Explanation:** Get index and value at the same time.

**Deep Dive:** Python bundles a Swiss Army knife so you don't rebuild basic counting using rocks and sticks. Running eval() on raw user input is the digital equivalent of leaving your front door unlocked, inviting a burglar in, and handing them your bank PIN.

**Key Points:**
- Core concept: abs
- Core concept: all
- Core concept: any
- Core concept: enumerate
- Use enumerate().

```python
items = ['a', 'b']
for idx, val in enumerate(items):
    print(idx, val)
```

**Expected Output:**
```text
0 a
1 b
```

### 🐍 Zip

**Explanation:** Iterate over multiple iterables in parallel.

**Deep Dive:** Zip: Zipper for your data, don't get caught.

**Key Points:**
- Core concept: abs
- Core concept: all
- Core concept: any
- Core concept: enumerate
- Use zip().

```python
a = [1, 2]
b = ['x', 'y']
for n, l in zip(a, b):
    print(n, l)
```

**Expected Output:**
```text
1 x
2 y
```

### 🐍 Eval & Exec

**Explanation:** Execute strings as code. Dangerous if untrusted.

**Deep Dive:** Eval & Exec: Evaluating untrusted strings is asking for trouble.

**Key Points:**
- Core concept: abs
- Core concept: all
- Core concept: any
- Core concept: enumerate
- Use eval().

```python
result = eval('2 + 3')
print(result)
```

**Expected Output:**
```text
5
```

### 🐍 Python Math (min, max, abs, pow)

**Explanation:** Compute min, max, absolute values, and powers with built-ins or import math.

**Deep Dive:** Python Math (min, max, abs, pow): Built-in math keeps your calculator in the drawer.

**Key Points:**
- Core concept: abs
- Core concept: all
- Core concept: any
- Core concept: enumerate
- Use min(), max(), abs(), or math.

```python
import math
print(max(5, 10, 25), int(math.sqrt(64)))
```

**Expected Output:**
```text
25 8
```

### 🐍 Input & String Formatting

**Explanation:** Format outputs cleanly with f-strings and convert user inputs when doing math.

**Deep Dive:** Input & String Formatting: input() always hands you text until you cast it.

**Key Points:**
- Core concept: abs
- Core concept: all
- Core concept: any
- Core concept: enumerate
- Use print() to display formatted text.

```python
price = 49
print(f"The price is {price:.2f} dollars")
```

**Expected Output:**
```text
The price is 49.00 dollars
```

### 🐍 Splitting, Joining & dir()/help()

**Explanation:** Break text apart with .split(), reassemble it with .join(), and explore methods with dir().

**Deep Dive:** Splitting, Joining & dir()/help(): split() chops strings into lists; join() glues them back cleanly.

**Key Points:**
- Core concept: abs
- Core concept: all
- Core concept: any
- Core concept: enumerate
- Use .split() or .join() on strings.

```python
tags = "python,openstax,codelol".split(",")
print(" | ".join(tags))
```

**Expected Output:**
```text
python | openstax | codelol
```

## Chapter 6: Reserved Keywords

### 🔑 Python Keywords & Reserved Words

**Explanation:** Python reserves ~35 keywords for syntax—never use them as variable names.

**Key Points:**
- Expected output when run cleanly: Total Python keywords:

```python
import keyword
print('Total Python keywords:', len(keyword.kwlist))
print('First 5:', keyword.kwlist[:5])
```

**Expected Output:**
```text
Total Python keywords:
```

## Chapter 7: Built-in Exceptions Hierarchy

### 🐍 ZeroDivisionError

**Explanation:** Don't divide by zero.

**Deep Dive:** An airbag for your application. Dividing by zero and expecting Python to solve it is like asking a calculator to perform magic tricks. Exceptions catch the runtime disaster before your server crashes and burns down the cloud infrastructure.

**Key Points:**
- Core concept: BaseException
- Core concept: Exception
- Core concept: ArithmeticError
- Core concept: LookupError
- Catch the specific error.

```python
try:
    print(1/0)
except ZeroDivisionError:
    print('Caught!')
```

**Expected Output:**
```text
Caught!
```

### 🐍 Lookup Errors

**Explanation:** IndexError for lists, KeyError for dicts.

**Deep Dive:** Lookup Errors: Looking for something that's not there.

**Key Points:**
- Core concept: BaseException
- Core concept: Exception
- Core concept: ArithmeticError
- Core concept: LookupError
- Catch the KeyError.

```python
try:
    {}[1]
except KeyError:
    print('Key missing')
```

**Expected Output:**
```text
Key missing
```

### 🐍 Type & Value Errors

**Explanation:** TypeError is bad operations, ValueError is bad data.

**Deep Dive:** Type & Value Errors: You can't force a word to be a number.

**Key Points:**
- Core concept: BaseException
- Core concept: Exception
- Core concept: ArithmeticError
- Core concept: LookupError
- Catch the ValueError.

```python
try:
    int('abc')
except ValueError:
    print('Bad value')
```

**Expected Output:**
```text
Bad value
```

### 🐍 try / except / else / finally

**Explanation:** Handle runtime errors gracefully with try/except/else/finally without crashing your program.

**Deep Dive:** try / except / else / finally: finally always runs—even when your code tries to bail out early.

**Key Points:**
- Core concept: BaseException
- Core concept: Exception
- Core concept: ArithmeticError
- Core concept: LookupError
- Use try and except blocks.

```python
try:
    num = int("42")
except ValueError:
    print("Bad number")
else:
    print("Parsed:", num)
finally:
    print("Done!")
```

**Expected Output:**
```text
Parsed: 42
Done!
```

### 🐍 Raising Exceptions with raise

**Explanation:** Validate inputs and signal invalid states explicitly using the raise keyword.

**Deep Dive:** Raising Exceptions with raise: Failing fast with raise saves hours of mystery debugging later.

**Key Points:**
- Core concept: BaseException
- Core concept: Exception
- Core concept: ArithmeticError
- Core concept: LookupError
- Use raise to throw an exception on invalid input.

```python
def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
    return age

print(set_age(21))
```

**Expected Output:**
```text
21
```

## Chapter 8: Built-in Data Structures & Collections

### 🐍 Lists (Dynamic Arrays)

**Explanation:** Mutable, ordered sequences. O(1) append.

**Deep Dive:** Lists are chaotic gym bags where you dump everything together. Tuples are sealed glass display cases you can never change. Dictionaries are labeled shelves that give you instant O(1) lookups instead of rifling through dirty laundry.

**Key Points:**
- Core concept: Lists
- Core concept: Tuples
- Core concept: Dictionaries
- Core concept: Sets
- Append to the list.

```python
lst = [1, 2]
lst.append(3)
print(lst)
```

**Expected Output:**
```text
[1, 2, 3]
```

### 🐍 Dictionaries (Hash Tables)

**Explanation:** Key-value pairs. O(1) lookup.

**Deep Dive:** Dictionaries (Hash Tables): Dictionaries know exactly where everything is.

**Key Points:**
- Core concept: Lists
- Core concept: Tuples
- Core concept: Dictionaries
- Core concept: Sets
- Define a dictionary.

```python
d = {'a': 1}
print(d['a'])
```

**Expected Output:**
```text
1
```

### 🐍 Sets (Unique)

**Explanation:** Hash-based unique collections.

**Deep Dive:** Sets (Unique): No duplicates allowed in the VIP section.

**Key Points:**
- Core concept: Lists
- Core concept: Tuples
- Core concept: Dictionaries
- Core concept: Sets
- Define a set.

```python
s = {1, 2, 2}
print(s)
```

**Expected Output:**
```text
{1, 2}
```

### 🐍 Tuples (Immutable Sequences)

**Explanation:** Tuples store ordered items that cannot be modified after creation.

**Deep Dive:** Tuples (Immutable Sequences): Tuples are lists that refuse to change.

**Key Points:**
- Core concept: Lists
- Core concept: Tuples
- Core concept: Dictionaries
- Core concept: Sets
- Create a tuple using parentheses.

```python
coords = (10, 20)
x, y = coords
print(x + y)
```

**Expected Output:**
```text
30
```

### 🐍 List & Dictionary Methods

**Explanation:** Use .get(key, default) on dictionaries to avoid KeyError when a key might be missing.

**Deep Dive:** List & Dictionary Methods: .get() saves you from embarrassing KeyErrors.

**Key Points:**
- Core concept: Lists
- Core concept: Tuples
- Core concept: Dictionaries
- Core concept: Sets
- Use a list or dictionary method.

```python
scores = {"Alice": 90}
scores["Bob"] = 85
print(scores.get("Charlie", 0), len(scores))
```

**Expected Output:**
```text
0 2
```

### 🐍 Nested Collections & Dict Comprehensions

**Explanation:** Access nested lists/dicts cleanly and construct dictionaries dynamically with dict comprehensions.

**Deep Dive:** Nested Collections & Dict Comprehensions: Dict comprehensions turn 5 lines of loops into 1 crisp lookup table.

**Key Points:**
- Core concept: Lists
- Core concept: Tuples
- Core concept: Dictionaries
- Core concept: Sets
- Use a dictionary comprehension {k: v for ...}.

```python
prices = {"tea": 10, "coffee": 20}
doubled = {k: v * 2 for k, v in prices.items()}
print(doubled["coffee"])
```

**Expected Output:**
```text
40
```

## Chapter 9: Functions, Scope, & Closures

### 🐍 Args & Kwargs

**Explanation:** Variable length arguments.

**Deep Dive:** Functions package reusable work. The mutable default argument trap (def add(x=[])) means whoever visited the factory yesterday left their dirty dishes behind, and every new visitor is forced to eat off them because the default object never resets.

**Key Points:**
- Core concept: Positional-only
- Core concept: Keyword-only
- Core concept: *args
- Core concept: **kwargs
- Use **kwargs.

```python
def f(*args, **kwargs):
    print(args, kwargs)
f(1, a=2)
```

**Expected Output:**
```text
(1,) {'a': 2}
```

### 🐍 The Default Argument Trap

**Explanation:** Never use [] as a default. Use None.

**Deep Dive:** The Default Argument Trap: Ghosts of previous calls will haunt your list.

**Key Points:**
- Core concept: Positional-only
- Core concept: Keyword-only
- Core concept: *args
- Core concept: **kwargs
- Use None as default.

```python
def bad(item, lst=[]):
    lst.append(item)
    return lst
print(bad(1))
print(bad(2))  # Oops
def good(item, lst=None):
    lst = lst or []
    lst.append(item)
    return lst
print(good(3))
print(good(4))
```

**Expected Output:**
```text
[1]
[1, 2]
[3]
[4]
```

### 🐍 Closures

**Explanation:** Functions returning functions retaining state.

**Deep Dive:** Closures: It remembers everything, like an elephant.

**Key Points:**
- Core concept: Positional-only
- Core concept: Keyword-only
- Core concept: *args
- Core concept: **kwargs
- Create an inner function.

```python
def outer(x):
    def inner(y):
        return x+y
    return inner
print(outer(5)(3))
```

**Expected Output:**
```text
8
```

### 🐍 Lambda Functions

**Explanation:** Write concise one-line anonymous functions with lambda.

**Deep Dive:** Lambda Functions: Lambda: one line, zero ceremony.

**Key Points:**
- Core concept: Positional-only
- Core concept: Keyword-only
- Core concept: *args
- Core concept: **kwargs
- Define a lambda function.

```python
double = lambda x: x * 2
print(double(7))
```

**Expected Output:**
```text
14
```

### 🐍 Variable Scope & global

**Explanation:** Understand local vs global scope and the global keyword.

**Deep Dive:** Variable Scope & global: Local variables stay inside their function walls.

**Key Points:**
- Core concept: Positional-only
- Core concept: Keyword-only
- Core concept: *args
- Core concept: **kwargs
- Define a function to test scope.

```python
x = 10
def update():
    global x
    x = 25
update()
print(x)
```

**Expected Output:**
```text
25
```

### 🐍 Recursion Basics: Base & Recursive Case

**Explanation:** Write recursive functions safely by always defining a clear base case before the recursive call.

**Deep Dive:** Recursion Basics: Base & Recursive Case: Recursion without a base case is an infinite mirror selfie.

**Key Points:**
- Core concept: Positional-only
- Core concept: Keyword-only
- Core concept: *args
- Core concept: **kwargs
- Call the function inside itself with a base case.

```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

**Expected Output:**
```text
120
```

## Chapter 10: File Handling & System Integration

### 🐍 Context Managers & File I/O

**Explanation:** Always open files using the with context manager. It guarantees the file descriptor is closed automatically, even if exceptions occur.

**Deep Dive:** Accessing storage on disk. Opening a file without the 'with' context manager is like checking into a hotel room, leaving the door wide open with your passport on the table, and boarding a plane to another country.

**Key Points:**
- Core concept: open() file modes (r, w, a, r+)
- Core concept: Context managers with
- Core concept: pathlib.Path navigation
- Core concept: JSON serialization & parsing
- Use a with context manager.

```python
import tempfile
with tempfile.NamedTemporaryFile(mode='w+', delete=True) as f:
    f.write('File saved safely!')
    f.seek(0)
    print(f.read())
```

**Expected Output:**
```text
File saved safely!
```

### 🐍 Modern Paths with Pathlib

**Explanation:** Replace brittle string concatenation with pathlib.Path for cross-platform file path manipulation.

**Deep Dive:** Modern Paths with Pathlib: String concatenation for paths is a crime against operating systems.

**Key Points:**
- Core concept: open() file modes (r, w, a, r+)
- Core concept: Context managers with
- Core concept: pathlib.Path navigation
- Core concept: JSON serialization & parsing
- Import Path from pathlib.

```python
from pathlib import Path
p = Path('codelol') / 'lessons' / 'data.json'
print(p.name, p.suffix)
```

**Expected Output:**
```text
data.json .json
```

### 🐍 JSON & Statistics Standard Library

**Explanation:** The standard library includes json for structured data serialization and statistics for instant metrics.

**Deep Dive:** JSON & Statistics Standard Library: Why calculate averages manually when statistics.mean() exists?

**Key Points:**
- Core concept: open() file modes (r, w, a, r+)
- Core concept: Context managers with
- Core concept: pathlib.Path navigation
- Core concept: JSON serialization & parsing
- Import json.

```python
import json, statistics
data = json.loads('{"scores": [80, 90, 100]}')
print(statistics.mean(data['scores']))
```

**Expected Output:**
```text
90
```

### 🐍 Python Dates & Modules

**Explanation:** Use 'import datetime' to work with dates and format them cleanly.

**Deep Dive:** Python Dates & Modules: Modules save you from writing everything from scratch.

**Key Points:**
- Core concept: open() file modes (r, w, a, r+)
- Core concept: Context managers with
- Core concept: pathlib.Path navigation
- Core concept: JSON serialization & parsing
- Import the datetime module.

```python
import datetime
d = datetime.date(2026, 12, 9)
print(d.strftime("%Y-%m-%d"))
```

**Expected Output:**
```text
2026-12-09
```

### 🐍 Python RegEx (re Module)

**Explanation:** Search and extract patterns in strings using Python's built-in re module.

**Deep Dive:** Python RegEx (re Module): RegEx is Ctrl+F with superpowers.

**Key Points:**
- Core concept: open() file modes (r, w, a, r+)
- Core concept: Context managers with
- Core concept: pathlib.Path navigation
- Core concept: JSON serialization & parsing
- Import the 're' module.

```python
import re
txt = "Learn Python in 2026"
print(re.findall(r"\d+", txt))
```

**Expected Output:**
```text
['2026']
```

### 🐍 CSV Parsing & __name__ == '__main__'

**Explanation:** Parse structured CSV rows with Python's csv module and protect module entrypoints with __name__ == '__main__'.

**Deep Dive:** CSV Parsing & __name__ == '__main__': __name__ == '__main__' stops imported helpers from running the whole party.

**Key Points:**
- Core concept: open() file modes (r, w, a, r+)
- Core concept: Context managers with
- Core concept: pathlib.Path navigation
- Core concept: JSON serialization & parsing
- Import Python's built-in csv module.

```python
import csv, io
data = "name,score\nAsha,95\nRavi,88"
rows = list(csv.DictReader(io.StringIO(data)))
print(rows[0]["name"], rows[0]["score"])
```

**Expected Output:**
```text
Asha 95
```

## Chapter 11: Data Structures

### 🐍 Stacks (LIFO)

**Explanation:** A Stack follows Last-In-First-Out. In Python, you can just use a list with append() and pop().

**Deep Dive:** A Stack is Last-In-First-Out, exactly like your browser tabs—the last silly article you opened is the first one you slam shut when your boss walks by. A Queue is First-In-First-Out, like waiting in line at the DMV hoping your ticket gets called before you die of old age.

**Key Points:**
- Core concept: Stacks
- Core concept: Queues
- Core concept: Linked Lists
- Core concept: Trees
- Make sure you wrote the code.

```python
stack = []
stack.append(1)
stack.append(2)
print(stack.pop())
```

**Expected Output:**
```text
2
```

### 🐍 Queues (FIFO)

**Explanation:** A Queue follows First-In-First-Out. Use collections.deque for O(1) pops from the left.

**Deep Dive:** Queues (FIFO): Just a line at the grocery store. No cutting.

**Key Points:**
- Core concept: Stacks
- Core concept: Queues
- Core concept: Linked Lists
- Core concept: Trees
- Make sure you wrote the code.

```python
from collections import deque
q = deque([1, 2, 3])
q.popleft()
print(q[0])
```

**Expected Output:**
```text
2
```

### 🥞 Python Stacks & Queues

**Explanation:** Stacks are Last-In First-Out; Queues are First-In First-Out.

**Key Points:**
- Expected output when run cleanly: Stack pop (LIFO): 20

```python
from collections import deque
stack = []
stack.append(10)
stack.append(20)
print('Stack pop (LIFO):', stack.pop())

queue = deque(['A', 'B'])
print('Queue popleft (FIFO):', queue.popleft())
```

**Expected Output:**
```text
Stack pop (LIFO): 20
```

### 🌳 Python Linked Lists & Trees Intro

**Explanation:** Nodes + pointers build Linked Lists and Binary Trees in Python.

**Key Points:**
- Expected output when run cleanly: Linked List: [1, 2, 3]

```python
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.nxt = nxt

head = Node(1, Node(2, Node(3)))
curr = head
vals = []
while curr:
    vals.append(curr.val)
    curr = curr.nxt
print('Linked List:', vals)
```

**Expected Output:**
```text
Linked List: [1, 2, 3]
```

## Chapter 12: Algorithms

### 🐍 Binary Search

**Explanation:** Finds an item in a sorted array in O(log N) time by repeatedly dividing the search interval in half.

**Deep Dive:** Binary Search: Don't read the whole dictionary to find one word.

**Key Points:**
- Core concept: Stacks
- Core concept: Queues
- Core concept: Linked Lists
- Core concept: Trees
- Make sure you wrote the code.

```python
def bin_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return f'Found at index {mid}'
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return 'Not Found'
print(bin_search([1, 2, 3, 4, 5], 3))
```

**Expected Output:**
```text
Found at index 2
```

### ⚡ Searching & Sorting Algorithms

**Explanation:** Sort once in O(N log N), then Binary Search in O(log N).

**Key Points:**
- Expected output when run cleanly: Index of 7: 3

```python
def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

nums = sorted([9, 2, 7, 4, 1])
print('Sorted:', nums, 'Index of 7:', binary_search(nums, 7))
```

**Expected Output:**
```text
Index of 7: 3
```

### 🧠 Two Pointers & Dynamic Programming

**Explanation:** Cache subproblem answers in DP instead of recomputing the same work.

**Key Points:**
- Expected output when run cleanly: Fib(10): 55

```python
def fib_dp(n):
    dp = [0, 1]
    for i in range(2, n + 1):
        dp.append(dp[i - 1] + dp[i - 2])
    return dp[n]

print('Fib(10):', fib_dp(10))
```

**Expected Output:**
```text
Fib(10): 55
```

## Chapter 13: Object-Oriented Programming (OOP)

### 🐍 Classes and Instances

**Explanation:** Define blueprints.

**Deep Dive:** Classes are blueprints for houses; objects are the questionable structures built from them. Inheriting from four classes at once without understanding Method Resolution Order (MRO) is how you summon an architectural monstrosity that barks, drives, and crashes your database.

**Key Points:**
- Core concept: __new__
- Core concept: __init__
- Core concept: MRO
- Core concept: C3 Linearization
- Define a class.

```python
class Car:
    def __init__(self, brand):
        self.brand = brand
c = Car('Toyota')
print(c.brand)
```

**Expected Output:**
```text
Toyota
```

### 🐍 Dataclasses

**Explanation:** Less boilerplate for data containers.

**Deep Dive:** Dataclasses: Writing less code is always the goal.

**Key Points:**
- Core concept: __new__
- Core concept: __init__
- Core concept: MRO
- Core concept: C3 Linearization
- Use the decorator.

```python
from dataclasses import dataclass
@dataclass
class Point:
    x: int
    y: int
print(Point(1, 2))
```

**Expected Output:**
```text
Point(x=1, y=2)
```

### 🐍 MRO (Method Resolution Order)

**Explanation:** How Python resolves multiple inheritance.

**Deep Dive:** MRO (Method Resolution Order): Who do you inherit from first? The C3 knows.

**Key Points:**
- Core concept: __new__
- Core concept: __init__
- Core concept: MRO
- Core concept: C3 Linearization
- Check the MRO.

```python
class A: pass
class B(A): pass
print(B.mro())
```

**Expected Output:**
```text
[<class '__main__.B'>, <class '__main__.A'>, <class 'object'>]
```

### 🐍 Inheritance & super()

**Explanation:** Reuse parent class behavior with inheritance and super().

**Deep Dive:** Inheritance & super(): Inheritance lets child classes borrow their parent's superpowers.

**Key Points:**
- Core concept: __new__
- Core concept: __init__
- Core concept: MRO
- Core concept: C3 Linearization
- Create a subclass inheriting from a parent class.

```python
class Animal:
    def speak(self): return "Sound"
class Dog(Animal):
    def speak(self): return "Woof"
print(Dog().speak())
```

**Expected Output:**
```text
Woof
```

### 🐍 Polymorphism & Iterators

**Explanation:** Loop over different objects sharing the same interface cleanly.

**Deep Dive:** Polymorphism & Iterators: Same method call, different behavior for every object.

**Key Points:**
- Core concept: __new__
- Core concept: __init__
- Core concept: MRO
- Core concept: C3 Linearization
- Define classes demonstrating polymorphism.

```python
class Cat:
    def move(self): return "Walk"
class Bird:
    def move(self): return "Fly"
for pet in (Cat(), Bird()):
    print(pet.move())
```

**Expected Output:**
```text
Walk
Fly
```

### 🐍 Operator Overloading & Mixin Classes

**Explanation:** Customize +, ==, and reusable capabilities in Python classes using dunder methods and mixins.

**Deep Dive:** Operator Overloading & Mixin Classes: With __add__, even your custom classes know how to do math.

**Key Points:**
- Core concept: __new__
- Core concept: __init__
- Core concept: MRO
- Core concept: C3 Linearization
- Implement __add__(self, other) on your class.

```python
class Score:
    def __init__(self, pts):
        self.pts = pts
    def __add__(self, other):
        return Score(self.pts + other.pts)

total = Score(10) + Score(25)
print(total.pts)
```

**Expected Output:**
```text
35
```

## Chapter 14: Special (Dunder) Methods Reference

### 🐍 Str and Repr

**Explanation:** __str__ is for users, __repr__ is for devs.

**Deep Dive:** Secret handshake hooks that teach Python how to treat your custom objects like native types. If you don't define __repr__, Python refers to your object as an anonymous memory hexadecimal address, essentially saying: 'I exist, but I have zero self-respect.'

**Key Points:**
- Core concept: __str__
- Core concept: __repr__
- Core concept: __getitem__
- Core concept: __setitem__
- Define __str__.

```python
class A:
    def __str__(self): return 'str'
    def __repr__(self): return 'repr'
print(str(A()), repr(A()))
```

**Expected Output:**
```text
str repr
```

### 🐍 Container Emulation

**Explanation:** __getitem__ lets you use [] on objects.

**Deep Dive:** Container Emulation: Pretending to be a list is fun.

**Key Points:**
- Core concept: __str__
- Core concept: __repr__
- Core concept: __getitem__
- Core concept: __setitem__
- Define __getitem__.

```python
class C:
    def __getitem__(self, key): return key * 2
print(C()[5])
```

**Expected Output:**
```text
10
```

### 🐍 Context Managers

**Explanation:** __enter__ and __exit__ for the 'with' statement.

**Deep Dive:** Context Managers: Always clean up after yourself.

**Key Points:**
- Core concept: __str__
- Core concept: __repr__
- Core concept: __getitem__
- Core concept: __setitem__
- Define __enter__.

```python
class CTX:
    def __enter__(self): return self
    def __exit__(self, *args): pass
with CTX() as c:
    print('Inside')
```

**Expected Output:**
```text
Inside
```

## Chapter 15: Advanced Iteration & Generators

### 🐍 Comprehensions

**Explanation:** Concise way to create lists.

**Deep Dive:** Loading a 20GB dataset directly into a Python list feeds your RAM into a burning furnace. Generators practice weaponized laziness using 'yield': they produce one single crumb of data only when you knock on the door and ask for it.

**Key Points:**
- Core concept: Comprehensions
- Core concept: Generators
- Core concept: lazy evaluation
- Core concept: yield from
- Write a comprehension.

```python
sq = [x*x for x in range(3)]
print(sq)
```

**Expected Output:**
```text
[0, 1, 4]
```

### 🐍 Generators

**Explanation:** Yield produces values lazily.

**Deep Dive:** Generators: Lazy evaluation is a feature, not a bug.

**Key Points:**
- Core concept: Comprehensions
- Core concept: Generators
- Core concept: lazy evaluation
- Core concept: yield from
- Use the yield keyword.

```python
def g():
    yield 1
    yield 2
for v in g():
    print(v)
```

**Expected Output:**
```text
1
2
```

### 🐍 Yield From

**Explanation:** Delegate to sub-generators.

**Deep Dive:** Yield From: Passing the buck to another generator.

**Key Points:**
- Core concept: Comprehensions
- Core concept: Generators
- Core concept: lazy evaluation
- Core concept: yield from
- Use yield from.

```python
def g1():
    yield from [1, 2]
print(list(g1()))
```

**Expected Output:**
```text
[1, 2]
```

## Chapter 16: Metaprogramming & Advanced Language Constructs

### 🐍 Properties

**Explanation:** Managed attribute access.

**Deep Dive:** Syntactic plastic surgery. A decorator intercepts a function, wraps it in logging, timing, or security bubble-wrap, and sends it on its way without touching the code inside the function itself.

**Key Points:**
- Core concept: Properties
- Core concept: Descriptors
- Core concept: Decorators
- Core concept: functools.wraps
- Use @property.

```python
class C:
    @property
    def x(self): return 5
print(C().x)
```

**Expected Output:**
```text
5
```

### 🐍 Decorators

**Explanation:** Functions that wrap functions.

**Deep Dive:** Decorators: Wrapping your code like a present.

**Key Points:**
- Core concept: Properties
- Core concept: Descriptors
- Core concept: Decorators
- Core concept: functools.wraps
- Use @ syntax.

```python
def dec(f):
    def wrap():
        print('Hi')
        f()
    return wrap
@dec
def say(): pass
say()
```

**Expected Output:**
```text
Hi
```

### 🐍 Metaclasses

**Explanation:** Classes that create classes.

**Deep Dive:** Metaclasses: Inception, but for Python classes.

**Key Points:**
- Core concept: Properties
- Core concept: Descriptors
- Core concept: Decorators
- Core concept: functools.wraps
- Define a metaclass.

```python
class M(type): pass
class C(metaclass=M): pass
print(type(C))
```

**Expected Output:**
```text
<class '__main__.M'>
```

## Chapter 17: Asynchronous Programming & Concurrency

### 🐍 Async/Await Basics

**Explanation:** Define coroutines with async def.

**Deep Dive:** Synchronous code stands at the coffee counter staring blankly at the barista until the cup is handed over. Asynchronous code takes a buzzer token, sits down, answers emails, and only walks back when the buzzer vibrates.

**Key Points:**
- Core concept: Coroutines
- Core concept: async def
- Core concept: await
- Core concept: asyncio
- Define an async function.

```python
import asyncio
async def main():
    print('Hello')
asyncio.run(main())
```

**Expected Output:**
```text
Hello
```

### 🐍 Awaiting Coroutines

**Explanation:** Use await to pause execution.

**Deep Dive:** Awaiting Coroutines: Don't forget to await, or it never happens.

**Key Points:**
- Core concept: Coroutines
- Core concept: async def
- Core concept: await
- Core concept: asyncio
- Await the coroutine.

```python
import asyncio
async def f(): return 1
async def m():
    print(await f())
asyncio.run(m())
```

**Expected Output:**
```text
1
```

### 🐍 Asyncio Tasks

**Explanation:** Run coroutines concurrently.

**Deep Dive:** Asyncio Tasks: Multitasking for code.

**Key Points:**
- Core concept: Coroutines
- Core concept: async def
- Core concept: await
- Core concept: asyncio
- Use create_task.

```python
import asyncio
async def t(): return 2
async def m():
    task = asyncio.create_task(t())
    print(await task)
asyncio.run(m())
```

**Expected Output:**
```text
2
```

## Chapter 18: Static Typing & The Type System

### 🐍 Basic Type Hints

**Explanation:** Annotate variables and returns.

**Deep Dive:** Sticking label tags onto your code variables. Python ignores them at runtime anyway, but your IDE uses them to scream at you in red squiggly lines before you embarrass yourself in front of senior engineers.

**Key Points:**
- Core concept: Type hints
- Core concept: annotations
- Core concept: unions
- Core concept: generics
- Add type hints.

```python
def add(x: int, y: int) -> int:
    return x + y
print(add(1, 2))
```

**Expected Output:**
```text
3
```

### 🐍 Unions & Optionals

**Explanation:** When a value can be multiple types.

**Deep Dive:** Unions & Optionals: It's optional, like your attendance.

**Key Points:**
- Core concept: Type hints
- Core concept: annotations
- Core concept: unions
- Core concept: generics
- Use Optional.

```python
from typing import Union, Optional
val: Optional[int] = None
print(val)
```

**Expected Output:**
```text
None
```

### 🐍 Protocols (Duck Typing)

**Explanation:** Structural subtyping in Python.

**Deep Dive:** Protocols (Duck Typing): If it walks like a duck, type hint it as a Duck.

**Key Points:**
- Core concept: Type hints
- Core concept: annotations
- Core concept: unions
- Core concept: generics
- Import Protocol.

```python
from typing import Protocol
class Duck(Protocol):
    def quack(self): pass
print('Done')
```

**Expected Output:**
```text
Done
```

## Chapter 19: CPython Internals, Memory Management & The GIL

### 🐍 Reference Counting

**Explanation:** sys.getrefcount shows active references.

**Deep Dive:** The Global Interpreter Lock (GIL) is a stubborn security bouncer that only allows one thread to execute Python bytecode at a time, turning your expensive 16-core CPU into a single-lane toll booth.

**Key Points:**
- Core concept: Reference counting
- Core concept: Garbage collection
- Core concept: Integer interning
- Core concept: Compilation pipeline
- Check refcount.

```python
import sys
a = []
print(sys.getrefcount(a))
```

**Expected Output:**
```text
2
```

### 🐍 Integer Interning

**Explanation:** Small ints are pre-allocated.

**Deep Dive:** Integer Interning: Python hoards small numbers just in case.

**Key Points:**
- Core concept: Reference counting
- Core concept: Garbage collection
- Core concept: Integer interning
- Core concept: Compilation pipeline
- Use identity check.

```python
a = 256
b = 256
print(a is b)
x = 257
y = 257
print(x is y)
```

**Expected Output:**
```text
True
True
```

### 🐍 The Bytecode (dis)

**Explanation:** Disassemble Python into CPython bytecode.

**Deep Dive:** The Bytecode (dis): Looking at the matrix code.

**Key Points:**
- Core concept: Reference counting
- Core concept: Garbage collection
- Core concept: Integer interning
- Core concept: Compilation pipeline
- Disassemble it.

```python
import dis
def f(): pass
dis.dis(f)
```

**Expected Output:**
```text
2           0 RESUME                   0
              2 RETURN_CONST             0 (None)
```

## Chapter 20: Data Science Libraries

### 🐍 NumPy & Pandas Basics

**Explanation:** Introduction to vectorized operations and DataFrames.

**Deep Dive:** Running loops over 5 million numbers in plain Python takes 4 business days. NumPy and Pandas bypass Python entirely, firing raw C-level arrays directly into memory at lightning speed.

**Key Points:**
- Core concept: NumPy arrays
- Core concept: Pandas dataframes
- Core concept: SciPy
- Core concept: Matplotlib plots & charts
- Make sure you wrote the code.

```python
import pandas as pd
df = pd.DataFrame({'Roasts': [100, 200]})
print(df)
```

**Expected Output:**
```text
   Roasts
0     100
1     200
```

### 🐍 Vectorized Operations

**Explanation:** NumPy arrays allow you to apply mathematical operations across an entire array without writing explicit loops.

**Deep Dive:** Vectorized Operations: Looping through NumPy is like walking next to your Ferrari.

**Key Points:**
- Core concept: NumPy arrays
- Core concept: Pandas dataframes
- Core concept: SciPy
- Core concept: Matplotlib plots & charts
- Make sure you wrote the code.

```python
import numpy as np
arr = np.array([1, 2, 3])
print(arr * 10)
```

**Expected Output:**
```text
[10 20 30]
```

### 🐍 Data Visualization

**Explanation:** Visualizing data is crucial. Matplotlib creates plots to understand data distributions.

**Deep Dive:** Data Visualization: A chart is worth a thousand CSV rows.

**Key Points:**
- Core concept: NumPy arrays
- Core concept: Pandas dataframes
- Core concept: SciPy
- Core concept: Matplotlib plots & charts
- Make sure you wrote the code.

```python
import matplotlib
print('Matplotlib is ready to plot!')
```

**Expected Output:**
```text
Matplotlib is ready to plot!
```

### 🐍 Exploratory Data Analysis (EDA)

**Explanation:** Compute summary statistics (mean, median, min, max) to inspect datasets before modeling.

**Deep Dive:** Exploratory Data Analysis (EDA): Never trust a dataset you haven't checked for weird outliers first.

**Key Points:**
- Core concept: NumPy arrays
- Core concept: Pandas dataframes
- Core concept: SciPy
- Core concept: Matplotlib plots & charts
- Calculate mean or median using statistics.

```python
import statistics
scores = [72, 85, 90, 88, 95]
print("Mean:", statistics.mean(scores), "Median:", statistics.median(scores))
```

**Expected Output:**
```text
Mean: 86 Median: 88
```

## Chapter 21: Machine Learning Engine

### 🐍 Train/Test Split

**Explanation:** You must divide your data to train the model on one chunk and test it on unseen data to prevent overfitting.

**Deep Dive:** Teaching a program by showing it examples rather than rules. Evaluating a model on the exact data it trained on is like giving an exam paper to a student the night before—100% score on the test, but total failure when real life happens.

**Key Points:**
- Core concept: Mean/Median/Mode
- Core concept: Standard Deviation
- Core concept: Regression trees
- Core concept: K-means
- Make sure you wrote the code.

```python
data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
split_idx = int(len(data) * 0.8)
train, test = data[:split_idx], data[split_idx:]
print(f'Train: {len(train)} | Test: {len(test)}')
```

**Expected Output:**
```text
Train: 8 | Test: 2
```

### 🐍 Regression vs Classification

**Explanation:** Regression predicts a continuous number. Classification predicts a category.

**Deep Dive:** Regression vs Classification: If it's a number, regress. If it's a dog, classify.

**Key Points:**
- Core concept: Mean/Median/Mode
- Core concept: Standard Deviation
- Core concept: Regression trees
- Core concept: K-means
- Make sure you wrote the code.

```python
xs = [1, 2, 3, 4]
ys = [2, 4, 6, 8]
mean_x = sum(xs) / len(xs)
mean_y = sum(ys) / len(ys)
slope = sum((x - mean_x) * (y - mean_y) for x, y in zip(xs, ys)) / sum((x - mean_x) ** 2 for x in xs)
intercept = mean_y - slope * mean_x
pred = slope * 6 + intercept
label = 'High' if pred >= 10 else 'Low'
print(f'Predicted: {pred:.1f} | Class: {label}')
```

**Expected Output:**
```text
Predicted: 12.0 | Class: High
```

### 🐍 Confusion Matrix

**Explanation:** A confusion matrix shows True Positives, False Positives, True Negatives, and False Negatives.

**Deep Dive:** Confusion Matrix: It's called a confusion matrix because it confuses beginners.

**Key Points:**
- Core concept: Mean/Median/Mode
- Core concept: Standard Deviation
- Core concept: Regression trees
- Core concept: K-means
- Make sure you wrote the code.

```python
y_true = [1, 0, 1, 1, 0]
y_pred = [1, 1, 1, 0, 0]
tp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)
fp = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 1)
tn = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 0)
fn = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 0)
print(f'TP: {tp} | FP: {fp} | TN: {tn} | FN: {fn}')
```

**Expected Output:**
```text
TP: 2 | FP: 1 | TN: 1 | FN: 1
```

## Chapter 22: Databases (SQL & NoSQL)

### 🐍 Relational vs NoSQL

**Explanation:** SQL databases use tables and strict schemas. NoSQL databases use flexible JSON-like documents.

**Deep Dive:** The permanent storage layer. Putting raw user text directly into an SQL query string is like leaving your front door wide open with a giant neon sign that says: 'Free real estate for hackers to drop all tables.'

**Key Points:**
- Core concept: Connecting
- Core concept: CRUD operations
- Core concept: Queries
- Core concept: Joins
- Make sure you wrote the code.

```python
import sqlite3
conn = sqlite3.connect(':memory:')
cur = conn.cursor()
cur.execute('CREATE TABLE users (id INTEGER, name TEXT)')
cur.execute('INSERT INTO users VALUES (1, ?)', ('Asha',))
sql_row = cur.execute('SELECT * FROM users').fetchone()
nosql_doc = {'id': 1, 'name': 'Asha'}
print(f'SQL: {sql_row} | NoSQL: {nosql_doc}')
```

**Expected Output:**
```text
SQL: (1, 'Asha') | NoSQL: {'id': 1, 'name': 'Asha'}
```

### 🐍 CRUD Operations

**Explanation:** CRUD stands for Create, Read, Update, Delete. These are the four basic functions of persistent storage.

**Deep Dive:** CRUD Operations: Without CRUD, your app is just an amnesiac calculator.

**Key Points:**
- Core concept: Connecting
- Core concept: CRUD operations
- Core concept: Queries
- Core concept: Joins
- Make sure you wrote the code.

```python
import sqlite3
conn = sqlite3.connect(':memory:')
cur = conn.cursor()
cur.execute('CREATE TABLE scores (name TEXT, pts INTEGER)')
cur.execute('INSERT INTO scores VALUES (?, ?)', ('Asha', 80))
cur.execute('UPDATE scores SET pts = ? WHERE name = ?', (95, 'Asha'))
after_update = cur.execute('SELECT * FROM scores').fetchall()
cur.execute('DELETE FROM scores WHERE name = ?', ('Asha',))
remaining = len(cur.execute('SELECT * FROM scores').fetchall())
print(f'Updated: {after_update} | Remaining: {remaining}')
```

**Expected Output:**
```text
Updated: [('Asha', 95)] | Remaining: 0
```

### 🐍 SQL Injections (Security)

**Explanation:** Never concatenate user input directly into a SQL query. Always use parameterized queries.

**Deep Dive:** SQL Injections (Security): Bobby Tables says hi.

**Key Points:**
- Core concept: Connecting
- Core concept: CRUD operations
- Core concept: Queries
- Core concept: Joins
- Make sure you wrote the code.

```python
import sqlite3
conn = sqlite3.connect(':memory:')
cur = conn.cursor()
cur.execute('CREATE TABLE users (name TEXT)')
cur.execute('INSERT INTO users VALUES (?)', ('admin',))
attacker_input = "' OR '1'='1"
rows = cur.execute('SELECT name FROM users WHERE name = ?', (attacker_input,)).fetchall()
print(f'Blocked injection, rows: {len(rows)}')
```

**Expected Output:**
```text
Blocked injection, rows: 0
```

---

# JavaScript (29 Chapters, 120 Lessons)

## Chapter 1: The Absolute Basics

### 📦 Variables

**Explanation:** A memory box to store values (like a storage box with a label).

**Key Points:**
- Expected output when run cleanly: Label says: Leftover Biryani
- Your code runs, but it doesn't actually declare a variable. Use 'let' or 'const'.

```javascript
let fridgeLabel = 'Leftover Biryani';
let actualFood = 'Frozen Dal';
console.log('Label says:', fridgeLabel);
console.log('Mom actually put:', actualFood);
```

**Expected Output:**
```text
Label says: Leftover Biryani
```

### 📊 Data Types

**Explanation:** The specific category of data (Number, Text, True/False) so the computer knows how to handle it.

**Key Points:**
- Your code runs, but doesn't seem to check any data types. Try using the 'typeof' operator!

```javascript
let status = 'It\'s Complicated';
let singles = 1;
let isHappy = false;
console.log(typeof status, typeof singles, typeof isHappy);
```

### 🤫 Comments

**Explanation:** Secret notes inside code for human eyes only; the computer completely ignores them.

**Key Points:**
- Your code runs, but it looks like you forgot to write a comment!

```javascript
// This is a single line comment
let x = 10; /* This is a 
multi-line comment */
console.log(x);
```

### 🖨️ Input/Output Basics

**Explanation:** Input is data given to the computer; Output is the final result it prints back.

**Key Points:**
- You need to print something using console.log() or similar.

```javascript
let secret = 'I love coding';
console.log('The secret is:', secret);
```

### 🏋️ Workout: Basics Builder

**Explanation:** Validating conditions before executing a block of code.

**Key Points:**
- Start by declaring a variable using let or const.
- Don't forget to print the greeting using console.log.

```javascript
// Create a variable 'playerName' and print a greeting.
```

## Chapter 2: Logic & Control Flow

### 🔁 For Loops

**Explanation:** Code that repeats an exact, pre-determined number of times.

**Key Points:**
- Your code runs, but it doesn't actually use a 'for' loop yet — give it another shot!
- Your loop didn't seem to iterate multiple times. Make sure your loop condition allows it to run more than once!

```javascript
for (let minutes = 1; minutes <= 5; minutes++) {
  console.log('Scrolling reel #' + minutes);
}
```

### ☕ While Loops

**Explanation:** Code that keeps repeating continuously until a specific condition stops it.

**Key Points:**
- Your code runs, but it doesn't actually use a 'while' loop yet — give it another shot!
- Your loop didn't seem to iterate multiple times. Check your condition!

```javascript
let broke = false;
let cups = 0;
while (!broke && cups < 3) {
  console.log('One more chai!');
  cups++;
}
```

### 🔀 Conditionals (if/else)

**Explanation:** Branching decisions: do one action if a condition is true, otherwise do something else.

**Key Points:**
- Your code runs, but you didn't use an 'if' statement to make a decision.

```javascript
let isBored = true;
if (isBored) {
  console.log('Opening Insta...');
} else {
  console.log('Writing code!');
}
```

### 🕹️ Switch Statements

**Explanation:** Cleanly picking one exact match out of a long list of choices.

**Key Points:**
- Your code runs, but it doesn't use a 'switch' statement.
- Make sure you have at least one 'case' in your switch block.

```javascript
let day = 3;
switch(day) {
  case 1: console.log('Monday'); break;
  case 3: console.log('Wednesday'); break;
  default: console.log('Other day');
}
```

### 🏋️ Workout: Logic & Flow

**Explanation:** Making complex branching decisions using multiple conditions.

**Key Points:**
- Use a for loop to count down.
- Use an if statement inside the loop.
- Make sure your loop runs multiple times.

```javascript
// Write a loop that counts down from 3, then says 'GO!'
```

### 🔄 Do...While Loops

**Explanation:** Run first, check the condition second—guaranteed at least one execution.

**Key Points:**
- Expected output when run cleanly: Ran once with: 5
- Use a do { ... } while (...) loop.

```javascript
let count = 5;
do {
  console.log('Ran once with:', count);
  count++;
} while (count < 3);
```

**Expected Output:**
```text
Ran once with: 5
```

### ⏭️ Break & Continue in Loops

**Explanation:** break stops the whole loop; continue skips just this one round.

**Key Points:**
- Expected output when run cleanly: 1
- Use break or continue inside a loop.

```javascript
for (let i = 1; i <= 6; i++) {
  if (i === 3) continue;
  if (i === 5) break;
  console.log(i);
}
```

**Expected Output:**
```text
1
2
4
```

## Chapter 3: Data Structures

### 📚 Arrays

**Explanation:** An ordered list holding multiple items under a single variable name.

**Key Points:**
- Your code runs, but it doesn't look like you created or used an array [] yet.

```javascript
let family = ['Uncle', 'Aunty', 'Cousin'];
console.log(family[0]); // Uncle is at index 0
```

### 🏷️ Objects

**Explanation:** Data stored as labeled Key-Value pairs describing one single entity.

**Key Points:**
- Your code runs, but you didn't define an object {} yet.

```javascript
let person = {
  name: 'Shafiq',
  age: 21,
  patience: 0
};
console.log(person.name);
```

### 🛒 Array Push/Pop Methods

**Explanation:** push adds an item to the end; pop kicks the last item out.

**Key Points:**
- Try using the .push() or .pop() methods on an array.

```javascript
let cart = ['Apples', 'Milk'];
cart.push('Cookies'); // Add to end
cart.pop(); // Remove last (Cookies)
console.log(cart);
```

### 🔪 String Slice/Split Methods

**Explanation:** slice copies a portion; split breaks a string into an array.

**Key Points:**
- Use the .slice() or .split() methods on a string.

```javascript
let word = 'JavaScript';
console.log(word.slice(0, 4)); // Java
console.log(word.split('S')); // ['Java', 'cript']
```

### 🏋️ Workout: Data Mastery

**Explanation:** Searching and retrieving specific elements from an array or object.

**Key Points:**
- Create an array for your inventory.
- Use a loop to go through your inventory.
- Use .push to add an item to the array.

```javascript
// Create an inventory array and add items to it using a loop.
```

### 🔁 Array map(), filter() & reduce()

**Explanation:** Transform, filter, and summarize arrays cleanly without manual for loops.

**Key Points:**
- Expected output when run cleanly: [4,8] 12
- Use .map(), .filter(), or .reduce().

```javascript
const nums = [1, 2, 3, 4];
const evensDoubled = nums.filter(n => n % 2 === 0).map(n => n * 2);
const sum = evensDoubled.reduce((acc, n) => acc + n, 0);
console.log(evensDoubled, sum);
```

**Expected Output:**
```text
[4,8] 12
```

### 📦 Destructuring, Spread & Rest (...)

**Explanation:** Unpack values cleanly with destructuring and copy/merge with `...`.

**Key Points:**
- Expected output when run cleanly: Asha Dev [1,2,3,4]
- Use destructuring or spread (...).

```javascript
const user = { name: "Asha", role: "Dev" };
const { name, role } = user;
const merged = [...[1, 2], 3, 4];
console.log(name, role, merged);
```

**Expected Output:**
```text
Asha Dev [1,2,3,4]
```

## Chapter 4: Functions & Scope

### 🤖 Functions

**Explanation:** A reusable mini-machine that takes inputs, does work, and returns an answer whenever called.

**Key Points:**
- Your code runs, but you need to define a function to complete this lesson.
- Make sure your function returns a value using the 'return' keyword.

```javascript
function orderBiryani(isSpicy) {
  if (isSpicy) return '🔥 Spicy Biryani';
  return 'Normal Biryani';
}
console.log(orderBiryani(true));
```

### 🔭 Variable Scope

**Explanation:** Boundary rules defining where a variable exists and where it cannot be accessed.

**Key Points:**
- Try declaring a local variable using 'let' inside a function or block.

```javascript
let globalGossip = 'Everyone knows';
function myHouse() {
  let secret = 'Only I know';
  console.log(globalGossip);
}
myHouse();
```

### 🛑 Constants vs Variables

**Explanation:** const is locked forever; let can be reassigned whenever you want.

**Key Points:**
- Make sure you declare a constant using 'const'.

```javascript
const PI = 3.14159;
// PI = 3; // This would cause an error!
console.log('PI is', PI);
```

### 🏋️ Workout: Function Architect

**Explanation:** Using a function to perform the same operation on multiple data points.

**Key Points:**
- Define a function to calculate the total.
- Make sure your function returns the total damage.

```javascript
// Create a function that calculates total damage.
```

### 🏹 Arrow Functions (=>)

**Explanation:** Shorter, cleaner function syntax with implicit returns.

**Key Points:**
- Expected output when run cleanly: Hello, CodeLOL! 10
- Use an arrow function (=>).

```javascript
const greet = (name) => `Hello, ${name}!`;
const add = (a, b) => a + b;
console.log(greet("CodeLOL"), add(4, 6));
```

**Expected Output:**
```text
Hello, CodeLOL! 10
```

## Chapter 5: The Weird Parts

### 🔄 Type Conversion

**Explanation:** Forcing data to switch from one type to another (e.g., text "5" into actual number 5).

**Key Points:**
- Try explicitly converting a type using Number() or String().

```javascript
let a = '5' + 1;
let b = '5' - 1;
console.log('a = ' + a + ', b = ' + b);
```

### 🕳️ Null vs Undefined

**Explanation:** undefined means you forgot to assign a value; null means you intentionally marked it empty.

**Key Points:**
- Try explicitly using 'null' or checking for 'undefined'.

```javascript
let forgotToAssign;
let emptyOnPurpose = null;
console.log(forgotToAssign, emptyOnPurpose);
```

### 🎭 Truthy/Falsy Values

**Explanation:** Sneaky values that act as true or false when dumped inside an if statement.

**Key Points:**
- Use an 'if' statement to test if a value is truthy or falsy.

```javascript
if ('false') { console.log('This runs because string is truthy!'); }
if (0) { console.log('This won\'t run'); }
```

### 🐛 Basic Debugging

**Explanation:** Finding where the code blew up, understanding error logs, and removing the bug.

**Key Points:**
- Try using console.log() to debug!

```javascript
let codeWorks = false;
// console.log('Trying to find the bug...');
console.log('Found it! Typo.');
```

### 🏋️ Workout: Bug Hunter

**Explanation:** Debugging a specific issue in a large block of code.

**Key Points:**
- Create a safe function.
- Check for missing or undefined data!

```javascript
// Write a safe function that handles missing data.
```

## Chapter 6: Essential Syntax

### ➕ Operators

**Explanation:** Symbols that perform calculations or comparisons (+, -, *, &&, ===).

**Key Points:**
- Try using a comparison operator like == or === to compare values.

```javascript
let score = 95;
let cousinScore = '95';
console.log(score == cousinScore); // true (loose)
console.log(score === cousinScore); // false (strict!)
```

### 🧵 String Basics

**Explanation:** Wrapping letters and sentences safely inside quotes (" " or ' ').

**Key Points:**
- Try concatenating (adding) two strings together using the + operator.

```javascript
let msg = 'Hello';
let name = "Shafiq";
console.log(msg + ' ' + name); // concatenation
```

### 🧮 Basic Math Operations

**Explanation:** Standard arithmetic: addition, subtraction, division, and modulo (% for remainder).

**Key Points:**
- Use the modulo operator (%) to find the remainder.

```javascript
let slices = 5;
let friends = 2;
let leftover = slices % friends;
console.log('Leftover slices:', leftover);
```

### ❓ Ternary Operator

**Explanation:** A compact, one-line shortcut for a basic if / else statement.

**Key Points:**
- Your code runs, but you need to use the ternary operator (? :) for this exercise.

```javascript
let marks = 85;
let result = (marks > 40) ? 'Pass 🎉' : 'Fail 💀';
console.log(result);
```

### 📝 Template Literals

**Explanation:** Using backticks and ${} to cleanly drop variables directly inside sentences.

**Key Points:**
- Try using backticks (`) and ${} to insert a variable into your string.

```javascript
let name = 'Batman';
let city = 'Gotham';
console.log(`${name} protects ${city}`);
```

### 🪆 Nested Loops

**Explanation:** Placing one loop inside another loop so it repeats completely on every single outer step.

**Key Points:**
- You need a loop inside another loop for this exercise.

```javascript
for (let i = 1; i <= 2; i++) {
  for (let j = 1; j <= 2; j++) {
    console.log(`i=${i}, j=${j}`);
  }
}
```

### 🔥 Final Workout: The Ultimate Trial

**Explanation:** Using advanced array methods (like map, filter, reduce) to process data in one line.

**Key Points:**
- Create objects for the player and enemy.
- Use a loop for the battle sequence.
- Use a ternary operator to decide the winner.

```javascript
// Combine everything to build a mini-game logic.
```

### 🧾 JSON (stringify & parse)

**Explanation:** Pack objects into text with JSON.stringify() and unpack them with JSON.parse().

**Key Points:**
- Expected output when run cleanly: {"app":"CodeLOL","level":5} CodeLOL
- Use JSON.stringify() or JSON.parse().

```javascript
const obj = { app: "CodeLOL", level: 5 };
const text = JSON.stringify(obj);
const back = JSON.parse(text);
console.log(text, back.app);
```

**Expected Output:**
```text
{"app":"CodeLOL","level":5} CodeLOL
```

## Chapter 7: Reserved Keywords

### 🔑 JavaScript Keywords & Reserved Words

**Explanation:** JS reserved keywords control variables, flow, functions, classes, and async logic.

**Key Points:**
- Expected output when run cleanly: Core JS keywords:

```javascript
const keywords = ['let', 'const', 'function', 'return', 'if', 'else', 'for', 'class'];
console.log('Core JS keywords:', keywords.join(', '));
```

**Expected Output:**
```text
Core JS keywords:
```

## Chapter 8: The Big O

### ⏱️ Time Complexity

**Explanation:** Time complexity measures how the number of operations grows as the input size n increases. Big-O notation helps you compare algorithms before your code ever hits production.

```javascript
// O(1) - Instant
function getFirst(arr) { return arr[0]; }

// O(n) - Linear (Depends on size)
function logAll(arr) { arr.forEach(x => console.log(x)); }
```

### 💾 Space Complexity

**Explanation:** Space complexity tracks how much extra memory an algorithm allocates relative to its input size. Writing memory-efficient code keeps apps fast and prevents out-of-memory crashes.

```javascript
// O(1) Space - Using a single variable
let sum = 0;

// O(n) Space - Creating a new array based on input
let newArr = originalArr.map(x => x * 2);
```

## Chapter 9: Two Pointers & Sliding Window

### ✌️ Two Pointers

**Explanation:** The Two Pointers pattern uses two indices moving through an array or string—often from opposite ends or at different speeds. It turns many O(n^2) nested-loop problems into clean O(n) passes.

```javascript
let left = 0;
let right = arr.length - 1;
while(left < right) {
  // Do something smart
  left++; right--;
}
```

### 🪟 Sliding Window

**Explanation:** Sliding Window maintains a dynamic subarray or substring range that expands and shrinks as you scan once. It is ideal for finding longest substrings, max-sum subarrays, and fixed-size averages.

```javascript
let windowSum = 0;
// Add first k elements
for(let i=0; i<k; i++) windowSum += arr[i];
// Slide the window
for(let i=k; i<arr.length; i++) {
  windowSum += arr[i] - arr[i-k];
}
```

## Chapter 10: Hash Maps & Sets

### 🗺️ Hash Maps (Objects)

**Explanation:** Key-value data packet.

```javascript
let map = new Map();
map.set('Shafiq', 'Cool Guy');
console.log(map.get('Shafiq')); // O(1) Instant lookup!
```

### 🚫 Sets (Deduplication)

**Explanation:** Hash Maps (JavaScript Objects or Map) store key-value pairs for O(1) average-time lookups. They let you trade a little extra memory to eliminate slow nested searches.

```javascript
let mySet = new Set([1, 2, 2, 3, 3, 3]);
console.log([...mySet]); // [1, 2, 3]
```

## Chapter 11: Linked Lists

### 🔗 Singly Linked Lists

**Explanation:** A Singly Linked List stores elements in nodes where each node holds a value and a `next` pointer. Unlike arrays, inserting or removing at the head takes O(1) time without shifting elements.

```javascript
class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}
```

### 🐢 Fast & Slow Pointers (Tortoise & Hare)

**Explanation:** Fast & Slow Pointers advance two references at different speeds (1 step vs 2 steps) through a sequence. When there is a cycle, the fast pointer eventually laps and meets the slow pointer.

```javascript
let slow = head, fast = head;
while (fast && fast.next) {
  slow = slow.next;
  fast = fast.next.next;
  if (slow === fast) return true; // CYCLE!
}
```

## Chapter 12: Stacks & Queues

### 🥞 Stacks (LIFO)

**Explanation:** A Stack follows Last-In, First-Out (LIFO): the most recently pushed item is the first one popped. Stacks power undo history, bracket matching, and function call frames.

```javascript
let stack = [];
stack.push('Bottom');
stack.push('Top');
console.log(stack.pop()); // 'Top' comes off first
```

### 🚶 Queues (FIFO)

**Explanation:** A Queue follows First-In, First-Out (FIFO): items are added at the back and removed from the front. Queues are essential for task scheduling, print jobs, and Breadth-First Search.

```javascript
let queue = [];
queue.push('First Guy');
queue.push('Second Guy');
console.log(queue.shift()); // First Guy gets served
```

## Chapter 13: Recursion

### 🪞 Intro to Recursion

**Explanation:** Recursion is when a function solves a problem by calling itself on a smaller subproblem until it reaches a base case. Every recursive function needs a clear stopping condition to avoid infinite loops.

```javascript
function inception(n) {
  if (n === 0) return 'Wake up!'; // Base case
  return inception(n - 1);
}
```

### 📚 The Call Stack

**Explanation:** The Call Stack is the runtime stack that tracks active function calls and where execution should return next. Each function call pushes a frame onto the stack, and returning pops it off.

```javascript
function crashMe() {
  crashMe();
}
// crashMe(); // RangeError: Maximum call stack size exceeded
```

## Chapter 14: Object-Oriented Programming (OOP)

### 🏗️ Classes & Instances

**Explanation:** A class is a blueprint defining properties and methods, while an instance is a concrete object created with `new`. Classes help organize related state and behavior into reusable units.

```javascript
class Car {
  drive() { console.log('Vroom!'); }
}
const myCar = new Car(); // myCar is the Instance!
myCar.drive();
```

### 👷 The Constructor & 'this'

**Explanation:** The `constructor` method runs automatically when you create a new class instance to initialize its fields. Inside methods, `this` refers to the specific object instance being operated on.

```javascript
class User {
  constructor(name) {
    this.name = name; // Setting up THIS specific user
  }
}
const u1 = new User('Shafiq');
console.log(u1.name);
```

### 🧬 Inheritance (extends)

**Explanation:** Inheritance lets a child class reuse and extend properties and methods from a parent class using `extends`. Use `super()` inside the child constructor to invoke the parent constructor first.

```javascript
class Animal {
  breathe() { console.log('Breathing...'); }
}
class Dog extends Animal {
  bark() { console.log('Woof!'); }
}
const d = new Dog();
d.breathe(); d.bark();
```

### 🔒 Encapsulation (Private Fields)

**Explanation:** Encapsulation hides internal object state using `#private` fields so external code cannot mutate it directly. Exposing controlled getter/setter methods keeps your object invariants safe.

```javascript
class BankAccount {
  #balance = 0;
  deposit(amt) { this.#balance += amt; }
  getBalance() { return this.#balance; }
}
const account = new BankAccount();
// account.#balance; // ERROR! Private!
```

### 🎭 Polymorphism (Overriding)

**Explanation:** Polymorphism lets subclasses override a parent method with their own specialized implementation. Calling the same method name on different objects produces behavior tailored to each type.

```javascript
class Parent {
  speak() { console.log('Hello'); }
}
class Teenager extends Parent {
  speak() { console.log('Whatever'); } // Overriding!
}
new Teenager().speak();
```

### ⚡ Static Methods

**Explanation:** Static methods belong to the class itself rather than individual instances, and are called directly on the class name. They are great for utility functions and factory helpers.

```javascript
class MathHelper {
  static add(a, b) { return a + b; }
}
// No 'new' keyword needed!
console.log(MathHelper.add(5, 5));
```

## Chapter 15: Advanced Data Handling

### ⚠️ Error Handling (Try/Catch)

**Explanation:** Handling unexpected crashes gracefully without stopping the app.

**Key Points:**
- Use try/catch

```javascript
try { throw new Error('Oops'); } catch(e) { console.log(e.message); }
```

### 🔄 String Manipulation: Anagrams

**Explanation:** Two words with the exact same letters rearranged.

**Key Points:**
- Use split

```javascript
let isAnagram = (a, b) => a.split('').sort().join('') === b.split('').sort().join('');
```

### 🪞 String Manipulation: Palindromes

**Explanation:** A word that reads the same forwards and backward.

**Key Points:**
- Use reverse

```javascript
let isPal = s => s === s.split('').reverse().join('');
```

### 🧮 Matrix (2D Arrays) Traversal

**Explanation:** An array containing arrays, like a grid.

**Key Points:**
- Use brackets

```javascript
let mat = [[1,2],[3,4]]; console.log(mat[0][1]);
```

### 📅 Dates & Timestamps (Date)

**Explanation:** Format dates cleanly with toISOString() and measure time with Date.now().

**Key Points:**
- Expected output when run cleanly: 2026 2026-12-09
- Use Date or Date.now().

```javascript
const d = new Date('2026-12-09T00:00:00Z');
console.log(d.getUTCFullYear(), d.toISOString().slice(0, 10));
```

**Expected Output:**
```text
2026 2026-12-09
```

### 🔎 Regular Expressions (RegExp)

**Explanation:** Search, validate, and extract text patterns fast with RegExp.

**Key Points:**
- Expected output when run cleanly: true 42
- Use a regular expression literal /.../.

```javascript
const text = 'Order #42 ready';
console.log(/\d+/.test(text), text.match(/\d+/)[0]);
```

**Expected Output:**
```text
true 42
```

### 🔒 Closures & Lexical Scope

**Explanation:** Closures let inner functions remember outer variables privately.

**Key Points:**
- Expected output when run cleanly: 1 2
- Return an inner function that captures an outer variable.

```javascript
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
console.log(next(), next());
```

**Expected Output:**
```text
1 2
```

### 🧬 Prototypes & bind() / call()

**Explanation:** Control what `this` means using call(), apply(), and bind().

**Key Points:**
- Expected output when run cleanly: Hi Bugsy
- Use .call(), .apply(), or .bind().

```javascript
const hero = { name: 'Bugsy' };
function greet(prefix) { return `${prefix} ${this.name}`; }
console.log(greet.call(hero, 'Hi'));
```

**Expected Output:**
```text
Hi Bugsy
```

## Chapter 16: Sorting & Searching

### 🫧 Sorting: Bubble Sort

**Explanation:** Comparing adjacent elements and swapping them until the largest values bubble to the end.

**Key Points:**
- Expected output when run cleanly: [1, 2, 4, 5]
- Use nested for loops to bubble elements

```javascript
function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}
console.log(bubbleSort([5, 1, 4, 2]));
```

**Expected Output:**
```text
[1, 2, 4, 5]
```

### 🃏 Sorting: Insertion Sort

**Explanation:** Building a sorted array one element at a time by inserting each item into its proper position.

**Key Points:**
- Expected output when run cleanly: [1, 2, 3, 4]
- Use a while loop to shift elements

```javascript
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}
console.log(insertionSort([4, 3, 2, 1]));
```

**Expected Output:**
```text
[1, 2, 3, 4]
```

## Chapter 17: Async JavaScript

### ⏳ Callbacks & setTimeout

**Explanation:** Schedule work for later using callbacks and `setTimeout` without blocking the main thread.

**Key Points:**
- Expected output when run cleanly: Start
- Use setTimeout() with a callback.

```javascript
console.log('Start');
setTimeout(() => {
  console.log('Async callback ran!');
}, 0);
console.log('End');
```

**Expected Output:**
```text
Start
End
Async callback ran!
```

### 🤝 Promises (.then / .catch)

**Explanation:** Promises represent future async results cleanly with `.then()` and `.catch()`.

**Key Points:**
- Expected output when run cleanly: User: Asha
- Chain .then() on a Promise.

```javascript
const fetchUser = new Promise((resolve) => {
  resolve('User: Asha');
});
fetchUser
  .then((data) => console.log(data))
  .catch((err) => console.log('Error:', err));
```

**Expected Output:**
```text
User: Asha
```

### ⚡ async / await & try/catch

**Explanation:** Write clean, readable async code with `async`/`await` and `try/catch`.

**Key Points:**
- Expected output when run cleanly: Score: 99
- Use async and await with try/catch.

```javascript
async function loadScore() {
  try {
    const score = await Promise.resolve(99);
    console.log('Score:', score);
  } catch (err) {
    console.log('Failed:', err);
  }
}
loadScore();
```

**Expected Output:**
```text
Score: 99
```

### 🔁 The Event Loop (Microtasks vs Macrotasks)

**Explanation:** Understand execution order: Call Stack -> Microtasks (Promises) -> Macrotasks (`setTimeout`).

**Key Points:**
- Expected output when run cleanly: 1: Sync
- Compare Promise microtasks with setTimeout macrotasks.

```javascript
console.log('1: Sync');
setTimeout(() => console.log('4: Macrotask'), 0);
Promise.resolve().then(() => console.log('3: Microtask'));
console.log('2: Sync');
```

**Expected Output:**
```text
1: Sync
2: Sync
3: Microtask
4: Macrotask
```

## Chapter 18: Algorithms

### ⚡ JavaScript Binary Search & Sorting

**Explanation:** Always use `(a, b) => a - b` when sorting numbers in JavaScript.

**Key Points:**
- Expected output when run cleanly: Idx 8: 2

```javascript
function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
const nums = [10, 3, 8, 1].sort((a, b) => a - b);
console.log('Sorted:', nums, 'Idx 8:', binarySearch(nums, 8));
```

**Expected Output:**
```text
Idx 8: 2
```

## Chapter 19: Trees

### 🌲 Binary Trees

**Explanation:** A Binary Tree is a hierarchical structure where each node has at most two children: `left` and `right`. Trees naturally represent nested data such as DOM trees, file systems, and expressions.

```javascript
class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}
```

### 🔍 Binary Search Trees (BST)

**Explanation:** A Binary Search Tree keeps smaller values in the left subtree and larger values in the right subtree for every node. This ordering enables O(log n) average-case search, insert, and delete.

```javascript
function searchBST(root, val) {
  if (!root) return null;
  if (root.val === val) return root;
  if (val < root.val) return searchBST(root.left, val);
  return searchBST(root.right, val);
}
```

### 🤿 Depth First Search (DFS)

**Explanation:** Depth First Search explores as far down one branch as possible before backtracking to explore siblings. It is naturally implemented with recursion or an explicit stack.

```javascript
function dfs(node) {
  if (!node) return;
  console.log(node.val); // Pre-order
  dfs(node.left);
  dfs(node.right);
}
```

### 🌊 Breadth First Search (BFS)

**Explanation:** Breadth First Search visits a tree or graph level by level starting from the root or source node. Using a queue guarantees you find the shortest path in unweighted graphs.

```javascript
function bfs(root) {
  let queue = [root];
  while(queue.length) {
    let node = queue.shift(); // Dequeue
    console.log(node.val);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
}
```

## Chapter 20: Graphs

### 🕸️ Graph Basics

**Explanation:** A Graph models entities (vertices/nodes) and the connections between them (edges), which may be directed or undirected. Adjacency lists are the most common way to represent sparse graphs in code.

```javascript
// Adjacency List
const graph = {
  'Alice': ['Bob', 'Charlie'],
  'Bob': ['Alice'],
  'Charlie': ['Alice']
};
```

### 🧭 Graph Traversal

**Explanation:** Graph traversal visits every reachable vertex while tracking a `visited` set so cycles never cause infinite loops. Choosing DFS or BFS depends on whether you need path existence or shortest distance.

```javascript
let visited = new Set();
function dfsGraph(node) {
  if (visited.has(node)) return;
  visited.add(node);
  console.log(node);
  for (let neighbor of graph[node]) dfsGraph(neighbor);
}
```

## Chapter 21: Dynamic Programming

### 🧠 Memoization (Top-Down)

**Explanation:** Memoization caches the results of expensive recursive calls by their input arguments. Whenever the same subproblem appears again, the cached answer is returned in O(1) time.

```javascript
let memo = {};
function fib(n) {
  if (n <= 1) return n;
  if (memo[n]) return memo[n]; // Oh yeah, I know this!
  memo[n] = fib(n-1) + fib(n-2);
  return memo[n];
}
```

### 📊 Tabulation (Bottom-Up)

**Explanation:** Tabulation solves Dynamic Programming problems iteratively by filling a table from the smallest base cases up to the target. It avoids recursion stack overhead and makes space optimization easy.

```javascript
function fib(n) {
  let dp = [0, 1];
  for(let i = 2; i <= n; i++) {
    dp[i] = dp[i-1] + dp[i-2];
  }
  return dp[n];
}
```

## Chapter 22: Advanced Sorting

### 🗂️ Merge Sort

**Explanation:** Merge Sort is a divide-and-conquer algorithm that splits an array in half, sorts each half recursively, and merges them in O(n log n) time. It guarantees O(n log n) worst-case performance.

```javascript
function merge(left, right) {
  let res = [];
  while(left.length && right.length) {
    if(left[0] < right[0]) res.push(left.shift());
    else res.push(right.shift());
  }
  return [...res, ...left, ...right];
}
```

## Chapter 23: Advanced Algorithms

### 🧠 Quick Sort

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 0);
```

### 🧠 Advanced Recursion

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 1);
```

### 🧠 N-Queens Problem

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 2);
```

### 🧠 Heaps & Priority Queues

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 3);
```

### 🧠 Heap Sort

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 4);
```

### 🧠 Tries (Prefix Trees)

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 5);
```

### 🧠 DP: 1D

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 6);
```

### 🧠 DP: 2D

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 7);
```

### 🧠 DP: LCS

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 8);
```

### 🧠 Graphs: Dijkstra

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 9);
```

### 🧠 Graphs: Topo Sort

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 10);
```

### 🧠 Disjoint Set

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 11);
```

### 🧠 Minimum Spanning Trees

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 12);
```

### 🧠 Advanced Sliding Window

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 13);
```

### 🧠 Advanced Bit Manipulation

**Explanation:** Advanced algorithm concept.

**Key Points:**
- Just log it

```javascript
console.log('Expert Level ' + 14);
```

## Chapter 24: Async & Modern JS

### 🤝 Promises (.then & .catch)

**Explanation:** Promises represent future async results with .then() and .catch().

**Key Points:**
- Expected output when run cleanly: Data ready!
- Use Promise or .then().

```javascript
const p = Promise.resolve('Data ready!');
p.then(msg => console.log(msg));
```

**Expected Output:**
```text
Data ready!
```

### ⏳ Async / Await & Error Handling

**Explanation:** Write clean, readable async code with async/await and try/catch.

**Key Points:**
- Expected output when run cleanly: Score: 99
- Use an async function.

```javascript
async function getScore() {
  return 99;
}
getScore().then(s => console.log('Score:', s));
```

**Expected Output:**
```text
Score: 99
```

### 🎡 The Event Loop (Microtasks vs Macrotasks)

**Explanation:** Sync code runs first, then Promise microtasks, then setTimeout macrotasks.

**Key Points:**
- Expected output when run cleanly: 1: sync
- Compare sync code with Promise or setTimeout.

```javascript
console.log('1: sync');
Promise.resolve().then(() => console.log('2: microtask'));
console.log('3: sync');
```

**Expected Output:**
```text
1: sync
3: sync
2: microtask
```

### ⚡ Generators (function* & yield)

**Explanation:** Pause and resume functions lazily using `function*` and `yield`.

**Key Points:**
- Expected output when run cleanly: 1 2
- Use function* and yield.

```javascript
function* ids() {
  yield 1;
  yield 2;
}
const gen = ids();
console.log(gen.next().value, gen.next().value);
```

**Expected Output:**
```text
1 2
```

## Chapter 25: The CTCI Framework

### 🧠 The 5-Step Process

**Explanation:** Structured problem solving follows five steps: clarify constraints, trace examples, design a brute-force baseline, optimize bottlenecks, and test edge cases. Skipping straight to code leads to missed requirements.

```javascript
// Step 1: Clarify
// 'Can the array have negative numbers?'

// Step 2 & 3: Pseudo-code
/* 
  Loop through array
  Keep track of max sum
  Return max
*/

// Step 4: Code
function getMax(arr) {
  return Math.max(...arr);
}
```

## Chapter 26: Bit Manipulation

### 🤖 AND, OR, XOR

**Explanation:** Bitwise operators (`&`, `|`, `^`) manipulate individual binary bits inside integers in a single CPU cycle. XOR (`^`) is especially handy for finding unique elements or swapping values without a temp variable.

```javascript
// AND (&) - Both must be 1
console.log(5 & 1); // 1 (Is it odd?)

// XOR (^) - Must be DIFFERENT
console.log(5 ^ 5); // 0 (Destroys itself)
```

### ⏩ Bit Shifting

**Explanation:** Left shift (`<<`) multiplies an integer by powers of 2, while right shift (`>>`) divides by powers of 2 at the bit level. Bit shifting is fast and commonly used in flags, masks, and binary protocols.

```javascript
let num = 5;
console.log(num << 1); // 10 (Multiplied by 2!)
console.log(num >> 1); // 2 (Divided by 2 and floored!)
```

## Chapter 27: System Design

### 📈 Scalability 101

**Explanation:** Scalability is a system's ability to handle growing traffic by adding machines (horizontal scaling) or upgrading hardware (vertical scaling). Load balancers and stateless services are key building blocks.

```javascript
// Vertical Scaling: 
// Server.upgradeRAM('128GB');

// Horizontal Scaling:
// LoadBalancer.distribute([Server1, Server2, Server3]);
```

### ⚡ Caching (Redis/Memcached)

**Explanation:** Caching stores frequently read results in fast in-memory storage like Redis so requests avoid slow database queries. Cache invalidation and TTLs keep stale data under control.

```javascript
let cache = {};
async function getUser(id) {
  if (cache[id]) return cache[id]; // FAST!
  let user = await db.query('...'); // SLOW
  cache[id] = user;
  return user;
}
```

## Chapter 28: Logic & Math

### 🤯 Brain Teasers

**Explanation:** Coding brain teasers test whether you can spot invariants, parity, or mathematical patterns before writing loops. Simplifying small cases by hand often reveals an O(1) insight.

```javascript
// Step 1: Volume of Bus = Length * Width * Height
// Step 2: Volume of Golf Ball = 4/3 * PI * r^3
// Step 3: Divide Bus by Ball
// Step 4: Subtract 20% for seats and empty space
```

## Chapter 29: System Design & Interviews

### 💼 Pattern: Merge Intervals

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 0);
```

### 💼 Pattern: Two Heaps

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 1);
```

### 💼 Pattern: Top K

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 2);
```

### 💼 System Design: Load Balancing

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 3);
```

### 💼 System Design: SQL vs NoSQL

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 4);
```

### 💼 System Design: Sharding

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 5);
```

### 💼 System Design: Microservices

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 6);
```

### 💼 System Design: Message Queues

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 7);
```

### 💼 System Design: API Design

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 8);
```

### 💼 Behavioral: STAR Method

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 9);
```

### 💼 Behavioral: Conflict

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 10);
```

### 💼 Resume Tips

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 11);
```

### 💼 Whiteboard Interview

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 12);
```

### 💼 Take-Home Assignment

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 13);
```

### 💼 Salary Negotiation 101

**Explanation:** Cracking the coding interview.

**Key Points:**
- Just log it

```javascript
console.log('Interview Prep ' + 14);
```

---

# TypeScript (14 Chapters, 72 Lessons)

## Chapter 1: Getting Started & Basic Types

### ⚙️ What is TypeScript & How Compilation Works (tsc)

**Explanation:** TypeScript checks types at compile time and compiles down to plain JavaScript.

**Key Points:**
- Expected output when run cleanly: TypeScript compiles to JavaScript
- Use a `: string` type annotation.

```typescript
const language: string = 'TypeScript';
const compiledTo: string = 'JavaScript';
console.log(`${language} compiles to ${compiledTo}`);
```

**Expected Output:**
```text
TypeScript compiles to JavaScript
```

### 🟦 Primitive Type Annotations (string, number, boolean)

**Explanation:** Annotate primitives with lowercase `string`, `number`, and `boolean`.

**Key Points:**
- Expected output when run cleanly: Asha 7 true
- Use string, number, or boolean type annotations.

```typescript
let hero: string = 'Asha';
let level: number = 7;
let isPro: boolean = true;
console.log(hero, level, isPro);
```

**Expected Output:**
```text
Asha 7 true
```

### 🧠 Type Inference (Letting TypeScript Guess)

**Explanation:** TypeScript infers types from initializers, reducing boilerplate while keeping full safety.

**Key Points:**
- Expected output when run cleanly: string number 100
- Initialize variables without explicit annotations to use inference.

```typescript
let city = 'Chennai';
let score = 95;
console.log(typeof city, typeof score, score + 5);
```

**Expected Output:**
```text
string number 100
```

### 🔒 let vs const & Type Widening

**Explanation:** `let` widens to general types (`string`), while `const` narrows to exact literal types (`"CodeLOL"`).

**Key Points:**
- Expected output when run cleanly: light CodeLOL
- Use const to get a narrow literal type.

```typescript
let mode = 'dark';
mode = 'light';
const appName = 'CodeLOL';
console.log(mode, appName);
```

**Expected Output:**
```text
light CodeLOL
```

### 💬 Comments, Template Strings & Console Output

**Explanation:** Use `//` or `/* */` for comments and `` `${expr}` `` for readable formatted output.

**Key Points:**
- Expected output when run cleanly: Player Kavya has 120 pts
- Use a backtick template literal with ${...}.

```typescript
// Single-line comment
/* Multi-line comment */
const user: string = 'Kavya';
const points: number = 120;
console.log(`Player ${user} has ${points} pts`);
```

**Expected Output:**
```text
Player Kavya has 120 pts
```

## Chapter 2: Special Types & Type Safety

### 🚨 any — The Escape Hatch (and Why to Avoid It)

**Explanation:** `any` disables type checking; prefer `unknown` or proper types whenever possible.

**Key Points:**
- Expected output when run cleanly: 42
- Declare a variable with `: any` to see how it bypasses checks.

```typescript
let legacy: any = 'hello';
legacy = 42;
console.log(legacy);
```

**Expected Output:**
```text
42
```

### 🕵️ unknown — The Safe Alternative to any

**Explanation:** `unknown` is type-safe: you can assign anything to it, but must narrow it before using it.

**Key Points:**
- Expected output when run cleanly: CODELOL 99
- Use the `unknown` type and narrow with typeof.

```typescript
function formatInput(val: unknown): string {
  if (typeof val === 'string') {
    return val.toUpperCase();
  }
  return String(val);
}
console.log(formatInput('codelol'), formatInput(99));
```

**Expected Output:**
```text
CODELOL 99
```

### 🕳️ void — Functions That Return Nothing

**Explanation:** Use `: void` for functions that do not return a usable value.

**Key Points:**
- Expected output when run cleanly: >>> Ready
- Annotate the function return type as `: void`.

```typescript
function logBanner(msg: string): void {
  console.log('>>>', msg);
}
logBanner('Ready');
```

**Expected Output:**
```text
>>> Ready
```

### ⛔ never — Functions That Never Finish (Throws & Infinite Loops)

**Explanation:** `: never` indicates a function never returns normally (it always throws or loops forever).

**Key Points:**
- Expected output when run cleanly: Caught: Invalid token
- Annotate the throwing function with `: never`.

```typescript
function fail(reason: string): never {
  throw new Error(reason);
}
try {
  fail('Invalid token');
} catch (err: unknown) {
  console.log('Caught:', (err as Error).message);
}
```

**Expected Output:**
```text
Caught: Invalid token
```

### 🪄 Type Assertions (as) & Non-Null Assertion (!)

**Explanation:** `as` and `!` override TypeScript’s inferred type at compile time with zero runtime cost.

**Key Points:**
- Expected output when run cleanly: 7 ts
- Use `as string` for a type assertion.

```typescript
let rawName: unknown = 'CodeLOL';
let len: number = (rawName as string).length;
let maybeWord: string | null = 'TS';
console.log(len, maybeWord!.toLowerCase());
```

**Expected Output:**
```text
7 ts
```

## Chapter 3: Arrays, Tuples & Enums

### 📚 Typed Arrays (number[] vs Array<number>)

**Explanation:** Both `T[]` and `Array<T>` enforce homogeneous element types in arrays.

**Key Points:**
- Expected output when run cleanly: 4 ts
- Declare a typed array using `number[]` or `Array<T>`.

```typescript
let nums: number[] = [10, 20, 30];
let tags: Array<string> = ['ts', 'js'];
nums.push(40);
console.log(nums.length, tags[0]);
```

**Expected Output:**
```text
4 ts
```

### 🔐 Readonly Arrays (readonly string[])

**Explanation:** `readonly T[]` protects arrays from accidental in-place mutation.

**Key Points:**
- Expected output when run cleanly: admin 2
- Use `readonly string[]`.

```typescript
const roles: readonly string[] = ['admin', 'editor'];
console.log(roles[0], roles.length);
```

**Expected Output:**
```text
admin 2
```

### 📦 Tuples (Fixed-Length & Named Tuples)

**Explanation:** Tuples enforce exact length and per-index types; named labels improve readability.

**Key Points:**
- Expected output when run cleanly: 10 25 active
- Define a tuple type like `[string, boolean]` or named `[x: number, y: number]`.

```typescript
let point: [x: number, y: number] = [10, 25];
let pair: [string, boolean] = ['active', true];
console.log(point[0], point[1], pair[0]);
```

**Expected Output:**
```text
10 25 active
```

### 🏷️ Numeric & String Enums

**Explanation:** Enums create named numeric or string constant sets for clearer intent.

**Key Points:**
- Expected output when run cleanly: 2 OK
- Declare an enum.

```typescript
enum Direction { Up = 1, Down, Left }
enum Status { Ok = 'OK', Fail = 'FAIL' }
console.log(Direction.Down, Status.Ok);
```

**Expected Output:**
```text
2 OK
```

### ⚡ const enum vs Literal Unions

**Explanation:** Literal unions provide enum-like autocomplete with zero runtime overhead.

**Key Points:**
- Expected output when run cleanly: PRO dark
- Define a string literal union type.

```typescript
const enum Tier { Free = 'FREE', Pro = 'PRO' }
type Theme = 'light' | 'dark';
const myTheme: Theme = 'dark';
console.log(Tier.Pro, myTheme);
```

**Expected Output:**
```text
PRO dark
```

## Chapter 4: Functions in TypeScript

### 🔧 Parameter & Return Type Annotations

**Explanation:** Function annotations validate both incoming arguments and outgoing return values.

**Key Points:**
- Expected output when run cleanly: 42 Hi, Dev
- Annotate both parameters and return type.

```typescript
function multiply(a: number, b: number): number {
  return a * b;
}
const greet = (name: string): string => `Hi, ${name}`;
console.log(multiply(6, 7), greet('Dev'));
```

**Expected Output:**
```text
42 Hi, Dev
```

### ❓ Optional (?) & Default Parameters

**Explanation:** Use `param?: Type` for optional arguments and `param = default` for fallback values.

**Key Points:**
- Expected output when run cleanly: Anu (Member)
- Use `?` for an optional parameter.

```typescript
function welcome(name: string, role: string = 'Member', badge?: string): string {
  return badge ? `${name} (${role}) [${badge}]` : `${name} (${role})`;
}
console.log(welcome('Anu'));
console.log(welcome('Ravi', 'Admin', 'VIP'));
```

**Expected Output:**
```text
Anu (Member)
Ravi (Admin) [VIP]
```

### ♾️ Rest Parameters (...args: number[])

**Explanation:** Rest parameters must be typed as an array (`...args: T[]`) and placed last.

**Key Points:**
- Expected output when run cleanly: Total: 30
- Type the rest parameter as `...nums: number[]`.

```typescript
function sumAll(label: string, ...nums: number[]): string {
  const total = nums.reduce((acc, n) => acc + n, 0);
  return `${label}: ${total}`;
}
console.log(sumAll('Total', 5, 10, 15));
```

**Expected Output:**
```text
Total: 30
```

### 📞 Function Type Expressions & Callbacks

**Explanation:** Use `(a: T) => R` to type higher-order functions and callbacks cleanly.

**Key Points:**
- Expected output when run cleanly: 6
- Define a function type alias with `(params) => ReturnType`.

```typescript
type MathOp = (x: number, y: number) => number;
function applyOp(a: number, b: number, op: MathOp): number {
  return op(a, b);
}
console.log(applyOp(10, 4, (x, y) => x - y));
```

**Expected Output:**
```text
6
```

### 🔀 Function Overloading (Multiple Signatures)

**Explanation:** List specific overload signatures first, then one compatible implementation body.

**Key Points:**
- Expected output when run cleanly: 30 CodeLOL
- Write multiple overload signatures followed by the implementation.

```typescript
function combine(a: number, b: number): number;
function combine(a: string, b: string): string;
function combine(a: any, b: any): any {
  return a + b;
}
console.log(combine(10, 20), combine('Code', 'LOL'));
```

**Expected Output:**
```text
30 CodeLOL
```

## Chapter 5: Objects, Interfaces & Type Aliases

### 🧱 Inline Object Types & Optional Properties

**Explanation:** Describe object shapes inline with `{ prop: Type, opt?: Type }`.

**Key Points:**
- Expected output when run cleanly: Meera No bio
- Mark `bio` as an optional property with `?:`.

```typescript
function printUser(user: { name: string, bio?: string }): void {
  console.log(user.name, user.bio ?? 'No bio');
}
printUser({ name: 'Meera' });
```

**Expected Output:**
```text
Meera No bio
```

### 🧊 readonly Properties & as const Assertions

**Explanation:** Use `readonly` for single fields and `as const` to lock entire config literals.

**Key Points:**
- Expected output when run cleanly: localhost /problems
- Use `as const` on an array or object literal.

```typescript
type Config = { readonly host: string, port: number };
const cfg: Config = { host: 'localhost', port: 3000 };
const routes = ['/learn', '/problems'] as const;
console.log(cfg.host, routes[1]);
```

**Expected Output:**
```text
localhost /problems
```

### 📜 interface Basics & Extending Interfaces

**Explanation:** Interfaces define reusable object contracts and support inheritance via `extends`.

**Key Points:**
- Expected output when run cleanly: Karthik TS
- Extend an interface using `extends`.

```typescript
interface Person {
  name: string;
}
interface Coder extends Person {
  lang: string;
}
const dev: Coder = { name: 'Karthik', lang: 'TS' };
console.log(dev.name, dev.lang);
```

**Expected Output:**
```text
Karthik TS
```

### ⚖️ type Aliases vs interface (When to Use Which)

**Explanation:** `interface` shines for extendable objects; `type` is required for unions, tuples, and primitives.

**Key Points:**
- Expected output when run cleanly: USR-1 true
- Use a `type` alias for a union type.

```typescript
type ID = string | number;
interface Account {
  id: ID;
  active: boolean;
}
const acc: Account = { id: 'USR-1', active: true };
console.log(acc.id, acc.active);
```

**Expected Output:**
```text
USR-1 true
```

### 🗂️ Index Signatures ([key: string]: number) & Record<K, V>

**Explanation:** Index signatures and `Record<K, V>` type dynamic key-value dictionary objects.

**Key Points:**
- Expected output when run cleanly: 90 92
- Use `Record<string, number>` for a typed dictionary.

```typescript
const scores: Record<string, number> = { Alice: 90, Bob: 85 };
scores['Charlie'] = 92;
console.log(scores['Alice'], scores['Charlie']);
```

**Expected Output:**
```text
90 92
```

## Chapter 6: Unions, Intersections & Narrowing

### 🚦 Union Types (|) & Literal Types

**Explanation:** Union types (`A | B`) allow a value to hold any one of the listed types.

**Key Points:**
- Expected output when run cleanly: center 200
- Use the `|` union operator.

```typescript
type Alignment = 'left' | 'center' | 'right';
let align: Alignment = 'center';
let code: string | number = 200;
console.log(align, code);
```

**Expected Output:**
```text
center 200
```

### 🤝 Intersection Types (&)

**Explanation:** Intersection types (`&`) combine multiple types into a single type with all members.

**Key Points:**
- Expected output when run cleanly: 1 Widget
- Combine types using `&`.

```typescript
type HasId = { id: number };
type HasName = { name: string };
type Entity = HasId & HasName;
const item: Entity = { id: 1, name: 'Widget' };
console.log(item.id, item.name);
```

**Expected Output:**
```text
1 Widget
```

### 🚫 Strict Null Checks (null & undefined)

**Explanation:** Strict null checks force you to handle `null` and `undefined` explicitly.

**Key Points:**
- Expected output when run cleanly: Hello, Guest | Hello, Sita
- Explicitly include `| null` in the parameter type.

```typescript
function greetUser(name: string | null): string {
  return name ? `Hello, ${name}` : 'Hello, Guest';
}
console.log(greetUser(null), '|', greetUser('Sita'));
```

**Expected Output:**
```text
Hello, Guest | Hello, Sita
```

### 🔍 Type Narrowing with typeof, in, and instanceof

**Explanation:** Use `typeof`, `in`, and `instanceof` checks so TypeScript knows the exact branch type.

**Key Points:**
- Expected output when run cleanly: TS Count: 5
- Use `typeof` (or `in` / `instanceof`) to narrow the union.

```typescript
function describe(val: string | { count: number } | Date): string {
  if (typeof val === 'string') return val.toUpperCase();
  if (val instanceof Date) return String(val.getUTCFullYear());
  return `Count: ${val.count}`;
}
console.log(describe('ts'), describe({ count: 5 }));
```

**Expected Output:**
```text
TS Count: 5
```

### ✅ Truthiness & Equality Narrowing

**Explanation:** Guard clauses (`if (!val) return;`) and `===` checks narrow types cleanly.

**Key Points:**
- Expected output when run cleanly: Empty
- Use truthiness narrowing (`if (!items)`).

```typescript
function printAll(items: string[] | string | null): void {
  if (!items) {
    console.log('Empty');
    return;
  }
  if (typeof items === 'string') {
    console.log(items);
  } else {
    console.log(items.join(', '));
  }
}
printAll(null);
printAll(['A', 'B']);
```

**Expected Output:**
```text
Empty
A, B
```

## Chapter 7: Discriminated Unions & Type Guards

### 🏷️ Discriminated (Tagged) Unions for App States

**Explanation:** Tag union variants with a shared literal property for rock-solid state modeling.

**Key Points:**
- Expected output when run cleanly: Loaded: 42 users
- Use a shared literal tag property like `status`.

```typescript
type LoadState = { status: 'loading' } | { status: 'done', data: string };
function render(state: LoadState): string {
  if (state.status === 'loading') return 'Loading...';
  return `Loaded: ${state.data}`;
}
console.log(render({ status: 'done', data: '42 users' }));
```

**Expected Output:**
```text
Loaded: 42 users
```

### 🛡️ Exhaustiveness Checking with never

**Explanation:** Use a `never` assignment in `default:` so missing switch cases become compile errors.

**Key Points:**
- Expected output when run cleanly: 25
- Assign the default branch value to `never` for exhaustiveness checking.

```typescript
type Shape = { kind: 'circle', r: number } | { kind: 'square', s: number };
function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle': return 3 * shape.r * shape.r;
    case 'square': return shape.s * shape.s;
    default:
      const _exhaustive: never = shape;
      return _exhaustive;
  }
}
console.log(area({ kind: 'square', s: 5 }));
```

**Expected Output:**
```text
25
```

### 🛂 User-Defined Type Guards (value is Type)

**Explanation:** Type predicates (`x is T`) teach TypeScript how your custom validation functions narrow types.

**Key Points:**
- Expected output when run cleanly: Splash!
- Write a type predicate `pet is Fish`.

```typescript
type Fish = { swim: () => string };
type Bird = { fly: () => string };
function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}
const nemo: Fish = { swim: () => 'Splash!' };
console.log(isFish(nemo) ? nemo.swim() : 'Fly');
```

**Expected Output:**
```text
Splash!
```

### 📢 Assertion Functions (asserts value is Type)

**Explanation:** `asserts x is T` narrows types after a guard call that throws on invalid input.

**Key Points:**
- Expected output when run cleanly: HELLO
- Use `asserts val is string`.

```typescript
function assertString(val: unknown): asserts val is string {
  if (typeof val !== 'string') throw new Error('Expected string');
}
let input: unknown = 'hello';
assertString(input);
console.log(input.toUpperCase());
```

**Expected Output:**
```text
HELLO
```

### 🎯 The satisfies Operator

**Explanation:** `satisfies` checks compatibility with a type without losing narrow literal/property inference.

**Key Points:**
- Expected output when run cleanly: #3B82F6 59
- Use the `satisfies` operator.

```typescript
type Palette = Record<string, string | number[]>;
const theme = {
  primary: '#3b82f6',
  rgb: [59, 130, 246]
} satisfies Palette;
console.log(theme.primary.toUpperCase(), theme.rgb[0]);
```

**Expected Output:**
```text
#3B82F6 59
```

## Chapter 8: Working with Typed Collections & Methods

### 🔎 Finding & Filtering Typed Arrays (.find(), .filter())

**Explanation:** `.filter()` always returns `T[]`; `.find()` returns `T | undefined`.

**Key Points:**
- Expected output when run cleanly: 1 1
- Use `.filter()` or `.find()` on the typed array.

```typescript
type Task = { id: number, done: boolean };
const tasks: Task[] = [{ id: 1, done: true }, { id: 2, done: false }];
const pending = tasks.filter((t) => !t.done);
const firstDone = tasks.find((t) => t.done);
console.log(pending.length, firstDone?.id);
```

**Expected Output:**
```text
1 1
```

### 🔄 Transforming Data with .map() & .reduce()

**Explanation:** Use `.map()` to transform elements and `.reduce()` to aggregate them with a typed accumulator.

**Key Points:**
- Expected output when run cleanly: 660
- Chain `.map()` and `.reduce()`.

```typescript
const prices: number[] = [100, 200, 300];
const taxed = prices.map((p) => p * 1.1);
const total = taxed.reduce((sum: number, p: number) => sum + p, 0);
console.log(Math.round(total));
```

**Expected Output:**
```text
660
```

### 🗺️ Typed Map<K, V> & Set<T>

**Explanation:** Use `Map<K, V>` for typed key-value pairs and `Set<T>` for typed unique collections.

**Key Points:**
- Expected output when run cleanly: 95 2
- Instantiate a typed `Map<K, V>` or `Set<T>`.

```typescript
const scores = new Map<string, number>();
scores.set('Asha', 95);
const tags = new Set<string>(['ts', 'js', 'ts']);
console.log(scores.get('Asha'), tags.size);
```

**Expected Output:**
```text
95 2
```

### 🧩 Destructuring & Spread with Types

**Explanation:** Destructure and spread objects/arrays with full type preservation.

**Key Points:**
- Expected output when run cleanly: Leo 1
- Use the object spread operator `...`.

```typescript
type Profile = { name: string, rank: number };
const base: Profile = { name: 'Leo', rank: 3 };
const updated: Profile = { ...base, rank: 1 };
const { name, rank } = updated;
console.log(name, rank);
```

**Expected Output:**
```text
Leo 1
```

### 🛡️ JSON Parsing Safely (JSON.parse Returning unknown)

**Explanation:** Treat `JSON.parse()` output as `unknown` and validate it before use.

**Key Points:**
- Expected output when run cleanly: Zara
- Assign `JSON.parse(...)` to `unknown` before validating.

```typescript
function safeParseName(raw: string): string {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed === 'object' && parsed !== null && 'name' in parsed) {
    return String((parsed as { name: unknown }).name);
  }
  return 'Unknown';
}
console.log(safeParseName('{"name":"Zara"}'));
```

**Expected Output:**
```text
Zara
```

## Chapter 9: Classes & Object-Oriented TypeScript

### 🏗️ Classes, Constructors & Parameter Properties

**Explanation:** Parameter properties eliminate boilerplate `this.x = x` assignments in constructors.

**Key Points:**
- Expected output when run cleanly: Arjun: 100HP
- Use a constructor parameter property (`public name: string`).

```typescript
class Player {
  constructor(public name: string, public hp: number) {}
  status(): string {
    return `${this.name}: ${this.hp}HP`;
  }
}
const p = new Player('Arjun', 100);
console.log(p.status());
```

**Expected Output:**
```text
Arjun: 100HP
```

### 🔑 Access Modifiers (public, private, protected, #private)

**Explanation:** Control encapsulation with `public`, `protected`, `private`, and runtime `#private` fields.

**Key Points:**
- Expected output when run cleanly: Key:42-KEY
- Use `private` (or `#private`) to encapsulate class state.

```typescript
class Vault {
  private secret: string = '42-KEY';
  reveal(): string {
    return `Key:${this.secret}`;
  }
}
const v = new Vault();
console.log(v.reveal());
```

**Expected Output:**
```text
Key:42-KEY
```

### 🎛️ Getters, Setters & readonly Fields

**Explanation:** Combine `readonly` fields with `get`/`set` accessors for controlled, clean property access.

**Key Points:**
- Expected output when run cleanly: 1 500
- Define a `get` accessor.

```typescript
class Account {
  readonly id: number;
  private _balance: number = 0;
  constructor(id: number) { this.id = id; }
  get balance(): number { return this._balance; }
  set balance(val: number) { if (val >= 0) this._balance = val; }
}
const acc = new Account(1);
acc.balance = 500;
console.log(acc.id, acc.balance);
```

**Expected Output:**
```text
1 500
```

### 🧬 Inheritance (extends), super & Method Overriding

**Explanation:** Use `extends` for class inheritance and `super()` to invoke the parent constructor/methods.

**Key Points:**
- Expected output when run cleanly: Rex barks!
- Extend `Animal` using `extends`.

```typescript
class Animal {
  constructor(public name: string) {}
  speak(): string { return '...'; }
}
class Dog extends Animal {
  speak(): string { return `${this.name} barks!`; }
}
console.log(new Dog('Rex').speak());
```

**Expected Output:**
```text
Rex barks!
```

### 📐 Abstract Classes vs Interfaces (implements)

**Explanation:** Interfaces define contracts; abstract classes share partial implementation with subclasses.

**Key Points:**
- Expected output when run cleanly: INV-101
- Define an `abstract class` and implement it in a subclass.

```typescript
interface Printable {
  format(): string;
}
abstract class Doc implements Printable {
  abstract format(): string;
}
class Invoice extends Doc {
  format(): string { return 'INV-101'; }
}
console.log(new Invoice().format());
```

**Expected Output:**
```text
INV-101
```

### 🦆 Static Members, Instance Counters & Structural Duck Typing

**Explanation:** `static` properties live on the class constructor; TypeScript checks compatibility structurally.

**Key Points:**
- Expected output when run cleanly: Bots: 2
- Use a `static` class property.

```typescript
class Bot {
  static count: number = 0;
  constructor(public id: number) { Bot.count++; }
}
new Bot(1);
new Bot(2);
console.log('Bots:', Bot.count);
```

**Expected Output:**
```text
Bots: 2
```

## Chapter 10: Generics (Reusable Type-Safe Code)

### 🧬 Generic Functions (<T>) & Multiple Type Parameters (<T, U>)

**Explanation:** Generics parameterize types so reusable functions stay 100% type-safe.

**Key Points:**
- Expected output when run cleanly: Level 9
- Define a generic function with `<T, U>`.

```typescript
function makePair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}
const p = makePair('Level', 9);
console.log(p[0], p[1]);
```

**Expected Output:**
```text
Level 9
```

### 📦 Generic Interfaces & Generic Type Aliases

**Explanation:** Parameterize interfaces and type aliases with `<T>` for reusable data wrappers.

**Key Points:**
- Expected output when run cleanly: true Saved
- Declare a generic interface `ApiBox<T>`.

```typescript
interface ApiBox<T> {
  ok: boolean;
  data: T;
}
const res: ApiBox<string> = { ok: true, data: 'Saved' };
console.log(res.ok, res.data);
```

**Expected Output:**
```text
true Saved
```

### 🥞 Generic Classes (e.g., Stack<T>, Queue<T>)

**Explanation:** Generic classes enforce consistent item types across every method of an instance.

**Key Points:**
- Expected output when run cleanly: 42
- Define a generic class `Box<T>`.

```typescript
class Box<T> {
  constructor(public value: T) {}
  getValue(): T { return this.value; }
}
const numBox = new Box<number>(42);
console.log(numBox.getValue());
```

**Expected Output:**
```text
42
```

### ⛓️ Generic Constraints (<T ... extends>)

**Explanation:** `extends` constrains generics to types that guarantee required properties.

**Key Points:**
- Expected output when run cleanly: 7 3
- Constrain the generic type with `extends`.

```typescript
function logLength<T extends { length: number }>(item: T): number {
  return item.length;
}
console.log(logLength('CodeLOL'), logLength([1, 2, 3]));
```

**Expected Output:**
```text
7 3
```

### 🎛️ Default Generic Type Parameters (<T = string>)

**Explanation:** Default generic parameters (`<T = Default>`) make generic types ergonomic to use.

**Key Points:**
- Expected output when run cleanly: ping 200
- Provide a default generic type `<T = string>`.

```typescript
type Packet<T = string> = { payload: T };
const textPkt: Packet = { payload: 'ping' };
const numPkt: Packet<number> = { payload: 200 };
console.log(textPkt.payload, numPkt.payload);
```

**Expected Output:**
```text
ping 200
```

## Chapter 11: Type Manipulation & Utility Types

### 🗝️ keyof & typeof Type Operators

**Explanation:** Combine `typeof` and `keyof` to derive types directly from existing values.

**Key Points:**
- Expected output when run cleanly: theme dark
- Use both `typeof` and `keyof`.

```typescript
const settings = { theme: 'dark', fontSize: 14 };
type Settings = typeof settings;
type SettingKey = keyof Settings;
const k: SettingKey = 'theme';
console.log(k, settings[k]);
```

**Expected Output:**
```text
theme dark
```

### 🔍 Indexed Access Types (User["role"])

**Explanation:** Look up nested property types with `Type["prop"]` instead of duplicating unions.

**Key Points:**
- Expected output when run cleanly: admin
- Look up a property type using `User['role']`.

```typescript
type User = { id: number, role: 'admin' | 'user' };
type UserRole = User['role'];
const r: UserRole = 'admin';
console.log(r);
```

**Expected Output:**
```text
admin
```

### 🧰 Everyday Utility Types (Partial, Required, Readonly)

**Explanation:** Built-in utility types transform object properties in one step.

**Key Points:**
- Expected output when run cleanly: true Ship
- Use `Partial<Task>` (and/or `Readonly<Task>`).

```typescript
type Task = { title: string, done: boolean };
const patch: Partial<Task> = { done: true };
const frozen: Readonly<Task> = { title: 'Ship', done: false };
console.log(patch.done, frozen.title);
```

**Expected Output:**
```text
true Ship
```

### ✂️ Picking & Omitting (Pick, Omit, Exclude, Extract)

**Explanation:** Slice object types with `Pick`/`Omit` and filter unions with `Extract`/`Exclude`.

**Key Points:**
- Expected output when run cleanly: 1 Neha
- Use `Omit<User, ...>` or `Pick<User, ...>`.

```typescript
type User = { id: number, name: string, password: string };
type PublicUser = Omit<User, 'password'>;
const u: PublicUser = { id: 1, name: 'Neha' };
console.log(u.id, u.name);
```

**Expected Output:**
```text
1 Neha
```

### ⚙️ Function Utility Types (ReturnType, Parameters, Awaited)

**Explanation:** Derive types from functions and Promises without duplicating definitions.

**Key Points:**
- Expected output when run cleanly: Dev 50
- Extract a function return type with `ReturnType<typeof fn>`.

```typescript
function createScore(name: string, pts: number) {
  return { name, pts };
}
type ScoreResult = ReturnType<typeof createScore>;
const s: ScoreResult = { name: 'Dev', pts: 50 };
console.log(s.name, s.pts);
```

**Expected Output:**
```text
Dev 50
```

## Chapter 12: Async TypeScript, Modules & Tooling

### ⏳ Typed Promises (Promise<T>) & async / await

**Explanation:** Annotate async functions with `Promise<T>`; `await` unwraps `T`.

**Key Points:**
- Expected output when run cleanly: function Promise<number> ready
- Annotate the `async` function with `Promise<T>`.

```typescript
async function fetchVersion(): Promise<number> {
  return 5;
}
const label: string = 'Promise<number> ready';
console.log(typeof fetchVersion, label);
```

**Expected Output:**
```text
function Promise<number> ready
```

### 🌐 Typing fetch() & External API Responses

**Explanation:** Model external API payloads with explicit types instead of letting `res.json()` leak `any`.

**Key Points:**
- Expected output when run cleanly: #7 codelol
- Define an `ApiUser` response type.

```typescript
type ApiUser = { id: number, username: string };
function parseUserResponse(payload: ApiUser): string {
  return `#${payload.id} ${payload.username}`;
}
console.log(parseUserResponse({ id: 7, username: 'codelol' }));
```

**Expected Output:**
```text
#7 codelol
```

### 🧯 Safe Error Handling in try / catch (err: unknown)

**Explanation:** Always narrow `catch (err: unknown)` with `instanceof Error` before reading `err.message`.

**Key Points:**
- Expected output when run cleanly: Timeout
- Check `err instanceof Error` before reading `.message`.

```typescript
function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}
try {
  throw new Error('Timeout');
} catch (err: unknown) {
  console.log(getErrorMessage(err));
}
```

**Expected Output:**
```text
Timeout
```

### 📄 ES Modules, import type & Declaration Files (.d.ts)

**Explanation:** Use `import type` for type-only imports and `.d.ts` files to type JavaScript packages.

**Key Points:**
- Expected output when run cleanly: import type is erased at compile time
- Use `import type { ... }`.

```typescript
import type { Lesson } from './types';
const summary: string = 'import type is erased at compile time';
console.log(summary);
```

**Expected Output:**
```text
import type is erased at compile time
```

### ⚙️ tsconfig.json & Strict Mode Flags (strict, noUncheckedIndexedAccess)

**Explanation:** Enable `strict` and `noUncheckedIndexedAccess` in `tsconfig.json` for maximum safety.

**Key Points:**
- Expected output when run cleanly: Missing index
- Handle `string | undefined` from an indexed lookup.

```typescript
const items: string[] = ['first'];
const maybeSecond: string | undefined = items[1];
console.log(maybeSecond ?? 'Missing index');
```

**Expected Output:**
```text
Missing index
```

### 🎨 Mixins & Standard Class Decorators

**Explanation:** Mixins compose reusable class behaviors; decorators annotate or wrap classes and methods.

**Key Points:**
- Expected output when run cleanly: Auth v1
- Constrain the mixin base class with `extends Constructor`.

```typescript
type Constructor<T = {}> = new (...args: any[]) => T;
function Tagged<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    tag: string = 'v1';
  };
}
class Service { name: string = 'Auth'; }
const TaggedService = Tagged(Service);
const s = new TaggedService();
console.log(s.name, s.tag);
```

**Expected Output:**
```text
Auth v1
```

## Chapter 13: Advanced Type-Level Programming

### 🗺️ Mapped Types ([K in keyof T]) & Key Remapping

**Explanation:** Mapped types act like `.map()` for TypeScript object types.

**Key Points:**
- Expected output when run cleanly: true false
- Write a mapped type `[K in keyof T]`.

```typescript
type Flags<T> = { [K in keyof T]: boolean };
type FeatureConfig = { darkMode: string, beta: number };
const enabled: Flags<FeatureConfig> = { darkMode: true, beta: false };
console.log(enabled.darkMode, enabled.beta);
```

**Expected Output:**
```text
true false
```

### ❓ Conditional Types (T extends U ? X : Y)

**Explanation:** Use `T extends U ? X : Y` for type-level branching.

**Key Points:**
- Expected output when run cleanly: yes no
- Write a conditional type `T extends U ? X : Y`.

```typescript
type IsString<T> = T extends string ? 'yes' : 'no';
const a: IsString<string> = 'yes';
const b: IsString<number> = 'no';
console.log(a, b);
```

**Expected Output:**
```text
yes no
```

### 🧪 Extracting Types with infer

**Explanation:** `infer` captures and unwraps inner types inside conditional types.

**Key Points:**
- Expected output when run cleanly: 99 ok
- Use `infer` inside a conditional type.

```typescript
type UnwrapArray<T> = T extends (infer Item)[] ? Item : T;
const x: UnwrapArray<number[]> = 99;
const y: UnwrapArray<string> = 'ok';
console.log(x, y);
```

**Expected Output:**
```text
99 ok
```

### 🔤 Template Literal Types (`on${Capitalize<Event>}`)

**Explanation:** Build strongly typed event names, CSS keys, and route strings with template literal types.

**Key Points:**
- Expected output when run cleanly: onClick
- Use a template literal type with `Capitalize<...>`.

```typescript
type EventName = 'click' | 'hover';
type HandlerName = `on${Capitalize<EventName>}`;
const h: HandlerName = 'onClick';
console.log(h);
```

**Expected Output:**
```text
onClick
```

### 🌳 Recursive Types (Nested JSON & Tree Structures)

**Explanation:** Recursive type aliases model trees, nested menus, and arbitrary JSON safely.

**Key Points:**
- Expected output when run cleanly: root leaf
- Reference `TreeNode` recursively inside its own definition.

```typescript
type TreeNode = { value: string, children?: TreeNode[] };
const tree: TreeNode = { value: 'root', children: [{ value: 'leaf' }] };
console.log(tree.value, tree.children?.[0].value);
```

**Expected Output:**
```text
root leaf
```

## Chapter 14: Type-Safe Data Structures & Algorithms

### ⚡ Type-Safe Binary Search (<T>)

**Explanation:** Combine `<T>`, `readonly T[]`, and a typed comparator for a universal O(log N) binary search.

**Key Points:**
- Expected output when run cleanly: 2
- Implement generic `binarySearch<T>`.

```typescript
function binarySearch<T>(arr: readonly T[], target: T, cmp: (a: T, b: T) => number): number {
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const diff = cmp(arr[mid], target);
    if (diff === 0) return mid;
    if (diff < 0) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
console.log(binarySearch([10, 20, 30, 40], 30, (a, b) => a - b));
```

**Expected Output:**
```text
2
```

### 📊 Typed Frequency Map (Map<T, number>)

**Explanation:** Build O(N) frequency counters for any type `T` with `Map<T, number>`.

**Key Points:**
- Expected output when run cleanly: 2 1
- Use `Map<T, number>` for the frequency table.

```typescript
function countFreq<T>(items: readonly T[]): Map<T, number> {
  const freq = new Map<T, number>();
  for (const item of items) {
    freq.set(item, (freq.get(item) ?? 0) + 1);
  }
  return freq;
}
const counts = countFreq(['ts', 'go', 'ts']);
console.log(counts.get('ts'), counts.get('go'));
```

**Expected Output:**
```text
2 1
```

### 🔗 Generic Linked List (Node<T>)

**Explanation:** Type linked list pointers as `ListNode<T> | null` for null-safe traversal.

**Key Points:**
- Expected output when run cleanly: Start -> End
- Type `next` as `ListNode<T> | null`.

```typescript
class ListNode<T> {
  next: ListNode<T> | null = null;
  constructor(public value: T) {}
}
const head = new ListNode<string>('Start');
head.next = new ListNode<string>('End');
console.log(head.value, '->', head.next.value);
```

**Expected Output:**
```text
Start -> End
```

### 📚 Generic Stack & Queue Implementation

**Explanation:** Hide internal arrays with `private items: T[]` and return `T | undefined` when empty.

**Key Points:**
- Expected output when run cleanly: 20 10
- Implement a generic `Stack<T>` class.

```typescript
class Stack<T> {
  private items: T[] = [];
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
}
const s = new Stack<number>();
s.push(10);
s.push(20);
console.log(s.pop(), s.pop());
```

**Expected Output:**
```text
20 10
```

### 📡 Type-Safe Event Emitter (Pub/Sub Pattern)

**Explanation:** Combine generics, `keyof`, and indexed access for a 100% type-safe Pub/Sub event bus.

**Key Points:**
- Expected output when run cleanly: Logged in: Asha
- Constrain event keys with `<K extends keyof E>`.

```typescript
type Events = { login: string, score: number };
class Emitter<E extends Record<string, unknown>> {
  private handlers: { [K in keyof E]?: Array<(p: E[K]) => void> } = {};
  on<K extends keyof E>(ev: K, fn: (p: E[K]) => void): void {
    (this.handlers[ev] ??= []).push(fn);
  }
  emit<K extends keyof E>(ev: K, payload: E[K]): void {
    this.handlers[ev]?.forEach((fn) => fn(payload));
  }
}
const bus = new Emitter<Events>();
bus.on('login', (user) => console.log('Logged in:', user));
bus.emit('login', 'Asha');
```

**Expected Output:**
```text
Logged in: Asha
```

---

# C (16 Chapters, 52 Lessons)

## Chapter 1: C Syntax & Basics

### ⚡ C Syntax & Output

**Explanation:** C starts at main(), and printf() prints text to the screen.

**Key Points:**
- Expected output when run cleanly: Hello C!
- You need to use 'printf' to output text in C.

```c
#include <stdio.h>

int main() {
    printf("Hello C!\n");
    return 0;
}
```

**Expected Output:**
```text
Hello C!
```

### 💬 C Comments

**Explanation:** Human notes inside C code that the compiler completely ignores.

**Key Points:**
- Expected output when run cleanly: Comments work!
- Add a '//' or '/* ... */' comment to your C program.

```c
#include <stdio.h>

int main() {
    // Single-line comment
    /* Multi-line comment
       ignored by the compiler */
    printf("Comments work!\n");
    return 0;
}
```

**Expected Output:**
```text
Comments work!
```

### 📦 C Variables & Format Specifiers

**Explanation:** Placeholders like %d and %c tell printf() how to display your variable.

**Key Points:**
- Expected output when run cleanly: I ate 2 biryanis!
- Use a format specifier like %d, %f, or %c inside printf.

```c
#include <stdio.h>

int main() {
    int biryaniCount = 2;
    printf("I ate %d biryanis!\n", biryaniCount);
    return 0;
}
```

**Expected Output:**
```text
I ate 2 biryanis!
```

### 📊 C Data Types & sizeof

**Explanation:** Every variable in C has a fixed type and byte size in memory.

**Key Points:**
- Expected output when run cleanly: Age: 22 | Weight: 65.5 | Grade: A
- Declare variables using C data types like int, float, or char.

```c
#include <stdio.h>

int main() {
    int age = 22;
    float weight = 65.5;
    char grade = 'A';
    printf("Age: %d | Weight: %.1f | Grade: %c\n", age, weight, grade);
    return 0;
}
```

**Expected Output:**
```text
Age: 22 | Weight: 65.5 | Grade: A
```

### 🔒 C Constants & Type Conversion

**Explanation:** const locks a variable; (float) stops integer division from chopping off decimals.

**Key Points:**
- Expected output when run cleanly: HP: 100 | Avg: 2.5
- Use 'const' or an explicit type cast like '(float)'.

```c
#include <stdio.h>

int main() {
    const int MAX_HP = 100;
    int hits = 5;
    int total = 2;
    float avg = (float) hits / total;
    printf("HP: %d | Avg: %.1f\n", MAX_HP, avg);
    return 0;
}
```

**Expected Output:**
```text
HP: 100 | Avg: 2.5
```

### 🏷️ Symbolic Constants (#define)

**Explanation:** Give magic numbers readable uppercase names with #define (no semicolon!).

**Key Points:**
- Expected output when run cleanly: 0 20 40
- Use #define to declare a symbolic constant.

```c
#include <stdio.h>
#define LOWER 0
#define UPPER 40
#define STEP 20

int main() {
    for (int f = LOWER; f <= UPPER; f += STEP) {
        printf("%d ", f);
    }
    return 0;
}
```

**Expected Output:**
```text
0 20 40
```

## Chapter 2: Operators & Conditions

### ➗ C Operators

**Explanation:** Operators do math, update values, and compare conditions.

**Key Points:**
- Expected output when run cleanly: Sum: 15 | Rem: 1
- Use an arithmetic operator (+, -, *, /, or %).

```c
#include <stdio.h>

int main() {
    int sum = 10 + 5;
    int rem = 10 % 3;
    printf("Sum: %d | Rem: %d\n", sum, rem);
    return 0;
}
```

**Expected Output:**
```text
Sum: 15 | Rem: 1
```

### ✅ C Booleans

**Explanation:** In C, 1 means true and 0 means false.

**Key Points:**
- Expected output when run cleanly: Fun: 1 | Adult: 1
- Write a comparison expression (like age >= 18).

```c
#include <stdio.h>

int main() {
    int isCodingFun = 1;
    int age = 20;
    printf("Fun: %d | Adult: %d\n", isCodingFun, age >= 18);
    return 0;
}
```

**Expected Output:**
```text
Fun: 1 | Adult: 1
```

### 🔀 C If...Else & Ternary

**Explanation:** If the condition is true, run this block; otherwise run the else block.

**Key Points:**
- Expected output when run cleanly: Pass!
- You need an 'if' statement.

```c
#include <stdio.h>

int main() {
    int marks = 40;
    if (marks >= 35) {
        printf("Pass!\n");
    } else {
        printf("Fail!\n");
    }
    return 0;
}
```

**Expected Output:**
```text
Pass!
```

### 🎛️ C Switch

**Explanation:** A clean multi-branch selector—just don't forget 'break'.

**Key Points:**
- Expected output when run cleanly: Tuesday
- Use a 'switch' statement.

```c
#include <stdio.h>

int main() {
    int day = 2;
    switch (day) {
        case 1:
            printf("Monday\n");
            break;
        case 2:
            printf("Tuesday\n");
            break;
        default:
            printf("Other day\n");
    }
    return 0;
}
```

**Expected Output:**
```text
Tuesday
```

### 🔁 C While & Do-While Loops

**Explanation:** Repeat code until your condition becomes false (0).

**Key Points:**
- Expected output when run cleanly: 1
- Use a 'while' loop.

```c
#include <stdio.h>

int main() {
    int i = 1;
    while (i <= 3) {
        printf("%d\n", i);
        i++;
    }
    return 0;
}
```

**Expected Output:**
```text
1
2
3
```

### ➕ Prefix vs Postfix (++i vs i++)

**Explanation:** ++i adds first then uses; i++ uses first then adds.

**Key Points:**
- Expected output when run cleanly: 6 5
- Use ++ or -- increment/decrement operators.

```c
#include <stdio.h>

int main() {
    int a = 5, b = 5;
    printf("%d %d", ++a, b++);
    return 0;
}
```

**Expected Output:**
```text
6 5
```

## Chapter 3: Reserved Keywords

### 🔑 C Keywords (32 Classic Reserved Words)

**Explanation:** C packs its entire power into 32 compact keywords like int, struct, sizeof, static, and return.

**Key Points:**
- Expected output when run cleanly: C has 32 classic ANSI keywords!

```c
#include <stdio.h>

int main() {
    const int MAX = 32;
    printf("C has %d classic ANSI keywords!\n", MAX);
    return 0;
}
```

**Expected Output:**
```text
C has 32 classic ANSI keywords!
```

## Chapter 4: Loops, Arrays & Strings

### 🔂 C For Loops & Break

**Explanation:** The for loop puts initialization, condition, and increment in one line. Use break to exit early and continue to skip one step.

**Key Points:**
- Expected output when run cleanly: 0

```c
#include <stdio.h>

int main() {
    int i;
    for (i = 0; i < 5; i++) {
        if (i == 3) { break; }
        printf("%d\n", i);
    }
    return 0;
}
```

**Expected Output:**
```text
0
1
2
```

### 📚 C Arrays

**Explanation:** Arrays store multiple values of the same type in contiguous memory. Access elements by 0-based index like nums[0].

**Key Points:**
- Expected output when run cleanly: First: 10

```c
#include <stdio.h>

int main() {
    int nums[] = {10, 20, 30};
    printf("First: %d\n", nums[0]);
    nums[1] = 25;
    printf("Second: %d\n", nums[1]);
    return 0;
}
```

**Expected Output:**
```text
First: 10
Second: 25
```

### 🧵 C Strings

**Explanation:** C doesn't have a String type—instead, a string is a char array terminated by a null character '\0' and printed with %s.

**Key Points:**
- Expected output when run cleanly: Hello C!

```c
#include <stdio.h>

int main() {
    char greeting[] = "Hello C!";
    printf("%s\n", greeting);
    return 0;
}
```

**Expected Output:**
```text
Hello C!
```

### ⏭️ Continue & Break Control Flow

**Explanation:** break quits the loop; continue skips just this one round.

**Key Points:**
- Expected output when run cleanly: 1 2 4

```c
#include <stdio.h>

int main() {
    for (int i = 1; i <= 6; i++) {
        if (i == 3) continue;
        if (i == 5) break;
        printf("%d ", i);
    }
    return 0;
}
```

**Expected Output:**
```text
1 2 4
```

## Chapter 5: Functions

### ⚙️ C Functions & Parameters

**Explanation:** Functions break your C program into reusable blocks. Declare functions above main() (or via a prototype) and specify parameter and return types.

**Key Points:**
- Expected output when run cleanly: 10

```c
#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    printf("%d\n", add(4, 6));
    return 0;
}
```

**Expected Output:**
```text
10
```

### 🪞 C Recursion

**Explanation:** Recursion is when a function calls itself on a smaller input until it hits a stopping condition (base case).

**Key Points:**
- Expected output when run cleanly: 10

```c
#include <stdio.h>

int sumTo(int k) {
    if (k > 0) {
        return k + sumTo(k - 1);
    }
    return 0;
}

int main() {
    printf("%d\n", sumTo(4));
    return 0;
}
```

**Expected Output:**
```text
10
```

### 📨 Call by Value in C Functions

**Explanation:** Functions in C receive photocopies of your variables unless you pass an address.

**Key Points:**
- Expected output when run cleanly: 10

```c
#include <stdio.h>

void tryDouble(int x) {
    x = x * 2;
}

int main() {
    int n = 10;
    tryDouble(n);
    printf("%d", n);
    return 0;
}
```

**Expected Output:**
```text
10
```

## Chapter 6: Pointers, Memory & Structs

### 👉 Intro to Pointers

**Explanation:** A pointer stores the memory address of another variable (&var), and *ptr dereferences it to read or change the value.

**Key Points:**
- Expected output when run cleanly: Value: 20

```c
#include <stdio.h>

int main() {
    int var = 20;
    int *ptr = &var;
    printf("Value: %d\n", *ptr);
    return 0;
}
```

**Expected Output:**
```text
Value: 20
```

### 🧭 Pointers & Arrays

**Explanation:** In C, an array name points to its first element. Adding +1 to an int pointer advances it to the next integer in memory.

**Key Points:**
- Expected output when run cleanly: 10 20

```c
#include <stdio.h>

int main() {
    int nums[] = {10, 20, 30};
    int *p = nums;
    printf("%d %d\n", *p, *(p + 1));
    return 0;
}
```

**Expected Output:**
```text
10 20
```

## Chapter 7: Pointers & Scope

### 🔄 Pass by Reference (Swap)

**Explanation:** Passing pointers (&x, &y) lets a function modify the caller's original variables directly.

**Key Points:**
- Expected output when run cleanly: x=99 y=10

```c
#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10;
    int y = 99;
    swap(&x, &y);
    printf("x=%d y=%d\n", x, y);
    return 0;
}
```

**Expected Output:**
```text
x=99 y=10
```

### 🔲 2D Arrays (Matrices)

**Explanation:** A 2D array is an array of arrays—perfect for grids, tables, and game boards.

**Key Points:**
- Expected output when run cleanly: 2

```c
#include <stdio.h>

int main() {
    int matrix[2][3] = { {1, 4, 2}, {3, 6, 8} };
    printf("%d\n", matrix[0][2]);
    return 0;
}
```

**Expected Output:**
```text
2
```

### 🔭 Variable Scope

**Explanation:** Local variables only exist inside their own function/block, while global variables declared outside functions are accessible everywhere.

**Key Points:**
- Expected output when run cleanly: 125

```c
#include <stdio.h>

int globalScore = 100;

void showScore() {
    int localBonus = 25;
    printf("%d\n", globalScore + localBonus);
}

int main() {
    showScore();
    return 0;
}
```

**Expected Output:**
```text
125
```

### 🧭 Pointer Arithmetic (*(p + i))

**Explanation:** p + 1 automatically steps by one full element size in memory.

**Key Points:**
- Expected output when run cleanly: 10 30

```c
#include <stdio.h>

int main() {
    int nums[3] = {10, 20, 30};
    int *p = nums;
    printf("%d %d", *p, *(p + 2));
    return 0;
}
```

**Expected Output:**
```text
10 30
```

## Chapter 8: Data Structures

### 🥞 C Data Structures: Stack & Structs

**Explanation:** C builds Stacks, Queues, and Linked Lists cleanly with arrays, structs, and pointers.

**Key Points:**
- Expected output when run cleanly: Popped: 25

```c
#include <stdio.h>

int main() {
    int stack[5];
    int top = -1;
    stack[++top] = 10;
    stack[++top] = 25;
    printf("Popped: %d\n", stack[top--]);
    return 0;
}
```

**Expected Output:**
```text
Popped: 25
```

## Chapter 9: Algorithms

### ⚡ C Algorithms: Binary Search & Bubble Sort

**Explanation:** Binary Search in C finds elements in O(log N) with zero extra memory.

**Key Points:**
- Expected output when run cleanly: Found 12 at index: 3

```c
#include <stdio.h>

int binarySearch(int arr[], int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

int main() {
    int a[] = {2, 5, 8, 12, 16};
    printf("Found 12 at index: %d\n", binarySearch(a, 5, 12));
    return 0;
}
```

**Expected Output:**
```text
Found 12 at index: 3
```

## Chapter 10: C Input, Math & Files

### ⌨️ C User Input (scanf & fgets)

**Explanation:** Use scanf("%d", &var) to read single values and fgets() to safely read full strings containing spaces.

**Key Points:**
- Expected output when run cleanly: You entered: 10

```c
#include <stdio.h>

int main() {
    int myNum = 10;
    // scanf("%d", &myNum);
    printf("You entered: %d\n", myNum);
    return 0;
}
```

**Expected Output:**
```text
You entered: 10
```

### 📐 C Math Functions (<math.h>)

**Explanation:** Include <math.h> for standard C math functions like sqrt(x), ceil(x), floor(x), and pow(base, exp).

**Key Points:**
- Expected output when run cleanly: 4 | 8

```c
#include <stdio.h>
#include <math.h>

int main() {
    printf("%.0f | %.0f\n", sqrt(16), pow(2, 3));
    return 0;
}
```

**Expected Output:**
```text
4 | 8
```

### 📁 C File Handling (fopen, fprintf, fgets)

**Explanation:** C handles files via a FILE* pointer using fopen() (modes: r, w, a), fprintf()/fgets(), and fclose().

**Key Points:**
- Expected output when run cleanly: File operation done!

```c
#include <stdio.h>

int main() {
    FILE *fptr = fopen("filename.txt", "w");
    if (fptr != NULL) {
        fprintf(fptr, "Some text");
        fclose(fptr);
    }
    printf("File operation done!\n");
    return 0;
}
```

**Expected Output:**
```text
File operation done!
```

## Chapter 11: Structs, Enums & Memory

### 🏗️ C Structures (struct) & typedef

**Explanation:** Structs bundle multiple variables under one custom type. Pair with 'typedef' so you don't have to repeat the 'struct' keyword.

**Key Points:**
- Expected output when run cleanly: Point at 10, 20

```c
#include <stdio.h>

struct Point {
    int x, y;
};

int main() {
    struct Point p1 = {10, 20};
    printf("Point at %d, %d\n", p1.x, p1.y);
    return 0;
}
```

**Expected Output:**
```text
Point at 10, 20
```

### 🎚️ C Enums & Unions

**Explanation:** Enums assign readable names to integer constants, while unions let different fields share the exact same memory space to save RAM.

**Key Points:**
- Expected output when run cleanly: 2

```c
#include <stdio.h>

enum Level { LOW = 1, MEDIUM = 2, HIGH = 3 };

int main() {
    enum Level myVar = MEDIUM;
    printf("%d\n", myVar);
    return 0;
}
```

**Expected Output:**
```text
2
```

### 🧠 Dynamic Memory (malloc, calloc, realloc)

**Explanation:** malloc allocates uninitialized heap memory, calloc zeroes it out, realloc resizes it, and free() releases it.

**Key Points:**
- Expected output when run cleanly: 42

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *ptr = (int*)calloc(4, sizeof(int));
    ptr = (int*)realloc(ptr, 6 * sizeof(int));
    ptr[0] = 42;
    printf("%d\n", ptr[0]);
    free(ptr);
    return 0;
}
```

**Expected Output:**
```text
42
```

### 🏹 Pointers to Structures (-> Operator)

**Explanation:** Use ptr->field to access struct members through a pointer cleanly.

**Key Points:**
- Expected output when run cleanly: 15 20

```c
#include <stdio.h>

struct Point {
    int x;
    int y;
};

void moveRight(struct Point *p) {
    p->x += 5;
}

int main() {
    struct Point pt = {10, 20};
    moveRight(&pt);
    printf("%d %d\n", pt.x, pt.y);
    return 0;
}
```

**Expected Output:**
```text
15 20
```

### 🎛️ Bit-Fields in Structures

**Explanation:** Pack tiny 1-bit or 2-bit flags tightly inside a struct using ': width'.

**Key Points:**
- Expected output when run cleanly: Admin=1 Role=3

```c
#include <stdio.h>

struct Flags {
    unsigned int isAdmin : 1;
    unsigned int isActive : 1;
    unsigned int role : 2;
};

int main() {
    struct Flags f = {1, 1, 3};
    printf("Admin=%u Role=%u\n", f.isAdmin, f.role);
    return 0;
}
```

**Expected Output:**
```text
Admin=1 Role=3
```

## Chapter 12: Advanced Pointers & Macros

### 🪞 Double Pointers

**Explanation:** A pointer that points to another pointer.

**Key Points:**
- Expected output when run cleanly: 10

```c
#include <stdio.h>

int main() {
    int val = 10;
    int *ptr = &val;
    int **pptr = &ptr;
    printf("%d\n", **pptr);
    return 0;
}
```

**Expected Output:**
```text
10
```

### 🎯 Function Pointers & Macros

**Explanation:** Function pointers store function addresses for callbacks, and #define macros perform text substitution before compilation.

**Key Points:**
- Expected output when run cleanly: Hello!

```c
#include <stdio.h>
#define SQUARE(x) ((x) * (x))

void sayHello() { printf("Hello!\n"); }

int main() {
    void (*funcPtr)() = sayHello;
    funcPtr();
    printf("%d\n", SQUARE(5));
    return 0;
}
```

**Expected Output:**
```text
Hello!
25
```

### 🛡️ Conditional Compilation (#ifdef / #ifndef)

**Explanation:** Include or exclude code blocks before compilation using #ifdef and #ifndef.

**Key Points:**
- Expected output when run cleanly: Debug logging enabled

```c
#include <stdio.h>
#define DEBUG_MODE 1

int main() {
#ifdef DEBUG_MODE
    printf("Debug logging enabled\n");
#else
    printf("Production mode\n");
#endif
    return 0;
}
```

**Expected Output:**
```text
Debug logging enabled
```

## Chapter 13: Object-Oriented Patterns in C

### 🧱 OOP Concepts in C (Structs & Encapsulation)

**Explanation:** In C, `struct` + `struct*` functions mimic objects and methods.

**Key Points:**
- Expected output when run cleanly: Arjun score: 25

```c
#include <stdio.h>

struct Player {
    char name[20];
    int score;
};

void addScore(struct Player* p, int pts) {
    p->score += pts;
}

int main() {
    struct Player hero = {"Arjun", 10};
    addScore(&hero, 15);
    printf("%s score: %d\n", hero.name, hero.score);
    return 0;
}
```

**Expected Output:**
```text
Arjun score: 25
```

## Chapter 14: C Strings & Functions Deep Dive

### 🧵 C String Functions (<string.h>)

**Explanation:** Include <string.h> for strlen() (length), strcat() (concatenate), strcpy() (copy), and strcmp() (compare; 0 means equal).

**Key Points:**
- Expected output when run cleanly: CodeLOL (len=7)

```c
#include <stdio.h>
#include <string.h>

int main() {
    char str1[20] = "Code";
    char str2[] = "LOL";
    strcat(str1, str2);
    printf("%s (len=%zu)\n", str1, strlen(str1));
    return 0;
}
```

**Expected Output:**
```text
CodeLOL (len=7)
```

### 📋 Function Declarations (Prototypes)

**Explanation:** A function declaration (prototype) tells the compiler the function's name, return type, and parameters above main() while keeping the body below.

**Key Points:**
- Expected output when run cleanly: 8

```c
#include <stdio.h>

int myFunction(int x, int y);

int main() {
    printf("%d\n", myFunction(5, 3));
    return 0;
}

int myFunction(int x, int y) {
    return x + y;
}
```

**Expected Output:**
```text
8
```

### 🔋 Static Variables & Storage Classes

**Explanation:** A static local variable is initialized once and remembers its value across multiple function calls.

**Key Points:**
- Expected output when run cleanly: 1 2 3

```c
#include <stdio.h>

void counter() {
    static int count = 0;
    count++;
    printf("%d ", count);
}

int main() {
    counter();
    counter();
    counter();
    return 0;
}
```

**Expected Output:**
```text
1 2 3
```

## Chapter 15: C Systems & Interview Prep

### 💻 Command Line Arguments (argc/argv)

**Explanation:** argc holds the number of command-line arguments passed to the program, and argv[] is an array of argument strings.

**Key Points:**
- Expected output when run cleanly: Program: ./app, Args: 1

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    printf("Program: %s, Args: %d\n", argv[0], argc);
    return 0;
}
```

**Expected Output:**
```text
Program: ./app, Args: 1
```

### 🔢 Bitwise Operators

**Explanation:** Manipulating individual bits directly at the silicon level using &, |, ^, ~, <<, and >>.

**Key Points:**
- Expected output when run cleanly: 1

```c
#include <stdio.h>

int main() {
    int a = 5; // 0101
    int b = 3; // 0011
    printf("%d\n", a & b);
    return 0;
}
```

**Expected Output:**
```text
1
```

### 🔗 Linked Lists

**Explanation:** A linear data structure where elements (nodes) are connected by pointers instead of contiguous memory.

**Key Points:**
- Expected output when run cleanly: 1

```c
#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node* next; };

int main() {
    struct Node* head = (struct Node*)malloc(sizeof(struct Node));
    head->data = 1; head->next = NULL;
    printf("%d\n", head->data);
    free(head);
    return 0;
}
```

**Expected Output:**
```text
1
```

### 💧 Memory Leaks & Const Pointers

**Explanation:** Always pair every malloc/calloc with free(), and set freed pointers to NULL to avoid dangling pointer bugs.

**Key Points:**
- Expected output when run cleanly: Clean memory!

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *ptr = (int*)malloc(sizeof(int));
    *ptr = 100;
    free(ptr);
    ptr = NULL;
    printf("Clean memory!\n");
    return 0;
}
```

**Expected Output:**
```text
Clean memory!
```

### 🧺 Variable-Length Arguments (<stdarg.h>)

**Explanation:** Accept flexible argument counts in C functions using va_list, va_start, and va_arg.

**Key Points:**
- Expected output when run cleanly: Sum: 60

```c
#include <stdio.h>
#include <stdarg.h>

int sumAll(int count, ...) {
    va_list args;
    va_start(args, count);
    int total = 0;
    for (int i = 0; i < count; i++) total += va_arg(args, int);
    va_end(args);
    return total;
}

int main() {
    printf("Sum: %d\n", sumAll(3, 10, 20, 30));
    return 0;
}
```

**Expected Output:**
```text
Sum: 60
```

### 📏 Type Limits (<limits.h> & <float.h>)

**Explanation:** Use INT_MAX and INT_MIN from <limits.h> instead of guessing integer bounds.

**Key Points:**
- Expected output when run cleanly: INT_MIN=-2147483648 INT_MAX=2147483647

```c
#include <stdio.h>
#include <limits.h>

int main() {
    printf("INT_MIN=%d INT_MAX=%d\n", INT_MIN, INT_MAX);
    return 0;
}
```

**Expected Output:**
```text
INT_MIN=-2147483648 INT_MAX=2147483647
```

## Chapter 16: C Files, Memory & Real-Life Examples

### 📍 C Memory Address (%p & &)

**Explanation:** Every C variable lives at a hexadecimal RAM address. Use &var with %p to inspect its exact location in memory.

**Key Points:**
- Expected output when run cleanly: 0x7ffd...

```c
#include <stdio.h>

int main() {
    int myAge = 23;
    printf("%p\n", (void*)&myAge);
    return 0;
}
```

**Expected Output:**
```text
0x7ffd...
```

### 📖 C Read & Append Files

**Explanation:** Always check if fopen() returned NULL before reading with a while(fgets(...)) loop, and use mode "a" to append without erasing existing data.

**Key Points:**
- Expected output when run cleanly: Appended safely!

```c
#include <stdio.h>

int main() {
    FILE *fptr = fopen("log.txt", "a");
    if (fptr != NULL) {
        fprintf(fptr, "New line\n");
        fclose(fptr);
    }
    printf("Appended safely!\n");
    return 0;
}
```

**Expected Output:**
```text
Appended safely!
```

### 🛡️ C Null Checks & Defensive Allocation

**Explanation:** If the OS runs out of RAM, malloc() returns NULL. Checking `if (ptr == NULL)` prevents instant crashes.

**Key Points:**
- Expected output when run cleanly: 7

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *arr = (int*)malloc(5 * sizeof(int));
    if (arr == NULL) {
        printf("Allocation failed\n");
        return 1;
    }
    arr[0] = 7;
    printf("%d\n", arr[0]);
    free(arr);
    return 0;
}
```

**Expected Output:**
```text
7
```

---

# C++ (14 Chapters, 49 Lessons)

## Chapter 1: C++ Syntax & Basics

### 🔷 C++ Syntax & Output

**Explanation:** cout prints text to the console using the << operator.

**Key Points:**
- Expected output when run cleanly: Hello C++!
- You need to use 'cout' to output text in C++.

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello C++!" << endl;
    return 0;
}
```

**Expected Output:**
```text
Hello C++!
```

### 💬 C++ Comments

**Explanation:** Use // for one line or /* ... */ for multi-line notes.

**Key Points:**
- Expected output when run cleanly: Comments work!
- Add a '//' or '/* ... */' comment.

```cpp
#include <iostream>
using namespace std;

int main() {
    // Single-line comment
    /* Multi-line
       comment */
    cout << "Comments work!" << endl;
    return 0;
}
```

**Expected Output:**
```text
Comments work!
```

### 📦 C++ Variables & Constants

**Explanation:** Variables hold values; const makes them unchangeable.

**Key Points:**
- Expected output when run cleanly: I ate 4 of 8 slices!
- Declare a C++ variable using int, double, or const.

```cpp
#include <iostream>
using namespace std;

int main() {
    int slices = 4;
    const int MAX_SLICES = 8;
    cout << "I ate " << slices << " of " << MAX_SLICES << " slices!" << endl;
    return 0;
}
```

**Expected Output:**
```text
I ate 4 of 8 slices!
```

### 🏷️ C++ Data Types

**Explanation:** Pick the right type for numbers, decimals, characters, or true/false.

**Key Points:**
- Expected output when run cleanly: 5 | 9.5 | A | 1
- Declare variables using C++ data types.

```cpp
#include <iostream>
using namespace std;

int main() {
    int level = 5;
    double gpa = 9.5;
    char grade = 'A';
    bool ok = true;
    cout << level << " | " << gpa << " | " << grade << " | " << ok << endl;
    return 0;
}
```

**Expected Output:**
```text
5 | 9.5 | A | 1
```

### ➗ C++ Operators

**Explanation:** Symbols for math, comparisons, and boolean logic.

**Key Points:**
- Expected output when run cleanly: Sum: 20 | Rem: 1
- Use an arithmetic operator (+, -, *, /, or %).

```cpp
#include <iostream>
using namespace std;

int main() {
    int sum = 12 + 8;
    int rem = 10 % 3;
    cout << "Sum: " << sum << " | Rem: " << rem << endl;
    return 0;
}
```

**Expected Output:**
```text
Sum: 20 | Rem: 1
```

### 🔄 C++ Type Casting (static_cast)

**Explanation:** Convert types safely at compile time with static_cast<new_type>(value).

**Key Points:**
- Expected output when run cleanly: 3.5
- Use (double) or static_cast<double>(...) to cast types.

```cpp
#include <iostream>
using namespace std;

int main() {
    int total = 7;
    int count = 2;
    double avg = (double)total / count;
    cout << avg << endl;
    return 0;
}
```

**Expected Output:**
```text
3.5
```

## Chapter 2: Strings, Math & Logic

### 📜 C++ Strings

**Explanation:** Strings store sequences of characters in double quotes.

**Key Points:**
- Expected output when run cleanly: CodeLOL!
- Declare a string using char[] or string.

```cpp
#include <iostream>
using namespace std;

int main() {
    char brand[] = "CodeLOL!";
    cout << brand << endl;
    return 0;
}
```

**Expected Output:**
```text
CodeLOL!
```

### 📐 C++ Math

**Explanation:** <cmath> gives you built-in square roots, powers, and rounding.

**Key Points:**
- Expected output when run cleanly: 8 | 9
- Use a C++ math function like sqrt() or abs().

```cpp
#include <iostream>
#include <cmath>
using namespace std;

int main() {
    cout << sqrt(64) << " | " << abs(-9) << endl;
    return 0;
}
```

**Expected Output:**
```text
8 | 9
```

### ✅ C++ Booleans

**Explanation:** true prints as 1 and false prints as 0 in C++.

**Key Points:**
- Expected output when run cleanly: 1 | 0
- Use a bool variable or comparison expression.

```cpp
#include <iostream>
using namespace std;

int main() {
    bool isCppFast = true;
    int x = 10;
    cout << isCppFast << " | " << (x > 20) << endl;
    return 0;
}
```

**Expected Output:**
```text
1 | 0
```

### 🔀 C++ If...Else & Ternary

**Explanation:** Run one block if true, or another block if false.

**Key Points:**
- Expected output when run cleanly: Game Over!
- You need an 'if' statement.

```cpp
#include <iostream>
using namespace std;

int main() {
    int health = 0;
    if (health > 0) {
        cout << "Alive!" << endl;
    } else {
        cout << "Game Over!" << endl;
    }
    return 0;
}
```

**Expected Output:**
```text
Game Over!
```

### 🎛️ C++ Switch

**Explanation:** Cleaner than a long chain of else-if checks.

**Key Points:**
- Expected output when run cleanly: Wed
- Use a 'switch' statement.

```cpp
#include <iostream>
using namespace std;

int main() {
    int day = 3;
    switch (day) {
        case 1:
            cout << "Mon" << endl;
            break;
        case 2:
            cout << "Tue" << endl;
            break;
        case 3:
            cout << "Wed" << endl;
            break;
        default:
            cout << "Other" << endl;
    }
    return 0;
}
```

**Expected Output:**
```text
Wed
```

### 🔌 C++ Bitwise Operators

**Explanation:** Flip, combine, and shift individual bits directly using &, |, ^, <<, and >>.

**Key Points:**
- Expected output when run cleanly: 1 7 8
- Use bitwise operators (&, |, <<, or >>).

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 5;
    int b = 3;
    cout << (a & b) << " " << (a | b) << " " << (1 << 3) << endl;
    return 0;
}
```

**Expected Output:**
```text
1 7 8
```

## Chapter 3: Reserved Keywords

### 🔑 C++ Keywords & Modern Specifiers

**Explanation:** C++ extends C keywords with class, template, auto, namespace, and virtual.

**Key Points:**
- Expected output when run cleanly: Score: 100 Ready: 1

```cpp
#include <iostream>
using namespace std;

int main() {
    auto score = 100;
    const bool ready = true;
    cout << "Score: " << score << " Ready: " << ready << endl;
    return 0;
}
```

**Expected Output:**
```text
Score: 100 Ready: 1
```

## Chapter 4: Loops & Arrays

### 🔁 C++ While & Do-While Loops

**Explanation:** A while loop repeats as long as a condition stays true. A do/while loop runs its body once before checking.

**Key Points:**
- Expected output when run cleanly: 1

```cpp
#include <iostream>
using namespace std;

int main() {
    int i = 1;
    while (i <= 3) {
        cout << i << endl;
        i++;
    }
    return 0;
}
```

**Expected Output:**
```text
1
2
3
```

### 🔂 C++ For Loops & Break

**Explanation:** for loops combine counter setup, condition, and step. break exits early; continue skips just the current turn.

**Key Points:**
- Expected output when run cleanly: 0

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 0; i < 5; i++) {
        if (i == 3) { break; }
        cout << i << endl;
    }
    return 0;
}
```

**Expected Output:**
```text
0
1
2
```

### 📚 C++ Arrays

**Explanation:** Arrays hold multiple values of the same type in fixed-size slots, indexed starting at 0.

**Key Points:**
- Expected output when run cleanly: 10 | 30

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[4] = {10, 20, 30, 40};
    cout << nums[0] << " | " << nums[2] << endl;
    return 0;
}
```

**Expected Output:**
```text
10 | 30
```

### 👉 C++ Pointers & Addresses

**Explanation:** The & operator gets a variable's memory address, and a pointer (*ptr) stores it so you can read or modify the original value.

**Key Points:**
- Expected output when run cleanly: 99 | 99

```cpp
#include <iostream>
using namespace std;

int main() {
    int food = 50;
    int *ptr = &food;
    *ptr = 99;
    cout << food << " | " << *ptr << endl;
    return 0;
}
```

**Expected Output:**
```text
99 | 99
```

### ⏩ Prefix/Postfix & Loop Continue

**Explanation:** Use continue to skip one round and break to exit the loop early.

**Key Points:**
- Expected output when run cleanly: 1 2 4 5

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue;
        cout << i << " ";
    }
    return 0;
}
```

**Expected Output:**
```text
1 2 4 5
```

## Chapter 5: Functions

### ⚙️ C++ Functions & Parameters

**Explanation:** Functions package reusable logic with typed parameters and a return type (or void if returning nothing).

**Key Points:**
- Expected output when run cleanly: 42

```cpp
#include <iostream>
using namespace std;

int multiply(int a, int b) {
    return a * b;
}

int main() {
    cout << multiply(6, 7) << endl;
    return 0;
}
```

**Expected Output:**
```text
42
```

### 🎭 C++ Function Return Values

**Explanation:** Functions can accept multiple parameters and send a computed value back to the caller using the 'return' keyword.

**Key Points:**
- Expected output when run cleanly: 13 | 6

```cpp
#include <iostream>
using namespace std;

int plusTwo(int x, int y) {
    return x + y;
}

int plusThree(int x, int y, int z) {
    return x + y + z;
}

int main() {
    cout << plusTwo(8, 5) << " | " << plusThree(1, 2, 3) << endl;
    return 0;
}
```

**Expected Output:**
```text
13 | 6
```

### 🪞 C++ Recursion

**Explanation:** Recursion is when a function calls itself on a smaller problem until it reaches a base case.

**Key Points:**
- Expected output when run cleanly: 10

```cpp
#include <iostream>
using namespace std;

int sumTo(int k) {
    if (k > 0) {
        return k + sumTo(k - 1);
    }
    return 0;
}

int main() {
    cout << sumTo(4) << endl;
    return 0;
}
```

**Expected Output:**
```text
10
```

### 🎭 Function Overloading & Default Args

**Explanation:** One function name, multiple parameter signatures—plus optional default values.

**Key Points:**
- Expected output when run cleanly: 15 6

```cpp
#include <iostream>
using namespace std;

int add(int a, int b = 10) {
    return a + b;
}

double add(double a, double b) {
    return a + b;
}

int main() {
    cout << add(5) << " " << add(2.5, 3.5) << endl;
    return 0;
}
```

**Expected Output:**
```text
15 6
```

## Chapter 6: Memory & Grids

### 🔄 C++ Pass by Pointer (Swap)

**Explanation:** Passing memory addresses (&x, &y) lets a function swap or update the caller's original variables.

**Key Points:**
- Expected output when run cleanly: 99 | 10

```cpp
#include <iostream>
using namespace std;

void swapNums(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10;
    int y = 99;
    swapNums(&x, &y);
    cout << x << " | " << y << endl;
    return 0;
}
```

**Expected Output:**
```text
99 | 10
```

### 🔲 C++ 2D Arrays (Matrices)

**Explanation:** A 2D array stores rows and columns—great for grids, matrices, and game maps.

**Key Points:**
- Expected output when run cleanly: 2

```cpp
#include <iostream>
using namespace std;

int main() {
    int matrix[2][3] = { {1, 4, 2}, {3, 6, 8} };
    cout << matrix[0][2] << endl;
    return 0;
}
```

**Expected Output:**
```text
2
```

### 🔭 C++ Variable Scope

**Explanation:** Local variables live only inside their function, while global variables declared outside functions can be read anywhere.

**Key Points:**
- Expected output when run cleanly: 125

```cpp
#include <iostream>
using namespace std;

int globalScore = 100;

void showScore() {
    int localBonus = 25;
    cout << globalScore + localBonus << endl;
}

int main() {
    showScore();
    return 0;
}
```

**Expected Output:**
```text
125
```

### 🔗 References (&) vs Pointers (*)

**Explanation:** References are safe aliases to existing variables—zero pointer syntax needed.

**Key Points:**
- Expected output when run cleanly: Ref: 50 | Ptr: 50

```cpp
#include <iostream>
using namespace std;

void addTen(int &val) {
    val += 10;
}

int main() {
    int score = 40;
    int *ptr = &score;
    addTen(score);
    cout << "Ref: " << score << " | Ptr: " << *ptr << endl;
    return 0;
}
```

**Expected Output:**
```text
Ref: 50 | Ptr: 50
```

## Chapter 7: Data Structures

### 🥞 C++ Data Structures (Arrays, Stacks & Vectors)

**Explanation:** C++ STL gives you production-ready vectors, stacks, queues, maps, and heaps.

**Key Points:**
- Expected output when run cleanly: Top of stack: 200

```cpp
#include <iostream>
using namespace std;

int main() {
    int stack[5], top = -1;
    stack[++top] = 100;
    stack[++top] = 200;
    cout << "Top of stack: " << stack[top] << endl;
    return 0;
}
```

**Expected Output:**
```text
Top of stack: 200
```

## Chapter 8: Algorithms

### ⚡ C++ Algorithms (Binary Search & Sorting)

**Explanation:** C++ pairs fast O(N log N) sorting with O(log N) binary search.

**Key Points:**
- Expected output when run cleanly: Index of 15: 2

```cpp
#include <iostream>
using namespace std;

int binarySearch(int a[], int n, int target) {
    int l = 0, r = n - 1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (a[m] == target) return m;
        if (a[m] < target) l = m + 1;
        else r = m - 1;
    }
    return -1;
}

int main() {
    int a[] = {4, 8, 15, 16, 23};
    cout << "Index of 15: " << binarySearch(a, 5, 15) << endl;
    return 0;
}
```

**Expected Output:**
```text
Index of 15: 2
```

## Chapter 9: C++ Input & OOP

### ⌨️ C++ User Input (cin) & References

**Explanation:** cin uses the extraction operator >> to read user input, while references (&ref) create an alias pointing to the exact same variable.

**Key Points:**
- Expected output when run cleanly: Value: 25

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int &ref = x;
    ref = 25;
    // cin >> x; // reads keyboard input
    cout << "Value: " << x << endl;
    return 0;
}
```

**Expected Output:**
```text
Value: 25
```

### 🏛️ C++ Classes, Objects & Constructors

**Explanation:** A class is an OOP blueprint, an object is an instance, and a constructor automatically initializes fields when the object is created.

**Key Points:**
- Expected output when run cleanly: Ford says Beep!

```cpp
#include <iostream>
using namespace std;

class Car {
public:
    string brand;
    Car(string b) { brand = b; }
    void honk() { cout << brand << " says Beep!" << endl; }
};

int main() {
    Car myCar("Ford");
    myCar.honk();
    return 0;
}
```

**Expected Output:**
```text
Ford says Beep!
```

### 🧬 C++ Encapsulation & Inheritance

**Explanation:** Encapsulation hides sensitive fields under 'private:' with public getters/setters, while inheritance reuses parent code via ': public Base'.

**Key Points:**
- Expected output when run cleanly: Tuut, tuut!

```cpp
#include <iostream>
using namespace std;

class Vehicle {
public:
    void honk() { cout << "Tuut, tuut!" << endl; }
};
class Car : public Vehicle {
private:
    int speed = 120;
public:
    int getSpeed() { return speed; }
};

int main() {
    Car c;
    c.honk();
    cout << c.getSpeed() << endl;
    return 0;
}
```

**Expected Output:**
```text
Tuut, tuut!
120
```

### 🎭 Polymorphism & Virtual Functions

**Explanation:** Allowing a function to behave differently based on the actual object type at runtime.

**Key Points:**
- Expected output when run cleanly: Woof

```cpp
#include <iostream>
using namespace std;

class Animal {
public:
    virtual void sound() { cout << "Generic sound" << endl; }
};

class Dog : public Animal {
public:
    void sound() override { cout << "Woof" << endl; }
};

int main() {
    Animal* a = new Dog();
    a->sound();
    delete a;
    return 0;
}
```

**Expected Output:**
```text
Woof
```

### 🧹 Destructors & RAII Cleanup

**Explanation:** Destructors (~Class) run automatically when objects leave scope—preventing memory leaks.

**Key Points:**
- Expected output when run cleanly: Acquired 

```cpp
#include <iostream>
using namespace std;

class Tracker {
public:
    Tracker() { cout << "Acquired " << endl; }
    ~Tracker() { cout << "Released" << endl; }
};

int main() {
    Tracker t;
    return 0;
}
```

**Expected Output:**
```text
Acquired 
Released
```

### 📋 Copy Constructor & const Methods

**Explanation:** Mark read-only methods const so the compiler protects your object from accidental edits.

**Key Points:**
- Expected output when run cleanly: 42

```cpp
#include <iostream>
using namespace std;

class Box {
    int size;
public:
    Box(int s) : size(s) {}
    Box(const Box& other) : size(other.size) {}
    int getSize() const { return size; }
};

int main() {
    Box a(42);
    Box b = a;
    cout << b.getSize() << endl;
    return 0;
}
```

**Expected Output:**
```text
42
```

## Chapter 10: Files, Exceptions & Memory

### 📁 C++ Files (fstream) & Exceptions

**Explanation:** Use <fstream> (ofstream/ifstream) for file I/O, and try/throw/catch blocks to handle runtime errors cleanly.

**Key Points:**
- Expected output when run cleanly: Access denied - Code: 403

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    try {
        int age = 15;
        if (age < 18) { throw 403; }
    } catch (int code) {
        cout << "Access denied - Code: " << code << endl;
    }
    return 0;
}
```

**Expected Output:**
```text
Access denied - Code: 403
```

### 🧠 Smart Pointers & Operator Overloading

**Explanation:** RAII smart pointers (unique_ptr, shared_ptr) automatically free heap memory when leaving scope.

**Key Points:**
- Expected output when run cleanly: 10

```cpp
#include <iostream>
#include <memory>
using namespace std;

int main() {
    unique_ptr<int> ptr = make_unique<int>(10);
    cout << *ptr << endl;
    return 0;
}
```

**Expected Output:**
```text
10
```

### 🚨 Custom Exceptions & std::runtime_error

**Explanation:** Throw std::runtime_error and always catch by const reference.

**Key Points:**
- Expected output when run cleanly: Caught: Divide by zero

```cpp
#include <iostream>
#include <stdexcept>
using namespace std;

int divideSafe(int a, int b) {
    if (b == 0) throw runtime_error("Divide by zero");
    return a / b;
}

int main() {
    try {
        cout << divideSafe(10, 0) << endl;
    } catch (const exception& e) {
        cout << "Caught: " << e.what() << endl;
    }
    return 0;
}
```

**Expected Output:**
```text
Caught: Divide by zero
```

## Chapter 11: C++ STL Containers

### 📦 Vectors, Stacks & Queues

**Explanation:** vector is a dynamic resizing array, stack is LIFO (plate stack), and queue is FIFO (ticket line).

**Key Points:**
- Expected output when run cleanly: 4 | Top

```cpp
#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3};
    nums.push_back(4);
    stack<string> s;
    s.push("First");
    s.push("Top");
    cout << nums.size() << " | " << s.top() << endl;
    return 0;
}
```

**Expected Output:**
```text
4 | Top
```

## Chapter 12: C++ Structs, Enums & Strings

### 🏗️ C++ Structures (struct) & Enums

**Explanation:** Structs group related variables of different types (public by default), and enums define named integer constants.

**Key Points:**
- Expected output when run cleanly: Toyota | 3

```cpp
#include <iostream>
using namespace std;

struct Car {
    string brand;
    int year;
};
enum Level { LOW = 1, MEDIUM = 2, HIGH = 3 };

int main() {
    Car myCar = {"Toyota", 2024};
    Level lvl = HIGH;
    cout << myCar.brand << " | " << lvl << endl;
    return 0;
}
```

**Expected Output:**
```text
Toyota | 3
```

### 📜 C++ std::string & getline()

**Explanation:** std::string provides .length(), .append(), and character indexing [0]. Use getline(cin, s) whenever input has spaces.

**Key Points:**
- Expected output when run cleanly: 7 | C

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string txt = "CodeLOL";
    cout << txt.length() << " | " << txt[0] << endl;
    return 0;
}
```

**Expected Output:**
```text
7 | C
```

### 🧩 C++ Templates (Generic Programming)

**Explanation:** Templates let you write a single function or class using a placeholder type <typename T> that works for int, double, or string.

**Key Points:**
- Expected output when run cleanly: 7 | 3.5

```cpp
#include <iostream>
using namespace std;

template <typename T>
T getMax(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    cout << getMax(3, 7) << " | " << getMax(3.5, 2.1) << endl;
    return 0;
}
```

**Expected Output:**
```text
7 | 3.5
```

## Chapter 13: C++ STL & Algorithms

### 🗂️ Sorting & Iterators with STL

**Explanation:** STL algorithms like sort() and find() work across containers via iterators (begin() and end()).

**Key Points:**
- Expected output when run cleanly: 1

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {3, 1, 4, 2};
    sort(v.begin(), v.end());
    cout << v[0] << endl;
    return 0;
}
```

**Expected Output:**
```text
1
```

### 🗺️ Maps, Sets & Unordered Maps

**Explanation:** std::map stores sorted key-value pairs (O(log n)); std::set stores unique sorted items; unordered_map gives O(1) hash lookups.

**Key Points:**
- Expected output when run cleanly: 25 | 2

```cpp
#include <iostream>
#include <map>
#include <set>
using namespace std;

int main() {
    map<string, int> ages;
    ages["Alice"] = 25;
    set<int> uniq = {1, 1, 2};
    cout << ages["Alice"] << " | " << uniq.size() << endl;
    return 0;
}
```

**Expected Output:**
```text
25 | 2
```

### λ Lambda Expressions & Date/Time

**Explanation:** Lambdas ([](params) { body }) create inline anonymous functions for callbacks and STL algorithms, while <ctime> handles timestamps.

**Key Points:**
- Expected output when run cleanly: 7

```cpp
#include <iostream>
using namespace std;

int main() {
    auto add = [](int a, int b) { return a + b; };
    cout << add(3, 4) << endl;
    return 0;
}
```

**Expected Output:**
```text
7
```

### 🚚 Move Semantics (std::move)

**Explanation:** std::move transfers ownership instead of making expensive deep copies.

**Key Points:**
- Expected output when run cleanly: CodeLOL (len=0)

```cpp
#include <iostream>
#include <string>
#include <utility>
using namespace std;

int main() {
    string a = "CodeLOL";
    string b = move(a);
    cout << b << " (len=" << a.size() << ")" << endl;
    return 0;
}
```

**Expected Output:**
```text
CodeLOL (len=0)
```

## Chapter 14: C++ Advanced OOP & STL

### 🧬 C++ Multiple & Multilevel Inheritance

**Explanation:** Unlike Java, C++ supports multiple inheritance (`class Child : public A, public B`) as well as multilevel chains and `protected` access.

**Key Points:**
- Expected output when run cleanly: Code Design

```cpp
#include <iostream>
using namespace std;

class Father { public: void skillA() { cout << "Code "; } };
class Mother { public: void skillB() { cout << "Design"; } };
class Child : public Father, public Mother {};

int main() {
    Child c;
    c.skillA();
    c.skillB();
    return 0;
}
```

**Expected Output:**
```text
Code Design
```

### 📬 C++ List, Deque & Queue (STL)

**Explanation:** deque (double-ended queue) supports fast front and back inserts; list is doubly-linked; queue follows strict FIFO order.

**Key Points:**
- Expected output when run cleanly: 1 | First

```cpp
#include <iostream>
#include <deque>
#include <queue>
using namespace std;

int main() {
    deque<int> dq = {2, 3};
    dq.push_front(1);
    queue<string> q;
    q.push("First");
    cout << dq.front() << " | " << q.front() << endl;
    return 0;
}
```

**Expected Output:**
```text
1 | First
```

### 📖 C++ Read Files (ifstream & getline)

**Explanation:** Use ifstream with a `while (getline(MyFile, line))` loop to read a file line by line, then call MyFile.close().

**Key Points:**
- Expected output when run cleanly: Ready to read files!

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ifstream MyFile("notes.txt");
    string line;
    if (getline(MyFile, line)) { cout << line << endl; }
    else { cout << "Ready to read files!" << endl; }
    MyFile.close();
    return 0;
}
```

**Expected Output:**
```text
Ready to read files!
```

### 🗂️ Namespaces & Header Guards

**Explanation:** Group symbols cleanly with namespaces and guard headers with #pragma once.

**Key Points:**
- Expected output when run cleanly: 100

```cpp
#include <iostream>
namespace Game {
    int score() { return 100; }
}

int main() {
    std::cout << Game::score() << std::endl;
    return 0;
}
```

**Expected Output:**
```text
100
```

---

# Java (19 Chapters, 56 Lessons)

## Chapter 1: Java Syntax & Basics

### ☕ Java Syntax & Output

**Explanation:** Every Java app starts in main(), and System.out.println() prints text on screen.

**Key Points:**
- Expected output when run cleanly: Hello, Java!
- Use 'System.out.println(...)' to output text.

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}
```

**Expected Output:**
```text
Hello, Java!
```

### 💬 Java Comments

**Explanation:** Notes inside your code for humans; Java skips them when running.

**Key Points:**
- Expected output when run cleanly: Comments work!
- Add a '//' or '/* ... */' comment to your Java code.

```java
public class Main {
    public static void main(String[] args) {
        // Single-line comment: ignored by Java
        /* Multi-line comment
           spanning two lines */
        System.out.println("Comments work!");
    }
}
```

**Expected Output:**
```text
Comments work!
```

### 📦 Java Variables & Final

**Explanation:** Variables store data; 'final' locks a variable so nobody can change it.

**Key Points:**
- Expected output when run cleanly: Drank 3 of 5 cups!
- Declare a Java variable using a type like 'int' or 'String'.

```java
public class Main {
    public static void main(String[] args) {
        int cupsOfCoffee = 3;
        final int MAX_CUPS = 5;
        System.out.println("Drank " + cupsOfCoffee + " of " + MAX_CUPS + " cups!");
    }
}
```

**Expected Output:**
```text
Drank 3 of 5 cups!
```

### 🏷️ Java Data Types

**Explanation:** Java checks types strictly: int for whole numbers, double for decimals, boolean for true/false, String for text.

**Key Points:**
- Expected output when run cleanly: Bugsy Level 10 Grade A
- Include Java data types like int, double, char, boolean, or String.

```java
public class Main {
    public static void main(String[] args) {
        int level = 10;
        double gpa = 9.5;
        char grade = 'A';
        boolean passed = true;
        String hero = "Bugsy";
        System.out.println(hero + " Level " + level + " Grade " + grade);
    }
}
```

**Expected Output:**
```text
Bugsy Level 10 Grade A
```

### 🔄 Java Type Casting

**Explanation:** Converting smaller types to larger ones is automatic; shrinking a double to an int requires (int).

**Key Points:**
- Expected output when run cleanly: 9.0 -> 9
- Use explicit casting like '(int)' in your code.

```java
public class Main {
    public static void main(String[] args) {
        int myInt = 9;
        double myDouble = myInt;
        double rawScore = 9.78;
        int roundedDown = (int) rawScore;
        System.out.println(myDouble + " -> " + roundedDown);
    }
}
```

**Expected Output:**
```text
9.0 -> 9
```

### ➕ Increment, Decrement & Shorthand (+=)

**Explanation:** Update counters quickly with ++, --, and += instead of repeating variable names.

**Key Points:**
- Expected output when run cleanly: 16
- Use ++, --, or += shorthand operators.

```java
public class Main {
    public static void main(String[] args) {
        int score = 10;
        score += 5;
        score++;
        System.out.println(score);
    }
}
```

**Expected Output:**
```text
16
```

## Chapter 2: Operators, Strings & Logic

### ➗ Java Operators

**Explanation:** Symbols that do math, compare values, or combine true/false conditions.

**Key Points:**
- Expected output when run cleanly: Sum: 15, Rem: 1
- Use an arithmetic operator (+, -, *, /, or %).

```java
public class Main {
    public static void main(String[] args) {
        int sum = 10 + 5;
        int remainder = 10 % 3;
        System.out.println("Sum: " + sum + ", Rem: " + remainder);
    }
}
```

**Expected Output:**
```text
Sum: 15, Rem: 1
```

### 📜 Java Strings & Methods

**Explanation:** Strings are objects with handy tools to measure length, change case, or search text.

**Key Points:**
- Expected output when run cleanly: CODELOL
- Declare and use a 'String' variable.

```java
public class Main {
    public static void main(String[] args) {
        String txt = "CodeLOL";
        System.out.println(txt.toUpperCase());
        System.out.println("Length: " + txt.length());
    }
}
```

**Expected Output:**
```text
CODELOL
Length: 7
```

### 📐 Java Math

**Explanation:** Built-in math shortcuts so you never have to compute square roots by hand.

**Key Points:**
- Expected output when run cleanly: 10
- Use the built-in 'Math' class (e.g. Math.max or Math.sqrt).

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.max(5, 10));
        System.out.println(Math.sqrt(64));
    }
}
```

**Expected Output:**
```text
10
8.0
```

### ✅ Java Booleans

**Explanation:** Booleans are simple YES/NO (true/false) switches that power every decision in code.

**Key Points:**
- Expected output when run cleanly: true
- Use a boolean value or comparison expression.

```java
public class Main {
    public static void main(String[] args) {
        boolean isJavaFun = true;
        int x = 10;
        System.out.println(isJavaFun);
        System.out.println(x > 5);
    }
}
```

**Expected Output:**
```text
true
true
```

### 🔀 Java If...Else & Ternary

**Explanation:** If a condition is true, do this; otherwise do that.

**Key Points:**
- Expected output when run cleanly: Low Battery!
- You need an 'if' statement.

```java
public class Main {
    public static void main(String[] args) {
        int battery = 15;
        if (battery <= 20) {
            System.out.println("Low Battery!");
        } else {
            System.out.println("All Good.");
        }
    }
}
```

**Expected Output:**
```text
Low Battery!
```

### 🪞 String Equality (.equals() vs ==)

**Explanation:** Always use .equals() to compare String text; == only checks memory addresses.

**Key Points:**
- Expected output when run cleanly: true
- Use .equals() to compare String values.

```java
public class Main {
    public static void main(String[] args) {
        String a = "Java";
        String b = "Java";
        System.out.println(a.equals(b));
    }
}
```

**Expected Output:**
```text
true
```

## Chapter 3: Reserved Keywords

### 🔑 Java Keywords & Modifiers

**Explanation:** Java keywords enforce strict types, visibility (public/private), and OOP contracts.

**Key Points:**
- Expected output when run cleanly: Final keyword constant: 50

```java
public class Main {
    public static void main(String[] args) {
        final int PASS_MARK = 50;
        System.out.println("Final keyword constant: " + PASS_MARK);
    }
}
```

**Expected Output:**
```text
Final keyword constant: 50
```

## Chapter 4: Loops & Arrays

### 🎛️ Java Switch

**Explanation:** A cleaner alternative to writing ten 'else if' blocks in a row.

**Key Points:**
- Expected output when run cleanly: Wednesday
- Use a 'switch' statement.

```java
public class Main {
    public static void main(String[] args) {
        int day = 3;
        switch (day) {
            case 1:
                System.out.println("Monday");
                break;
            case 2:
                System.out.println("Tuesday");
                break;
            case 3:
                System.out.println("Wednesday");
                break;
            default:
                System.out.println("Weekend!");
        }
    }
}
```

**Expected Output:**
```text
Wednesday
```

### 🔁 Java While & Do-While Loops

**Explanation:** Repeat a task until a condition turns false.

**Key Points:**
- Expected output when run cleanly: Count: 1
- Use a 'while' loop.

```java
public class Main {
    public static void main(String[] args) {
        int i = 1;
        while (i <= 3) {
            System.out.println("Count: " + i);
            i++;
        }
    }
}
```

**Expected Output:**
```text
Count: 1
Count: 2
Count: 3
```

### 🔂 Java For Loops & Break

**Explanation:** A compact loop with start, condition, and step all in one line.

**Key Points:**
- Expected output when run cleanly: 0
- Use a 'for' loop.

```java
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            if (i == 3) { break; }
            System.out.println(i);
        }
    }
}
```

**Expected Output:**
```text
0
1
2
```

### 📚 Java Arrays

**Explanation:** A numbered row of lockers holding values of the same type, starting at index 0.

**Key Points:**
- Expected output when run cleanly: Java
- Declare an array using square brackets '[]'.

```java
public class Main {
    public static void main(String[] args) {
        String[] langs = {"Java", "Python", "JS"};
        System.out.println(langs[0]);
        System.out.println("Total: " + langs.length);
    }
}
```

**Expected Output:**
```text
Java
Total: 3
```

### 🧮 2D Arrays (Matrices) in Java

**Explanation:** Store tables, grids, and game boards in Java using int[][] row-and-column arrays.

**Key Points:**
- Expected output when run cleanly: 3

```java
public class Main {
    public static void main(String[] args) {
        int[][] grid = { {1, 2}, {3, 4} };
        System.out.println(grid[1][0]);
    }
}
```

**Expected Output:**
```text
3
```

### ⏭️ Java Continue & Break Control Flow

**Explanation:** break exits the loop early; continue skips only the current iteration.

**Key Points:**
- Expected output when run cleanly: 1

```java
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 6; i++) {
            if (i == 3) continue;
            if (i == 5) break;
            System.out.println(i);
        }
    }
}
```

**Expected Output:**
```text
1
2
4
```

## Chapter 5: Java Methods

### ⚙️ Java Methods & Return

**Explanation:** Write a recipe once as a method, then call it whenever you need it.

**Key Points:**
- Expected output when run cleanly: 12
- Define a static method in your class.

```java
public class Main {
    static int addNumbers(int a, int b) {
        return a + b;
    }
    public static void main(String[] args) {
        System.out.println(addNumbers(5, 7));
    }
}
```

**Expected Output:**
```text
12
```

## Chapter 6: Java OOP

### 🏗️ Java Classes & Objects

**Explanation:** Class = architectural blueprint. Object = the actual house you build from it.

**Key Points:**
- Expected output when run cleanly: Tesla goes Beep!
- Create an object using the 'new' keyword.

```java
class Car {
    String brand = "Tesla";
    void honk() {
        System.out.println(brand + " goes Beep!");
    }
}
public class Main {
    public static void main(String[] args) {
        Car myCar = new Car();
        myCar.honk();
    }
}
```

**Expected Output:**
```text
Tesla goes Beep!
```

### 🛠️ Java Constructors

**Explanation:** Runs automatically when 'new' is called so your object starts with valid data.

**Key Points:**
- Expected output when run cleanly: Player: Arjun
- Use 'this.' inside a constructor or method.

```java
class Player {
    String name;
    public Player(String playerName) {
        this.name = playerName;
    }
    void introduce() {
        System.out.println("Player: " + this.name);
    }
}
public class Main {
    public static void main(String[] args) {
        Player p = new Player("Arjun");
        p.introduce();
    }
}
```

**Expected Output:**
```text
Player: Arjun
```

### 🧬 Inheritance

**Explanation:** Child classes reuse code from a parent class via 'extends'.

**Key Points:**
- Expected output when run cleanly: Eating...

```java
class Animal {
    void eat() { System.out.println("Eating..."); }
}
class Dog extends Animal {
}
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
    }
}
```

**Expected Output:**
```text
Eating...
```

### 🔌 Interfaces

**Explanation:** A strict contract forcing any implementing class to define specific methods.

**Key Points:**
- Expected output when run cleanly: Woof

```java
interface Animal {
    void sound();
}
class Dog implements Animal {
    public void sound() { System.out.println("Woof"); }
}
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.sound();
    }
}
```

**Expected Output:**
```text
Woof
```

### 🏷️ The this & super Keywords

**Explanation:** 'this' means me (current object); 'super' means my parent class.

**Key Points:**
- Expected output when run cleanly: Child

```java
class Parent {
    String role = "Parent";
}
class Child extends Parent {
    String role = "Child";
    void show() {
        System.out.println(this.role);
    }
}
public class Main {
    public static void main(String[] args) {
        Child c = new Child();
        c.show();
    }
}
```

**Expected Output:**
```text
Child
```

### 📐 Abstract Classes vs Interfaces

**Explanation:** Use abstract classes to share base state/code, and interfaces to define capabilities.

**Key Points:**
- Expected output when run cleanly: Drawing circle

```java
abstract class Shape {
    abstract double area();
}
interface Drawable {
    void draw();
}
class Circle extends Shape implements Drawable {
    double radius;
    Circle(double r) { super(); this.radius = r; }
    @Override double area() { return 3.14 * radius * radius; }
    @Override public void draw() { System.out.println("Drawing circle"); }
}
public class Main {
    public static void main(String[] args) {
        Circle c = new Circle(5);
        c.draw();
    }
}
```

**Expected Output:**
```text
Drawing circle
```

## Chapter 7: Java Exceptions

### 🛡️ Try-Catch Blocks

**Explanation:** Catch errors safely instead of letting your app blow up.

**Key Points:**
- Expected output when run cleanly: Cannot divide by zero!

```java
public class Main {
    public static void main(String[] args) {
        try {
            throw new ArithmeticException("Divide by zero!");
        } catch (Exception e) {
            System.out.println("Cannot divide by zero!");
        }
    }
}
```

**Expected Output:**
```text
Cannot divide by zero!
```

## Chapter 8: Data Structures

### 🥞 Java Data Structures (Arrays, Stack & HashMap)

**Explanation:** Java Collections give you ArrayList, ArrayDeque, HashMap, and PriorityQueue.

**Key Points:**
- Expected output when run cleanly: Popped: 99

```java
public class Main {
    public static void main(String[] args) {
        int[] stack = new int[5];
        int top = -1;
        stack[++top] = 42;
        stack[++top] = 99;
        System.out.println("Popped: " + stack[top--]);
    }
}
```

**Expected Output:**
```text
Popped: 99
```

## Chapter 9: Algorithms

### ⚡ Java Algorithms (Binary Search & Two Pointers)

**Explanation:** Combine `Arrays.sort()` with Binary Search or Two Pointers for O(N log N) solutions.

**Key Points:**
- Expected output when run cleanly: Found 12 at: 3

```java
public class Main {
    static int binarySearch(int[] arr, int target) {
        int lo = 0, hi = arr.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        int[] nums = {3, 6, 9, 12, 15};
        System.out.println("Found 12 at: " + binarySearch(nums, 12));
    }
}
```

**Expected Output:**
```text
Found 12 at: 3
```

## Chapter 10: Java OOP Deep Dive

### 🔐 Java Modifiers (final, static, abstract)

**Explanation:** Access modifiers (public, private, protected) control visibility, while non-access modifiers (final, static, abstract) control behavior.

**Key Points:**
- Expected output when run cleanly: Static methods can be called without creating objects!

```java
public class Main {
    final int x = 10;
    static void myStaticMethod() {
        System.out.println("Static methods can be called without creating objects!");
    }
    public static void main(String[] args) {
        myStaticMethod();
    }
}
```

**Expected Output:**
```text
Static methods can be called without creating objects!
```

### 🛡️ Java Encapsulation (Getters & Setters)

**Explanation:** Encapsulation hides sensitive class fields with 'private' and provides controlled 'public' get/set methods.

**Key Points:**
- Expected output when run cleanly: Priya

```java
class Person {
    private String name;
    public String getName() { return name; }
    public void setName(String newName) { this.name = newName; }
}
public class Main {
    public static void main(String[] args) {
        Person p = new Person();
        p.setName("Priya");
        System.out.println(p.getName());
    }
}
```

**Expected Output:**
```text
Priya
```

### 🎭 Java Polymorphism & Abstraction

**Explanation:** Polymorphism means 'many forms' (subclasses overriding parent methods), and abstraction hides implementation details using abstract classes.

**Key Points:**
- Expected output when run cleanly: The pig says: wee wee

```java
abstract class Animal {
    public abstract void animalSound();
    public void sleep() { System.out.println("Zzz"); }
}
class Pig extends Animal {
    public void animalSound() { System.out.println("The pig says: wee wee"); }
}
public class Main {
    public static void main(String[] args) {
        Pig myPig = new Pig();
        myPig.animalSound();
        myPig.sleep();
    }
}
```

**Expected Output:**
```text
The pig says: wee wee
Zzz
```

### 🎚️ Java Enums & Inner Classes

**Explanation:** An enum represents a fixed group of constants, while inner classes nest helper classes cleanly inside an outer class.

**Key Points:**
- Expected output when run cleanly: MEDIUM

```java
enum Level {
    LOW, MEDIUM, HIGH
}
public class Main {
    public static void main(String[] args) {
        Level myVar = Level.MEDIUM;
        System.out.println(myVar);
    }
}
```

**Expected Output:**
```text
MEDIUM
```

### 🏛️ Static vs Instance Members

**Explanation:** static belongs to the class as a whole; non-static belongs to each object.

**Key Points:**
- Expected output when run cleanly: 2

```java
class Counter {
    static int total = 0;
    Counter() { total++; }
}
public class Main {
    public static void main(String[] args) {
        new Counter();
        new Counter();
        System.out.println(Counter.total);
    }
}
```

**Expected Output:**
```text
2
```

## Chapter 11: Java APIs, Input & Dates

### ⌨️ Java User Input (Scanner) & Date

**Explanation:** Use java.util.Scanner to read user input (nextLine(), nextInt()) and java.time.LocalDate / LocalTime for modern date & time.

**Key Points:**
- Expected output when run cleanly: Hello User on 2026-12-09

```java
import java.util.Scanner;
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.nextLine();
        LocalDate today = LocalDate.now();
        System.out.println("Hello " + name + " on " + today);
    }
}
```

**Expected Output:**
```text
Hello User on 2026-12-09
```

### 🛡️ Assertions & Defensive Programming

**Explanation:** Check preconditions up front with IllegalArgumentException instead of failing mysteriously later.

**Key Points:**
- Expected output when run cleanly: 5

```java
public class Main {
    static int squareRootFloor(int n) {
        if (n < 0) throw new IllegalArgumentException("Negative input");
        return (int) Math.sqrt(n);
    }
    public static void main(String[] args) {
        System.out.println(squareRootFloor(25));
    }
}
```

**Expected Output:**
```text
5
```

## Chapter 12: Java Collections & Files

### 📚 ArrayList vs LinkedList

**Explanation:** ArrayList uses a dynamic array for fast O(1) index reads; LinkedList uses doubly-linked nodes for fast head/tail inserts.

**Key Points:**
- Expected output when run cleanly: Java

```java
import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>();
        list.add("Java");
        list.add("Python");
        Collections.sort(list);
        System.out.println(list.get(0));
    }
}
```

**Expected Output:**
```text
Java
```

### 🧺 HashSet, Iterator & Wrapper Classes

**Explanation:** HashSet stores unique items only. Collections require Wrapper classes (Integer, Double) instead of primitives, and Iterator loops safely.

**Key Points:**
- Expected output when run cleanly: 10

```java
import java.util.HashSet;
import java.util.Iterator;

public class Main {
    public static void main(String[] args) {
        HashSet<Integer> nums = new HashSet<>();
        nums.add(10);
        nums.add(10);
        nums.add(20);
        Iterator<Integer> it = nums.iterator();
        System.out.println(it.next());
    }
}
```

**Expected Output:**
```text
10
```

### 📁 Java File Handling (Create, Write, Read)

**Explanation:** The java.io package provides File, FileWriter, and Scanner(file) to create, write, read, and delete files safely inside try/catch.

**Key Points:**
- Expected output when run cleanly: Successfully wrote to file.

```java
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try {
            FileWriter writer = new FileWriter("notes.txt");
            writer.write("Java Files are awesome!");
            writer.close();
            System.out.println("Successfully wrote to file.");
        } catch (IOException e) {
            System.out.println("An error occurred.");
        }
    }
}
```

**Expected Output:**
```text
Successfully wrote to file.
```

### 📦 Generics (<T>) & Type Safety

**Explanation:** Generics give you reusable containers with compile-time type checking.

**Key Points:**
- Expected output when run cleanly: CodeLOL

```java
class Box<T> {
    T value;
    Box(T v) { value = v; }
    T get() { return value; }
}
public class Main {
    public static void main(String[] args) {
        Box<String> b = new Box<>("CodeLOL");
        System.out.println(b.get());
    }
}
```

**Expected Output:**
```text
CodeLOL
```

## Chapter 13: Streams, Threads & Lambdas

### 🌊 Java Streams & Lambda Expressions

**Explanation:** Lambdas (n -> n % 2 == 0) provide concise inline functions, and Streams chain filter, map, and collect cleanly.

**Key Points:**
- Expected output when run cleanly: 2

```java
import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<Integer> nums = Arrays.asList(1, 2, 3, 4);
        nums.stream().filter(n -> n % 2 == 0).forEach(System.out::println);
    }
}
```

**Expected Output:**
```text
2
4
```

### 🧵 Multithreading & RegEx

**Explanation:** Threads run multiple tasks concurrently using t.start(), while java.util.regex (Pattern & Matcher) validates text patterns.

**Key Points:**
- Expected output when run cleanly: Running...

```java
class MyThread extends Thread {
    public void run() { System.out.println("Running..."); }
}
public class Main {
    public static void main(String[] args) {
        MyThread t = new MyThread();
        t.start();
    }
}
```

**Expected Output:**
```text
Running...
```

## Chapter 14: Java Methods Deep Dive

### 🎭 Java Method Overloading

**Explanation:** With method overloading, multiple methods can share the same name as long as their parameter types or counts differ.

**Key Points:**
- Expected output when run cleanly: 13

```java
public class Main {
    static int plusMethod(int x, int y) { return x + y; }
    static double plusMethod(double x, double y) { return x + y; }
    public static void main(String[] args) {
        System.out.println(plusMethod(8, 5));
        System.out.println(plusMethod(4.3, 6.26));
    }
}
```

**Expected Output:**
```text
13
10.56
```

### 🪞 Java Scope & Recursion

**Explanation:** Variables are only accessible inside the block/method where they are declared (scope). Recursion calls a method on itself until a base case stops it.

**Key Points:**
- Expected output when run cleanly: 55

```java
public class Main {
    static int sum(int k) {
        if (k > 0) { return k + sum(k - 1); }
        return 0;
    }
    public static void main(String[] args) {
        System.out.println(sum(10));
    }
}
```

**Expected Output:**
```text
55
```

## Chapter 15: Java Classes & Packages

### 📦 Java Inner Classes & Packages

**Explanation:** Inner classes group closely related classes together, while packages organize Java classes into namespaces imported via 'import'.

**Key Points:**
- Expected output when run cleanly: 15

```java
class OuterClass {
    int x = 10;
    class InnerClass { int y = 5; }
}
public class Main {
    public static void main(String[] args) {
        OuterClass myOuter = new OuterClass();
        OuterClass.InnerClass myInner = myOuter.new InnerClass();
        System.out.println(myInner.y + myOuter.x);
    }
}
```

**Expected Output:**
```text
15
```

## Chapter 16: Java Data Structures & APIs

### 🧵 String vs StringBuilder

**Explanation:** StringBuilder mutates the string in place instead of creating wasteful intermediate objects in the heap.

**Key Points:**
- Expected output when run cleanly: Hello World

```java
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Hello");
        sb.append(" World");
        System.out.println(sb.toString());
    }
}
```

**Expected Output:**
```text
Hello World
```

### 🗺️ HashMap & Key-Value Pairs

**Explanation:** HashMap stores key/value pairs for O(1) instant lookups using put(), get(), remove(), and keySet().

**Key Points:**
- Expected output when run cleanly: 1

```java
import java.util.*;
public class Main {
    public static void main(String[] args) {
        Map<String, Integer> map = new HashMap<>();
        map.put("Apple", 1);
        map.put("Banana", 2);
        System.out.println(map.get("Apple"));
    }
}
```

**Expected Output:**
```text
1
```

### 🔍 Java RegEx & Date Formatting

**Explanation:** java.util.regex (Pattern & Matcher) searches text patterns, while DateTimeFormatter formats LocalDateTime cleanly.

**Key Points:**
- Expected output when run cleanly: true

```java
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        Pattern p = Pattern.compile("codelol", Pattern.CASE_INSENSITIVE);
        Matcher m = p.matcher("Learn CodeLOL today!");
        System.out.println(m.find());
    }
}
```

**Expected Output:**
```text
true
```

### 🌳 Linked Nodes & Binary Trees

**Explanation:** Self-referential Node classes power linked lists, trees, and graphs in Java.

**Key Points:**
- Expected output when run cleanly: 10 -> 5

```java
class Node {
    int val;
    Node left, right;
    Node(int v) { val = v; }
}
public class Main {
    public static void main(String[] args) {
        Node root = new Node(10);
        root.left = new Node(5);
        System.out.println(root.val + " -> " + root.left.val);
    }
}
```

**Expected Output:**
```text
10 -> 5
```

### 📊 Comparable & Custom Sorting

**Explanation:** Use Comparable for default sorting and Comparator lambdas for custom rules.

**Key Points:**
- Expected output when run cleanly: [Amy, Leo, Zoe]

```java
import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Zoe", "Amy", "Leo");
        names.sort((a, b) -> a.compareTo(b));
        System.out.println(names);
    }
}
```

**Expected Output:**
```text
[Amy, Leo, Zoe]
```

## Chapter 17: JVM & Memory Internals

### 🎁 Wrapper Classes & Autoboxing

**Explanation:** Wrapper classes (Integer, Double, Boolean, Character) wrap primitives into objects so they can be used in ArrayList and HashMap.

**Key Points:**
- Expected output when run cleanly: 3

```java
public class Main {
    public static void main(String[] args) {
        Integer myInt = 100;
        String myString = myInt.toString();
        System.out.println(myString.length());
    }
}
```

**Expected Output:**
```text
3
```

### 🗑️ Garbage Collection

**Explanation:** Automatic JVM daemon process that reclaims heap memory from unreferenced objects.

**Key Points:**
- Expected output when run cleanly: Cleared

```java
public class Main {
    public static void main(String[] args) {
        String s = new String("Garbage");
        s = null;
        System.gc();
        System.out.println("Cleared");
    }
}
```

**Expected Output:**
```text
Cleared
```

## Chapter 18: Java Collections & Files Deep Dive

### 🔗 Java LinkedList & List Sorting

**Explanation:** LinkedList offers addFirst(), addLast(), removeFirst(), and getLast() for fast queue/deque operations, and Collections.sort() sorts lists.

**Key Points:**
- Expected output when run cleanly: BMW

```java
import java.util.LinkedList;
import java.util.Collections;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> cars = new LinkedList<>();
        cars.add("Volvo");
        cars.addFirst("BMW");
        Collections.sort(cars);
        System.out.println(cars.getFirst());
    }
}
```

**Expected Output:**
```text
BMW
```

### 📖 Java Read & Delete Files

**Explanation:** Use Scanner(myFile) with hasNextLine()/nextLine() to read files line-by-line, and myObj.delete() to delete a file.

**Key Points:**
- Expected output when run cleanly: File not found.

```java
import java.io.File;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        File myObj = new File("notes.txt");
        if (myObj.exists()) {
            System.out.println("File: " + myObj.getName());
        } else {
            System.out.println("File not found.");
        }
    }
}
```

**Expected Output:**
```text
File not found.
```

### 🚨 Java Exceptions (throw & finally)

**Explanation:** Use 'throw' to trigger an exception deliberately when validation fails, and 'finally' for cleanup code that always runs.

**Key Points:**
- Expected output when run cleanly: Access denied

```java
public class Main {
    static void checkAge(int age) {
        if (age < 18) { throw new ArithmeticException("Access denied"); }
        System.out.println("Access granted");
    }
    public static void main(String[] args) {
        try { checkAge(15); } catch (Exception e) { System.out.println(e.getMessage()); } finally { System.out.println("Done"); }
    }
}
```

**Expected Output:**
```text
Access denied
Done
```

## Chapter 19: Modern Java & Multiple Interfaces

### 🧩 Multiple Interfaces & var Keyword

**Explanation:** Java classes can only extend one parent class, but can implement multiple interfaces (implements A, B). Java 10+ 'var' infers local variable types.

**Key Points:**
- Expected output when run cleanly: One

```java
interface First { void myMethod(); }
interface Second { void myOtherMethod(); }
class Demo implements First, Second {
    public void myMethod() { System.out.println("One"); }
    public void myOtherMethod() { System.out.println("Two"); }
}
public class Main {
    public static void main(String[] args) {
        var obj = new Demo();
        obj.myMethod();
        obj.myOtherMethod();
    }
}
```

**Expected Output:**
```text
One
Two
```

---

# Go (7 Chapters, 24 Lessons)

## Chapter 1: Go Syntax & Variables

### 🐹 Hello Go & fmt.Println

**Explanation:** Write your first Go program with `package main` and `fmt.Println()`.

**Key Points:**
- Expected output when run cleanly: Hello, Go!
- Use fmt.Println() to print output.

```go
package main
import "fmt"

func main() {
    fmt.Println("Hello, Go!")
}
```

**Expected Output:**
```text
Hello, Go!
```

### ⚡ Short Variable Declaration (:=)

**Explanation:** Use `:=` for fast, clean local variable declarations in Go.

**Key Points:**
- Expected output when run cleanly: Asha 95
- Use := short variable declaration.

```go
package main
import "fmt"

func main() {
    name := "Asha"
    score := 95
    fmt.Println(name, score)
}
```

**Expected Output:**
```text
Asha 95
```

### 🔀 Conditionals (if / else)

**Explanation:** Write clean `if`/`else` branches in Go without condition parentheses.

**Key Points:**
- Expected output when run cleanly: Hot
- Use an if/else statement.

```go
package main
import "fmt"

func main() {
    temp := 32
    if temp > 30 {
        fmt.Println("Hot")
    } else {
        fmt.Println("Cool")
    }
}
```

**Expected Output:**
```text
Hot
```

## Chapter 2: Go Basics & Control Flow

### 🔢 Constants & iota Enumerations

**Explanation:** Use `const` for fixed values and `iota` for clean auto-incrementing enum constants.

**Key Points:**
- Expected output when run cleanly: Days: 0 1 2
- Use iota inside a const block.

```go
package main
import "fmt"

const (
    Sunday = iota
    Monday
    Tuesday
)

func main() {
    fmt.Println("Days:", Sunday, Monday, Tuesday)
}
```

**Expected Output:**
```text
Days: 0 1 2
```

### 0️⃣ Zero Values & nil

**Explanation:** Uninitialized Go variables always receive a predictable zero value (`0`, `false`, `""`, or `nil`).

**Key Points:**
- Expected output when run cleanly: Zero: 0 false 0
- Declare variables using explicit types without initializers.

```go
package main
import "fmt"

func main() {
    var count int
    var flag bool
    var label string
    fmt.Println("Zero:", count, flag, len(label))
}
```

**Expected Output:**
```text
Zero: 0 false 0
```

### 🔤 Strings, Runes & Raw Literals

**Explanation:** Use double quotes for interpreted strings, backticks for raw strings, and `rune` for Unicode characters.

**Key Points:**
- Expected output when run cleanly: hello "Go" 6
- Use a backtick raw string literal.

```go
package main
import "fmt"

func main() {
    raw := `hello "Go"`
    word := "Gopher"
    fmt.Println(raw, len(word))
}
```

**Expected Output:**
```text
hello "Go" 6
```

### 🔀 Switch Statements & Multi-Case

**Explanation:** Go `switch` statements do not need `break` after each case; they stop automatically.

**Key Points:**
- Expected output when run cleanly: Weekend!
- Use a switch statement.

```go
package main
import "fmt"

func main() {
    day := "Sat"
    switch day {
    case "Mon":
        fmt.Println("Workday")
    case "Sat":
        fmt.Println("Weekend!")
    default:
        fmt.Println("Midweek")
    }
}
```

**Expected Output:**
```text
Weekend!
```

### 🔁 Break, Continue & Loop Forms

**Explanation:** Control loop execution in Go using `continue` (skip iteration) and `break` (exit loop).

**Key Points:**
- Expected output when run cleanly: Total: 8
- Use continue to skip an iteration.

```go
package main
import "fmt"

func main() {
    total := 0
    for i := 1; i <= 6; i++ {
        if i == 2 {
            continue
        }
        if i == 5 {
            break
        }
        total = total + i
    }
    fmt.Println("Total:", total)
}
```

**Expected Output:**
```text
Total: 8
```

## Chapter 3: Loops, Slices & Maps

### 🔁 The Only Loop: for

**Explanation:** Master `for` loops in Go—there is no separate `while` keyword.

**Key Points:**
- Expected output when run cleanly: 10
- Use a for loop.

```go
package main
import "fmt"

func main() {
    sum := 0
    for i := 1; i <= 4; i++ {
        sum += i
    }
    fmt.Println(sum)
}
```

**Expected Output:**
```text
10
```

### 🍕 Slices & append()

**Explanation:** Work with dynamic lists in Go using slices and `append()`.

**Key Points:**
- Expected output when run cleanly: 3 30
- Use append() on a slice.

```go
package main
import "fmt"

func main() {
    nums := []int{10, 20}
    nums = append(nums, 30)
    fmt.Println(len(nums), nums[2])
}
```

**Expected Output:**
```text
3 30
```

### 🧭 Iterating with range

**Explanation:** Loop over slices cleanly with `for idx, val := range items`.

**Key Points:**
- Expected output when run cleanly: 0 Go
- Use range to iterate.

```go
package main
import "fmt"

func main() {
    items := []string{"Go", "Fast"}
    for idx, val := range items {
        fmt.Println(idx, val)
    }
}
```

**Expected Output:**
```text
0 Go
1 Fast
```

## Chapter 4: Data Structures & Functions

### 🧱 Fixed Arrays & 2D Matrices

**Explanation:** Arrays (`[N]T`) have a fixed compile-time size; slices (`[]T`) grow dynamically.

**Key Points:**
- Expected output when run cleanly: First: 10 Len: 3
- Declare a fixed-size array like [3]int.

```go
package main
import "fmt"

func main() {
    scores := [3]int{10, 20, 30}
    fmt.Println("First:", scores[0], "Len:", len(scores))
}
```

**Expected Output:**
```text
First: 10 Len: 3
```

### 🗺️ Maps: Comma-Ok Lookup & Delete

**Explanation:** Use `val, ok := m[k]` to check key existence and `delete(m, k)` to remove keys from a map.

**Key Points:**
- Expected output when run cleanly: Asha: 22 Exists: true
- Use delete(map, key) to remove an entry.

```go
package main
import "fmt"

func main() {
    ages := map[string]int{"Asha": 22, "Vikram": 25}
    delete(ages, "Vikram")
    val, ok := ages["Asha"]
    fmt.Println("Asha:", val, "Exists:", ok)
}
```

**Expected Output:**
```text
Asha: 22 Exists: true
```

### 📦 Multiple Return Values

**Explanation:** Return multiple values from a Go function by listing return types in parentheses like `(int, int)`.

**Key Points:**
- Expected output when run cleanly: Quotient: 3 Rem: 0
- Return two int values from divide.

```go
package main
import "fmt"

func divide(a int, b int) (int, int) {
    return a / b, a % b
}

func main() {
    q, r := divide(12, 4)
    fmt.Println("Quotient:", q, "Rem:", r)
}
```

**Expected Output:**
```text
Quotient: 3 Rem: 0
```

### ♾️ Variadic Functions & Closures

**Explanation:** Variadic functions (`...T`) accept zero or more arguments of type `T` as a slice.

**Key Points:**
- Expected output when run cleanly: Sum: 20
- Use ...int for a variadic parameter.

```go
package main
import "fmt"

func sumAll(nums ...int) int {
    total := 0
    for _, n := range nums {
        total = total + n
    }
    return total
}

func main() {
    fmt.Println("Sum:", sumAll(2, 4, 6, 8))
}
```

**Expected Output:**
```text
Sum: 20
```

## Chapter 5: Structs, Error Handling & Idioms

### 🎯 Pointers (& and *) & Value Semantics

**Explanation:** Use `&` to get a pointer to a value and `*` to declare a pointer type or dereference it.

**Key Points:**
- Expected output when run cleanly: Updated: 11
- Define the Counter struct.

```go
package main
import "fmt"

type Counter struct {
    Count int
}

func increment(c Counter) int {
    c.Count = c.Count + 1
    return c.Count
}

func main() {
    c := Counter{Count: 10}
    fmt.Println("Updated:", increment(c))
}
```

**Expected Output:**
```text
Updated: 11
```

### 🧩 Methods & Interfaces

**Explanation:** Define methods with a receiver `(r Type)` and satisfy interfaces implicitly without `implements`.

**Key Points:**
- Expected output when run cleanly: Area: 20
- Attach the Area() method to Rect.

```go
package main
import "fmt"

type Rect struct {
    Width int
    Height int
}

func (r Rect) Area() int {
    return r.Width * r.Height
}

func main() {
    box := Rect{Width: 5, Height: 4}
    fmt.Println("Area:", box.Area())
}
```

**Expected Output:**
```text
Area: 20
```

### 🛡️ Error Handling & Defer

**Explanation:** Return explicit errors instead of throwing exceptions, and use `defer` for guaranteed cleanup.

**Key Points:**
- Expected output when run cleanly: Error: cannot divide by zero
- Implement and call safeDivide.

```go
package main
import "fmt"

func safeDivide(a int, b int) (int, string) {
    if b == 0 {
        return 0, "cannot divide by zero"
    }
    return a / b, ""
}

func main() {
    res, err := safeDivide(20, 0)
    if err != "" {
        fmt.Println("Error:", err)
    } else {
        fmt.Println("Result:", res)
    }
}
```

**Expected Output:**
```text
Error: cannot divide by zero
```

## Chapter 6: Functions & Structs

### 🔧 Functions & Return Types

**Explanation:** Write typed functions in Go with return types after the parameter list.

**Key Points:**
- Expected output when run cleanly: 42
- Declare a Go function.

```go
package main
import "fmt"

func add(a int, b int) int {
    return a + b
}

func main() {
    fmt.Println(add(15, 27))
}
```

**Expected Output:**
```text
42
```

### 🏗️ Structs & Data Modeling

**Explanation:** Model custom records in Go using `type Name struct { ... }`.

**Key Points:**
- Expected output when run cleanly: Karthik 24
- Define a Go struct.

```go
package main
import "fmt"

type User struct {
    Name string
    Age int
}

func main() {
    u := User{Name: "Karthik", Age: 24}
    fmt.Println(u.Name, u.Age)
}
```

**Expected Output:**
```text
Karthik 24
```

### 🖨️ Formatted Output with fmt.Printf

**Explanation:** Format strings cleanly using `fmt.Printf` format verbs.

**Key Points:**
- Expected output when run cleanly: Go v1 ready
- Use fmt.Printf().

```go
package main
import "fmt"

func main() {
    lang := "Go"
    ver := 1
    fmt.Printf("%s v%d ready", lang, ver)
}
```

**Expected Output:**
```text
Go v1 ready
```

## Chapter 7: Go Algorithms & Interview Prep

### 🎯 Two-Sum / Linear Search in Go

**Explanation:** Scan slices idiomatically with `range` and sentinel `-1` returns.

**Key Points:**
- Expected output when run cleanly: 2
- Return -1 when target is not found.

```go
package main
import "fmt"

func findIndex(nums []int, target int) int {
    for i, v := range nums {
        if v == target {
            return i
        }
    }
    return -1
}

func main() {
    fmt.Println(findIndex([]int{4, 8, 15, 16}, 15))
}
```

**Expected Output:**
```text
2
```

### 📈 Find Max in a Slice

**Explanation:** Use `_` to discard unused loop indices cleanly in Go.

**Key Points:**
- Expected output when run cleanly: 19
- Use _ to ignore the unused index.

```go
package main
import "fmt"

func maxVal(nums []int) int {
    best := nums[0]
    for _, v := range nums {
        if v > best {
            best = v
        }
    }
    return best
}

func main() {
    fmt.Println(maxVal([]int{3, 19, 7, 12}))
}
```

**Expected Output:**
```text
19
```

### 🚀 Goroutines & Concurrency Concept

**Explanation:** Launch concurrent tasks in Go with the `go` keyword and communicate via channels.

**Key Points:**
- Expected output when run cleanly: Worker result: 30
- Define the worker function.

```go
package main
import "fmt"

func worker(id int) int {
    return id * 10
}

func main() {
    // In full Go: go worker(1) runs concurrently on a goroutine
    fmt.Println("Worker result:", worker(3))
}
```

**Expected Output:**
```text
Worker result: 30
```

---

# Rust (14 Chapters, 64 Lessons)

## Chapter 1: Rust Basics & Data Types

### 🦀 Hello Rust, fn main() & println! Macros

**Explanation:** Start Rust programs in `fn main()` and print formatted output with `println!()`.

**Key Points:**
- Expected output when run cleanly: Hello, Rust!
- Use the println! macro.

```rust
fn main() {
    println!("Hello, Rust!");
    println!("Version: {}", 2024);
}
```

**Expected Output:**
```text
Hello, Rust!
Version: 2024
```

### 🔒 Immutable vs. Mutable (let vs. let mut) & Constants (const)

**Explanation:** Use `let` by default, `let mut` to mutate, and `const` for compile-time constants.

**Key Points:**
- Expected output when run cleanly: 10 25 100
- Use let mut for a mutable variable.

```rust
const MAX_LEVEL: u32 = 100;

fn main() {
    let fixed = 10;
    let mut score = 20;
    score += 5;
    println!("{} {} {}", fixed, score, MAX_LEVEL);
}
```

**Expected Output:**
```text
10 25 100
```

### 🌗 Shadowing Variables (let x = x + 1)

**Explanation:** Re-declare a variable with `let` to shadow and transform its value safely.

**Key Points:**
- Expected output when run cleanly: x is: 12
- Shadow x using a second let x declaration.

```rust
fn main() {
    let x = 5;
    let x = x + 1;
    let x = x * 2;
    println!("x is: {}", x);
}
```

**Expected Output:**
```text
x is: 12
```

### 🔢 Scalar Types (i32, u64, f64, bool, char) & Type Casting (as)

**Explanation:** Use explicit scalar types and cast numbers explicitly with `as`.

**Key Points:**
- Expected output when run cleanly: 17.5 true A
- Use the `as` keyword to cast a value.

```rust
fn main() {
    let count: i32 = 7;
    let ratio: f64 = 2.5;
    let ok: bool = true;
    let grade: char = 'A';
    let total = (count as f64) * ratio;
    println!("{} {} {}", total, ok, grade);
}
```

**Expected Output:**
```text
17.5 true A
```

### 📦 Tuples, Fixed Arrays ([T; N]) & Destructuring

**Explanation:** Use tuples for mixed fixed-size data and `[T; N]` for uniform fixed-size arrays.

**Key Points:**
- Expected output when run cleanly: 500 1 20
- Destructure a tuple with let (a, b, ...) = ...

```rust
fn main() {
    let tup = (500, 6.4, 1);
    let (x, y, z) = tup;
    let arr: [i32; 3] = [10, 20, 30];
    println!("{} {} {}", x, tup.2, arr[1]);
}
```

**Expected Output:**
```text
500 1 20
```

## Chapter 2: Functions & Control Flow

### ↩️ Functions, Statements vs. Expressions & Return Values

**Explanation:** Declare typed parameters and `->` return types on Rust functions.

**Key Points:**
- Expected output when run cleanly: Square: 49
- Declare a function with a `->` return type.

```rust
fn square(n: i32) -> i32 {
    return n * n;
}

fn main() {
    let ans = square(7);
    println!("Square: {}", ans);
}
```

**Expected Output:**
```text
Square: 49
```

### 🔀 if / else if / else & if as an Expression

**Explanation:** Use `if / else if / else` without parentheses, or assign directly from an `if` expression.

**Key Points:**
- Expected output when run cleanly: Grade: A
- Include an `else if` branch.

```rust
fn main() {
    let score = 88;
    let grade = if score >= 80 { "A" } else { "B" };
    if score >= 90 {
        println!("Top");
    } else if score >= 80 {
        println!("Grade: {}", grade);
    } else {
        println!("Keep going");
    }
}
```

**Expected Output:**
```text
Grade: A
```

### 🔁 loop, Returning Values from loop, break & continue

**Explanation:** Use `loop` with `break` and `continue` for explicit retry or search loops.

**Key Points:**
- Expected output when run cleanly: Result: 10
- Use a `loop { ... }` block with `break`.

```rust
fn main() {
    let mut count = 0;
    let mut result = 0;
    loop {
        count += 1;
        if count == 2 { continue; }
        if count == 5 {
            result = count * 2;
            break;
        }
    }
    println!("Result: {}", result);
}
```

**Expected Output:**
```text
Result: 10
```

### ⏳ while Loops & Countdown Patterns

**Explanation:** Use `while` to repeat work until a condition becomes false.

**Key Points:**
- Expected output when run cleanly: T-minus 3
- Write a `while` loop.

```rust
fn main() {
    let mut n = 3;
    while n > 0 {
        println!("T-minus {}", n);
        n -= 1;
    }
    println!("Liftoff!");
}
```

**Expected Output:**
```text
T-minus 3
T-minus 2
T-minus 1
Liftoff!
```

### 🎯 for Loops & Ranges (1..5 vs 1..=5)

**Explanation:** Iterate ranges safely with `for` using `a..b` (exclusive) or `a..=b` (inclusive).

**Key Points:**
- Expected output when run cleanly: Sum: 10
- Use a `for ... in ...` range loop.

```rust
fn main() {
    let mut sum = 0;
    for i in 1..=4 {
        sum += i;
    }
    println!("Sum: {}", sum);
}
```

**Expected Output:**
```text
Sum: 10
```

## Chapter 3: Ownership & Borrowing (The Heart of Rust)

### 🧠 Stack vs. Heap Memory & Ownership Rules

**Explanation:** Each value has one owner and is freed deterministically when its owner goes out of scope.

**Key Points:**
- Expected output when run cleanly: Owned on heap: Rust
- Allocate a heap-owned String with String::from.

```rust
fn main() {
    let s = String::from("Rust");
    println!("Owned on heap: {}", s);
}
```

**Expected Output:**
```text
Owned on heap: Rust
```

### 🚚 Move Semantics vs. Copy & .clone()

**Explanation:** Stack primitives `Copy`; heap types move ownership unless `.clone()` is called.

**Key Points:**
- Expected output when run cleanly: 42 42 hello
- Move s1 into s2.

```rust
fn main() {
    let a = 42;
    let b = a;
    let s1 = String::from("hello");
    let s2 = s1;
    println!("{} {} {}", a, b, s2);
}
```

**Expected Output:**
```text
42 42 hello
```

### 📖 Immutable References & Borrowing (&T)

**Explanation:** Borrow values with `&T` to let functions read data without moving ownership.

**Key Points:**
- Expected output when run cleanly: codelol has length 7
- Borrow s1 using `&s1`.

```rust
fn calc_len(s: &String) -> usize {
    return s.len();
}

fn main() {
    let s1 = String::from("codelol");
    let len = calc_len(&s1);
    println!("{} has length {}", s1, len);
}
```

**Expected Output:**
```text
codelol has length 7
```

### ✏️ Mutable References (&mut T) & The Borrow Checker Rules

**Explanation:** At most one `&mut T` OR any number of `&T` references may coexist.

**Key Points:**
- Expected output when run cleanly: Hi Rust!
- Mutate the String with push_str.

```rust
fn main() {
    let mut msg = String::from("Hi");
    msg.push_str(" Rust!");
    println!("{}", msg);
}
```

**Expected Output:**
```text
Hi Rust!
```

### 🚫 Preventing Dangling References

**Explanation:** Return owned values instead of references to local variables that are about to drop.

**Key Points:**
- Expected output when run cleanly: Safe ownership!
- Return an owned `String` instead of a dangling reference.

```rust
fn make_greeting() -> String {
    let s = String::from("Safe ownership!");
    return s;
}

fn main() {
    let text = make_greeting();
    println!("{}", text);
}
```

**Expected Output:**
```text
Safe ownership!
```

## Chapter 4: Strings & Slices

### 🧵 Heap String vs. String Slices (&str)

**Explanation:** Use `String` for owned growable text and `&str` for borrowed string slices.

**Key Points:**
- Expected output when run cleanly: Hello Rust
- Create a string slice with `[0..4]`.

```rust
fn main() {
    let heap_str = String::from("Hello");
    let slice = "Rustacean";
    let first_four = &slice[0..4];
    println!("{} {}", heap_str, first_four);
}
```

**Expected Output:**
```text
Hello Rust
```

### ➕ Modifying Strings (push_str, format!, Concatenation)

**Explanation:** Use `.push_str()` for in-place appends and `format!` for clean concatenation.

**Key Points:**
- Expected output when run cleanly: CodeLOL - Rust
- Use `format!` to build a formatted String.

```rust
fn main() {
    let mut s = String::from("Code");
    s.push_str("LOL");
    let full = format!("{} - {}", s, "Rust");
    println!("{}", full);
}
```

**Expected Output:**
```text
CodeLOL - Rust
```

### 🔤 UTF-8 Indexing & Iterating Over .chars() vs. .bytes()

**Explanation:** Iterate UTF-8 strings explicitly with `.chars()` or `.bytes()` instead of `s[0]`.

**Key Points:**
- Expected output when run cleanly: chars: 4, bytes: 4
- Iterate or count characters with `.chars()`.

```rust
fn main() {
    let word = "Rust";
    let char_count = word.chars().count();
    let byte_count = word.bytes().count();
    println!("chars: {}, bytes: {}", char_count, byte_count);
}
```

**Expected Output:**
```text
chars: 4, bytes: 4
```

### 🍰 Array & Vector Slices (&[T])

**Explanation:** Use `&[T]` slices to pass subranges of arrays or vectors with zero copying.

**Key Points:**
- Expected output when run cleanly: Slice len: 3, first: 20
- Take a slice `&nums[1..4]`.

```rust
fn main() {
    let nums = [10, 20, 30, 40, 50];
    let middle = &nums[1..4];
    println!("Slice len: {}, first: {}", middle.len(), middle[0]);
}
```

**Expected Output:**
```text
Slice len: 3, first: 20
```

## Chapter 5: Structs & Methods

### 🏗️ Defining & Instantiating Structs

**Explanation:** Define custom record types with `struct` and access fields with dot notation.

**Key Points:**
- Expected output when run cleanly: Arjun Lv.5
- Define a struct.

```rust
struct Player {
    name: String,
    level: u32,
}

fn main() {
    let p = Player { name: String::from("Arjun"), level: 5 };
    println!("{} Lv.{}", p.name, p.level);
}
```

**Expected Output:**
```text
Arjun Lv.5
```

### 🧩 Tuple Structs, Unit Structs & Struct Update Syntax (..other)

**Explanation:** Reuse fields cleanly with `..other` or define compact tuple/unit structs.

**Key Points:**
- Expected output when run cleanly: 3000 8080
- Define and instantiate Config structs.

```rust
struct Config {
    port: u16,
    debug: bool,
}

fn main() {
    let dev = Config { port: 3000, debug: true };
    let prod = Config { port: 8080, debug: false };
    println!("{} {}", dev.port, prod.port);
}
```

**Expected Output:**
```text
3000 8080
```

### 🛠️ Methods (impl), &self vs. &mut self & Associated Functions (::new)

**Explanation:** Use `impl` for `.method()` (`&self`/`&mut self`) and `::new()` constructors.

**Key Points:**
- Expected output when run cleanly: Area: 50
- Implement methods inside `impl Rectangle`.

```rust
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn new(w: u32, h: u32) -> Rectangle {
        return Rectangle { width: w, height: h };
    }
    fn area(&self) -> u32 {
        return self.width * self.height;
    }
}

fn main() {
    let rect = Rectangle::new(10, 5);
    println!("Area: {}", rect.area());
}
```

**Expected Output:**
```text
Area: 50
```

### 🏷️ Deriving Common Traits (#[derive(Debug, Clone, PartialEq)])

**Explanation:** Use `#[derive(...)]` to auto-implement `Debug`, `Clone`, and `PartialEq`.

**Key Points:**
- Expected output when run cleanly: 3 4 true
- Add a `#[derive(...)]` attribute above the struct.

```rust
#[derive(Debug, Clone, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}

fn main() {
    let p1 = Point { x: 3, y: 4 };
    let p2 = Point { x: 3, y: 4 };
    println!("{} {} {}", p1.x, p1.y, p1.x == p2.x);
}
```

**Expected Output:**
```text
3 4 true
```

## Chapter 6: Enums & Pattern Matching

### 🚦 Enums & Enums with Associated Data

**Explanation:** Model finite states cleanly with `enum` variants (and optional payloads).

**Key Points:**
- Expected output when run cleanly: Full access
- Define an `enum`.

```rust
enum Role {
    Admin,
    Guest,
}

fn main() {
    let user = Role::Admin;
    match user {
        Role::Admin => println!("Full access"),
        Role::Guest => println!("Read only"),
    }
}
```

**Expected Output:**
```text
Full access
```

### 🎯 Exhaustive match Expressions & Wildcard (_)

**Explanation:** Handle every possible branch in `match`, using `_` as the catch-all arm.

**Key Points:**
- Expected output when run cleanly: Not Found
- Include a wildcard `_ =>` catch-all arm.

```rust
fn main() {
    let code = 404;
    match code {
        200 => println!("OK"),
        404 => println!("Not Found"),
        _ => println!("Other"),
    }
}
```

**Expected Output:**
```text
Not Found
```

### 🎁 Option<T> (Some / None) — No Nulls in Rust!

**Explanation:** Replace `null` with `Option<T>` (`Some` / `None`) for compile-time null safety.

**Key Points:**
- Expected output when run cleanly: Bonus: 50
- Return `Some(...)` for a present value.

```rust
fn find_bonus(score: i32) -> Option<i32> {
    if score >= 90 {
        return Some(50);
    }
    return None;
}

fn main() {
    let bonus = find_bonus(95);
    match bonus {
        Some(pts) => println!("Bonus: {}", pts),
        None => println!("No bonus"),
    }
}
```

**Expected Output:**
```text
Bonus: 50
```

### ✂️ Concise Control Flow with if let & let...else

**Explanation:** Use `if let` (or `let...else`) when you only care about one pattern.

**Key Points:**
- Expected output when run cleanly: Listening on 8080
- Use `if let Some(...) = ...`.

```rust
fn main() {
    let maybe_port = Some(8080);
    if let Some(p) = maybe_port {
        println!("Listening on {}", p);
    }
}
```

**Expected Output:**
```text
Listening on 8080
```

### 🛡️ Match Guards & Destructuring Patterns

**Explanation:** Combine destructuring patterns with `if` guards in `match` arms.

**Key Points:**
- Expected output when run cleanly: Positive even: 8
- Check evenness with `% 2 == 0`.

```rust
fn main() {
    let num = 8;
    if num > 0 && num % 2 == 0 {
        println!("Positive even: {}", num);
    }
}
```

**Expected Output:**
```text
Positive even: 8
```

## Chapter 7: Common Collections

### 📚 Dynamic Arrays (Vec<T>, vec!, push, pop, .get())

**Explanation:** Use `Vec<T>` (`vec![]`) for dynamic lists and `.get()` for safe indexing.

**Key Points:**
- Expected output when run cleanly: Index 1: 20, popped: 30
- Create a vector using `vec![...]`.

```rust
fn main() {
    let mut v = vec![10, 20];
    v.push(30);
    let last = v.pop();
    if let Some(val) = v.get(1) {
        println!("Index 1: {}, popped: {}", val, last);
    }
}
```

**Expected Output:**
```text
Index 1: 20, popped: 30
```

### 🔄 Iterating & Mutating Vectors Safely

**Explanation:** Iterate vectors safely without invalidating memory during reallocation.

**Key Points:**
- Expected output when run cleanly: 2
- Iterate over the vector using `.iter()`.

```rust
fn main() {
    let mut nums = vec![1, 2, 3];
    let doubled = nums.iter().map(|n| n * 2).collect();
    for n in doubled.iter() {
        println!("{}", n);
    }
}
```

**Expected Output:**
```text
2
4
6
```

### 🗺️ HashMap<K, V> & the .entry().or_insert() Pattern

**Explanation:** Store key-value pairs in `HashMap<K, V>` and upsert with `.entry().or_insert()`.

**Key Points:**
- Expected output when run cleanly: Blue: 10, len: 2
- Create a `HashMap::new()`.

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert("Blue", 10);
    scores.insert("Red", 50);
    if let Some(s) = scores.get("Blue") {
        println!("Blue: {}, len: {}", s, scores.len());
    }
}
```

**Expected Output:**
```text
Blue: 10, len: 2
```

### ⭕ HashSet<T> for Unique Values & Set Operations

**Explanation:** Deduplicate items and check membership in O(1) with `HashSet<T>`.

**Key Points:**
- Expected output when run cleanly: Unique: 2, has rust: true
- Create a `HashSet::new()`.

```rust
use std::collections::HashSet;

fn main() {
    let mut tags = HashSet::new();
    tags.insert("rust");
    tags.insert("rust");
    tags.insert("systems");
    println!("Unique: {}, has rust: {}", tags.len(), tags.contains("rust"));
}
```

**Expected Output:**
```text
Unique: 2, has rust: true
```

## Chapter 8: Error Handling

### 💥 Unrecoverable Errors with panic!

**Explanation:** Use `panic!` only for unrecoverable bugs; use `Result` for expected errors.

**Key Points:**
- Expected output when run cleanly: Valid age: 21
- Include a `panic!(...)` guard.

```rust
fn check_age(age: i32) {
    if age < 0 {
        panic!("Age cannot be negative");
    }
    println!("Valid age: {}", age);
}

fn main() {
    check_age(21);
}
```

**Expected Output:**
```text
Valid age: 21
```

### 🛡️ Recoverable Errors with Result<T, E> (Ok / Err)

**Explanation:** Model recoverable failures explicitly using `Result<T, E>` (`Ok` / `Err`).

**Key Points:**
- Expected output when run cleanly: Value: 5
- Return `Ok(...)` from `divide`.

```rust
fn divide(a: i32, b: i32) -> Result<i32, String> {
    if b == 0 {
        return Err(String::from("Zero division"));
    }
    return Ok(a / b);
}

fn main() {
    match divide(20, 4) {
        Ok(val) => println!("Value: {}", val),
        Err(e) => println!("Error: {}", e),
    }
}
```

**Expected Output:**
```text
Value: 5
```

### 🔓 .unwrap(), .expect(), and .unwrap_or()

**Explanation:** Use `.unwrap_or(default)` for safe fallbacks and `.expect(msg)` for clearer panics.

**Key Points:**
- Expected output when run cleanly: 100 42
- Provide a fallback with `.unwrap_or(...)`.

```rust
fn main() {
    let good = Ok(100);
    let missing: Option<i32> = None;
    println!("{} {}", good.expect("Must succeed"), missing.unwrap_or(42));
}
```

**Expected Output:**
```text
100 42
```

### ❓ Error Propagation with the ? Operator

**Explanation:** Use `?` to propagate `Err` / `None` cleanly up to the caller.

**Key Points:**
- Expected output when run cleanly: Port: 3000
- Return `Result<i32, String>`.

```rust
fn parse_port(ok: bool) -> Result<i32, String> {
    if ok { return Ok(3000); }
    return Err(String::from("Bad port"));
}

fn main() {
    let port = parse_port(true).unwrap_or(8080);
    println!("Port: {}", port);
}
```

**Expected Output:**
```text
Port: 3000
```

### 📋 Custom Error Enums & Display Trait

**Explanation:** Model domain errors with custom `enum` types for type-safe error handling.

**Key Points:**
- Expected output when run cleanly: Error: 404 Not Found
- Define a custom `AppError` enum.

```rust
enum AppError {
    NotFound,
    Unauthorized,
}

fn main() {
    let err = AppError::NotFound;
    match err {
        AppError::NotFound => println!("Error: 404 Not Found"),
        AppError::Unauthorized => println!("Error: 401 Unauthorized"),
    }
}
```

**Expected Output:**
```text
Error: 404 Not Found
```

## Chapter 9: Modules, Crates & Testing

### 📁 Organizing Code with mod, pub & use

**Explanation:** Group code with `mod`, expose APIs with `pub`, and import paths with `use`.

**Key Points:**
- Expected output when run cleanly: Sum: 40
- Organize code inside a `mod math` block.

```rust
mod math {
    pub fn add(a: i32, b: i32) -> i32 {
        return a + b;
    }
}

fn main() {
    println!("Sum: {}", math::add(15, 25));
}
```

**Expected Output:**
```text
Sum: 40
```

### 📦 Packages, Crates & Cargo.toml Dependencies

**Explanation:** Manage crates, builds, and dependencies in `Cargo.toml` using Cargo.

**Key Points:**
- Expected output when run cleanly: Crate: codelol_app (Edition 2024)
- Print the crate metadata.

```rust
fn main() {
    let crate_name = "codelol_app";
    let edition = "2024";
    println!("Crate: {} (Edition {})", crate_name, edition);
}
```

**Expected Output:**
```text
Crate: codelol_app (Edition 2024)
```

### 🧪 Writing Unit Tests (#[test], assert_eq!, #[should_panic])

**Explanation:** Write unit tests natively with `#[test]`, `assert_eq!`, and `cargo test`.

**Key Points:**
- Expected output when run cleanly: Test passed!
- Verify output with `assert_eq!`.

```rust
fn double(x: i32) -> i32 {
    return x * 2;
}

#[test]
fn test_double() {
    assert_eq!(double(6), 12);
    println!("Test passed!");
}

fn main() {
    test_double();
}
```

**Expected Output:**
```text
Test passed!
```

### 📖 Documentation Comments (///) & Doc Tests

**Explanation:** Write `///` doc comments that generate docs and run as live doc tests.

**Key Points:**
- Expected output when run cleanly: Doc tested: 7
- Add a `///` documentation comment.

```rust
/// Adds two integers together.
fn add_nums(a: i32, b: i32) -> i32 {
    return a + b;
}

fn main() {
    println!("Doc tested: {}", add_nums(3, 4));
}
```

**Expected Output:**
```text
Doc tested: 7
```

## Chapter 10: Generics, Traits & Lifetimes

### 🧬 Generic Functions & Generic Structs (<T>)

**Explanation:** Write reusable type-safe code with `<T>` generics compiled via monomorphization.

**Key Points:**
- Expected output when run cleanly: 10 99
- Define a generic `Pair<T>` struct.

```rust
struct Pair<T> {
    first: T,
    second: T,
}

fn identity<T>(val: T) -> T {
    return val;
}

fn main() {
    let p = Pair { first: 10, second: 20 };
    println!("{} {}", p.first, identity(99));
}
```

**Expected Output:**
```text
10 99
```

### 🧩 Traits & Shared Behavior (impl Trait for Struct)

**Explanation:** Define shared interfaces with `trait` and implement them with `impl Trait for Type`.

**Key Points:**
- Expected output when run cleanly: Read: Rust 101
- Implement `Summary` for `Article`.

```rust
trait Summary {
    fn summarize(&self) -> String;
}

struct Article {
    title: String,
}

impl Summary for Article {
    fn summarize(&self) -> String {
        return format!("Read: {}", self.title);
    }
}

fn main() {
    let post = Article { title: String::from("Rust 101") };
    println!("{}", post.summarize());
}
```

**Expected Output:**
```text
Read: Rust 101
```

### 📜 Default Trait Implementations & Trait Bounds (where Clauses)

**Explanation:** Use default trait methods and `where` clauses to keep generic signatures readable.

**Key Points:**
- Expected output when run cleanly: Hi, I am Ferris
- Implement `Greet` for `Bot`.

```rust
trait Greet {
    fn hello(&self) -> String;
}

struct Bot {
    name: String,
}

impl Greet for Bot {
    fn hello(&self) -> String {
        return format!("Hi, I am {}", self.name);
    }
}

fn main() {
    let b = Bot { name: String::from("Ferris") };
    println!("{}", b.hello());
}
```

**Expected Output:**
```text
Hi, I am Ferris
```

### ⏱️ Intro to Lifetimes ('a) in Functions & Structs

**Explanation:** Use `'a` lifetime annotations to relate input and output reference scopes.

**Key Points:**
- Expected output when run cleanly: Longest: abcd
- Annotate the function with a `'a` lifetime parameter.

```rust
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() {
        return x;
    }
    return y;
}

fn main() {
    let a = "abcd";
    let b = "xyz";
    println!("Longest: {}", longest(a, b));
}
```

**Expected Output:**
```text
Longest: abcd
```

### ♾️ The 'static Lifetime & Lifetime Elision Rules

**Explanation:** Elision rules omit obvious lifetimes; `'static` lives for the entire program.

**Key Points:**
- Expected output when run cleanly: Baked into binary
- Use the `'static` lifetime.

```rust
fn first_word(s: &str) -> &str {
    return s;
}

fn main() {
    let banner: &'static str = "Baked into binary";
    println!("{}", first_word(banner));
}
```

**Expected Output:**
```text
Baked into binary
```

## Chapter 11: Functional Rust (Closures & Iterators)

### ⚡ Closures (|x| ...) & Capturing Environment (move)

**Explanation:** Write inline closures with `|x| ...` and use `move` to transfer captured ownership.

**Key Points:**
- Expected output when run cleanly: Result: 15
- Define a closure using `|param|` syntax.

```rust
fn main() {
    let offset = 10;
    let add_offset = |x| x + offset;
    println!("Result: {}", add_offset(5));
}
```

**Expected Output:**
```text
Result: 15
```

### 🎭 Closure Traits (Fn, FnMut, FnOnce)

**Explanation:** Closures implement `Fn`, `FnMut`, or `FnOnce` depending on how they capture values.

**Key Points:**
- Expected output when run cleanly: Applied: 24
- Pass a closure/function into `apply`.

```rust
fn apply(f: fn(i32) -> i32, val: i32) -> i32 {
    return f(val);
}

fn main() {
    let double = |n| n * 2;
    println!("Applied: {}", apply(double, 12));
}
```

**Expected Output:**
```text
Applied: 24
```

### ⛓️ Iterator Adapters (.map(), .filter(), .enumerate(), .zip())

**Explanation:** Chain lazy iterator adapters like `.map()` and `.filter()` with zero intermediate allocations.

**Key Points:**
- Expected output when run cleanly: 2
- Use `.filter(...)` on the iterator.

```rust
fn main() {
    let nums = vec![1, 2, 3, 4, 5];
    let evens = nums.iter().filter(|n| n % 2 == 0).map(|n| n * 10).collect();
    println!("{}", evens.len());
}
```

**Expected Output:**
```text
2
```

### 🏁 Consuming Iterators (.collect(), .sum(), .fold(), .find())

**Explanation:** Drive lazy iterators to completion using `.collect()`, `.sum()`, `.fold()`, or `.find()`.

**Key Points:**
- Expected output when run cleanly: fold: 10, sum: 10
- Use `.fold(...)` to accumulate a value.

```rust
fn main() {
    let nums = vec![1, 2, 3, 4];
    let total = nums.iter().fold(0, |acc, x| acc + x);
    let sum = nums.iter().sum();
    println!("fold: {}, sum: {}", total, sum);
}
```

**Expected Output:**
```text
fold: 10, sum: 10
```

### 🚀 Zero-Cost Abstractions Explained

**Explanation:** High-level Rust iterators compile down to raw loop speeds.

**Key Points:**
- Expected output when run cleanly: Total with tax: 66
- Sum the mapped iterator with `.sum()`.

```rust
fn main() {
    let prices = vec![10, 20, 30];
    let taxed = prices.iter().map(|p| p + 2).sum();
    println!("Total with tax: {}", taxed);
}
```

**Expected Output:**
```text
Total with tax: 66
```

## Chapter 12: Smart Pointers & Interior Mutability

### 📬 Box<T> for Heap Allocation & Recursive Types

**Explanation:** Use `Box<T>` for single-owner heap allocation and recursive types.

**Key Points:**
- Expected output when run cleanly: Unboxed value: 42
- Allocate on the heap with `Box::new(...)`.

```rust
fn main() {
    let boxed = Box::new(42);
    println!("Unboxed value: {}", boxed);
}
```

**Expected Output:**
```text
Unboxed value: 42
```

### 🧹 Deref & Drop Traits (RAII Cleanup)

**Explanation:** `Deref` enables pointer ergonomics; `Drop` guarantees deterministic RAII cleanup.

**Key Points:**
- Expected output when run cleanly: Using: DB Connection
- Create a `Resource` struct.

```rust
struct Resource {
    name: String,
}

fn main() {
    let r = Resource { name: String::from("DB Connection") };
    println!("Using: {}", r.name);
    println!("Dropped automatically at scope end");
}
```

**Expected Output:**
```text
Using: DB Connection
Dropped automatically at scope end
```

### 🔗 Rc<T> — Reference Counting for Shared Ownership

**Explanation:** Share immutable ownership across multiple owners in one thread with `Rc<T>`.

**Key Points:**
- Expected output when run cleanly: Shared Graph Node | Shared Graph Node
- Create a reference-counted value with `Rc::new(...)`.

```rust
use std::rc::Rc;

fn main() {
    let shared = Rc::new(String::from("Shared Graph Node"));
    let a = shared.clone();
    let b = shared.clone();
    println!("{} | {}", a, b);
}
```

**Expected Output:**
```text
Shared Graph Node | Shared Graph Node
```

### 🧪 RefCell<T> — Interior Mutability at Runtime

**Explanation:** Use `RefCell<T>` for single-threaded interior mutability checked at runtime.

**Key Points:**
- Expected output when run cleanly: Len: 3
- Wrap data in `RefCell::new(...)`.

```rust
use std::cell::RefCell;

fn main() {
    let data = RefCell::new(vec![1, 2]);
    data.borrow_mut().push(3);
    println!("Len: {}", data.borrow().len());
}
```

**Expected Output:**
```text
Len: 3
```

## Chapter 13: Fearless Concurrency & Async Intro

### 🧵 Spawning Threads (std::thread::spawn & .join())

**Explanation:** Spawn OS threads with `thread::spawn` and await completion with `.join()`.

**Key Points:**
- Expected output when run cleanly: Hello from spawned thread!
- Spawn a thread with `thread::spawn`.

```rust
use std::thread;

fn main() {
    let handle = thread::spawn(|| {
        println!("Hello from spawned thread!");
    });
    handle.join().unwrap();
}
```

**Expected Output:**
```text
Hello from spawned thread!
```

### 📨 Message Passing with Channels (std::sync::mpsc)

**Explanation:** Pass owned messages safely between threads via `mpsc::channel()`.

**Key Points:**
- Expected output when run cleanly: Received: ping
- Create a channel with `mpsc::channel()`.

```rust
use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
    tx.send("ping").unwrap();
    let msg = rx.recv().unwrap();
    println!("Received: {}", msg);
}
```

**Expected Output:**
```text
Received: ping
```

### 🔐 Shared State Concurrency (Arc<Mutex<T>>)

**Explanation:** Share mutable state across threads safely using `Arc<Mutex<T>>`.

**Key Points:**
- Expected output when run cleanly: Locked len: 1
- Wrap the Mutex in `Arc::new(...)`.

```rust
use std::sync::{Arc, Mutex};

fn main() {
    let counter = Arc::new(Mutex::new(vec![10]));
    let guard = counter.lock().unwrap();
    println!("Locked len: {}", guard.len());
}
```

**Expected Output:**
```text
Locked len: 1
```

### 🌊 Intro to async / await & Futures in Rust

**Explanation:** `async fn` returns a lazy `Future` driven to completion by `.await` and an executor.

**Key Points:**
- Expected output when run cleanly: Future created for async task
- Declare an `async fn`.

```rust
async fn fetch_status() -> i32 {
    return 200;
}

fn main() {
    let fut = fetch_status();
    println!("Future created for async task");
}
```

**Expected Output:**
```text
Future created for async task
```

## Chapter 14: Rust Algorithms, Macros & Systems

### 🔍 Linear Search & Binary Search in a Vector

**Explanation:** Halve sorted search space each step for O(log N) binary search.

**Key Points:**
- Expected output when run cleanly: Found at index: 4
- Implement `binary_search`.

```rust
fn binary_search(arr: &Vec<i32>, target: i32) -> i32 {
    let mut low = 0;
    let mut high = arr.len() - 1;
    while low <= high {
        let mid = (low + high) >> 1;
        if arr[mid] == target { return mid; }
        if arr[mid] < target { low = mid + 1; } else { high = mid - 1; }
    }
    return -1;
}

fn main() {
    let nums = vec![2, 5, 8, 12, 16, 23];
    println!("Found at index: {}", binary_search(&nums, 16));
}
```

**Expected Output:**
```text
Found at index: 4
```

### 📊 Word Frequency Counter with HashMap

**Explanation:** Count frequencies in a single lookup using `*map.entry(k).or_insert(0) += 1`.

**Key Points:**
- Expected output when run cleanly: rust count: 3
- Use `.entry(...).or_insert(0)` to count frequencies.

```rust
use std::collections::HashMap;

fn main() {
    let words = vec!["rust", "go", "rust", "ts", "rust"];
    let mut counts = HashMap::new();
    for w in words.iter() {
        *counts.entry(w).or_insert(0) += 1;
    }
    println!("rust count: {}", counts.get("rust").unwrap());
}
```

**Expected Output:**
```text
rust count: 3
```

### 🥞 Generic Stack<T> & LinkedList<T> (with Option<Box<Node<T>>>)

**Explanation:** Build generic `Stack<T>` and `Option<Box<Node<T>>>` data structures safely.

**Key Points:**
- Expected output when run cleanly: Popped: 20
- Implement a generic `Stack<T>`.

```rust
struct Stack<T> {
    items: Vec<T>,
}

impl<T> Stack<T> {
    fn new() -> Stack<T> {
        return Stack { items: Vec::new() };
    }
    fn push(&mut self, val: T) {
        self.items.push(val);
    }
    fn pop(&mut self) -> Option<T> {
        return self.items.pop();
    }
}

fn main() {
    let mut st = Stack::new();
    st.push(10);
    st.push(20);
    println!("Popped: {}", st.pop());
}
```

**Expected Output:**
```text
Popped: 20
```

### 🪄 Declarative Macros (macro_rules!)

**Explanation:** Generate repetitive boilerplate at compile time using `macro_rules!`.

**Key Points:**
- Expected output when run cleanly: [STEP] Macro expanded at compile time
- Define a `macro_rules! log_step` macro.

```rust
macro_rules! log_step {
    ($msg:expr) => {
        println!("[STEP] {}", $msg);
    };
}

fn main() {
    println!("[STEP] {}", "Macro expanded at compile time");
}
```

**Expected Output:**
```text
[STEP] Macro expanded at compile time
```

### ☢️ Intro to unsafe Rust & Raw Pointers (*const T, *mut T)

**Explanation:** Isolate raw pointer dereferencing and C FFI inside minimal `unsafe` blocks.

**Key Points:**
- Expected output when run cleanly: Raw pointer value: 99
- Dereference the raw pointer inside an `unsafe { ... }` block.

```rust
fn main() {
    let num = 99;
    let r1 = &num as *const i32;
    unsafe {
        println!("Raw pointer value: {}", *r1);
    }
}
```

**Expected Output:**
```text
Raw pointer value: 99
```

---

# Lua (4 Chapters, 12 Lessons)

## Chapter 1: Lua Basics & Variables

### 🌙 Hello Lua & print()

**Explanation:** Start scripting in Lua with just one clean `print()` call.

**Key Points:**
- Expected output when run cleanly: Hello, Lua!
- Use print() to output text.

```lua
print("Hello, Lua!")
```

**Expected Output:**
```text
Hello, Lua!
```

### 🔗 Local Variables & String Concatenation (..)

**Explanation:** Declare `local` variables and join strings using `..`.

**Key Points:**
- Expected output when run cleanly: Arjun XP: 50
- Declare variables with local.

```lua
local hero = "Arjun"
local xp = 50
print(hero .. " XP: " .. xp)
```

**Expected Output:**
```text
Arjun XP: 50
```

### 🔀 Conditionals (if / elseif / else / end)

**Explanation:** Write readable conditionals with `then`, `elseif`, `else`, and `end`.

**Key Points:**
- Expected output when run cleanly: Low HP!
- Use then and end in Lua if blocks.

```lua
local hp = 25
if hp <= 0 then
  print("Game Over")
elseif hp < 30 then
  print("Low HP!")
else
  print("Healthy")
end
```

**Expected Output:**
```text
Low HP!
```

## Chapter 2: Loops & Tables

### 🔁 Numeric for Loops

**Explanation:** Run inclusive counting loops in Lua using `for i = 1, n do ... end`.

**Key Points:**
- Expected output when run cleanly: 10
- Use a numeric for loop.

```lua
local sum = 0
for i = 1, 4 do
  sum = sum + i
end
print(sum)
```

**Expected Output:**
```text
10
```

### ⏳ while Loops

**Explanation:** Repeat until a condition becomes false with `while ... do ... end`.

**Key Points:**
- Expected output when run cleanly: 3
- Use while <cond> do ... end.

```lua
local count = 3
while count > 0 do
  print(count)
  count = count - 1
end
```

**Expected Output:**
```text
3
2
1
```

### 📊 Tables & Length Operator (#)

**Explanation:** Use `{}` tables for lists and maps, and `#` for length.

**Key Points:**
- Expected output when run cleanly: 3
- Use # to get table length.

```lua
local items = {10, 20, 30}
print(#items)
```

**Expected Output:**
```text
3
```

## Chapter 3: Functions & Closures

### ⚙️ Functions & Return Values

**Explanation:** Define clean, scoped functions with `local function name(...) ... end`.

**Key Points:**
- Expected output when run cleanly: 20
- Define a Lua function.

```lua
local function add(a, b)
  return a + b
end
print(add(12, 8))
```

**Expected Output:**
```text
20
```

### 🎒 Closures & Lexical Scope

**Explanation:** Build private stateful helpers using Lua closures.

**Key Points:**
- Expected output when run cleanly: 1 2
- Return an inner function closure.

```lua
local function makeCounter()
  local count = 0
  return function()
    count = count + 1
    return count
  end
end
local nextVal = makeCounter()
print(nextVal(), nextVal())
```

**Expected Output:**
```text
1 2
```

### 🧠 Logical Operators (and / or / not)

**Explanation:** Combine conditions in Lua using `and`, `or`, and `not`.

**Key Points:**
- Expected output when run cleanly: Access granted
- Use Lua logical operators.

```lua
local isAdmin = false
local hasKey = true
if not isAdmin and hasKey then
  print("Access granted")
end
```

**Expected Output:**
```text
Access granted
```

## Chapter 4: Game Scripting & Algorithms

### 🎮 Game Loop Step & Clamping

**Explanation:** Keep game values within safe bounds using a `clamp()` helper.

**Key Points:**
- Expected output when run cleanly: 100
- Implement the clamp helper.

```lua
local function clamp(val, minVal, maxVal)
  if val < minVal then return minVal end
  if val > maxVal then return maxVal end
  return val
end
print(clamp(150, 0, 100))
```

**Expected Output:**
```text
100
```

### 🧮 Accumulator Pattern in Lua

**Explanation:** Use the optional step parameter in `for i = start, stop, step do`.

**Key Points:**
- Expected output when run cleanly: 30
- Use a step of 2 in the for loop.

```lua
local total = 0
for i = 2, 10, 2 do
  total = total + i
end
print(total)
```

**Expected Output:**
```text
30
```

### 🪄 Metatables & OOP Concept

**Explanation:** Build lightweight factory constructors and prototype OOP with Lua tables and metatables.

**Key Points:**
- Expected output when run cleanly: Kai (HP: 100)
- Call createPlayer().

```lua
local function createPlayer(name, hp)
  return name .. " (HP: " .. hp .. ")"
end
print(createPlayer("Kai", 100))
```

**Expected Output:**
```text
Kai (HP: 100)
```

---

# SQL (12 Chapters, 47 Lessons)

## Chapter 1: SQL Basics & Getting Started

### 🗄️ SQL SELECT Basics & Expressions

**Explanation:** SELECT fetches data or computes values, and AS gives the output column a clean name.

**Key Points:**
- Expected output when run cleanly: greeting   | quick_math
- Use the SELECT keyword to return a result.

```sql
SELECT 'Hello SQL!' AS greeting, 2 + 2 AS quick_math;
```

**Expected Output:**
```text
greeting   | quick_math
-----------+-----------
Hello SQL! | 4
```

### 💬 SQL Comments (-- and /* */)

**Explanation:** Use -- for one-line notes and /* ... */ for multi-line notes inside SQL.

**Key Points:**
- Expected output when run cleanly: tip                            
- Add a '--' or '/* ... */' comment to your SQL query.

```sql
-- Single-line comment explaining the query
/* Multi-line comment
   ignored by SQL engine */
SELECT 'Comments keep queries readable!' AS tip;
```

**Expected Output:**
```text
tip                            
-------------------------------
Comments keep queries readable!
```

### 🧭 Clean Code & Order of Execution

**Explanation:** SQL reads FROM before SELECT, which is why WHERE cannot use aliases created in SELECT.

**Key Points:**
- Expected output when run cleanly: name    | price
- Write a clean SELECT ... FROM query.

```sql
CREATE TABLE snacks (name TEXT, price INTEGER);
INSERT INTO snacks VALUES ('Samosa', 20), ('Biryani', 180), ('Tea', 15);

SELECT name, price
FROM snacks
WHERE price >= 20
ORDER BY price DESC;
```

**Expected Output:**
```text
name    | price
--------+------
Biryani | 180  
Samosa  | 20
```

### 🔑 SQL Reserved Keywords & Clauses

**Explanation:** SQL keywords are case-insensitive (SELECT = select), but uppercase makes queries readable.

**Key Points:**
- Expected output when run cleanly: SELECT, FROM, WHERE

```sql
SELECT 'SELECT, FROM, WHERE, JOIN, GROUP BY, ORDER BY' AS core_sql_keywords;
```

**Expected Output:**
```text
SELECT, FROM, WHERE
```

## Chapter 2: Creating Tables & Data Types

### 🧬 SQL Data Types (INTEGER, TEXT, REAL)

**Explanation:** Choose INTEGER for counts, TEXT for names, and REAL/DECIMAL for prices or measurements.

**Key Points:**
- Expected output when run cleanly: id | name                | price | price_type
- Define a table with typed columns using CREATE TABLE.

```sql
CREATE TABLE gadgets (
  id INTEGER,
  name TEXT,
  price REAL,
  raw_tag BLOB
);
INSERT INTO gadgets VALUES (1, 'Mechanical Keyboard', 79.99, X'4B42');
SELECT id, name, price, typeof(price) AS price_type FROM gadgets;
```

**Expected Output:**
```text
id | name                | price | price_type
---+---------------------+-------+-----------
1  | Mechanical Keyboard | 79.99 | real
```

### 🏗️ CREATE TABLE & Primary Keys

**Explanation:** PRIMARY KEY gives every row a unique ID badge, while NOT NULL and DEFAULT protect data quality.

**Key Points:**
- Expected output when run cleanly: id | username | xp
- Include a PRIMARY KEY in your CREATE TABLE statement.

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  xp INTEGER DEFAULT 0
);
INSERT INTO users (username) VALUES ('arjun'), ('meera');
SELECT id, username, xp FROM users;
```

**Expected Output:**
```text
id | username | xp
---+----------+---
1  | arjun    | 0 
2  | meera    | 0
```

### ➕ INSERT INTO: Adding Rows

**Explanation:** Use INSERT INTO table (col1, col2) VALUES (val1, val2) to safely insert one or many rows.

**Key Points:**
- Expected output when run cleanly: id | name  | power    
- Use INSERT INTO ... VALUES to add rows.

```sql
CREATE TABLE heroes (id INTEGER PRIMARY KEY, name TEXT, power TEXT);
INSERT INTO heroes (name, power) VALUES ('Bugsy', 'Debugging'), ('Pixel', 'CSS Grid');
SELECT id, name, power FROM heroes;
```

**Expected Output:**
```text
id | name  | power    
---+-------+----------
1  | Bugsy | Debugging
2  | Pixel | CSS Grid
```

## Chapter 3: Querying & Filtering Data

### 🔍 SELECT Columns & DISTINCT

**Explanation:** Select only the columns you need, and use DISTINCT to eliminate duplicate results.

**Key Points:**
- Expected output when run cleanly: city     
- Use SELECT DISTINCT to return unique values.

```sql
CREATE TABLE orders (id INTEGER, city TEXT);
INSERT INTO orders VALUES (1, 'Chennai'), (2, 'Bengaluru'), (3, 'Chennai'), (4, 'Madurai');

SELECT DISTINCT city FROM orders ORDER BY city;
```

**Expected Output:**
```text
city     
---------
Bengaluru
Chennai  
Madurai
```

### 🎯 Filtering Rows with WHERE

**Explanation:** WHERE keeps only the rows that match your condition.

**Key Points:**
- Expected output when run cleanly: name     | price
- Add a WHERE clause to filter matching rows.

```sql
CREATE TABLE products (name TEXT, price INTEGER);
INSERT INTO products VALUES ('Pen', 10), ('Notebook', 60), ('Backpack', 900);

SELECT name, price FROM products WHERE price > 50;
```

**Expected Output:**
```text
name     | price
---------+------
Notebook | 60   
Backpack | 900
```

### 🔗 AND, OR & NOT Operators

**Explanation:** AND requires both conditions; OR requires either; parentheses keep mixed logic bug-free.

**Key Points:**
- Expected output when run cleanly: title       | salary
- Combine conditions using AND or OR.

```sql
CREATE TABLE jobs (title TEXT, remote INTEGER, salary INTEGER);
INSERT INTO jobs VALUES ('Intern', 1, 20000), ('Backend Dev', 1, 90000), ('Designer', 0, 75000);

SELECT title, salary FROM jobs
WHERE remote = 1 AND (salary >= 80000 OR title = 'Intern');
```

**Expected Output:**
```text
title       | salary
------------+-------
Intern      | 20000 
Backend Dev | 90000
```

### 📏 IN and BETWEEN Operators

**Explanation:** IN matches any item in a list; BETWEEN checks an inclusive range from start to end.

**Key Points:**
- Expected output when run cleanly: name | grade | marks
- Use IN or BETWEEN in your WHERE clause.

```sql
CREATE TABLE students (name TEXT, grade TEXT, marks INTEGER);
INSERT INTO students VALUES ('Anu', 'A', 92), ('Bala', 'B', 78), ('Chitra', 'C', 64), ('Dev', 'A', 88);

SELECT name, grade, marks FROM students
WHERE grade IN ('A', 'B') AND marks BETWEEN 80 AND 95;
```

**Expected Output:**
```text
name | grade | marks
-----+-------+------
Anu  | A     | 92   
Dev  | A     | 88
```

### 🔎 Pattern Matching with LIKE

**Explanation:** Use % for any number of characters and _ for a single character inside LIKE.

**Key Points:**
- Expected output when run cleanly: addr             
- Use the LIKE operator with % or _ wildcards.

```sql
CREATE TABLE emails (addr TEXT);
INSERT INTO emails VALUES ('rahul@gmail.com'), ('sara@codelol.dev'), ('admin@codelol.dev');

SELECT addr FROM emails WHERE addr LIKE '%@codelol.dev';
```

**Expected Output:**
```text
addr             
-----------------
sara@codelol.dev 
admin@codelol.dev
```

### 🕳️ NULL, IS NULL & COALESCE

**Explanation:** Never write = NULL! Use IS NULL to test for missing data and COALESCE to supply defaults.

**Key Points:**
- Expected output when run cleanly: name   | display_bio
- Use IS NULL, IS NOT NULL, or COALESCE.

```sql
CREATE TABLE profiles (name TEXT, bio TEXT);
INSERT INTO profiles VALUES ('Vikram', 'Loves SQL'), ('Nila', NULL);

SELECT name, COALESCE(bio, 'No bio yet') AS display_bio
FROM profiles
WHERE bio IS NULL OR bio IS NOT NULL;
```

**Expected Output:**
```text
name   | display_bio
-------+------------
Vikram | Loves SQL  
Nila   | No bio yet
```

## Chapter 4: Sorting & Pagination

### 📶 Sorting Results with ORDER BY

**Explanation:** ORDER BY col DESC sorts high-to-low, and adding a second column breaks ties.

**Key Points:**
- Expected output when run cleanly: player | score
- Use ORDER BY to sort your query results.

```sql
CREATE TABLE leaderboard (player TEXT, score INTEGER);
INSERT INTO leaderboard VALUES ('Zoya', 120), ('Aman', 250), ('Kabir', 250);

SELECT player, score FROM leaderboard
ORDER BY score DESC, player ASC;
```

**Expected Output:**
```text
player | score
-------+------
Aman   | 250  
Kabir  | 250  
Zoya   | 120
```

### 📄 Pagination with LIMIT & OFFSET

**Explanation:** LIMIT controls page size; OFFSET skips earlier rows for pagination.

**Key Points:**
- Expected output when run cleanly: id | post  
- Use LIMIT (and optionally OFFSET) to paginate results.

```sql
CREATE TABLE feed (id INTEGER, post TEXT);
INSERT INTO feed VALUES (1, 'Post 1'), (2, 'Post 2'), (3, 'Post 3'), (4, 'Post 4');

-- Page 2 (2 items per page)
SELECT id, post FROM feed ORDER BY id ASC LIMIT 2 OFFSET 2;
```

**Expected Output:**
```text
id | post  
---+-------
3  | Post 3
4  | Post 4
```

## Chapter 5: Updating & Deleting Data

### ✏️ Updating Rows with UPDATE

**Explanation:** UPDATE changes column values for rows matching WHERE.

**Key Points:**
- Expected output when run cleanly: id | name | plan
- Use UPDATE table SET col = value WHERE condition.

```sql
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, plan TEXT);
INSERT INTO users VALUES (1, 'Riya', 'free'), (2, 'Dev', 'free');

UPDATE users SET plan = 'pro' WHERE id = 1;
SELECT id, name, plan FROM users ORDER BY id;
```

**Expected Output:**
```text
id | name | plan
---+------+-----
1  | Riya | pro 
2  | Dev  | free
```

### 🗑️ DELETE vs TRUNCATE

**Explanation:** Use DELETE FROM with WHERE to remove targeted rows; TRUNCATE empties an entire table.

**Key Points:**
- Expected output when run cleanly: id | level
- Use DELETE FROM table WHERE condition to remove rows.

```sql
CREATE TABLE logs (id INTEGER, level TEXT);
INSERT INTO logs VALUES (1, 'INFO'), (2, 'DEBUG'), (3, 'ERROR');

DELETE FROM logs WHERE level = 'DEBUG';
SELECT id, level FROM logs ORDER BY id;
```

**Expected Output:**
```text
id | level
---+------
1  | INFO 
3  | ERROR
```

### 🔧 ALTER TABLE & DROP TABLE

**Explanation:** ALTER TABLE changes a table's columns; DROP TABLE deletes the table itself.

**Key Points:**
- Expected output when run cleanly: id | name  | role  
- Use ALTER TABLE or DROP TABLE.

```sql
CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO members VALUES (1, 'Priya');

ALTER TABLE members ADD COLUMN role TEXT DEFAULT 'member';
SELECT id, name, role FROM members;
```

**Expected Output:**
```text
id | name  | role  
---+-------+-------
1  | Priya | member
```

## Chapter 6: Aggregate Functions & Grouping

### 📊 Aggregates: COUNT, SUM, AVG, MIN, MAX

**Explanation:** Aggregates summarize many rows into totals, averages, counts, mins, and maxes.

**Key Points:**
- Expected output when run cleanly: total_rows | non_null_sales | revenue | avg_sale | lowest | highest
- Use aggregate functions like COUNT, SUM, AVG, MIN, or MAX.

```sql
CREATE TABLE sales (amount INTEGER);
INSERT INTO sales VALUES (100), (250), (150), (NULL);

SELECT
  COUNT(*) AS total_rows,
  COUNT(amount) AS non_null_sales,
  SUM(amount) AS revenue,
  ROUND(AVG(amount), 2) AS avg_sale,
  MIN(amount) AS lowest,
  MAX(amount) AS highest
FROM sales;
```

**Expected Output:**
```text
total_rows | non_null_sales | revenue | avg_sale | lowest | highest
-----------+----------------+---------+----------+--------+--------
4          | 3              | 500     | 166.67   | 100    | 250
```

### 🗂️ Grouping Data with GROUP BY

**Explanation:** GROUP BY creates one summary row per unique category.

**Key Points:**
- Expected output when run cleanly: city    | order_count | city_revenue
- Use GROUP BY to aggregate rows per category.

```sql
CREATE TABLE orders (city TEXT, total INTEGER);
INSERT INTO orders VALUES ('Chennai', 200), ('Madurai', 150), ('Chennai', 300), ('Madurai', 50);

SELECT city, COUNT(*) AS order_count, SUM(total) AS city_revenue
FROM orders
GROUP BY city
ORDER BY city_revenue DESC;
```

**Expected Output:**
```text
city    | order_count | city_revenue
--------+-------------+-------------
Chennai | 2           | 500         
Madurai | 2           | 200
```

### 🚦 Filtering Groups with HAVING

**Explanation:** WHERE filters raw rows; HAVING filters grouped summaries.

**Key Points:**
- Expected output when run cleanly: user_name | total_spent
- Use HAVING after GROUP BY to filter aggregated groups.

```sql
CREATE TABLE purchases (user_name TEXT, amount INTEGER);
INSERT INTO purchases VALUES ('Arun', 400), ('Arun', 300), ('Bala', 150);

SELECT user_name, SUM(amount) AS total_spent
FROM purchases
GROUP BY user_name
HAVING SUM(amount) >= 500;
```

**Expected Output:**
```text
user_name | total_spent
----------+------------
Arun      | 700
```

### ⚖️ GROUP BY vs DISTINCT

**Explanation:** DISTINCT removes duplicates; GROUP BY removes duplicates AND lets you summarize each group.

**Key Points:**
- Expected output when run cleanly: tag   
- Use DISTINCT or GROUP BY to deduplicate.

```sql
CREATE TABLE tags (tag TEXT);
INSERT INTO tags VALUES ('sql'), ('python'), ('sql'), ('js');

SELECT DISTINCT tag FROM tags ORDER BY tag;
```

**Expected Output:**
```text
tag   
------
js    
python
sql
```

## Chapter 7: Conditional Logic & Functions

### 🔀 Conditional Logic with CASE

**Explanation:** CASE WHEN ... THEN ... ELSE ... END brings if/else logic directly into SQL queries.

**Key Points:**
- Expected output when run cleanly: name | pts | badge          
- Write a CASE WHEN ... THEN ... END expression.

```sql
CREATE TABLE scores (name TEXT, pts INTEGER);
INSERT INTO scores VALUES ('Maya', 92), ('Leo', 68), ('Sam', 40);

SELECT name, pts,
  CASE
    WHEN pts >= 85 THEN 'Gold'
    WHEN pts >= 60 THEN 'Silver'
    ELSE 'Keep Practicing'
  END AS badge
FROM scores;
```

**Expected Output:**
```text
name | pts | badge          
-----+-----+----------------
Maya | 92  | Gold           
Leo  | 68  | Silver         
Sam  | 40  | Keep Practicing
```

### 🔤 String Functions (UPPER, LENGTH, SUBSTR, TRIM)

**Explanation:** Clean and format text right inside your query using TRIM, UPPER, LOWER, LENGTH, and SUBSTR.

**Key Points:**
- Expected output when run cleanly: clean_upper | lower_text | char_count | first_five
- Use at least one SQL string function.

```sql
SELECT
  UPPER(TRIM('  codelol  ')) AS clean_upper,
  LOWER('SQL') AS lower_text,
  LENGTH('Database') AS char_count,
  SUBSTR('HelloWorld', 1, 5) AS first_five;
```

**Expected Output:**
```text
clean_upper | lower_text | char_count | first_five
------------+------------+------------+-----------
CODELOL     | sql        | 8          | Hello
```

### 🧮 Math & Scalar Functions (ROUND, ABS)

**Explanation:** ROUND() and ABS() clean up numeric calculations directly in SQL.

**Key Points:**
- Expected output when run cleanly: pi_rounded | positive_val | largest_arg
- Use ROUND() or ABS() in your query.

```sql
SELECT
  ROUND(3.14159, 2) AS pi_rounded,
  ABS(-42) AS positive_val,
  MAX(10, 25, 7) AS largest_arg;
```

**Expected Output:**
```text
pi_rounded | positive_val | largest_arg
-----------+--------------+------------
3.14       | 42           | 25
```

### 📅 Date & Time Functions

**Explanation:** ISO-8601 dates ('YYYY-MM-DD') sort cleanly and work seamlessly with DATE() and STRFTIME().

**Key Points:**
- Expected output when run cleanly: next_week  | year_only | month_only
- Use DATE() or STRFTIME() to work with dates.

```sql
SELECT
  DATE('2026-12-10', '+7 days') AS next_week,
  STRFTIME('%Y', '2026-12-10') AS year_only,
  STRFTIME('%m', '2026-12-10') AS month_only;
```

**Expected Output:**
```text
next_week  | year_only | month_only
-----------+-----------+-----------
2026-12-17 | 2026      | 12
```

## Chapter 8: Joining Multiple Tables

### 🔑 Foreign Keys & ON DELETE CASCADE

**Explanation:** Foreign keys enforce valid relationships across tables; ON DELETE CASCADE cleans up child rows automatically.

**Key Points:**
- Expected output when run cleanly: title         | name 
- Define a FOREIGN KEY relationship between two tables.

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE books (
  id INTEGER PRIMARY KEY,
  title TEXT,
  author_id INTEGER,
  FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE CASCADE
);
INSERT INTO authors VALUES (1, 'Kalam');
INSERT INTO books VALUES (10, 'Wings of Fire', 1);
SELECT books.title, authors.name FROM books JOIN authors ON books.author_id = authors.id;
```

**Expected Output:**
```text
title         | name 
--------------+------
Wings of Fire | Kalam
```

### 🤝 INNER JOIN

**Explanation:** INNER JOIN returns the intersection—rows that match in both tables.

**Key Points:**
- Expected output when run cleanly: name  | dept_name  
- Use INNER JOIN ... ON to combine matching rows.

```sql
CREATE TABLE departments (id INTEGER, dept_name TEXT);
CREATE TABLE employees (name TEXT, dept_id INTEGER);
INSERT INTO departments VALUES (1, 'Engineering'), (2, 'Design');
INSERT INTO employees VALUES ('Aarav', 1), ('Diya', 2), ('Guest', 99);

SELECT e.name, d.dept_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id;
```

**Expected Output:**
```text
name  | dept_name  
------+------------
Aarav | Engineering
Diya  | Design
```

### ⬅️ LEFT JOIN (Left Outer Join)

**Explanation:** LEFT JOIN keeps all left rows and fills missing right-side matches with NULL.

**Key Points:**
- Expected output when run cleanly: name  | order_id
- Use LEFT JOIN to keep all rows from the left table.

```sql
CREATE TABLE customers (id INTEGER, name TEXT);
CREATE TABLE orders (id INTEGER, cust_id INTEGER);
INSERT INTO customers VALUES (1, 'Neha'), (2, 'Rohan');
INSERT INTO orders VALUES (101, 1);

SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o ON c.id = o.cust_id;
```

**Expected Output:**
```text
name  | order_id
------+---------
Neha  | 101     
Rohan | NULL
```

### ✖️ CROSS JOIN & SELF JOIN

**Explanation:** CROSS JOIN builds all combinations; SELF JOIN connects rows inside the same table.

**Key Points:**
- Expected output when run cleanly: sz | col 
- Use CROSS JOIN or a self JOIN.

```sql
CREATE TABLE sizes (sz TEXT);
CREATE TABLE colors (col TEXT);
INSERT INTO sizes VALUES ('S'), ('M');
INSERT INTO colors VALUES ('Red'), ('Blue');

SELECT s.sz, c.col FROM sizes s CROSS JOIN colors c;
```

**Expected Output:**
```text
sz | col 
---+-----
S  | Red 
S  | Blue
M  | Red 
M  | Blue
```

## Chapter 9: Set Operations & Subqueries

### ➕ UNION & UNION ALL

**Explanation:** UNION combines result sets and removes duplicates; UNION ALL keeps everything fast.

**Key Points:**
- Expected output when run cleanly: email    
- Use UNION or UNION ALL to stack query results.

```sql
CREATE TABLE web_users (email TEXT);
CREATE TABLE app_users (email TEXT);
INSERT INTO web_users VALUES ('a@lol.dev'), ('b@lol.dev');
INSERT INTO app_users VALUES ('b@lol.dev'), ('c@lol.dev');

SELECT email FROM web_users
UNION
SELECT email FROM app_users;
```

**Expected Output:**
```text
email    
---------
a@lol.dev
b@lol.dev
c@lol.dev
```

### ➖ EXCEPT & INTERSECT

**Explanation:** EXCEPT finds 'in A but not in B'; INTERSECT finds 'in both A and B'.

**Key Points:**
- Expected output when run cleanly: name  
- Use EXCEPT or INTERSECT between two SELECT queries.

```sql
CREATE TABLE enrolled (name TEXT);
CREATE TABLE submitted (name TEXT);
INSERT INTO enrolled VALUES ('Ananya'), ('Vikram'), ('Kiran');
INSERT INTO submitted VALUES ('Ananya'), ('Kiran');

SELECT name FROM enrolled
EXCEPT
SELECT name FROM submitted;
```

**Expected Output:**
```text
name  
------
Vikram
```

### 🪆 Subqueries in WHERE & FROM

**Explanation:** Subqueries let one query's output feed directly into another query's condition or FROM clause.

**Key Points:**
- Expected output when run cleanly: name  | pay  
- Nest a (SELECT ...) subquery inside your query.

```sql
CREATE TABLE salaries (name TEXT, pay INTEGER);
INSERT INTO salaries VALUES ('Ira', 60000), ('Kabir', 95000), ('Meera', 85000);

SELECT name, pay FROM salaries
WHERE pay > (SELECT AVG(pay) FROM salaries);
```

**Expected Output:**
```text
name  | pay  
------+------
Kabir | 95000
Meera | 85000
```

### ✅ EXISTS & NOT EXISTS

**Explanation:** EXISTS short-circuits on the first match, and NOT EXISTS safely handles NULLs.

**Key Points:**
- Expected output when run cleanly: name
- Use EXISTS or NOT EXISTS with a correlated subquery.

```sql
CREATE TABLE users (id INTEGER, name TEXT);
CREATE TABLE orders (id INTEGER, user_id INTEGER);
INSERT INTO users VALUES (1, 'Asha'), (2, 'Bala');
INSERT INTO orders VALUES (10, 1);

SELECT u.name FROM users u
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);
```

**Expected Output:**
```text
name
----
Asha
```

## Chapter 10: CTEs & Window Functions

### 🧩 Common Table Expressions (WITH CTEs)

**Explanation:** WITH cte_name AS (...) turns complex nested queries into clean, readable building blocks.

**Key Points:**
- Expected output when run cleanly: user_id | total_amt
- Define a CTE using WITH name AS (...).

```sql
CREATE TABLE txns (user_id INTEGER, amt INTEGER);
INSERT INTO txns VALUES (1, 300), (1, 400), (2, 100);

WITH user_totals AS (
  SELECT user_id, SUM(amt) AS total_amt
  FROM txns
  GROUP BY user_id
)
SELECT user_id, total_amt FROM user_totals WHERE total_amt >= 500;
```

**Expected Output:**
```text
user_id | total_amt
--------+----------
1       | 700
```

### 🌳 Recursive CTEs (WITH RECURSIVE)

**Explanation:** Recursive CTEs walk trees and generate sequences using a base query + UNION ALL + self-reference.

**Key Points:**
- Expected output when run cleanly: n
- Use WITH RECURSIVE with an anchor query and UNION ALL.

```sql
WITH RECURSIVE nums(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM nums WHERE n < 5
)
SELECT n FROM nums;
```

**Expected Output:**
```text
n
-
1
2
3
4
5
```

### 🏆 Window Functions: ROW_NUMBER, RANK, DENSE_RANK

**Explanation:** OVER() computes row-by-row rankings without squishing your rows into groups.

**Key Points:**
- Expected output when run cleanly: player | pts | row_num | rnk | dense_rnk
- Use OVER (...) to define a window function.

```sql
CREATE TABLE scores (player TEXT, dept TEXT, pts INTEGER);
INSERT INTO scores VALUES ('A', 'Red', 100), ('B', 'Red', 100), ('C', 'Red', 80);

SELECT player, pts,
  ROW_NUMBER() OVER (ORDER BY pts DESC) AS row_num,
  RANK() OVER (ORDER BY pts DESC) AS rnk,
  DENSE_RANK() OVER (ORDER BY pts DESC) AS dense_rnk
FROM scores;
```

**Expected Output:**
```text
player | pts | row_num | rnk | dense_rnk
-------+-----+---------+-----+----------
A      | 100 | 1       | 1   | 1        
B      | 100 | 2       | 1   | 1        
C      | 80  | 3       | 3   | 2
```

### ⏮️ Analytic Functions: LAG() & LEAD()

**Explanation:** LAG() reads the previous row; LEAD() reads the next row—perfect for comparing trends.

**Key Points:**
- Expected output when run cleanly: day | rev | prev_rev | daily_diff
- Use LAG() or LEAD() with OVER (ORDER BY ...).

```sql
CREATE TABLE daily_rev (day INTEGER, rev INTEGER);
INSERT INTO daily_rev VALUES (1, 100), (2, 150), (3, 130);

SELECT day, rev,
  LAG(rev, 1, 0) OVER (ORDER BY day) AS prev_rev,
  rev - LAG(rev, 1, 0) OVER (ORDER BY day) AS daily_diff
FROM daily_rev;
```

**Expected Output:**
```text
day | rev | prev_rev | daily_diff
----+-----+----------+-----------
1   | 100 | 0        | 100       
2   | 150 | 100      | 50        
3   | 130 | 150      | -20
```

### 📈 Running Totals & FIRST_VALUE()

**Explanation:** SUM() OVER (ORDER BY ...) computes running totals row by row.

**Key Points:**
- Expected output when run cleanly: day | amount | running_total | opening_amount
- Use OVER (ORDER BY ...) for a running total or FIRST_VALUE().

```sql
CREATE TABLE ledger (day INTEGER, amount INTEGER);
INSERT INTO ledger VALUES (1, 100), (2, 200), (3, 50);

SELECT day, amount,
  SUM(amount) OVER (ORDER BY day) AS running_total,
  FIRST_VALUE(amount) OVER (ORDER BY day) AS opening_amount
FROM ledger;
```

**Expected Output:**
```text
day | amount | running_total | opening_amount
----+--------+---------------+---------------
1   | 100    | 100           | 100           
2   | 200    | 300           | 100           
3   | 50     | 350           | 100
```

## Chapter 11: Views, Indexes & Transactions

### 🪟 Views (CREATE VIEW)

**Explanation:** CREATE VIEW saves a reusable query as a virtual table without duplicating data.

**Key Points:**
- Expected output when run cleanly: id | name | dept 
- Create a virtual table using CREATE VIEW name AS SELECT ...

```sql
CREATE TABLE employees (id INTEGER, name TEXT, salary INTEGER, dept TEXT);
INSERT INTO employees VALUES (1, 'Riya', 90000, 'Eng'), (2, 'Tom', 50000, 'Sales');

CREATE VIEW public_directory AS
SELECT id, name, dept FROM employees;

SELECT * FROM public_directory;
```

**Expected Output:**
```text
id | name | dept 
---+------+------
1  | Riya | Eng  
2  | Tom  | Sales
```

### ⚡ Indexes & EXPLAIN QUERY PLAN

**Explanation:** Indexes turbocharge WHERE and JOIN lookups at a small cost to write speed.

**Key Points:**
- Expected output when run cleanly: id | parent | notused | detail                                                     
- Create an index using CREATE INDEX.

```sql
CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT);
CREATE INDEX idx_users_email ON users(email);
INSERT INTO users VALUES (1, 'a@b.com'), (2, 'c@d.com');

EXPLAIN QUERY PLAN
SELECT * FROM users WHERE email = 'c@d.com';
```

**Expected Output:**
```text
id | parent | notused | detail                                                     
---+--------+---------+------------------------------------------------------------
2  | 0      | 0       | SEARCH users USING COVERING INDEX idx_users_email (email=?)
```

### 🏦 Transactions: BEGIN, COMMIT & ROLLBACK

**Explanation:** BEGIN starts a transaction, COMMIT saves everything together, and ROLLBACK undoes mistakes.

**Key Points:**
- Expected output when run cleanly: 400
- Wrap statements in BEGIN ... COMMIT or ROLLBACK.

```sql
CREATE TABLE accounts (name TEXT, balance INTEGER);
INSERT INTO accounts VALUES ('Alice', 500), ('Bob', 200);

BEGIN TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE name = 'Alice';
UPDATE accounts SET balance = balance + 100 WHERE name = 'Bob';
COMMIT;

SELECT name, balance FROM accounts ORDER BY name;
```

**Expected Output:**
```text
400
```

### ⚡ Triggers (CREATE TRIGGER)

**Explanation:** Triggers automate side effects (like audit logging) whenever table rows change.

**Key Points:**
- Expected output when run cleanly: Added: Keyboard
- Define a trigger using CREATE TRIGGER.

```sql
CREATE TABLE items (id INTEGER, name TEXT);
CREATE TABLE audit_log (msg TEXT);

CREATE TRIGGER log_item_insert
AFTER INSERT ON items
BEGIN
  INSERT INTO audit_log VALUES ('Added: ' || NEW.name);
END;

INSERT INTO items VALUES (1, 'Keyboard');
SELECT msg FROM audit_log;
```

**Expected Output:**
```text
Added: Keyboard
```

## Chapter 12: SQL Interview & Real-World Patterns

### 👯 Finding Duplicate Rows

**Explanation:** GROUP BY + HAVING COUNT(*) > 1 instantly surfaces duplicate records.

**Key Points:**
- Expected output when run cleanly: email     | occurrences
- Use GROUP BY ... HAVING COUNT(*) > 1 to detect duplicates.

```sql
CREATE TABLE signups (id INTEGER, email TEXT);
INSERT INTO signups VALUES (1, 'a@lol.dev'), (2, 'b@lol.dev'), (3, 'a@lol.dev');

SELECT email, COUNT(*) AS occurrences
FROM signups
GROUP BY email
HAVING COUNT(*) > 1;
```

**Expected Output:**
```text
email     | occurrences
----------+------------
a@lol.dev | 2
```

### 🥈 Second Highest Salary (Top-N Pattern)

**Explanation:** DENSE_RANK() solves Nth-highest-salary questions cleanly even when top values tie.

**Key Points:**
- Expected output when run cleanly: second_highest
- Use DENSE_RANK() or nested MAX() to find the 2nd highest value.

```sql
CREATE TABLE emp (name TEXT, salary INTEGER);
INSERT INTO emp VALUES ('A', 100), ('B', 200), ('C', 200), ('D', 150);

WITH ranked AS (
  SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM emp
)
SELECT DISTINCT salary AS second_highest FROM ranked WHERE rnk = 2;
```

**Expected Output:**
```text
second_highest
--------------
150
```

### 🛡️ SQL Injection Prevention

**Explanation:** Always use parameterized queries (? / $1) so user input can never alter your SQL logic.

**Key Points:**
- Expected output when run cleanly: username | role   
- Write a valid SELECT query.

```sql
-- UNSAFE (never concatenate user input into SQL strings!):
-- SELECT * FROM users WHERE name = '' OR '1'='1';

-- SAFE pattern: validate & use parameterized placeholders (? or $1) in app code
CREATE TABLE accounts (username TEXT, role TEXT);
INSERT INTO accounts VALUES ('arjun', 'student');
SELECT username, role FROM accounts WHERE username = 'arjun';
```

**Expected Output:**
```text
username | role   
---------+--------
arjun    | student
```

### 📐 Clean Table Design & Normalization

**Explanation:** Normalize tables into clean entities and use junction tables for many-to-many links.

**Key Points:**
- Expected output when run cleanly: name  | title      
- Link tables cleanly using FOREIGN KEYs.

```sql
CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE enrollments (
  student_id INTEGER,
  course_id INTEGER,
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);
INSERT INTO courses VALUES (1, 'SQL Mastery');
INSERT INTO students VALUES (10, 'Divya');
INSERT INTO enrollments VALUES (10, 1);
SELECT s.name, c.title FROM enrollments e JOIN students s ON e.student_id = s.id JOIN courses c ON e.course_id = c.id;
```

**Expected Output:**
```text
name  | title      
------+------------
Divya | SQL Mastery
```
