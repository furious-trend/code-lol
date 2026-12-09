import { Lesson } from './types';

export const intermediateLessons: Lesson[] = [
  {
    id: 101,
    chapter: "Chapter 1: The Big O",
    tier: "Intermediate",
    title: "Time Complexity",
    sticker: "⏱️",
    codeExample: "// O(1) - Instant\nfunction getFirst(arr) { return arr[0]; }\n\n// O(n) - Linear (Depends on size)\nfunction logAll(arr) { arr.forEach(x => console.log(x)); }",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "If an algorithm takes longer to run proportionally to the exact size of the input, what is its Time Complexity?",
      options: ["O(1)", "O(n)", "O(n^2)", "O(log n)"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "O(1) Constant Time. It takes the same amount of time no matter how big the input is.", code: "const arr = [1, 2, 3, 4, 5];\nconsole.log(arr[0]);" },
      { explanation: "O(n) Linear Time. You have to check every single item.", code: "const items = ['A', 'B', 'C'];\nfor(let i=0; i<items.length; i++) {\n  console.log(items[i]);\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Time complexity is like rush hour traffic—you think you're making progress, but you're actually just moving in slow motion"
                  }
},
  {
    id: 102,
    chapter: "Chapter 1: The Big O",
    tier: "Intermediate",
    title: "Space Complexity",
    sticker: "💾",
    codeExample: "// O(1) Space - Using a single variable\nlet sum = 0;\n\n// O(n) Space - Creating a new array based on input\nlet newArr = originalArr.map(x => x * 2);",
    gifKeyword: "screaming internally",
    miniQuizQuestion: {
      question: "If your function creates a new array that is the exact same size as the input array, what is its Space Complexity?",
      options: ["O(1)", "O(n)", "O(n^2)", "O(infinity)"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "O(1) Space. You're just storing a couple of numbers, regardless of input size.", code: "let total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total += nums[i];\n}" },
      { explanation: "O(n) Space. You're building a massive new data structure in memory.", code: "let copies = [];\nfor (let i = 0; i < nums.length; i++) {\n  copies.push(nums[i]);\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Space complexity is like your phone storage—you think you have enough until you download one more app"
                  }
},
  {
    id: 103,
    chapter: "Chapter 2: Two Pointers & Sliding Window",
    tier: "Intermediate",
    title: "Two Pointers",
    sticker: "✌️",
    codeExample: "let left = 0;\nlet right = arr.length - 1;\nwhile(left < right) {\n  // Do something smart\n  left++; right--;\n}",
    gifKeyword: "this is fine fire",
    miniQuizQuestion: {
      question: "In the Two Pointer technique, where do the pointers usually start for an array?",
      options: ["Both at index 0", "One at start, one at end", "Both in the middle", "At random indexes"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Reversing an array using two pointers.", code: "let arr = [1, 2, 3];\nlet l = 0, r = arr.length - 1;\nwhile(l < r) {\n  let temp = arr[l];\n  arr[l] = arr[r];\n  arr[r] = temp;\n  l++; r--;\n}" },
      { explanation: "Finding a pair that sums to a target (in a sorted array).", code: "while(l < r) {\n  let sum = arr[l] + arr[r];\n  if (sum === target) return true;\n  if (sum < target) l++; else r--;\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Two Pointers is like trying to get two WiFi signals to connect at the same time—you think it's a good idea until it gets complicated"
                  }
},
  {
    id: 104,
    chapter: "Chapter 2: Two Pointers & Sliding Window",
    tier: "Intermediate",
    title: "Sliding Window",
    sticker: "🪟",
    codeExample: "let windowSum = 0;\n// Add first k elements\nfor(let i=0; i<k; i++) windowSum += arr[i];\n// Slide the window\nfor(let i=k; i<arr.length; i++) {\n  windowSum += arr[i] - arr[i-k];\n}",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "What is the primary benefit of the Sliding Window technique?",
      options: ["It makes the array smaller", "It avoids nested loops (O(n^2)) by reusing previous work", "It sorts the array automatically", "It looks cool on a resume"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Finding the maximum sum of a subarray of size K.", code: "let max = sum;\nfor (let i = k; i < arr.length; i++) {\n  sum = sum - arr[i-k] + arr[i];\n  max = Math.max(max, sum);\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Sliding Window is like your phone's WiFi range—you move a bit too far and everything just drops"
                  }
},
  {
    id: 105,
    chapter: "Chapter 3: Hash Maps & Sets",
    tier: "Intermediate",
    title: "Hash Maps (Objects)",
    sticker: "🗺️",
    codeExample: "let map = new Map();\nmap.set('Shafiq', 'Cool Guy');\nconsole.log(map.get('Shafiq')); // O(1) Instant lookup!",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "What is the time complexity of looking up a value by its key in a Hash Map?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
      correctAnswerIndex: 0
    },
    examples: [
      { explanation: "Using a plain object as a map.", code: "const frequencies = {};\nfrequencies['apple'] = (frequencies['apple'] || 0) + 1;" },
      { explanation: "Using the ES6 Map class.", code: "const m = new Map();\nm.set('key1', 'value1');\nconsole.log(m.has('key1'));" }
    ],
      biteSized: {
                    meaning: "Key-value data packet.",
                    funnyEgTamil: "Contractor biodata: { name: \\\"Nesamani\\\", weakness: \\\"Spanner\\\" }."
                  }
},
  {
    id: 106,
    chapter: "Chapter 3: Hash Maps & Sets",
    tier: "Intermediate",
    title: "Sets (Deduplication)",
    sticker: "🚫",
    codeExample: "let mySet = new Set([1, 2, 2, 3, 3, 3]);\nconsole.log([...mySet]); // [1, 2, 3]",
    gifKeyword: "screaming internally",
    miniQuizQuestion: {
      question: "If you do `new Set([1, 1, 1, 2, 2])`, how many items are in the Set?",
      options: ["5", "3", "2", "0"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Removing duplicates from an array instantly.", code: "let arr = [5, 5, 5, 1, 2];\nlet uniqueArr = [...new Set(arr)];\nconsole.log(uniqueArr);" },
      { explanation: "Checking for existence (O(1) time).", code: "let s = new Set(['apple', 'banana']);\nconsole.log(s.has('apple')); // true" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Sets are like your phone contacts – they automatically remove duplicates, so you don't have to deal with multiple versions of your mom"
                  }
},
  {
    id: 107,
    chapter: "Chapter 4: Linked Lists",
    tier: "Intermediate",
    title: "Singly Linked Lists",
    sticker: "🔗",
    codeExample: "class Node {\n  constructor(val) {\n    this.val = val;\n    this.next = null;\n  }\n}",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "What does the `next` property in a Singly Linked List Node do?",
      options: ["Goes back in time", "Points to the next node in the chain", "Stores the data value", "Deletes the list"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Creating nodes.", code: "let head = new Node(1);\nlet second = new Node(2);\nhead.next = second;" },
      { explanation: "Traversing a linked list.", code: "let curr = head;\nwhile(curr !== null) {\n  console.log(curr.val);\n  curr = curr.next;\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Singly Linked Lists are like phone notifications—you can only delete them one by one, but they just keep coming"
                  }
},
  {
    id: 108,
    chapter: "Chapter 4: Linked Lists",
    tier: "Intermediate",
    title: "Fast & Slow Pointers (Tortoise & Hare)",
    sticker: "🐢",
    codeExample: "let slow = head, fast = head;\nwhile (fast && fast.next) {\n  slow = slow.next;\n  fast = fast.next.next;\n  if (slow === fast) return true; // CYCLE!\n}",
    gifKeyword: "mind blown",
    miniQuizQuestion: {
      question: "In the Tortoise and Hare algorithm, how many steps does the 'Hare' (fast pointer) take per loop?",
      options: ["1", "2", "3", "It teleports"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Finding the middle of a linked list (when fast reaches the end, slow is exactly in the middle).", code: "while (fast && fast.next) {\n  slow = slow.next;\n  fast = fast.next.next;\n}\nreturn slow; // Middle node!" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Fast and slow pointers are like a tortoise and hare, where the fast one leaves the slow one in the dust, only to realize it's been going in circles"
                  }
},
  {
    id: 109,
    chapter: "Chapter 5: Stacks & Queues",
    tier: "Intermediate",
    title: "Stacks (LIFO)",
    sticker: "🥞",
    codeExample: "let stack = [];\nstack.push('Bottom');\nstack.push('Top');\nconsole.log(stack.pop()); // 'Top' comes off first",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "What does LIFO stand for?",
      options: ["Look Inside First Object", "Last In, First Out", "Late Input, Fast Output", "Learn It For Once"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Validating parentheses (classic stack problem).", code: "for (let char of str) {\n  if (char === '(') stack.push(char);\n  else if (char === ')') stack.pop();\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Stacks are like phone notifications—you think you're done with the last one, but another pops up demanding attention"
                  }
},
  {
    id: 110,
    chapter: "Chapter 5: Stacks & Queues",
    tier: "Intermediate",
    title: "Queues (FIFO)",
    sticker: "🚶",
    codeExample: "let queue = [];\nqueue.push('First Guy');\nqueue.push('Second Guy');\nconsole.log(queue.shift()); // First Guy gets served",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "Which array method is used to remove the FIRST item (dequeue) in JavaScript?",
      options: ["pop()", "push()", "shift()", "slice()"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Enqueue (add) and Dequeue (remove).", code: "queue.push(1); // Enqueue\nlet first = queue.shift(); // Dequeue" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Queues are like lines at the grocery store—you wait forever and then someone cuts in front of you"
                  }
},
  {
    id: 111,
    chapter: "Chapter 6: Recursion",
    tier: "Intermediate",
    title: "Intro to Recursion",
    sticker: "🪞",
    codeExample: "function inception(n) {\n  if (n === 0) return 'Wake up!'; // Base case\n  return inception(n - 1);\n}",
    gifKeyword: "mind blown",
    miniQuizQuestion: {
      question: "What is the crucial part of a recursive function that stops it from running forever?",
      options: ["The return keyword", "The Base Case", "A break statement", "Ctrl+C"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Factorial function using recursion.", code: "function factorial(n) {\n  if (n === 1) return 1;\n  return n * factorial(n - 1);\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Recursion is like your phone autocorrect—it keeps calling itself to fix the same mistake, but makes it worse"
                  }
},
  {
    id: 112,
    chapter: "Chapter 6: Recursion",
    tier: "Intermediate",
    title: "The Call Stack",
    sticker: "📚",
    codeExample: "function crashMe() {\n  crashMe();\n}\n// crashMe(); // RangeError: Maximum call stack size exceeded",
    gifKeyword: "screaming internally",
    miniQuizQuestion: {
      question: "What error do you get if your recursion never stops?",
      options: ["SyntaxError", "Stack Overflow / Maximum Call Stack Exceeded", "Network Error", "Timeout Error"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Understanding execution order.", code: "function count(n) {\n  if (n===0) return;\n  console.log(n); // Prints going down\n  count(n-1);\n  console.log(n); // Prints coming back up the stack!\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "The call stack is like a traffic jam—you think you're making progress, but really you're just waiting for something to unwind"
                  }
},
  {
    id: 113,
    chapter: "Chapter 7: Object-Oriented Programming (OOP)",
    tier: "Intermediate",
    title: "Classes & Instances",
    sticker: "🏗️",
    codeExample: "class Car {\n  drive() { console.log('Vroom!'); }\n}\nconst myCar = new Car(); // myCar is the Instance!\nmyCar.drive();",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "What keyword is used to create a new Instance of a Class?",
      options: ["create", "build", "new", "make"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Defining a class.", code: "class Dog {\n  bark() { console.log('Woof'); }\n}" },
      { explanation: "Instantiating (creating) an object from the class.", code: "const fido = new Dog();\nfido.bark();" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Classes are like restaurant menus, instances are meals—each meal is a unique version of the same menu item"
                  }
},
  {
    id: 114,
    chapter: "Chapter 7: Object-Oriented Programming (OOP)",
    tier: "Intermediate",
    title: "The Constructor & 'this'",
    sticker: "👷",
    codeExample: "class User {\n  constructor(name) {\n    this.name = name; // Setting up THIS specific user\n  }\n}\nconst u1 = new User('Shafiq');\nconsole.log(u1.name);",
    gifKeyword: "wrong delivery",
    miniQuizQuestion: {
      question: "When does the constructor function run?",
      options: ["Every time you call a method", "Only when you use the 'new' keyword to create an instance", "When the page loads", "Never"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Using constructor arguments.", code: "class Phone {\n  constructor(brand) {\n    this.brand = brand;\n  }\n}\nconst p = new Phone('Apple');" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "The constructor is like setting up your profile, and 'this' ensures the food gets delivered specifically to you."
                  }
},
  {
    id: 115,
    chapter: "Chapter 7: Object-Oriented Programming (OOP)",
    tier: "Intermediate",
    title: "Inheritance (extends)",
    sticker: "🧬",
    codeExample: "class Animal {\n  breathe() { console.log('Breathing...'); }\n}\nclass Dog extends Animal {\n  bark() { console.log('Woof!'); }\n}\nconst d = new Dog();\nd.breathe(); d.bark();",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "Which keyword makes one class inherit from another?",
      options: ["inherits", "copies", "extends", "clones"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Inheriting methods.", code: "class Bird extends Animal {\n  fly() { console.log('Flying'); }\n}" },
      { explanation: "Using super() to call the parent's constructor.", code: "class Cat extends Animal {\n  constructor(name) {\n    super(); // Must call this first!\n    this.name = name;\n  }\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Inheritance is like copying homework from a friend who barely passed the class"
                  }
},
  {
    id: 116,
    chapter: "Chapter 7: Object-Oriented Programming (OOP)",
    tier: "Intermediate",
    title: "Encapsulation (Private Fields)",
    sticker: "🔒",
    codeExample: "class BankAccount {\n  #balance = 0;\n  deposit(amt) { this.#balance += amt; }\n  getBalance() { return this.#balance; }\n}\nconst account = new BankAccount();\n// account.#balance; // ERROR! Private!",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "In modern JavaScript, how do you mark a class property as strictly private?",
      options: ["private keyword", "_ (underscore prefix)", "# (hash prefix)", "hidden keyword"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Private properties cannot be accessed outside the class.", code: "class Secret {\n  #code = 1234;\n  checkCode(c) { return c === this.#code; }\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Encapsulation is like a cluttered room—you hide the mess from outsiders but still know it's a disaster inside"
                  }
},
  {
    id: 117,
    chapter: "Chapter 7: Object-Oriented Programming (OOP)",
    tier: "Intermediate",
    title: "Polymorphism (Overriding)",
    sticker: "🎭",
    codeExample: "class Parent {\n  speak() { console.log('Hello'); }\n}\nclass Teenager extends Parent {\n  speak() { console.log('Whatever'); } // Overriding!\n}\nnew Teenager().speak();",
    gifKeyword: "mind blown",
    miniQuizQuestion: {
      question: "What does it mean to 'override' a method in a child class?",
      options: ["Deleting the method entirely", "Writing a new method with the exact same name to replace the parent's version", "Running the parent method twice", "Hiding the method"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Overriding a method.", code: "class Shape {\n  area() { return 0; }\n}\nclass Square extends Shape {\n  area() { return 100; }\n}" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Polymorphism is like having multiple browser tabs open – they all look similar but behave differently"
                  }
},
  {
    id: 118,
    chapter: "Chapter 7: Object-Oriented Programming (OOP)",
    tier: "Intermediate",
    title: "Static Methods",
    sticker: "⚡",
    codeExample: "class MathHelper {\n  static add(a, b) { return a + b; }\n}\n// No 'new' keyword needed!\nconsole.log(MathHelper.add(5, 5));",
    gifKeyword: "mind blown",
    miniQuizQuestion: {
      question: "Do you need to use the `new` keyword to call a `static` method?",
      options: ["Yes", "No, you call it directly on the Class itself", "Only on Tuesdays", "Yes, but you pass no arguments"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Static utility methods.", code: "class Utils {\n  static capitalize(str) { return str.toUpperCase(); }\n}\nconsole.log(Utils.capitalize('hi'));" }
    ],
      biteSized: {
                    meaning: "A fundamental concept.",
                    funnyEgTamil: "Static methods are like highway rest stops - they're shared by everyone and always in the same place"
                  }
},
    {"id":119,"chapter":"Chapter 7: Advanced Data Handling","tier":"Intermediate","title":"Error Handling (Try/Catch)","sticker":"⚠️","codeExample":"try { throw new Error('Oops'); } catch(e) { console.log(e.message); }","miniQuizQuestion":{"question":"Which block runs regardless of an error?","options":["try","catch","finally","else"],"correctAnswerIndex":2},"examples":[{"explanation":"Basic try-catch","code":"try { bad(); } catch(e) { console.log('caught'); }"}],"verificationChecks":[{"type":"requires_syntax","pattern":"try\\s*\\{","expectedMessage":"Use try/catch"}],"biteSized":{"meaning":"Handling unexpected crashes gracefully without stopping the app.","funnyEgTamil":"Bike-la pogumbodhu police maattina 'Try' escape aaga, illa 'Catch' panni fine kattu!"},"gifKeyword":"success meme"},
    {"id":120,"chapter":"Chapter 8: Sorting & Searching","tier":"Intermediate","title":"Sorting: Bubble Sort","sticker":"🫧","codeExample":"let arr = [3,1,2]; arr.sort((a,b)=>a-b);","miniQuizQuestion":{"question":"What is the worst-case time complexity of Bubble Sort?","options":["O(n)","O(n log n)","O(n^2)","O(1)"],"correctAnswerIndex":2},"examples":[{"explanation":"Sorting arrays","code":"console.log([2,1].sort());"}],"verificationChecks":[{"type":"requires_syntax","pattern":"sort","expectedMessage":"Use sort()"}],"biteSized":{"meaning":"Comparing adjacent elements and swapping them.","funnyEgTamil":"Assembly line-la height wise nika vekkira PT master vela."},"gifKeyword":"success meme"},
    {"id":121,"chapter":"Chapter 8: Sorting & Searching","tier":"Intermediate","title":"Sorting: Insertion Sort","sticker":"🃏","codeExample":"console.log('Insertion sort implementation');","miniQuizQuestion":{"question":"Insertion sort is good for?","options":["Large data","Nearly sorted data","Reverse sorted data","Random data"],"correctAnswerIndex":1},"examples":[{"explanation":"Insertion","code":"console.log('insert');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Use console.log"}],"biteSized":{"meaning":"Building a sorted array one element at a time.","funnyEgTamil":"Rummy vilayadumbodhu card-ah correct aana edathula sorugura maari!"},"gifKeyword":"success meme"},
    {"id":122,"chapter":"Chapter 7: Advanced Data Handling","tier":"Intermediate","title":"String Manipulation: Anagrams","sticker":"🔄","codeExample":"let isAnagram = (a, b) => a.split('').sort().join('') === b.split('').sort().join('');","miniQuizQuestion":{"question":"What is an anagram?","options":["Same length","Same letters rearranged","Same meaning","Same vowels"],"correctAnswerIndex":1},"examples":[{"explanation":"Anagram","code":"isAnagram('rat', 'tar');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"split","expectedMessage":"Use split"}],"biteSized":{"meaning":"Two words with the exact same letters rearranged.","funnyEgTamil":"Vadivelu comedy-la 'Vandhuttaan' nu solradhuku badhila 'Thandhuttaan' nu ularura maari!"},"gifKeyword":"success meme"},
    {"id":123,"chapter":"Chapter 7: Advanced Data Handling","tier":"Intermediate","title":"String Manipulation: Palindromes","sticker":"🪞","codeExample":"let isPal = s => s === s.split('').reverse().join('');","miniQuizQuestion":{"question":"Which is a palindrome?","options":["hello","world","racecar","car"],"correctAnswerIndex":2},"examples":[{"explanation":"Palindrome","code":"isPal('madam');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"reverse","expectedMessage":"Use reverse"}],"biteSized":{"meaning":"A word that reads the same forwards and backward.","funnyEgTamil":"Vikram movie 'Lokesh' intro: 'Arambikalama' reverse-la padichalum adhey thaan!"},"gifKeyword":"success meme"},
    {"id":124,"chapter":"Chapter 7: Advanced Data Handling","tier":"Intermediate","title":"Matrix (2D Arrays) Traversal","sticker":"🧮","codeExample":"let mat = [[1,2],[3,4]]; console.log(mat[0][1]);","miniQuizQuestion":{"question":"How to access row 1, col 2?","options":["mat[1][2]","mat[0][1]","mat[1,2]","mat.1.2"],"correctAnswerIndex":0},"examples":[{"explanation":"2D Array","code":"console.log(mat);"}],"verificationChecks":[{"type":"requires_syntax","pattern":"\\[\\]","expectedMessage":"Use brackets"}],"biteSized":{"meaning":"An array containing arrays, like a grid.","funnyEgTamil":"Excel sheet-la box box-ah irukke adhey dhaan matrix!"},"gifKeyword":"success meme"},
    {
      id: 405,
      chapter: "Chapter 7: Advanced Data Handling",
      tier: "Intermediate",
      title: "Dates & Timestamps (Date)",
      sticker: "📅",
      codeExample: "const d = new Date('2026-12-09T00:00:00Z');\nconsole.log(d.getUTCFullYear(), d.toISOString().slice(0, 10));",
      expectedOutput: "2026 2026-12-09",
      gifKeyword: "calendar",
      miniQuizQuestion: {
        question: "What does Date.now() return in JavaScript?",
        options: ["A formatted string", "Milliseconds elapsed since Jan 1, 1970 (UTC)", "Seconds since midnight", "The current year"],
        correctAnswerIndex: 1
      },
      examples: [{ explanation: "ISO timestamp string", code: "console.log(new Date(0).toISOString());" }],
      verificationChecks: [{ type: "requires_syntax", pattern: "new\\s+Date|Date\\.now", expectedMessage: "Use Date or Date.now()." }],
      biteSized: {
        meaning: "JavaScript's Date object stores timestamps in milliseconds since Jan 1, 1970 UTC. Use toISOString() for clean universal API dates.",
        meaningGeneral: "Format dates cleanly with toISOString() and measure time with Date.now().",
        funnyEgTamil: "JS-la January month 0-la start aagum—adhu theriyama bug potta birthday marandhura maari aagidum!",
        funnyEgGeneral: "Reminder: JavaScript months start at 0 (January), just to keep you humble."
      }
    },
    {
      id: 406,
      chapter: "Chapter 7: Advanced Data Handling",
      tier: "Intermediate",
      title: "Regular Expressions (RegExp)",
      sticker: "🔎",
      codeExample: "const text = 'Order #42 ready';\nconsole.log(/\\d+/.test(text), text.match(/\\d+/)[0]);",
      expectedOutput: "true 42",
      gifKeyword: "magnifying glass",
      miniQuizQuestion: {
        question: "Which RegExp method returns true or false to check if a pattern matches a string?",
        options: ["match()", "test()", "split()", "replace()"],
        correctAnswerIndex: 1
      },
      examples: [{ explanation: "Replace all digits", code: "console.log('a1b2'.replace(/\\d/g, '*'));" }],
      verificationChecks: [{ type: "requires_syntax", pattern: "\\/.+\\/", expectedMessage: "Use a regular expression literal /.../." }],
      biteSized: {
        meaning: "Regular expressions (/pattern/flags) validate emails, extract numbers, and replace text patterns cleanly with .test(), .match(), and .replace().",
        meaningGeneral: "Search, validate, and extract text patterns fast with RegExp.",
        funnyEgTamil: "Ctrl+F-kku super-power kudutha adhu dhaan RegEx!",
        funnyEgGeneral: "RegEx looks like cat walked on your keyboard—until it saves you 40 lines of if-statements."
      }
    },
    {
      id: 407,
      chapter: "Chapter 7: Advanced Data Handling",
      tier: "Intermediate",
      title: "Closures & Lexical Scope",
      sticker: "🔒",
      codeExample: "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();\nconsole.log(next(), next());",
      expectedOutput: "1 2",
      gifKeyword: "backpack",
      miniQuizQuestion: {
        question: "What is a closure in JavaScript?",
        options: ["Closing the browser tab", "A function that remembers variables from its outer lexical scope even after the outer function returns", "A syntax error", "A loop that breaks"],
        correctAnswerIndex: 1
      },
      examples: [{ explanation: "Private state via closure", code: "const adder = x => y => x + y;\nconsole.log(adder(5)(3));" }],
      verificationChecks: [{ type: "requires_syntax", pattern: "return\\s+", expectedMessage: "Return an inner function that captures an outer variable." }],
      biteSized: {
        meaning: "When an inner function is returned from an outer function, it carries a private backpack (closure) of the outer variables it referenced.",
        meaningGeneral: "Closures let inner functions remember outer variables privately.",
        funnyEgTamil: "Outer function mudinjalum, inner function adhodha school bag-la variables-a pottu vachirukkum!",
        funnyEgGeneral: "A closure is a function carrying a backpack full of its parent's variables."
      }
    },
    {
      id: 408,
      chapter: "Chapter 7: Advanced Data Handling",
      tier: "Intermediate",
      title: "Prototypes & bind() / call()",
      sticker: "🧬",
      codeExample: "const hero = { name: 'Bugsy' };\nfunction greet(prefix) { return `${prefix} ${this.name}`; }\nconsole.log(greet.call(hero, 'Hi'));",
      expectedOutput: "Hi Bugsy",
      gifKeyword: "dna",
      miniQuizQuestion: {
        question: "Which method returns a NEW function with `this` permanently bound to a specific object?",
        options: ["call()", "apply()", "bind()", "assign()"],
        correctAnswerIndex: 2
      },
      examples: [{ explanation: "Bind context permanently", code: "const fn = greet.bind({ name: 'JS' }, 'Yo');\nconsole.log(fn());" }],
      verificationChecks: [{ type: "requires_syntax", pattern: "\\.(call|apply|bind)\\(", expectedMessage: "Use .call(), .apply(), or .bind()." }],
      biteSized: {
        meaning: "JavaScript objects inherit properties via prototype chains, and call(), apply(), and bind() let you explicitly control what `this` points to inside any function.",
        meaningGeneral: "Control what `this` means using call(), apply(), and bind().",
        funnyEgTamil: "`this` yaaru nu confuse aagumbodhu .bind() potta exact person-a lock pannidum!",
        funnyEgGeneral: "call() and apply() borrow `this` right now; bind() locks `this` forever."
      }
    }
];
