// agent-notes: { ctx: "Comprehensive Expert SQL lessons adapted from sql.pdf covering set operations, subqueries, CTEs, recursive CTEs, window functions, views, indexes, transactions, and triggers", deps: ["./types"], state: "active", last: "antigravity@2026-12-10" }
import { Lesson } from './types';

export const sqlExpertLessons: Lesson[] = [
  {
    id: 30,
    language: "sql",
    chapter: "Chapter 9: Set Operations & Subqueries",
    tier: "Expert",
    title: "UNION & UNION ALL",
    sticker: "➕",
    codeExample: "CREATE TABLE web_users (email TEXT);\nCREATE TABLE app_users (email TEXT);\nINSERT INTO web_users VALUES ('a@lol.dev'), ('b@lol.dev');\nINSERT INTO app_users VALUES ('b@lol.dev'), ('c@lol.dev');\n\nSELECT email FROM web_users\nUNION\nSELECT email FROM app_users;",
    expectedOutput: "email    \n---------\na@lol.dev\nb@lol.dev\nc@lol.dev",
    gifKeyword: "merging lanes",
    miniQuizQuestion: {
      question: "Why is UNION ALL faster than UNION when you don't need deduplication?",
      options: ["UNION ALL skips sorting/checking for duplicate rows", "UNION ALL drops columns", "UNION only works on numbers", "UNION ALL runs on GPU"],
      correctAnswerIndex: 0
    },
    examples: [
      { explanation: "Keep duplicates with UNION ALL", code: "SELECT 1 AS n UNION ALL SELECT 1 AS n;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "\\bUNION\\b", expectedMessage: "Use UNION or UNION ALL to stack query results." }
    ],
    biteSized: {
      meaning: "UNION stacks the rows of two SELECT queries with matching column counts and removes duplicates. UNION ALL keeps all rows (including duplicates) and is faster because it skips the deduplication pass.",
      meaningGeneral: "UNION combines result sets and removes duplicates; UNION ALL keeps everything fast.",
      funnyEgTamil: "Rendu list-ah onna serkka UNION; duplicate irundhaalum paravala speed mukkiyam na UNION ALL!",
      funnyEgGeneral: "If you already know the two tables can't overlap, UNION ALL saves the database from pointless sorting."
    }
  },
  {
    id: 31,
    language: "sql",
    chapter: "Chapter 9: Set Operations & Subqueries",
    tier: "Expert",
    title: "EXCEPT & INTERSECT",
    sticker: "➖",
    codeExample: "CREATE TABLE enrolled (name TEXT);\nCREATE TABLE submitted (name TEXT);\nINSERT INTO enrolled VALUES ('Ananya'), ('Vikram'), ('Kiran');\nINSERT INTO submitted VALUES ('Ananya'), ('Kiran');\n\nSELECT name FROM enrolled\nEXCEPT\nSELECT name FROM submitted;",
    expectedOutput: "name  \n------\nVikram",
    gifKeyword: "set difference",
    miniQuizQuestion: {
      question: "What does Query A EXCEPT Query B return?",
      options: ["Rows in both A and B", "Rows in A that do NOT appear in B", "Rows in B only", "All rows combined"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Find common rows with INTERSECT", code: "SELECT 'SQL' AS skill UNION SELECT 'Python' INTERSECT SELECT 'SQL';" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "\\bEXCEPT\\b|\\bINTERSECT\\b", expectedMessage: "Use EXCEPT or INTERSECT between two SELECT queries." }
    ],
    biteSized: {
      meaning: "EXCEPT returns rows from the first query that are missing from the second query. INTERSECT returns only the rows present in both queries.",
      meaningGeneral: "EXCEPT finds 'in A but not in B'; INTERSECT finds 'in both A and B'.",
      funnyEgTamil: "Assignment submit pannadhavanga yaaru nu kandupidikka EXCEPT podunga — instant list!",
      funnyEgGeneral: "EXCEPT is the cleanest way to answer 'what's missing from list B?'"
    }
  },
  {
    id: 32,
    language: "sql",
    chapter: "Chapter 9: Set Operations & Subqueries",
    tier: "Expert",
    title: "Subqueries in WHERE & FROM",
    sticker: "🪆",
    codeExample: "CREATE TABLE salaries (name TEXT, pay INTEGER);\nINSERT INTO salaries VALUES ('Ira', 60000), ('Kabir', 95000), ('Meera', 85000);\n\nSELECT name, pay FROM salaries\nWHERE pay > (SELECT AVG(pay) FROM salaries);",
    expectedOutput: "name  | pay  \n------+------\nKabir | 95000\nMeera | 85000",
    gifKeyword: "nesting dolls",
    miniQuizQuestion: {
      question: "What is a subquery (nested query)?",
      options: ["A backup database", "A SELECT query nested inside another SQL statement", "A deleted table", "A comment block"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Use a subquery in FROM (derived table)", code: "SELECT top_pay FROM (SELECT MAX(pay) AS top_pay FROM (SELECT 50 AS pay UNION ALL SELECT 90 AS pay));" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "\\(\\s*SELECT", expectedMessage: "Nest a (SELECT ...) subquery inside your query." }
    ],
    biteSized: {
      meaning: "A subquery is a query inside parentheses (SELECT ...) nested inside WHERE, FROM, or SELECT. Scalar subqueries return a single value (like AVG), while table subqueries act like temporary tables.",
      meaningGeneral: "Subqueries let one query's output feed directly into another query's condition or FROM clause.",
      funnyEgTamil: "Oru query-kulla inoru query vekkuradhu Inception padam maari — dream inside a dream!",
      funnyEgGeneral: "A subquery is a query-within-a-query—like Russian nesting dolls, but for data."
    }
  },
  {
    id: 33,
    language: "sql",
    chapter: "Chapter 9: Set Operations & Subqueries",
    tier: "Expert",
    title: "EXISTS & NOT EXISTS",
    sticker: "✅",
    codeExample: "CREATE TABLE users (id INTEGER, name TEXT);\nCREATE TABLE orders (id INTEGER, user_id INTEGER);\nINSERT INTO users VALUES (1, 'Asha'), (2, 'Bala');\nINSERT INTO orders VALUES (10, 1);\n\nSELECT u.name FROM users u\nWHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);",
    expectedOutput: "name\n----\nAsha",
    gifKeyword: "check mark",
    miniQuizQuestion: {
      question: "Why is EXISTS often faster than IN for large subqueries?",
      options: ["EXISTS stops scanning as soon as it finds the first matching row", "EXISTS ignores indexes", "EXISTS deletes non-matching rows", "IN only works on strings"],
      correctAnswerIndex: 0
    },
    examples: [
      { explanation: "Find users with zero orders using NOT EXISTS", code: "CREATE TABLE u (id INTEGER, name TEXT);\nCREATE TABLE o (uid INTEGER);\nINSERT INTO u VALUES (1, 'Asha'), (2, 'Bala');\nINSERT INTO o VALUES (1);\nSELECT u.name FROM u WHERE NOT EXISTS (SELECT 1 FROM o WHERE o.uid = u.id);" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "EXISTS", expectedMessage: "Use EXISTS or NOT EXISTS with a correlated subquery." }
    ],
    biteSized: {
      meaning: "EXISTS returns true as soon as the inner subquery finds at least one matching row—it short-circuits immediately instead of scanning everything. NOT EXISTS is also safer than NOT IN when NULLs might exist.",
      meaningGeneral: "EXISTS short-circuits on the first match, and NOT EXISTS safely handles NULLs.",
      funnyEgTamil: "NOT IN-la oru NULL irundhaale full result kaali aagum — adhanaala smart devs NOT EXISTS use pannuvaanga!",
      funnyEgGeneral: "NOT EXISTS never gets tricked by a sneaky NULL value the way NOT IN does."
    }
  },
  {
    id: 34,
    language: "sql",
    chapter: "Chapter 10: CTEs & Window Functions",
    tier: "Expert",
    title: "Common Table Expressions (WITH CTEs)",
    sticker: "🧩",
    codeExample: "CREATE TABLE txns (user_id INTEGER, amt INTEGER);\nINSERT INTO txns VALUES (1, 300), (1, 400), (2, 100);\n\nWITH user_totals AS (\n  SELECT user_id, SUM(amt) AS total_amt\n  FROM txns\n  GROUP BY user_id\n)\nSELECT user_id, total_amt FROM user_totals WHERE total_amt >= 500;",
    expectedOutput: "user_id | total_amt\n--------+----------\n1       | 700      ",
    gifKeyword: "puzzle pieces",
    miniQuizQuestion: {
      question: "Which keyword starts a Common Table Expression (CTE)?",
      options: ["TEMP", "WITH", "DEFINE", "LET"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Chain multiple CTEs separated by commas", code: "WITH a AS (SELECT 10 AS x), b AS (SELECT x * 2 AS y FROM a)\nSELECT y FROM b;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "\\bWITH\\b[\\s\\S]+\\bAS\\s*\\(", expectedMessage: "Define a CTE using WITH name AS (...)." }
    ],
    biteSized: {
      meaning: "A Common Table Expression (CTE) created with WITH gives a temporary name to a subquery for the duration of one statement. CTEs replace messy nested subqueries with clean, top-to-bottom readable steps.",
      meaningGeneral: "WITH cte_name AS (...) turns complex nested queries into clean, readable building blocks.",
      funnyEgTamil: "Subquery-kulla subquery pottu noodle maari aakuradhukku badhila WITH CTE potta super neat!",
      funnyEgGeneral: "CTEs are like assigning variables in SQL—your teammates can actually read your query."
    }
  },
  {
    id: 35,
    language: "sql",
    chapter: "Chapter 10: CTEs & Window Functions",
    tier: "Expert",
    title: "Recursive CTEs (WITH RECURSIVE)",
    sticker: "🌳",
    codeExample: "WITH RECURSIVE nums(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM nums WHERE n < 5\n)\nSELECT n FROM nums;",
    expectedOutput: "n\n-\n1\n2\n3\n4\n5",
    gifKeyword: "tree branches",
    miniQuizQuestion: {
      question: "What are the two mandatory parts of a Recursive CTE?",
      options: ["INSERT and DELETE", "An anchor (base) member and a recursive member joined by UNION ALL", "Two GROUP BY clauses", "A trigger and a view"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Walk an org chart or category hierarchy recursively", code: "WITH RECURSIVE cnt(x) AS (SELECT 10 UNION ALL SELECT x + 10 FROM cnt WHERE x < 30)\nSELECT x FROM cnt;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "WITH\\s+RECURSIVE", expectedMessage: "Use WITH RECURSIVE with an anchor query and UNION ALL." }
    ],
    biteSized: {
      meaning: "WITH RECURSIVE lets a CTE reference itself to generate sequences, date calendars, or traverse parent-child trees (like org charts or nested folders). Always include a WHERE stop condition so it terminates!",
      meaningGeneral: "Recursive CTEs walk trees and generate sequences using a base query + UNION ALL + self-reference.",
      funnyEgTamil: "Recursion-la base condition marandha infinite loop aagidum — SQL-layum adhey rule dhaan!",
      funnyEgGeneral: "A Recursive CTE without a WHERE stop condition is just an infinite loop wearing a database suit."
    }
  },
  {
    id: 36,
    language: "sql",
    chapter: "Chapter 10: CTEs & Window Functions",
    tier: "Expert",
    title: "Window Functions: ROW_NUMBER, RANK, DENSE_RANK",
    sticker: "🏆",
    codeExample: "CREATE TABLE scores (player TEXT, dept TEXT, pts INTEGER);\nINSERT INTO scores VALUES ('A', 'Red', 100), ('B', 'Red', 100), ('C', 'Red', 80);\n\nSELECT player, pts,\n  ROW_NUMBER() OVER (ORDER BY pts DESC) AS row_num,\n  RANK() OVER (ORDER BY pts DESC) AS rnk,\n  DENSE_RANK() OVER (ORDER BY pts DESC) AS dense_rnk\nFROM scores;",
    expectedOutput: "player | pts | row_num | rnk | dense_rnk\n-------+-----+---------+-----+----------\nA      | 100 | 1       | 1   | 1        \nB      | 100 | 2       | 1   | 1        \nC      | 80  | 3       | 3   | 2        ",
    gifKeyword: "podium trophy",
    miniQuizQuestion: {
      question: "If two players tie for 1st place (pts = 100), what rank does DENSE_RANK() give the next player?",
      options: ["3", "2", "1", "NULL"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Partition ranking per department using PARTITION BY", code: "CREATE TABLE s (dept TEXT, name TEXT, pts INTEGER);\nINSERT INTO s VALUES ('Eng', 'A', 90), ('Eng', 'B', 70), ('HR', 'C', 85);\nSELECT dept, name, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY pts DESC) AS dept_rank FROM s;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "OVER\\s*\\(", expectedMessage: "Use OVER (...) to define a window function." }
    ],
    biteSized: {
      meaning: "Unlike GROUP BY, Window Functions (OVER) compute rankings or totals WITHOUT collapsing rows! On ties (100, 100, 80): ROW_NUMBER gives 1,2,3; RANK gives 1,1,3 (skips 2); DENSE_RANK gives 1,1,2 (no gaps).",
      meaningGeneral: "OVER() computes row-by-row rankings without squishing your rows into groups.",
      funnyEgTamil: "Rendu per first rank edutha next person-ku 2nd rank tharadhu DENSE_RANK, 3rd rank tharadhu RANK!",
      funnyEgGeneral: "Window functions let you see both the individual tree AND the whole forest in the same row."
    }
  },
  {
    id: 37,
    language: "sql",
    chapter: "Chapter 10: CTEs & Window Functions",
    tier: "Expert",
    title: "Analytic Functions: LAG() & LEAD()",
    sticker: "⏮️",
    codeExample: "CREATE TABLE daily_rev (day INTEGER, rev INTEGER);\nINSERT INTO daily_rev VALUES (1, 100), (2, 150), (3, 130);\n\nSELECT day, rev,\n  LAG(rev, 1, 0) OVER (ORDER BY day) AS prev_rev,\n  rev - LAG(rev, 1, 0) OVER (ORDER BY day) AS daily_diff\nFROM daily_rev;",
    expectedOutput: "day | rev | prev_rev | daily_diff\n----+-----+----------+-----------\n1   | 100 | 0        | 100       \n2   | 150 | 100      | 50        \n3   | 130 | 150      | -20       ",
    gifKeyword: "time travel",
    miniQuizQuestion: {
      question: "What does LEAD(col, 1) OVER (ORDER BY id) return?",
      options: ["The previous row's value", "The next row's value", "The column maximum", "The first row only"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Compare current row with the next row using LEAD()", code: "CREATE TABLE steps (s INTEGER); INSERT INTO steps VALUES (10), (25);\nSELECT s, LEAD(s) OVER (ORDER BY s) AS next_s FROM steps;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "(LAG|LEAD)\\s*\\(", expectedMessage: "Use LAG() or LEAD() with OVER (ORDER BY ...)." }
    ],
    biteSized: {
      meaning: "LAG() peeks backward at a previous row's value, and LEAD() peeks forward at a following row's value—without needing a messy self-join! Great for day-over-day growth and streak calculations.",
      meaningGeneral: "LAG() reads the previous row; LEAD() reads the next row—perfect for comparing trends.",
      funnyEgTamil: "Nethu sale-ah vida innikku evlo profit nu paakka self-join vendam, LAG() potta podhum!",
      funnyEgGeneral: "LAG() and LEAD() give your SQL query a rearview mirror and headlights."
    }
  },
  {
    id: 38,
    language: "sql",
    chapter: "Chapter 10: CTEs & Window Functions",
    tier: "Expert",
    title: "Running Totals & FIRST_VALUE()",
    sticker: "📈",
    codeExample: "CREATE TABLE ledger (day INTEGER, amount INTEGER);\nINSERT INTO ledger VALUES (1, 100), (2, 200), (3, 50);\n\nSELECT day, amount,\n  SUM(amount) OVER (ORDER BY day) AS running_total,\n  FIRST_VALUE(amount) OVER (ORDER BY day) AS opening_amount\nFROM ledger;",
    expectedOutput: "day | amount | running_total | opening_amount\n----+--------+---------------+---------------\n1   | 100    | 100           | 100           \n2   | 200    | 300           | 100           \n3   | 50     | 350           | 100           ",
    gifKeyword: "rising chart",
    miniQuizQuestion: {
      question: "What does SUM(amount) OVER (ORDER BY day) calculate?",
      options: ["Only the grand total repeated", "A cumulative running total ordered by day", "The average per day", "Nothing without GROUP BY"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Compute running total per user with PARTITION BY", code: "CREATE TABLE t (u TEXT, d INTEGER, a INTEGER); INSERT INTO t VALUES ('A',1,10),('A',2,20);\nSELECT u, d, SUM(a) OVER (PARTITION BY u ORDER BY d) AS run_sum FROM t;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "OVER\\s*\\([\\s\\S]*ORDER\\s+BY", expectedMessage: "Use OVER (ORDER BY ...) for a running total or FIRST_VALUE()." }
    ],
    biteSized: {
      meaning: "Adding ORDER BY inside SUM(...) OVER (ORDER BY ...) turns a regular sum into a cumulative running total! FIRST_VALUE() and LAST_VALUE() grab the first or last value in the window frame.",
      meaningGeneral: "SUM() OVER (ORDER BY ...) computes running totals row by row.",
      funnyEgTamil: "Bank passbook-la ovvoru transaction apram balance koodikitte pogudhe — adhey dhaan running total!",
      funnyEgGeneral: "Running totals in SQL used to take painful self-joins; now OVER (ORDER BY ...) does it in one line."
    }
  },
  {
    id: 39,
    language: "sql",
    chapter: "Chapter 11: Views, Indexes & Transactions",
    tier: "Expert",
    title: "Views (CREATE VIEW)",
    sticker: "🪟",
    codeExample: "CREATE TABLE employees (id INTEGER, name TEXT, salary INTEGER, dept TEXT);\nINSERT INTO employees VALUES (1, 'Riya', 90000, 'Eng'), (2, 'Tom', 50000, 'Sales');\n\nCREATE VIEW public_directory AS\nSELECT id, name, dept FROM employees;\n\nSELECT * FROM public_directory;",
    expectedOutput: "id | name | dept \n---+------+------\n1  | Riya | Eng  \n2  | Tom  | Sales",
    gifKeyword: "window view",
    miniQuizQuestion: {
      question: "Does a standard SQL VIEW store its own copy of the data?",
      options: ["Yes, it duplicates the entire table", "No, it is a saved virtual query computed from the underlying tables", "Only for 24 hours", "Only for numeric columns"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Drop a view safely with DROP VIEW IF EXISTS", code: "DROP VIEW IF EXISTS missing_view;\nSELECT 'View pattern ready' AS info;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "CREATE\\s+VIEW", expectedMessage: "Create a virtual table using CREATE VIEW name AS SELECT ..." }
    ],
    biteSized: {
      meaning: "A VIEW is a saved SELECT query you can query like a table. Views simplify complex joins and hide sensitive columns (like salaries or passwords) from general queries.",
      meaningGeneral: "CREATE VIEW saves a reusable query as a virtual table without duplicating data.",
      funnyEgTamil: "Salary column-ah maraichu name & dept mattum kaatta oru safe window create panradhu VIEW!",
      funnyEgGeneral: "A VIEW is like a saved filter preset—everyone sees only the columns you want them to see."
    }
  },
  {
    id: 40,
    language: "sql",
    chapter: "Chapter 11: Views, Indexes & Transactions",
    tier: "Expert",
    title: "Indexes & EXPLAIN QUERY PLAN",
    sticker: "⚡",
    codeExample: "CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT);\nCREATE INDEX idx_users_email ON users(email);\nINSERT INTO users VALUES (1, 'a@b.com'), (2, 'c@d.com');\n\nEXPLAIN QUERY PLAN\nSELECT * FROM users WHERE email = 'c@d.com';",
    expectedOutput: "id | parent | notused | detail                                                     \n---+--------+---------+------------------------------------------------------------\n2  | 0      | 0       | SEARCH users USING COVERING INDEX idx_users_email (email=?)",
    gifKeyword: "lightning speed",
    miniQuizQuestion: {
      question: "What is the main trade-off of adding many indexes to a table?",
      options: ["SELECT queries become slower", "SELECT queries speed up, while INSERT/UPDATE/DELETE become slightly slower", "Tables lose their primary key", "Indexes delete NULL rows"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Create a composite index on two frequently filtered columns", code: "CREATE TABLE events (user_id INTEGER, created_at TEXT);\nCREATE INDEX idx_events_user_date ON events(user_id, created_at);\nSELECT 'Composite index created' AS status;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "CREATE\\s+(UNIQUE\\s+)?INDEX", expectedMessage: "Create an index using CREATE INDEX." }
    ],
    biteSized: {
      meaning: "An INDEX is like a book's index—it lets the database jump straight to matching rows instead of scanning every page (full table scan). Use EXPLAIN QUERY PLAN (or EXPLAIN) to verify your index is actually used!",
      meaningGeneral: "Indexes turbocharge WHERE and JOIN lookups at a small cost to write speed.",
      funnyEgTamil: "1000 page book-la index illana page page-ah thedanum — database-ku index adhey speed tharum!",
      funnyEgGeneral: "Without an index, your database reads every single row like someone reading a dictionary from A to Z just to find 'zebra'."
    }
  },
  {
    id: 41,
    language: "sql",
    chapter: "Chapter 11: Views, Indexes & Transactions",
    tier: "Expert",
    title: "Transactions: BEGIN, COMMIT & ROLLBACK",
    sticker: "🏦",
    codeExample: "CREATE TABLE accounts (name TEXT, balance INTEGER);\nINSERT INTO accounts VALUES ('Alice', 500), ('Bob', 200);\n\nBEGIN TRANSACTION;\nUPDATE accounts SET balance = balance - 100 WHERE name = 'Alice';\nUPDATE accounts SET balance = balance + 100 WHERE name = 'Bob';\nCOMMIT;\n\nSELECT name, balance FROM accounts ORDER BY name;",
    expectedOutput: "400",
    gifKeyword: "bank vault",
    miniQuizQuestion: {
      question: "What does ROLLBACK do inside an open transaction?",
      options: ["Saves all changes permanently", "Undoes all uncommitted changes since BEGIN", "Deletes the database", "Creates a new table"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Undo an accidental change with ROLLBACK", code: "CREATE TABLE wallet (bal INTEGER); INSERT INTO wallet VALUES (100);\nBEGIN;\nUPDATE wallet SET bal = 0;\nROLLBACK;\nSELECT bal FROM wallet;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "BEGIN[\\s\\S]+(COMMIT|ROLLBACK)", expectedMessage: "Wrap statements in BEGIN ... COMMIT or ROLLBACK." }
    ],
    biteSized: {
      meaning: "Transactions group multiple SQL changes into one all-or-nothing unit (ACID). If step 2 fails during a bank transfer, ROLLBACK undoes step 1 so money never vanishes; COMMIT makes all steps permanent.",
      meaningGeneral: "BEGIN starts a transaction, COMMIT saves everything together, and ROLLBACK undoes mistakes.",
      funnyEgTamil: "Alice account-la kaasu cut aagi Bob-ku pogala na ROLLBACK pottu kaasa thiruppi tharum!",
      funnyEgGeneral: "Transactions are SQL's Ctrl+Z—either every step succeeds together, or none of them happen."
    }
  },
  {
    id: 42,
    language: "sql",
    chapter: "Chapter 11: Views, Indexes & Transactions",
    tier: "Expert",
    title: "Triggers (CREATE TRIGGER)",
    sticker: "⚡",
    codeExample: "CREATE TABLE items (id INTEGER, name TEXT);\nCREATE TABLE audit_log (msg TEXT);\n\nCREATE TRIGGER log_item_insert\nAFTER INSERT ON items\nBEGIN\n  INSERT INTO audit_log VALUES ('Added: ' || NEW.name);\nEND;\n\nINSERT INTO items VALUES (1, 'Keyboard');\nSELECT msg FROM audit_log;",
    expectedOutput: "Added: Keyboard",
    gifKeyword: "domino effect",
    miniQuizQuestion: {
      question: "Inside an AFTER INSERT trigger, which keyword references the newly inserted row?",
      options: ["CURRENT", "NEW", "THIS", "INSERTED_ROW"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Triggers automatically fire BEFORE or AFTER INSERT/UPDATE/DELETE", code: "SELECT 'Trigger ready' AS status;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "CREATE\\s+TRIGGER", expectedMessage: "Define a trigger using CREATE TRIGGER." }
    ],
    biteSized: {
      meaning: "A TRIGGER runs automatically whenever a specific INSERT, UPDATE, or DELETE occurs on a table. Triggers are commonly used for audit logs, timestamps, or enforcing complex rules.",
      meaningGeneral: "Triggers automate side effects (like audit logging) whenever table rows change.",
      funnyEgTamil: "Door open aana automatic-ah bell adikkura maari, table-la INSERT aana trigger auto-run aagum!",
      funnyEgGeneral: "Use triggers wisely—too many hidden triggers turn a simple INSERT into a mystery novel."
    }
  }
];
