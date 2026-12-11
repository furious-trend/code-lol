// agent-notes: { ctx: "Comprehensive Intermediate SQL lessons adapted from sql.pdf covering DML/DDL, aggregates, GROUP BY/HAVING, CASE, scalar/string/date functions, and JOINs", deps: ["./types"], state: "active", last: "antigravity@2026-12-10" }
import { Lesson } from './types';

export const sqlIntermediateLessons: Lesson[] = [
  {
    id: 15,
    language: "sql",
    chapter: "Chapter 5: Updating & Deleting Data",
    tier: "Intermediate",
    title: "Updating Rows with UPDATE",
    sticker: "✏️",
    codeExample: "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, plan TEXT);\nINSERT INTO users VALUES (1, 'Riya', 'free'), (2, 'Dev', 'free');\n\nUPDATE users SET plan = 'pro' WHERE id = 1;\nSELECT id, name, plan FROM users ORDER BY id;",
    expectedOutput: "id | name | plan\n---+------+-----\n1  | Riya | pro \n2  | Dev  | free",
    gifKeyword: "editing text",
    miniQuizQuestion: {
      question: "What happens if you run UPDATE users SET plan = 'pro' WITHOUT a WHERE clause?",
      options: ["SQL throws an error", "Only the first row updates", "EVERY row in the table gets updated to 'pro'", "Nothing changes"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Update multiple columns at once", code: "CREATE TABLE items (id INTEGER, price INTEGER, stock INTEGER);\nINSERT INTO items VALUES (1, 100, 5);\nUPDATE items SET price = 90, stock = stock - 1 WHERE id = 1;\nSELECT * FROM items;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "UPDATE[\\s\\S]+SET", expectedMessage: "Use UPDATE table SET col = value WHERE condition." }
    ],
    biteSized: {
      meaning: "UPDATE modifies existing rows. Always double-check your WHERE clause before running UPDATE—forgetting WHERE updates every single row in the table!",
      meaningGeneral: "UPDATE changes column values for rows matching WHERE.",
      funnyEgTamil: "UPDATE-la WHERE marandha, oru customer-ku offer kodukka poi ooru full-ah free-ah kodutha maari aagidum!",
      funnyEgGeneral: "Forgetting WHERE in an UPDATE is the fastest way to meet your company's VP of Engineering."
    }
  },
  {
    id: 16,
    language: "sql",
    chapter: "Chapter 5: Updating & Deleting Data",
    tier: "Intermediate",
    title: "DELETE vs TRUNCATE",
    sticker: "🗑️",
    codeExample: "CREATE TABLE logs (id INTEGER, level TEXT);\nINSERT INTO logs VALUES (1, 'INFO'), (2, 'DEBUG'), (3, 'ERROR');\n\nDELETE FROM logs WHERE level = 'DEBUG';\nSELECT id, level FROM logs ORDER BY id;",
    expectedOutput: "id | level\n---+------\n1  | INFO \n3  | ERROR",
    gifKeyword: "trash bin",
    miniQuizQuestion: {
      question: "How does TRUNCATE TABLE differ from DELETE FROM table WHERE ...?",
      options: ["TRUNCATE deletes only 1 row", "TRUNCATE removes all rows quickly without a WHERE filter", "DELETE drops the table schema", "They are identical in every database"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Delete all rows from a table (SQLite uses DELETE FROM table)", code: "CREATE TABLE temp (x INTEGER);\nINSERT INTO temp VALUES (1), (2);\nDELETE FROM temp;\nSELECT COUNT(*) AS remaining FROM temp;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "DELETE\\s+FROM", expectedMessage: "Use DELETE FROM table WHERE condition to remove rows." }
    ],
    biteSized: {
      meaning: "DELETE FROM removes specific rows matching WHERE (or all rows if WHERE is omitted). In MySQL/PostgreSQL/SQL Server, TRUNCATE TABLE wipes all rows fast without logging each row; SQLite optimizes DELETE FROM table with no WHERE the same way.",
      meaningGeneral: "Use DELETE FROM with WHERE to remove targeted rows; TRUNCATE empties an entire table.",
      funnyEgTamil: "Backup illama DELETE FROM users; run panna, resume update panna vendiyadhu dhaan!",
      funnyEgGeneral: "Pro tip: test your WHERE clause with SELECT * before turning it into a DELETE."
    }
  },
  {
    id: 17,
    language: "sql",
    chapter: "Chapter 5: Updating & Deleting Data",
    tier: "Intermediate",
    title: "ALTER TABLE & DROP TABLE",
    sticker: "🔧",
    codeExample: "CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO members VALUES (1, 'Priya');\n\nALTER TABLE members ADD COLUMN role TEXT DEFAULT 'member';\nSELECT id, name, role FROM members;",
    expectedOutput: "id | name  | role  \n---+-------+-------\n1  | Priya | member",
    gifKeyword: "wrench repair",
    miniQuizQuestion: {
      question: "Which statement permanently removes both a table's rows AND its structure?",
      options: ["DELETE TABLE", "REMOVE TABLE", "DROP TABLE", "CLEAR TABLE"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Safely drop a table only if it exists", code: "CREATE TABLE old_cache (id INTEGER);\nDROP TABLE IF EXISTS old_cache;\nSELECT 'Dropped cleanly' AS status;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "ALTER\\s+TABLE|DROP\\s+TABLE", expectedMessage: "Use ALTER TABLE or DROP TABLE." }
    ],
    biteSized: {
      meaning: "ALTER TABLE lets you evolve an existing table (ADD COLUMN, RENAME COLUMN, DROP COLUMN). DROP TABLE IF EXISTS deletes the entire table definition and all its data.",
      meaningGeneral: "ALTER TABLE changes a table's columns; DROP TABLE deletes the table itself.",
      funnyEgTamil: "Veedu kattinadhukku apram pudhu room add panradhu ALTER TABLE; veedey idikkaradhu DROP TABLE!",
      funnyEgGeneral: "DROP TABLE IF EXISTS is polite—it won't yell an error if the table is already gone."
    }
  },
  {
    id: 18,
    language: "sql",
    chapter: "Chapter 6: Aggregate Functions & Grouping",
    tier: "Intermediate",
    title: "Aggregates: COUNT, SUM, AVG, MIN, MAX",
    sticker: "📊",
    codeExample: "CREATE TABLE sales (amount INTEGER);\nINSERT INTO sales VALUES (100), (250), (150), (NULL);\n\nSELECT\n  COUNT(*) AS total_rows,\n  COUNT(amount) AS non_null_sales,\n  SUM(amount) AS revenue,\n  ROUND(AVG(amount), 2) AS avg_sale,\n  MIN(amount) AS lowest,\n  MAX(amount) AS highest\nFROM sales;",
    expectedOutput: "total_rows | non_null_sales | revenue | avg_sale | lowest | highest\n-----------+----------------+---------+----------+--------+--------\n4          | 3              | 500     | 166.67   | 100    | 250    ",
    gifKeyword: "calculator stats",
    miniQuizQuestion: {
      question: "What is the key difference between COUNT(*) and COUNT(column_name)?",
      options: ["COUNT(*) is slower and ignores all rows", "COUNT(*) counts every row including NULLs; COUNT(column) skips NULL values", "COUNT(column) sums the numbers", "There is no difference"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Conditional aggregation using SUM(CASE ...)", code: "CREATE TABLE tasks (done INTEGER);\nINSERT INTO tasks VALUES (1), (0), (1);\nSELECT SUM(CASE WHEN done = 1 THEN 1 ELSE 0 END) AS completed FROM tasks;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "COUNT\\(|SUM\\(|AVG\\(|MIN\\(|MAX\\(", expectedMessage: "Use aggregate functions like COUNT, SUM, AVG, MIN, or MAX." }
    ],
    biteSized: {
      meaning: "Aggregate functions collapse multiple rows into one summary number: COUNT, SUM, AVG, MIN, and MAX. Remember: COUNT(*) counts all rows, while COUNT(col), SUM(col), and AVG(col) ignore NULLs.",
      meaningGeneral: "Aggregates summarize many rows into totals, averages, counts, mins, and maxes.",
      funnyEgTamil: "1000 bill-ah paathu total evlo nu koodi solra cashier dhaan SUM() & COUNT()!",
      funnyEgGeneral: "AVG() ignores NULLs—so missing test scores won't accidentally drag down the average."
    }
  },
  {
    id: 19,
    language: "sql",
    chapter: "Chapter 6: Aggregate Functions & Grouping",
    tier: "Intermediate",
    title: "Grouping Data with GROUP BY",
    sticker: "🗂️",
    codeExample: "CREATE TABLE orders (city TEXT, total INTEGER);\nINSERT INTO orders VALUES ('Chennai', 200), ('Madurai', 150), ('Chennai', 300), ('Madurai', 50);\n\nSELECT city, COUNT(*) AS order_count, SUM(total) AS city_revenue\nFROM orders\nGROUP BY city\nORDER BY city_revenue DESC;",
    expectedOutput: "city    | order_count | city_revenue\n--------+-------------+-------------\nChennai | 2           | 500         \nMadurai | 2           | 200         ",
    gifKeyword: "grouping buckets",
    miniQuizQuestion: {
      question: "When using GROUP BY, which non-aggregated columns can appear in SELECT?",
      options: ["Any column in the table", "Only columns listed in GROUP BY", "Only numeric columns", "None"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Group by department to find average salary", code: "CREATE TABLE emp (dept TEXT, sal INTEGER);\nINSERT INTO emp VALUES ('Eng', 100), ('Eng', 120), ('HR', 80);\nSELECT dept, AVG(sal) AS avg_sal FROM emp GROUP BY dept;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "GROUP\\s+BY", expectedMessage: "Use GROUP BY to aggregate rows per category." }
    ],
    biteSized: {
      meaning: "GROUP BY puts rows with matching values into buckets so you can run COUNT, SUM, or AVG for each group separately (like total sales per city).",
      meaningGeneral: "GROUP BY creates one summary row per unique category.",
      funnyEgTamil: "Fruit basket-la apple thaniya, mango thaniya pirichu count panradhu dhaan GROUP BY!",
      funnyEgGeneral: "GROUP BY turns a giant receipt pile into neat per-category subtotals."
    }
  },
  {
    id: 20,
    language: "sql",
    chapter: "Chapter 6: Aggregate Functions & Grouping",
    tier: "Intermediate",
    title: "Filtering Groups with HAVING",
    sticker: "🚦",
    codeExample: "CREATE TABLE purchases (user_name TEXT, amount INTEGER);\nINSERT INTO purchases VALUES ('Arun', 400), ('Arun', 300), ('Bala', 150);\n\nSELECT user_name, SUM(amount) AS total_spent\nFROM purchases\nGROUP BY user_name\nHAVING SUM(amount) >= 500;",
    expectedOutput: "user_name | total_spent\n----------+------------\nArun      | 700        ",
    gifKeyword: "filter funnel",
    miniQuizQuestion: {
      question: "Why do we use HAVING instead of WHERE to filter SUM(amount) >= 500?",
      options: ["HAVING is shorter to type", "WHERE runs before grouping and cannot check aggregate functions", "WHERE only works on strings", "HAVING sorts the rows"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Combine WHERE (before grouping) and HAVING (after grouping)", code: "CREATE TABLE sales (region TEXT, amt INTEGER);\nINSERT INTO sales VALUES ('North', 100), ('North', 200), ('South', 50);\nSELECT region, SUM(amt) AS total FROM sales WHERE amt > 0 GROUP BY region HAVING COUNT(*) >= 2;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "HAVING", expectedMessage: "Use HAVING after GROUP BY to filter aggregated groups." }
    ],
    biteSized: {
      meaning: "WHERE filters individual rows BEFORE grouping. HAVING filters entire groups AFTER GROUP BY calculates aggregates like COUNT(*) or SUM().",
      meaningGeneral: "WHERE filters raw rows; HAVING filters grouped summaries.",
      funnyEgTamil: "Exam ezhudhura munnadi filter panradhu WHERE; total mark koodiya apram shortlist panradhu HAVING!",
      funnyEgGeneral: "Think of WHERE as filtering ingredients, and HAVING as tasting the cooked dish."
    }
  },
  {
    id: 21,
    language: "sql",
    chapter: "Chapter 6: Aggregate Functions & Grouping",
    tier: "Intermediate",
    title: "GROUP BY vs DISTINCT",
    sticker: "⚖️",
    codeExample: "CREATE TABLE tags (tag TEXT);\nINSERT INTO tags VALUES ('sql'), ('python'), ('sql'), ('js');\n\nSELECT DISTINCT tag FROM tags ORDER BY tag;",
    expectedOutput: "tag   \n------\njs    \npython\nsql   ",
    gifKeyword: "balance scale",
    miniQuizQuestion: {
      question: "When should you prefer GROUP BY over DISTINCT?",
      options: ["When you only want unique values without any counts", "When you also need aggregate metrics like COUNT(*) or SUM() per unique value", "Never", "Only for sorting"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Use GROUP BY when you need counts alongside unique values", code: "CREATE TABLE tags (tag TEXT);\nINSERT INTO tags VALUES ('sql'), ('python'), ('sql');\nSELECT tag, COUNT(*) AS uses FROM tags GROUP BY tag;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "DISTINCT|GROUP\\s+BY", expectedMessage: "Use DISTINCT or GROUP BY to deduplicate." }
    ],
    biteSized: {
      meaning: "Both DISTINCT and GROUP BY can return unique values. Use DISTINCT when you simply want a deduplicated list; use GROUP BY when you want to calculate COUNT, SUM, or MAX for each unique group.",
      meaningGeneral: "DISTINCT removes duplicates; GROUP BY removes duplicates AND lets you summarize each group.",
      funnyEgTamil: "Unique list mattum podhum na DISTINCT; ovvoru item-um evlo times vandhuchu nu theriyanum na GROUP BY!",
      funnyEgGeneral: "DISTINCT asks 'who showed up?'; GROUP BY asks 'who showed up and how many pizzas did they eat?'"
    }
  },
  {
    id: 22,
    language: "sql",
    chapter: "Chapter 7: Conditional Logic & Functions",
    tier: "Intermediate",
    title: "Conditional Logic with CASE",
    sticker: "🔀",
    codeExample: "CREATE TABLE scores (name TEXT, pts INTEGER);\nINSERT INTO scores VALUES ('Maya', 92), ('Leo', 68), ('Sam', 40);\n\nSELECT name, pts,\n  CASE\n    WHEN pts >= 85 THEN 'Gold'\n    WHEN pts >= 60 THEN 'Silver'\n    ELSE 'Keep Practicing'\n  END AS badge\nFROM scores;",
    expectedOutput: "name | pts | badge          \n-----+-----+----------------\nMaya | 92  | Gold           \nLeo  | 68  | Silver         \nSam  | 40  | Keep Practicing",
    gifKeyword: "decision fork",
    miniQuizQuestion: {
      question: "Which keyword ends a CASE expression in SQL?",
      options: ["CLOSE", "DONE", "END", "FI"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Use CASE inside ORDER BY for custom sort priority", code: "CREATE TABLE tickets (title TEXT, prio TEXT);\nINSERT INTO tickets VALUES ('Minor UI', 'Low'), ('DB Down', 'High');\nSELECT title, prio FROM tickets ORDER BY CASE prio WHEN 'High' THEN 1 ELSE 2 END;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "CASE[\\s\\S]+WHEN[\\s\\S]+THEN[\\s\\S]+END", expectedMessage: "Write a CASE WHEN ... THEN ... END expression." }
    ],
    biteSized: {
      meaning: "CASE is SQL's if/else expression! It checks WHEN conditions in order, returns the matching THEN result (or ELSE if none match), and always finishes with END. You can use CASE in SELECT, WHERE, ORDER BY, and UPDATE.",
      meaningGeneral: "CASE WHEN ... THEN ... ELSE ... END brings if/else logic directly into SQL queries.",
      funnyEgTamil: "SQL-kulla if-else venum na CASE WHEN pottu mass kaatalam!",
      funnyEgGeneral: "CASE is SQL's Swiss Army knife—it turns raw numbers into human-friendly labels."
    }
  },
  {
    id: 23,
    language: "sql",
    chapter: "Chapter 7: Conditional Logic & Functions",
    tier: "Intermediate",
    title: "String Functions (UPPER, LENGTH, SUBSTR, TRIM)",
    sticker: "🔤",
    codeExample: "SELECT\n  UPPER(TRIM('  codelol  ')) AS clean_upper,\n  LOWER('SQL') AS lower_text,\n  LENGTH('Database') AS char_count,\n  SUBSTR('HelloWorld', 1, 5) AS first_five;",
    expectedOutput: "clean_upper | lower_text | char_count | first_five\n------------+------------+------------+-----------\nCODELOL     | sql        | 8          | Hello     ",
    gifKeyword: "typing text",
    miniQuizQuestion: {
      question: "In SQLite/standard SQL, is the first character index of SUBSTR() 0 or 1?",
      options: ["0", "1", "-1", "Depends on uppercase"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Concatenate strings in SQLite/PostgreSQL using ||", code: "SELECT 'Code' || 'LOL' AS brand, REPLACE('I love bugs', 'bugs', 'SQL') AS fixed;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "UPPER\\(|LOWER\\(|LENGTH\\(|SUBSTR\\(|TRIM\\(", expectedMessage: "Use at least one SQL string function." }
    ],
    biteSized: {
      meaning: "SQL has built-in string helpers: TRIM removes extra spaces, UPPER/LOWER normalize casing, LENGTH counts characters, SUBSTR(str, start, len) slices text (1-indexed!), and || joins strings in standard SQL/SQLite/PostgreSQL.",
      meaningGeneral: "Clean and format text right inside your query using TRIM, UPPER, LOWER, LENGTH, and SUBSTR.",
      funnyEgTamil: "User space vittu email type panna TRIM() pottu neat-ah trim pannidalam!",
      funnyEgGeneral: "TRIM() is the hero that rescues your query from accidental leading spaces."
    }
  },
  {
    id: 24,
    language: "sql",
    chapter: "Chapter 7: Conditional Logic & Functions",
    tier: "Intermediate",
    title: "Math & Scalar Functions (ROUND, ABS)",
    sticker: "🧮",
    codeExample: "SELECT\n  ROUND(3.14159, 2) AS pi_rounded,\n  ABS(-42) AS positive_val,\n  MAX(10, 25, 7) AS largest_arg;",
    expectedOutput: "pi_rounded | positive_val | largest_arg\n-----------+--------------+------------\n3.14       | 42           | 25         ",
    gifKeyword: "math chalkboard",
    miniQuizQuestion: {
      question: "What does ABS(-15) return?",
      options: ["-15", "0", "15", "NULL"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Convert integer division to decimal by multiplying by 1.0", code: "SELECT 5 / 2 AS int_div, ROUND(5 * 1.0 / 2, 2) AS real_div;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "ROUND\\(|ABS\\(", expectedMessage: "Use ROUND() or ABS() in your query." }
    ],
    biteSized: {
      meaning: "Scalar functions transform one value per row. ROUND(num, decimals) formats decimals cleanly, ABS(num) returns the absolute value, and multiplying by 1.0 avoids integer division truncation.",
      meaningGeneral: "ROUND() and ABS() clean up numeric calculations directly in SQL.",
      funnyEgTamil: "5 / 2 = 2 nu SQLite sonna shock aagadheenga — 5.0 / 2 potta 2.5 varum!",
      funnyEgGeneral: "Integer division in SQL silently drops the decimal unless you invite 1.0 to the party."
    }
  },
  {
    id: 25,
    language: "sql",
    chapter: "Chapter 7: Conditional Logic & Functions",
    tier: "Intermediate",
    title: "Date & Time Functions",
    sticker: "📅",
    codeExample: "SELECT\n  DATE('2026-12-10', '+7 days') AS next_week,\n  STRFTIME('%Y', '2026-12-10') AS year_only,\n  STRFTIME('%m', '2026-12-10') AS month_only;",
    expectedOutput: "next_week  | year_only | month_only\n-----------+-----------+-----------\n2026-12-17 | 2026      | 12        ",
    gifKeyword: "calendar flip",
    miniQuizQuestion: {
      question: "What does DATE('2026-01-01', '+1 month') return in SQLite?",
      options: ["2026-01-02", "2026-02-01", "2027-01-01", "Error"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Use ISO-8601 strings (YYYY-MM-DD) so dates sort chronologically", code: "SELECT DATE('2026-05-01', '-1 day') AS april_end;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "DATE\\(|STRFTIME\\(", expectedMessage: "Use DATE() or STRFTIME() to work with dates." }
    ],
    biteSized: {
      meaning: "Always store dates in ISO-8601 format ('YYYY-MM-DD') so alphabetical sorting matches chronological order. Use DATE() for date math ('+7 days') and STRFTIME() to extract year, month, or day.",
      meaningGeneral: "ISO-8601 dates ('YYYY-MM-DD') sort cleanly and work seamlessly with DATE() and STRFTIME().",
      funnyEgTamil: "DD-MM-YYYY format-la save panna sorting sothappum — epovum YYYY-MM-DD use pannunga!",
      funnyEgGeneral: "ISO-8601 ('YYYY-MM-DD') is the only date format that doesn't start international arguments."
    }
  },
  {
    id: 26,
    language: "sql",
    chapter: "Chapter 8: Joining Multiple Tables",
    tier: "Intermediate",
    title: "Foreign Keys & ON DELETE CASCADE",
    sticker: "🔑",
    codeExample: "PRAGMA foreign_keys = ON;\nCREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE books (\n  id INTEGER PRIMARY KEY,\n  title TEXT,\n  author_id INTEGER,\n  FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE CASCADE\n);\nINSERT INTO authors VALUES (1, 'Kalam');\nINSERT INTO books VALUES (10, 'Wings of Fire', 1);\nSELECT books.title, authors.name FROM books JOIN authors ON books.author_id = authors.id;",
    expectedOutput: "title         | name \n--------------+------\nWings of Fire | Kalam",
    gifKeyword: "chain link",
    miniQuizQuestion: {
      question: "What does ON DELETE CASCADE do when a parent row is deleted?",
      options: ["Blocks the delete forever", "Automatically deletes matching child rows", "Sets child rows to 'CASCADE'", "Drops the parent table"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Foreign keys prevent orphan rows pointing to non-existent parents", code: "SELECT 'Referential Integrity Active' AS status;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "FOREIGN\\s+KEY", expectedMessage: "Define a FOREIGN KEY relationship between two tables." }
    ],
    biteSized: {
      meaning: "A FOREIGN KEY links a column in one table to a PRIMARY KEY in another, preventing orphan records. Adding ON DELETE CASCADE automatically cleans up child rows when the parent row is deleted.",
      meaningGeneral: "Foreign keys enforce valid relationships across tables; ON DELETE CASCADE cleans up child rows automatically.",
      funnyEgTamil: "Author-eh delete pannita avanga books-um orphan aagama irukka ON DELETE CASCADE help pannum!",
      funnyEgGeneral: "ON DELETE CASCADE is automatic spring-cleaning for child rows when a parent disappears."
    }
  },
  {
    id: 27,
    language: "sql",
    chapter: "Chapter 8: Joining Multiple Tables",
    tier: "Intermediate",
    title: "INNER JOIN",
    sticker: "🤝",
    codeExample: "CREATE TABLE departments (id INTEGER, dept_name TEXT);\nCREATE TABLE employees (name TEXT, dept_id INTEGER);\nINSERT INTO departments VALUES (1, 'Engineering'), (2, 'Design');\nINSERT INTO employees VALUES ('Aarav', 1), ('Diya', 2), ('Guest', 99);\n\nSELECT e.name, d.dept_name\nFROM employees e\nINNER JOIN departments d ON e.dept_id = d.id;",
    expectedOutput: "name  | dept_name  \n------+------------\nAarav | Engineering\nDiya  | Design     ",
    gifKeyword: "venn diagram intersection",
    miniQuizQuestion: {
      question: "Which rows does an INNER JOIN return?",
      options: ["All rows from both tables", "Only rows that have a match in BOTH tables", "Only unmatched rows", "Only rows from the left table"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Use short table aliases (e, d) to keep JOIN queries readable", code: "SELECT 'A' AS left_col, 'B' AS right_col;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "INNER\\s+JOIN|JOIN", expectedMessage: "Use INNER JOIN ... ON to combine matching rows." }
    ],
    biteSized: {
      meaning: "INNER JOIN combines rows from two tables ONLY when the ON condition matches in both tables. Unmatched rows (like dept_id = 99) are excluded.",
      meaningGeneral: "INNER JOIN returns the intersection—rows that match in both tables.",
      funnyEgTamil: "Rendu table-layum match aagura common pairs mattum edukkaradhu INNER JOIN!",
      funnyEgGeneral: "INNER JOIN is like a mutual match on a dating app—both sides have to connect."
    }
  },
  {
    id: 28,
    language: "sql",
    chapter: "Chapter 8: Joining Multiple Tables",
    tier: "Intermediate",
    title: "LEFT JOIN (Left Outer Join)",
    sticker: "⬅️",
    codeExample: "CREATE TABLE customers (id INTEGER, name TEXT);\nCREATE TABLE orders (id INTEGER, cust_id INTEGER);\nINSERT INTO customers VALUES (1, 'Neha'), (2, 'Rohan');\nINSERT INTO orders VALUES (101, 1);\n\nSELECT c.name, o.id AS order_id\nFROM customers c\nLEFT JOIN orders o ON c.id = o.cust_id;",
    expectedOutput: "name  | order_id\n------+---------\nNeha  | 101     \nRohan | NULL    ",
    gifKeyword: "left arrow",
    miniQuizQuestion: {
      question: "In a LEFT JOIN, what appears in the right table's columns when a left row has no match?",
      options: ["0", "Empty string ''", "NULL", "The row is dropped"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Find customers with NO orders using LEFT JOIN + WHERE o.id IS NULL", code: "CREATE TABLE c (id INTEGER, name TEXT);\nCREATE TABLE o (id INTEGER, cid INTEGER);\nINSERT INTO c VALUES (1, 'A'), (2, 'B');\nINSERT INTO o VALUES (10, 1);\nSELECT c.name FROM c LEFT JOIN o ON c.id = o.cid WHERE o.id IS NULL;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "LEFT\\s+(OUTER\\s+)?JOIN", expectedMessage: "Use LEFT JOIN to keep all rows from the left table." }
    ],
    biteSized: {
      meaning: "LEFT JOIN keeps EVERY row from the left table and attaches matching rows from the right table. If there is no match, the right columns become NULL. (Note: RIGHT JOIN flips this; FULL OUTER JOIN keeps both).",
      meaningGeneral: "LEFT JOIN keeps all left rows and fills missing right-side matches with NULL.",
      funnyEgTamil: "Order podadha customers-ah yum list-la paakanum na LEFT JOIN pottu NULL check pannunga!",
      funnyEgGeneral: "LEFT JOIN + WHERE right.id IS NULL is the classic SQL trick to find 'who hasn't done X yet'."
    }
  },
  {
    id: 29,
    language: "sql",
    chapter: "Chapter 8: Joining Multiple Tables",
    tier: "Intermediate",
    title: "CROSS JOIN & SELF JOIN",
    sticker: "✖️",
    codeExample: "CREATE TABLE sizes (sz TEXT);\nCREATE TABLE colors (col TEXT);\nINSERT INTO sizes VALUES ('S'), ('M');\nINSERT INTO colors VALUES ('Red'), ('Blue');\n\nSELECT s.sz, c.col FROM sizes s CROSS JOIN colors c;",
    expectedOutput: "sz | col \n---+-----\nS  | Red \nS  | Blue\nM  | Red \nM  | Blue",
    gifKeyword: "grid matrix",
    miniQuizQuestion: {
      question: "If table A has 3 rows and table B has 4 rows, how many rows does A CROSS JOIN B produce?",
      options: ["7", "12", "4", "3"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Self-join: match employees to their managers in the same table", code: "CREATE TABLE staff (id INTEGER, name TEXT, mgr_id INTEGER);\nINSERT INTO staff VALUES (1, 'Boss', NULL), (2, 'Dev', 1);\nSELECT e.name AS employee, m.name AS manager FROM staff e LEFT JOIN staff m ON e.mgr_id = m.id;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "CROSS\\s+JOIN|JOIN", expectedMessage: "Use CROSS JOIN or a self JOIN." }
    ],
    biteSized: {
      meaning: "CROSS JOIN pairs every row of table A with every row of table B (Cartesian product—great for size/color combinations). A SELF JOIN joins a table to itself using two different aliases, like matching employees to managers.",
      meaningGeneral: "CROSS JOIN builds all combinations; SELF JOIN connects rows inside the same table.",
      funnyEgTamil: "2 shirt size x 2 color = 4 combo kaatturadhu CROSS JOIN; oru table-kullaye manager-employee link panradhu SELF JOIN!",
      funnyEgGeneral: "CROSS JOIN on two 1-million-row tables is how you accidentally create a trillion-row coffee break."
    }
  }
];
