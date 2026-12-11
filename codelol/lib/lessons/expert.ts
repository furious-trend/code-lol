import { Lesson } from './types';

export const expertLessons: Lesson[] = [
  {
    id: 201,
    chapter: "Chapter 1: Trees",
    tier: "Expert",
    title: "Binary Trees",
    sticker: "🌲",
    codeExample: "class TreeNode {\n  constructor(val) {\n    this.val = val;\n    this.left = null;\n    this.right = null;\n  }\n}",
    gifKeyword: "screaming internally",
    miniQuizQuestion: {
      question: "In a Binary Tree, what is a node with NO children called?",
      options: ["A root", "A leaf", "A stump", "A branch"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Building a tiny tree.", code: "let root = new TreeNode(10);\nroot.left = new TreeNode(5);\nroot.right = new TreeNode(15);" }
    ],
      biteSized: {
                    meaning: "A Binary Tree is a hierarchical structure where each node has at most two children: `left` and `right`. Trees naturally represent nested data such as DOM trees, file systems, and expressions.",
                    funnyEgTamil: "Binary Trees are like traffic - every route seems efficient until you hit a node and everything comes to a standstill"
                  }
},
  {
    id: 202,
    chapter: "Chapter 1: Trees",
    tier: "Expert",
    title: "Binary Search Trees (BST)",
    sticker: "🔍",
    codeExample: "function searchBST(root, val) {\n  if (!root) return null;\n  if (root.val === val) return root;\n  if (val < root.val) return searchBST(root.left, val);\n  return searchBST(root.right, val);\n}",
    gifKeyword: "screaming internally",
    miniQuizQuestion: {
      question: "In a valid BST, where would a number smaller than the root go?",
      options: ["To the right subtree", "To the left subtree", "It replaces the root", "It goes in the trash"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "BST Lookup is O(log n)... IF the tree is balanced.", code: "let foundNode = searchBST(root, 42);" }
    ],
      biteSized: {
                    meaning: "A Binary Search Tree keeps smaller values in the left subtree and larger values in the right subtree for every node. This ordering enables O(log n) average-case search, insert, and delete.",
                    funnyEgTamil: "Binary Search Trees are like phonebooks—you can quickly find a specific name, but good luck inserting a new one in the correct spot"
                  }
},
  {
    id: 203,
    chapter: "Chapter 1: Trees",
    tier: "Expert",
    title: "Depth First Search (DFS)",
    sticker: "🤿",
    codeExample: "function dfs(node) {\n  if (!node) return;\n  console.log(node.val); // Pre-order\n  dfs(node.left);\n  dfs(node.right);\n}",
    gifKeyword: "screaming internally",
    miniQuizQuestion: {
      question: "Which data structure is naturally used by DFS underneath the hood (often via recursion)?",
      options: ["Queue", "Hash Map", "Stack (Call Stack)", "Array"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "In-order traversal (prints BST in sorted order!).", code: "function inOrder(node) {\n  if (!node) return;\n  inOrder(node.left);\n  console.log(node.val);\n  inOrder(node.right);\n}" }
    ],
      biteSized: {
                    meaning: "Depth First Search explores as far down one branch as possible before backtracking to explore siblings. It is naturally implemented with recursion or an explicit stack.",
                    funnyEgTamil: "Depth First Search is like trying to find the WiFi password in your notes—you keep digging deeper and deeper until you finally find it"
                  }
},
  {
    id: 204,
    chapter: "Chapter 1: Trees",
    tier: "Expert",
    title: "Breadth First Search (BFS)",
    sticker: "🌊",
    codeExample: "function bfs(root) {\n  let queue = [root];\n  while(queue.length) {\n    let node = queue.shift(); // Dequeue\n    console.log(node.val);\n    if (node.left) queue.push(node.left);\n    if (node.right) queue.push(node.right);\n  }\n}",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "Which data structure is REQUIRED to implement BFS iteratively?",
      options: ["Stack", "Queue", "Tree", "Graph"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Level order traversal using a queue.", code: "let q = [root];\n// process nodes level by level..." }
    ],
      biteSized: {
                    meaning: "Breadth First Search visits a tree or graph level by level starting from the root or source node. Using a queue guarantees you find the shortest path in unweighted graphs.",
                    funnyEgTamil: "Breadth First Search is like searching for a specific text in a long WhatsApp conversation—you have to go through all the irrelevant messages first"
                  }
},
  {
    id: 205,
    chapter: "Chapter 2: Graphs",
    tier: "Expert",
    title: "Graph Basics",
    sticker: "🕸️",
    codeExample: "// Adjacency List\nconst graph = {\n  'Alice': ['Bob', 'Charlie'],\n  'Bob': ['Alice'],\n  'Charlie': ['Alice']\n};",
    gifKeyword: "road rage gif",
    miniQuizQuestion: {
      question: "What is the most common way to represent a graph in JavaScript?",
      options: ["A Binary Tree", "An Adjacency List (Object/Map)", "A 1D Array", "A String"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Adding an edge (undirected).", code: "function addEdge(g, u, v) {\n  g[u].push(v);\n  g[v].push(u);\n}" }
    ],
      biteSized: {
                    meaning: "A Graph models entities (vertices/nodes) and the connections between them (edges), which may be directed or undirected. Adjacency lists are the most common way to represent sparse graphs in code.",
                    funnyEgTamil: "Graphs are like traffic—you think you've found the shortest path, but then roadwork happens"
                  }
},
  {
    id: 206,
    chapter: "Chapter 2: Graphs",
    tier: "Expert",
    title: "Graph Traversal",
    sticker: "🧭",
    codeExample: "let visited = new Set();\nfunction dfsGraph(node) {\n  if (visited.has(node)) return;\n  visited.add(node);\n  console.log(node);\n  for (let neighbor of graph[node]) dfsGraph(neighbor);\n}",
    gifKeyword: "screaming internally",
    miniQuizQuestion: {
      question: "Why is a `visited` Set crucial when traversing a Graph?",
      options: ["To make it faster", "To prevent infinite loops from cycles", "To save memory", "Because JavaScript requires it"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "BFS on a Graph.", code: "let q = [startNode];\nvisited.add(startNode);\nwhile(q.length) {\n  let curr = q.shift();\n  // add unvisited neighbors to queue\n}" }
    ],
      biteSized: {
                    meaning: "Graph traversal visits every reachable vertex while tracking a `visited` set so cycles never cause infinite loops. Choosing DFS or BFS depends on whether you need path existence or shortest distance.",
                    funnyEgTamil: "Graph traversal is like trying to escape a traffic circle—you think you're making progress, but you're just ending up back where you started"
                  }
},
  {
    id: 207,
    chapter: "Chapter 3: Dynamic Programming",
    tier: "Expert",
    title: "Memoization (Top-Down)",
    sticker: "🧠",
    codeExample: "let memo = {};\nfunction fib(n) {\n  if (n <= 1) return n;\n  if (memo[n]) return memo[n]; // Oh yeah, I know this!\n  memo[n] = fib(n-1) + fib(n-2);\n  return memo[n];\n}",
    gifKeyword: "screaming internally",
    miniQuizQuestion: {
      question: "What is the primary purpose of memoization?",
      options: ["To write cleaner code", "To cache expensive function calls", "To reduce memory usage", "To sort arrays"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Fibonacci goes from O(2^n) to O(n) just by adding a cache object!", code: "// Without memo: runs forever for fib(50)\n// With memo: instant!" }
    ],
      biteSized: {
                    meaning: "Memoization caches the results of expensive recursive calls by their input arguments. Whenever the same subproblem appears again, the cached answer is returned in O(1) time.",
                    funnyEgTamil: "Memoization is like saving your WiFi password so you don't have to remember it every time, but your browser does"
                  }
},
  {
    id: 208,
    chapter: "Chapter 3: Dynamic Programming",
    tier: "Expert",
    title: "Tabulation (Bottom-Up)",
    sticker: "📊",
    codeExample: "function fib(n) {\n  let dp = [0, 1];\n  for(let i = 2; i <= n; i++) {\n    dp[i] = dp[i-1] + dp[i-2];\n  }\n  return dp[n];\n}",
    gifKeyword: "why is this happening",
    miniQuizQuestion: {
      question: "Which approach uses iteration (loops) instead of recursion?",
      options: ["Memoization", "Tabulation", "DFS", "Backtracking"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Building an array of results from the ground up.", code: "let dp = new Array(n+1).fill(0);\n// populate dp array" }
    ],
      biteSized: {
                    meaning: "Tabulation solves Dynamic Programming problems iteratively by filling a table from the smallest base cases up to the target. It avoids recursion stack overhead and makes space optimization easy.",
                    funnyEgTamil: "Tabulation is like making a grocery list, but with each item, you realize you need to buy something else first"
                  }
},
  {
    id: 209,
    chapter: "Chapter 4: Advanced Sorting",
    tier: "Expert",
    title: "Merge Sort",
    sticker: "🗂️",
    codeExample: "function merge(left, right) {\n  let res = [];\n  while(left.length && right.length) {\n    if(left[0] < right[0]) res.push(left.shift());\n    else res.push(right.shift());\n  }\n  return [...res, ...left, ...right];\n}",
    gifKeyword: "screaming internally",
    miniQuizQuestion: {
      question: "What is the Time Complexity of Merge Sort?",
      options: ["O(n^2)", "O(n)", "O(n log n)", "O(1)"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "The recursive split.", code: "function mergeSort(arr) {\n  if(arr.length <= 1) return arr;\n  let mid = Math.floor(arr.length/2);\n  return merge(mergeSort(arr.slice(0,mid)), mergeSort(arr.slice(mid)));\n}" }
    ],
      biteSized: {
                    meaning: "Merge Sort is a divide-and-conquer algorithm that splits an array in half, sorts each half recursively, and merges them in O(n log n) time. It guarantees O(n log n) worst-case performance.",
                    funnyEgTamil: "Merge sort is like sorting laundry, except instead of folding, you're just combining piles until it's all tidy"
                  }
},
    {"id":210,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Quick Sort","sticker":"🧠","codeExample":"console.log('Expert Level ' + 0);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":211,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Advanced Recursion","sticker":"🧠","codeExample":"console.log('Expert Level ' + 1);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":212,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"N-Queens Problem","sticker":"🧠","codeExample":"console.log('Expert Level ' + 2);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":213,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Heaps & Priority Queues","sticker":"🧠","codeExample":"console.log('Expert Level ' + 3);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":214,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Heap Sort","sticker":"🧠","codeExample":"console.log('Expert Level ' + 4);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":215,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Tries (Prefix Trees)","sticker":"🧠","codeExample":"console.log('Expert Level ' + 5);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":216,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"DP: 1D","sticker":"🧠","codeExample":"console.log('Expert Level ' + 6);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":217,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"DP: 2D","sticker":"🧠","codeExample":"console.log('Expert Level ' + 7);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":218,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"DP: LCS","sticker":"🧠","codeExample":"console.log('Expert Level ' + 8);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":219,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Graphs: Dijkstra","sticker":"🧠","codeExample":"console.log('Expert Level ' + 9);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":220,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Graphs: Topo Sort","sticker":"🧠","codeExample":"console.log('Expert Level ' + 10);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":221,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Disjoint Set","sticker":"🧠","codeExample":"console.log('Expert Level ' + 11);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":222,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Minimum Spanning Trees","sticker":"🧠","codeExample":"console.log('Expert Level ' + 12);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":223,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Advanced Sliding Window","sticker":"🧠","codeExample":"console.log('Expert Level ' + 13);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {"id":224,"chapter":"Chapter 10: Advanced Algorithms","tier":"Expert","title":"Advanced Bit Manipulation","sticker":"🧠","codeExample":"console.log('Expert Level ' + 14);","miniQuizQuestion":{"question":"Is this an expert topic?","options":["Yes","No","Maybe","I don't know"],"correctAnswerIndex":0},"examples":[{"explanation":"Example","code":"console.log('Run');"}],"verificationChecks":[{"type":"requires_syntax","pattern":"console","expectedMessage":"Just log it"}],"biteSized":{"meaning":"Advanced algorithm concept.","funnyEgTamil":"Sivaji padathula vara laptop hacker scenes maari puriyadha oru logic!"},"gifKeyword":"success meme"},
    {
      id: 409,
      chapter: "Chapter 10: Async & Modern JS",
      tier: "Expert",
      title: "Promises (.then & .catch)",
      sticker: "🤝",
      codeExample: "const p = Promise.resolve('Data ready!');\np.then(msg => console.log(msg));",
      expectedOutput: "Data ready!",
      gifKeyword: "handshake",
      miniQuizQuestion: {
        question: "What are the three possible states of a JavaScript Promise?",
        options: ["start, run, stop", "pending, fulfilled, rejected", "true, false, null", "open, closed, error"],
        correctAnswerIndex: 1
      },
      examples: [{ explanation: "Handle rejection with .catch", code: "Promise.reject('Oops').catch(err => console.log(err));" }],
      verificationChecks: [{ type: "requires_syntax", pattern: "Promise|\\.then\\(", expectedMessage: "Use Promise or .then()." }],
      biteSized: {
        meaning: "A Promise represents a future value that starts pending and settles as either fulfilled (.then) or rejected (.catch).",
        meaningGeneral: "Promises represent future async results with .then() and .catch().",
        funnyEgTamil: "Pizza order token maari: 'Pending' -> vandha 'Fulfilled (.then)', cancel aana 'Rejected (.catch)'!",
        funnyEgGeneral: "A Promise is a restaurant buzzer: either your food arrives (.then) or the kitchen burns down (.catch)."
      }
    },
    {
      id: 410,
      chapter: "Chapter 10: Async & Modern JS",
      tier: "Expert",
      title: "Async / Await & Error Handling",
      sticker: "⏳",
      codeExample: "async function getScore() {\n  return 99;\n}\ngetScore().then(s => console.log('Score:', s));",
      expectedOutput: "Score: 99",
      gifKeyword: "waiting",
      miniQuizQuestion: {
        question: "What does an `async` function always return?",
        options: ["undefined", "A Promise", "A number", "A callback"],
        correctAnswerIndex: 1
      },
      examples: [{ explanation: "await inside async with try/catch", code: "async function load() {\n  try { const x = await Promise.resolve('OK'); console.log(x); } catch (e) { console.log(e); }\n}\nload();" }],
      verificationChecks: [{ type: "requires_syntax", pattern: "\\basync\\b", expectedMessage: "Use an async function." }],
      biteSized: {
        meaning: "async/await lets you write asynchronous Promise code that reads top-to-bottom like synchronous code—always wrap `await` in try/catch for errors.",
        meaningGeneral: "Write clean, readable async code with async/await and try/catch.",
        funnyEgTamil: ".then().then().then() pyramid podradhukku badhila 'await' potta neat-ah wait panni edukkum!",
        funnyEgGeneral: "async/await turns ugly .then() chains into calm, readable steps."
      }
    },
    {
      id: 411,
      chapter: "Chapter 10: Async & Modern JS",
      tier: "Expert",
      title: "The Event Loop (Microtasks vs Macrotasks)",
      sticker: "🎡",
      codeExample: "console.log('1: sync');\nPromise.resolve().then(() => console.log('2: microtask'));\nconsole.log('3: sync');",
      expectedOutput: "1: sync\n3: sync\n2: microtask",
      gifKeyword: "ferris wheel",
      miniQuizQuestion: {
        question: "Which queue runs FIRST after the synchronous call stack empties?",
        options: ["setTimeout (Macrotask queue)", "Promise callbacks (Microtask queue)", "DOM events", "Random order"],
        correctAnswerIndex: 1
      },
      examples: [{ explanation: "Sync beats microtask beats setTimeout", code: "setTimeout(() => console.log('macro'), 0);\nPromise.resolve().then(() => console.log('micro'));\nconsole.log('sync');" }],
      verificationChecks: [{ type: "requires_syntax", pattern: "Promise|setTimeout", expectedMessage: "Compare sync code with Promise or setTimeout." }],
      biteSized: {
        meaning: "JavaScript runs synchronous code on the Call Stack first, then drains ALL Microtasks (Promises) before picking up the next Macrotask (setTimeout).",
        meaningGeneral: "Sync code runs first, then Promise microtasks, then setTimeout macrotasks.",
        funnyEgTamil: "VIP line (Promise microtask) eppovum normal line (setTimeout)-ku munnadi pogum!",
        funnyEgGeneral: "Promises cut in front of setTimeout in the Event Loop VIP line."
      }
    },
    {
      id: 412,
      chapter: "Chapter 10: Async & Modern JS",
      tier: "Expert",
      title: "Generators (function* & yield)",
      sticker: "⚡",
      codeExample: "function* ids() {\n  yield 1;\n  yield 2;\n}\nconst gen = ids();\nconsole.log(gen.next().value, gen.next().value);",
      expectedOutput: "1 2",
      gifKeyword: "pause play",
      miniQuizQuestion: {
        question: "Which keyword pauses a JavaScript generator function and emits a value?",
        options: ["pause", "yield", "await", "return"],
        correctAnswerIndex: 1
      },
      examples: [{ explanation: "Iterate generator with for...of", code: "function* abc() { yield 'A'; yield 'B'; }\nfor (const ch of abc()) console.log(ch);" }],
      verificationChecks: [{ type: "requires_syntax", pattern: "function\\*|\\byield\\b", expectedMessage: "Use function* and yield." }],
      biteSized: {
        meaning: "Generator functions (`function*`) can pause mid-execution at `yield` and resume later on `.next()`, producing values lazily on demand.",
        meaningGeneral: "Pause and resume functions lazily using `function*` and `yield`.",
        funnyEgTamil: "Web series pause panni next episode paakura maari `yield` pause panni value tharum!",
        funnyEgGeneral: "Generators are functions with a pause button."
      }
    }
];
