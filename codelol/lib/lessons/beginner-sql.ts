// agent-notes: { ctx: "Comprehensive Beginner SQL lessons adapted from sql.pdf covering basics, data types, tables, querying, filtering, sorting, and pagination", deps: ["./types"], state: "active", last: "antigravity@2026-12-10" }
import { Lesson } from './types';

export const sqlBeginnerLessons: Lesson[] = [
  {
    id: 1,
    language: "sql",
    chapter: "Chapter 1: SQL Basics & Getting Started",
    tier: "Beginner",
    title: "SQL SELECT Basics & Expressions",
    sticker: "🗄️",
    codeExample: "SELECT 'Hello SQL!' AS greeting, 2 + 2 AS quick_math;",
    expectedOutput: "greeting   | quick_math\n-----------+-----------\nHello SQL! | 4         ",
    gifKeyword: "database magic",
    miniQuizQuestion: {
      question: "Which SQL keyword is used to retrieve data or evaluate expressions?",
      options: ["GET", "FETCH", "SELECT", "PRINT"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Return text and math with column aliases using AS", code: "SELECT 'CodeLOL' AS platform, 10 * 5 AS score;" },
      { explanation: "Select multiple values in one row", code: "SELECT 1 AS id, 'Alice' AS name, 'Ready' AS status;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "SELECT", expectedMessage: "Use the SELECT keyword to return a result." }
    ],
    biteSized: {
      meaning: "SQL (Structured Query Language) is the universal language for talking to relational databases. Even without a table, SELECT can evaluate expressions, do math, and label columns with AS.",
      meaningGeneral: "SELECT fetches data or computes values, and AS gives the output column a clean name.",
      funnyEgTamil: "SQL-la SELECT illana hotel-la menu card illama order panra maari!",
      funnyEgGeneral: "SELECT is basically asking the database politely: 'Hey, show me this!'"
    }
  },
  {
    id: 2,
    language: "sql",
    chapter: "Chapter 1: SQL Basics & Getting Started",
    tier: "Beginner",
    title: "SQL Comments (-- and /* */)",
    sticker: "💬",
    codeExample: "-- Single-line comment explaining the query\n/* Multi-line comment\n   ignored by SQL engine */\nSELECT 'Comments keep queries readable!' AS tip;",
    expectedOutput: "tip                            \n-------------------------------\nComments keep queries readable!",
    gifKeyword: "sticky note",
    miniQuizQuestion: {
      question: "Which syntax creates a single-line comment in standard SQL?",
      options: ["// comment", "-- comment", "# comment", "<!-- comment -->"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Single-line SQL comment", code: "-- Calculate bonus\nSELECT 500 + 100 AS total;" },
      { explanation: "Multi-line block comment", code: "/* Temporary note\n   for teammates */\nSELECT 'Clean SQL' AS status;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "--|/\\*", expectedMessage: "Add a '--' or '/* ... */' comment to your SQL query." }
    ],
    biteSized: {
      meaning: "SQL ignores comments completely when executing queries. Use double hyphens (--) for single-line notes and /* ... */ for multi-line explanations.",
      meaningGeneral: "Use -- for one-line notes and /* ... */ for multi-line notes inside SQL.",
      funnyEgTamil: "Future-la neengale unga query paathu bayapadaama irukka comments romba mukkiyam!",
      funnyEgGeneral: "Future-you reading a 40-line JOIN at 2 AM will thank present-you for comments."
    }
  },
  {
    id: 3,
    language: "sql",
    chapter: "Chapter 1: SQL Basics & Getting Started",
    tier: "Beginner",
    title: "Clean Code & Order of Execution",
    sticker: "🧭",
    codeExample: "CREATE TABLE snacks (name TEXT, price INTEGER);\nINSERT INTO snacks VALUES ('Samosa', 20), ('Biryani', 180), ('Tea', 15);\n\nSELECT name, price\nFROM snacks\nWHERE price >= 20\nORDER BY price DESC;",
    expectedOutput: "name    | price\n--------+------\nBiryani | 180  \nSamosa  | 20   ",
    gifKeyword: "organized desk",
    miniQuizQuestion: {
      question: "Which clause does the SQL engine logically evaluate FIRST in a standard SELECT query?",
      options: ["SELECT", "ORDER BY", "FROM", "LIMIT"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Uppercasing SQL keywords and indenting clauses makes queries easy to scan", code: "SELECT 'Readable' AS style, 100 AS score;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "SELECT[\\s\\S]+FROM", expectedMessage: "Write a clean SELECT ... FROM query." }
    ],
    biteSized: {
      meaning: "You write SELECT first, but the database actually executes FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT! Writing SQL keywords in UPPERCASE and indenting each clause keeps queries crystal clear.",
      meaningGeneral: "SQL reads FROM before SELECT, which is why WHERE cannot use aliases created in SELECT.",
      funnyEgTamil: "Neenga SELECT first ezhudhinaalum, database FROM-la irundhu dhaan velai start pannum!",
      funnyEgGeneral: "SQL reads your query backwards like a detective: FROM first, SELECT almost last!"
    }
  },
  {
    id: 4,
    language: "sql",
    chapter: "Chapter 2: Creating Tables & Data Types",
    tier: "Beginner",
    title: "SQL Data Types (INTEGER, TEXT, REAL)",
    sticker: "🧬",
    codeExample: "CREATE TABLE gadgets (\n  id INTEGER,\n  name TEXT,\n  price REAL,\n  raw_tag BLOB\n);\nINSERT INTO gadgets VALUES (1, 'Mechanical Keyboard', 79.99, X'4B42');\nSELECT id, name, price, typeof(price) AS price_type FROM gadgets;",
    expectedOutput: "id | name                | price | price_type\n---+---------------------+-------+-----------\n1  | Mechanical Keyboard | 79.99 | real      ",
    gifKeyword: "sorting boxes",
    miniQuizQuestion: {
      question: "Which data type stores decimal (floating-point) numbers in SQLite?",
      options: ["INTEGER", "TEXT", "REAL", "BOOLEAN_STR"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Check column storage types dynamically with typeof()", code: "SELECT typeof(42) AS int_t, typeof(3.14) AS real_t, typeof('hi') AS text_t;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "CREATE\\s+TABLE", expectedMessage: "Define a table with typed columns using CREATE TABLE." }
    ],
    biteSized: {
      meaning: "Every column in a database table has a data type: INTEGER for whole numbers, TEXT (or VARCHAR) for strings, REAL (or DECIMAL/FLOAT) for decimals, and BLOB for raw binary data.",
      meaningGeneral: "Choose INTEGER for counts, TEXT for names, and REAL/DECIMAL for prices or measurements.",
      funnyEgTamil: "Sambar-ku cup, idli-ku plate maari, ovvoru data-kum sariyaana type podanum!",
      funnyEgGeneral: "Storing prices as TEXT instead of numbers is how you end up sorting '100' before '20'."
    }
  },
  {
    id: 5,
    language: "sql",
    chapter: "Chapter 2: Creating Tables & Data Types",
    tier: "Beginner",
    title: "CREATE TABLE & Primary Keys",
    sticker: "🏗️",
    codeExample: "CREATE TABLE users (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  username TEXT NOT NULL UNIQUE,\n  xp INTEGER DEFAULT 0\n);\nINSERT INTO users (username) VALUES ('arjun'), ('meera');\nSELECT id, username, xp FROM users;",
    expectedOutput: "id | username | xp\n---+----------+---\n1  | arjun    | 0 \n2  | meera    | 0 ",
    gifKeyword: "blueprint building",
    miniQuizQuestion: {
      question: "What does a PRIMARY KEY constraint guarantee on a table column?",
      options: ["Values can be duplicated", "Every row has a unique, non-null identifier", "Values are sorted alphabetically", "The column is hidden"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Create a table with NOT NULL and DEFAULT constraints", code: "CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER DEFAULT 0);\nINSERT INTO tasks (id, title) VALUES (1, 'Learn SQL');\nSELECT * FROM tasks;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "PRIMARY\\s+KEY", expectedMessage: "Include a PRIMARY KEY in your CREATE TABLE statement." }
    ],
    biteSized: {
      meaning: "CREATE TABLE defines a table's blueprint. Adding PRIMARY KEY ensures every row has a unique ID, NOT NULL forbids empty values, UNIQUE prevents duplicates, and DEFAULT supplies a fallback value.",
      meaningGeneral: "PRIMARY KEY gives every row a unique ID badge, while NOT NULL and DEFAULT protect data quality.",
      funnyEgTamil: "PRIMARY KEY na college roll number maari — oru student-ku oru unique number dhaan!",
      funnyEgGeneral: "PRIMARY KEY is the VIP wristband—no two rows can share the exact same ID."
    }
  },
  {
    id: 6,
    language: "sql",
    chapter: "Chapter 2: Creating Tables & Data Types",
    tier: "Beginner",
    title: "INSERT INTO: Adding Rows",
    sticker: "➕",
    codeExample: "CREATE TABLE heroes (id INTEGER PRIMARY KEY, name TEXT, power TEXT);\nINSERT INTO heroes (name, power) VALUES ('Bugsy', 'Debugging'), ('Pixel', 'CSS Grid');\nSELECT id, name, power FROM heroes;",
    expectedOutput: "id | name  | power    \n---+-------+----------\n1  | Bugsy | Debugging\n2  | Pixel | CSS Grid ",
    gifKeyword: "adding items",
    miniQuizQuestion: {
      question: "Which statement inserts new records into a SQL table?",
      options: ["ADD INTO", "INSERT INTO", "PUSH ROW", "CREATE ROW"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Insert multiple rows in a single INSERT statement", code: "CREATE TABLE scores (player TEXT, pts INTEGER);\nINSERT INTO scores (player, pts) VALUES ('Kiran', 90), ('Divya', 95);\nSELECT * FROM scores;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "INSERT\\s+INTO", expectedMessage: "Use INSERT INTO ... VALUES to add rows." }
    ],
    biteSized: {
      meaning: "INSERT INTO adds new rows to a table. Always list the column names explicitly before VALUES so your query won't break if the table schema changes later.",
      meaningGeneral: "Use INSERT INTO table (col1, col2) VALUES (val1, val2) to safely insert one or many rows.",
      funnyEgTamil: "Empty table-la data illana fridge-la thanni mattum irukura maari! INSERT pottu fill pannunga.",
      funnyEgGeneral: "Always name your columns in INSERT—positional inserts are a ticking time bomb!"
    }
  },
  {
    id: 7,
    language: "sql",
    chapter: "Chapter 3: Querying & Filtering Data",
    tier: "Beginner",
    title: "SELECT Columns & DISTINCT",
    sticker: "🔍",
    codeExample: "CREATE TABLE orders (id INTEGER, city TEXT);\nINSERT INTO orders VALUES (1, 'Chennai'), (2, 'Bengaluru'), (3, 'Chennai'), (4, 'Madurai');\n\nSELECT DISTINCT city FROM orders ORDER BY city;",
    expectedOutput: "city     \n---------\nBengaluru\nChennai  \nMadurai  ",
    gifKeyword: "unique filter",
    miniQuizQuestion: {
      question: "Which keyword removes duplicate values from a SELECT result?",
      options: ["UNIQUE_ONLY", "DISTINCT", "NO_DUPES", "SINGLE"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Select specific columns instead of SELECT *", code: "CREATE TABLE devs (id INTEGER, name TEXT, role TEXT);\nINSERT INTO devs VALUES (1, 'Sam', 'Backend');\nSELECT name, role FROM devs;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "DISTINCT", expectedMessage: "Use SELECT DISTINCT to return unique values." }
    ],
    biteSized: {
      meaning: "Picking specific columns (SELECT col1, col2) is faster and cleaner than SELECT * in production. Adding DISTINCT removes duplicate rows from the output.",
      meaningGeneral: "Select only the columns you need, and use DISTINCT to eliminate duplicate results.",
      funnyEgTamil: "Same city name 100 thadava vandha bore adikkum — DISTINCT potta unique-ah oru thadava kaatum!",
      funnyEgGeneral: "SELECT DISTINCT is the club bouncer that only lets each unique value in once."
    }
  },
  {
    id: 8,
    language: "sql",
    chapter: "Chapter 3: Querying & Filtering Data",
    tier: "Beginner",
    title: "Filtering Rows with WHERE",
    sticker: "🎯",
    codeExample: "CREATE TABLE products (name TEXT, price INTEGER);\nINSERT INTO products VALUES ('Pen', 10), ('Notebook', 60), ('Backpack', 900);\n\nSELECT name, price FROM products WHERE price > 50;",
    expectedOutput: "name     | price\n---------+------\nNotebook | 60   \nBackpack | 900  ",
    gifKeyword: "target filter",
    miniQuizQuestion: {
      question: "Which clause filters rows before they are returned by SELECT?",
      options: ["FILTER", "WHEN", "WHERE", "IF"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Filter text values with single quotes", code: "CREATE TABLE pets (name TEXT, kind TEXT);\nINSERT INTO pets VALUES ('Milo', 'Cat'), ('Rex', 'Dog');\nSELECT name FROM pets WHERE kind = 'Dog';" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "WHERE", expectedMessage: "Add a WHERE clause to filter matching rows." }
    ],
    biteSized: {
      meaning: "The WHERE clause filters rows using conditions like =, != (or <>), >, <, >=, and <=. Always wrap text literals in single quotes ('like this').",
      meaningGeneral: "WHERE keeps only the rows that match your condition.",
      funnyEgTamil: "Full class attendance list vendam, 90% mela mark eduthavanga mattum podhum na WHERE use pannunga!",
      funnyEgGeneral: "Without WHERE, SQL dumps the entire warehouse on your desk."
    }
  },
  {
    id: 9,
    language: "sql",
    chapter: "Chapter 3: Querying & Filtering Data",
    tier: "Beginner",
    title: "AND, OR & NOT Operators",
    sticker: "🔗",
    codeExample: "CREATE TABLE jobs (title TEXT, remote INTEGER, salary INTEGER);\nINSERT INTO jobs VALUES ('Intern', 1, 20000), ('Backend Dev', 1, 90000), ('Designer', 0, 75000);\n\nSELECT title, salary FROM jobs\nWHERE remote = 1 AND (salary >= 80000 OR title = 'Intern');",
    expectedOutput: "title       | salary\n------------+-------\nIntern      | 20000 \nBackend Dev | 90000 ",
    gifKeyword: "logic gates",
    miniQuizQuestion: {
      question: "Why should you use parentheses () when combining AND and OR in WHERE?",
      options: ["SQL requires parentheses for all numbers", "AND has higher precedence than OR, so parentheses prevent logic bugs", "Parentheses make the font bold", "OR cannot run without them"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Exclude rows using NOT", code: "CREATE TABLE items (name TEXT, stock INTEGER);\nINSERT INTO items VALUES ('Tea', 5), ('Coffee', 0);\nSELECT name FROM items WHERE NOT stock = 0;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "\\bAND\\b|\\bOR\\b", expectedMessage: "Combine conditions using AND or OR." }
    ],
    biteSized: {
      meaning: "Combine multiple filters using AND (all must be true), OR (at least one true), and NOT (flips true/false). Because AND binds tighter than OR, always wrap OR conditions in parentheses.",
      meaningGeneral: "AND requires both conditions; OR requires either; parentheses keep mixed logic bug-free.",
      funnyEgTamil: "Parentheses podama AND-um OR-um mix panna, biryani order panna thayir sadham vandhurum!",
      funnyEgGeneral: "Mixing AND and OR without parentheses is like driving without turn signals—someone will get hurt."
    }
  },
  {
    id: 10,
    language: "sql",
    chapter: "Chapter 3: Querying & Filtering Data",
    tier: "Beginner",
    title: "IN and BETWEEN Operators",
    sticker: "📏",
    codeExample: "CREATE TABLE students (name TEXT, grade TEXT, marks INTEGER);\nINSERT INTO students VALUES ('Anu', 'A', 92), ('Bala', 'B', 78), ('Chitra', 'C', 64), ('Dev', 'A', 88);\n\nSELECT name, grade, marks FROM students\nWHERE grade IN ('A', 'B') AND marks BETWEEN 80 AND 95;",
    expectedOutput: "name | grade | marks\n-----+-------+------\nAnu  | A     | 92   \nDev  | A     | 88   ",
    gifKeyword: "range slider",
    miniQuizQuestion: {
      question: "Does BETWEEN 10 AND 20 include 10 and 20?",
      options: ["No, neither endpoint", "Only 10", "Yes, BETWEEN is inclusive of both endpoints", "Only 20"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Use NOT IN to exclude a list of values", code: "SELECT 5 IN (1, 3, 5) AS is_present, 15 BETWEEN 10 AND 20 AS in_range;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "\\bIN\\b|\\bBETWEEN\\b", expectedMessage: "Use IN or BETWEEN in your WHERE clause." }
    ],
    biteSized: {
      meaning: "IN (a, b, c) is a clean shorthand for multiple OR checks. BETWEEN low AND high checks an inclusive range (both low and high are included).",
      meaningGeneral: "IN matches any item in a list; BETWEEN checks an inclusive range from start to end.",
      funnyEgTamil: "10 OR conditions ezhudhi kai valikuradhukku badhila IN(...) potta super clean!",
      funnyEgGeneral: "BETWEEN is inclusive—just like 'ages 18 to 25' includes both 18 and 25."
    }
  },
  {
    id: 11,
    language: "sql",
    chapter: "Chapter 3: Querying & Filtering Data",
    tier: "Beginner",
    title: "Pattern Matching with LIKE",
    sticker: "🔎",
    codeExample: "CREATE TABLE emails (addr TEXT);\nINSERT INTO emails VALUES ('rahul@gmail.com'), ('sara@codelol.dev'), ('admin@codelol.dev');\n\nSELECT addr FROM emails WHERE addr LIKE '%@codelol.dev';",
    expectedOutput: "addr             \n-----------------\nsara@codelol.dev \nadmin@codelol.dev",
    gifKeyword: "magnifying glass",
    miniQuizQuestion: {
      question: "Which LIKE wildcard matches zero or more characters?",
      options: ["*", "?", "%", "$"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Use _ to match exactly one character", code: "CREATE TABLE codes (code TEXT);\nINSERT INTO codes VALUES ('A1'), ('A2'), ('B10');\nSELECT code FROM codes WHERE code LIKE 'A_';" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "\\bLIKE\\b", expectedMessage: "Use the LIKE operator with % or _ wildcards." }
    ],
    biteSized: {
      meaning: "LIKE searches text patterns using wildcards: % matches any sequence of characters (even zero), while _ (underscore) matches exactly one single character.",
      meaningGeneral: "Use % for any number of characters and _ for a single character inside LIKE.",
      funnyEgTamil: "Full name theriyala, 'Sa...' la start aagum nu therinja LIKE 'Sa%' pottu pudichidalam!",
      funnyEgGeneral: "LIKE '%coffee%' finds every row that has coffee anywhere in it—a true programmer search."
    }
  },
  {
    id: 12,
    language: "sql",
    chapter: "Chapter 3: Querying & Filtering Data",
    tier: "Beginner",
    title: "NULL, IS NULL & COALESCE",
    sticker: "🕳️",
    codeExample: "CREATE TABLE profiles (name TEXT, bio TEXT);\nINSERT INTO profiles VALUES ('Vikram', 'Loves SQL'), ('Nila', NULL);\n\nSELECT name, COALESCE(bio, 'No bio yet') AS display_bio\nFROM profiles\nWHERE bio IS NULL OR bio IS NOT NULL;",
    expectedOutput: "name   | display_bio\n-------+------------\nVikram | Loves SQL  \nNila   | No bio yet ",
    gifKeyword: "empty box",
    miniQuizQuestion: {
      question: "How do you properly check for a NULL value in a WHERE clause?",
      options: ["col = NULL", "col == NULL", "col IS NULL", "col EQUALS NULL"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Filter only missing values with IS NULL", code: "CREATE TABLE leads (name TEXT, phone TEXT);\nINSERT INTO leads VALUES ('Asha', NULL), ('Karthik', '98765');\nSELECT name FROM leads WHERE phone IS NULL;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "IS\\s+(NOT\\s+)?NULL|COALESCE", expectedMessage: "Use IS NULL, IS NOT NULL, or COALESCE." }
    ],
    biteSized: {
      meaning: "NULL means 'unknown or missing'—it is NOT zero and NOT an empty string. Because NULL = NULL evaluates to unknown, always use IS NULL or IS NOT NULL, and use COALESCE(col, fallback) to replace NULLs.",
      meaningGeneral: "Never write = NULL! Use IS NULL to test for missing data and COALESCE to supply defaults.",
      funnyEgTamil: "NULL na zero illa, 'theriyadhu' nu artham! So '= NULL' ketta database-um kuzhambidum.",
      funnyEgGeneral: "Comparing NULL = NULL in SQL is like asking if two mystery boxes have the same invisible item."
    }
  },
  {
    id: 13,
    language: "sql",
    chapter: "Chapter 4: Sorting & Pagination",
    tier: "Beginner",
    title: "Sorting Results with ORDER BY",
    sticker: "📶",
    codeExample: "CREATE TABLE leaderboard (player TEXT, score INTEGER);\nINSERT INTO leaderboard VALUES ('Zoya', 120), ('Aman', 250), ('Kabir', 250);\n\nSELECT player, score FROM leaderboard\nORDER BY score DESC, player ASC;",
    expectedOutput: "player | score\n-------+------\nAman   | 250  \nKabir  | 250  \nZoya   | 120  ",
    gifKeyword: "sorting cards",
    miniQuizQuestion: {
      question: "What is the default sort direction of ORDER BY if you omit ASC or DESC?",
      options: ["DESC (descending)", "ASC (ascending)", "Random order", "Insertion order"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Sort numbers from highest to lowest", code: "CREATE TABLE nums (n INTEGER);\nINSERT INTO nums VALUES (3), (10), (1);\nSELECT n FROM nums ORDER BY n DESC;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "ORDER\\s+BY", expectedMessage: "Use ORDER BY to sort your query results." }
    ],
    biteSized: {
      meaning: "ORDER BY sorts rows by one or more columns. Use ASC for smallest-to-largest (default) and DESC for largest-to-smallest. Multiple columns act as tie-breakers.",
      meaningGeneral: "ORDER BY col DESC sorts high-to-low, and adding a second column breaks ties.",
      funnyEgTamil: "Leaderboard-la highest score mela varanum na ORDER BY score DESC podunga!",
      funnyEgGeneral: "Without ORDER BY, a database returns rows in whatever mood it woke up in."
    }
  },
  {
    id: 14,
    language: "sql",
    chapter: "Chapter 4: Sorting & Pagination",
    tier: "Beginner",
    title: "Pagination with LIMIT & OFFSET",
    sticker: "📄",
    codeExample: "CREATE TABLE feed (id INTEGER, post TEXT);\nINSERT INTO feed VALUES (1, 'Post 1'), (2, 'Post 2'), (3, 'Post 3'), (4, 'Post 4');\n\n-- Page 2 (2 items per page)\nSELECT id, post FROM feed ORDER BY id ASC LIMIT 2 OFFSET 2;",
    expectedOutput: "id | post  \n---+-------\n3  | Post 3\n4  | Post 4",
    gifKeyword: "page flip",
    miniQuizQuestion: {
      question: "What does LIMIT 5 OFFSET 10 do?",
      options: ["Returns 10 rows starting at row 5", "Skips the first 10 rows and returns the next 5 rows", "Deletes 5 rows", "Returns rows 5 through 10 inclusive"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Get top 2 highest scores", code: "CREATE TABLE players (name TEXT, pts INTEGER);\nINSERT INTO players VALUES ('A', 50), ('B', 90), ('C', 70);\nSELECT name, pts FROM players ORDER BY pts DESC LIMIT 2;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "LIMIT", expectedMessage: "Use LIMIT (and optionally OFFSET) to paginate results." }
    ],
    biteSized: {
      meaning: "LIMIT caps how many rows are returned, and OFFSET skips a number of rows first. Always pair LIMIT/OFFSET with ORDER BY so pages stay consistent.",
      meaningGeneral: "LIMIT controls page size; OFFSET skips earlier rows for pagination.",
      funnyEgTamil: "Instagram feed-la ore time-la 10,000 post load panna phone hang aagum — adhaan LIMIT & OFFSET!",
      funnyEgGeneral: "LIMIT is how apps show 'Page 2 of 500' instead of melting your browser."
    }
  }
];
