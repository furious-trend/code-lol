// agent-notes: { ctx: "SQL Interview & Real-World Patterns adapted from sql.pdf covering duplicates, Nth highest salary, SQL injection defense, and clean schema design", deps: ["./types"], state: "active", last: "antigravity@2026-12-10" }
import { Lesson } from './types';

export const sqlInterviewLessons: Lesson[] = [
  {
    id: 43,
    language: "sql",
    chapter: "Chapter 12: SQL Interview & Real-World Patterns",
    tier: "Interview",
    title: "Finding Duplicate Rows",
    sticker: "👯",
    codeExample: "CREATE TABLE signups (id INTEGER, email TEXT);\nINSERT INTO signups VALUES (1, 'a@lol.dev'), (2, 'b@lol.dev'), (3, 'a@lol.dev');\n\nSELECT email, COUNT(*) AS occurrences\nFROM signups\nGROUP BY email\nHAVING COUNT(*) > 1;",
    expectedOutput: "email     | occurrences\n----------+------------\na@lol.dev | 2          ",
    gifKeyword: "twin mirror",
    miniQuizQuestion: {
      question: "Which clause combination finds values that appear more than once?",
      options: ["WHERE COUNT(*) > 1", "GROUP BY col HAVING COUNT(*) > 1", "ORDER BY COUNT(*) > 1", "DISTINCT COUNT(*) > 1"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Find duplicates across a pair of columns (e.g. name + dob)", code: "CREATE TABLE kids (name TEXT, dob TEXT);\nINSERT INTO kids VALUES ('Sam', '2010-01-01'), ('Sam', '2010-01-01');\nSELECT name, dob, COUNT(*) AS cnt FROM kids GROUP BY name, dob HAVING COUNT(*) > 1;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "GROUP\\s+BY[\\s\\S]+HAVING\\s+COUNT", expectedMessage: "Use GROUP BY ... HAVING COUNT(*) > 1 to detect duplicates." }
    ],
    biteSized: {
      meaning: "One of the most common SQL interview questions! Group by the column(s) you want to check for duplicates, and filter with HAVING COUNT(*) > 1.",
      meaningGeneral: "GROUP BY + HAVING COUNT(*) > 1 instantly surfaces duplicate records.",
      funnyEgTamil: "Same email-la rendu account create pannavangala pudikka GROUP BY email HAVING COUNT(*) > 1!",
      funnyEgGeneral: "Every data cleanup interview starts with 'how do you find duplicate emails?'"
    }
  },
  {
    id: 44,
    language: "sql",
    chapter: "Chapter 12: SQL Interview & Real-World Patterns",
    tier: "Interview",
    title: "Second Highest Salary (Top-N Pattern)",
    sticker: "🥈",
    codeExample: "CREATE TABLE emp (name TEXT, salary INTEGER);\nINSERT INTO emp VALUES ('A', 100), ('B', 200), ('C', 200), ('D', 150);\n\nWITH ranked AS (\n  SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\n  FROM emp\n)\nSELECT DISTINCT salary AS second_highest FROM ranked WHERE rnk = 2;",
    expectedOutput: "second_highest\n--------------\n150           ",
    gifKeyword: "silver medal",
    miniQuizQuestion: {
      question: "Why is DENSE_RANK() safer than LIMIT 1 OFFSET 1 for finding the 2nd highest salary?",
      options: ["LIMIT doesn't work on numbers", "If two people tie for 1st place, LIMIT/OFFSET returns the tied 1st salary instead of the 2nd distinct salary", "DENSE_RANK deletes ties", "OFFSET 1 skips 2 rows"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Classic MAX() subquery alternative for 2nd highest salary", code: "CREATE TABLE e (sal INTEGER); INSERT INTO e VALUES (100), (200), (150);\nSELECT MAX(sal) AS second_max FROM e WHERE sal < (SELECT MAX(sal) FROM e);" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "DENSE_RANK|MAX\\(", expectedMessage: "Use DENSE_RANK() or nested MAX() to find the 2nd highest value." }
    ],
    biteSized: {
      meaning: "Using DENSE_RANK() OVER (ORDER BY salary DESC) handles tied top salaries cleanly—and generalizes easily to 3rd, 5th, or Nth highest per department with PARTITION BY.",
      meaningGeneral: "DENSE_RANK() solves Nth-highest-salary questions cleanly even when top values tie.",
      funnyEgTamil: "Interview-la '2nd highest salary' kekkadha company-eh illa — DENSE_RANK() pottu gethu kaatunga!",
      funnyEgGeneral: "The 'Second Highest Salary' question is basically the 'FizzBuzz' of SQL interviews."
    }
  },
  {
    id: 45,
    language: "sql",
    chapter: "Chapter 12: SQL Interview & Real-World Patterns",
    tier: "Interview",
    title: "SQL Injection Prevention",
    sticker: "🛡️",
    codeExample: "-- UNSAFE (never concatenate user input into SQL strings!):\n-- SELECT * FROM users WHERE name = '' OR '1'='1';\n\n-- SAFE pattern: validate & use parameterized placeholders (? or $1) in app code\nCREATE TABLE accounts (username TEXT, role TEXT);\nINSERT INTO accounts VALUES ('arjun', 'student');\nSELECT username, role FROM accounts WHERE username = 'arjun';",
    expectedOutput: "username | role   \n---------+--------\narjun    | student",
    gifKeyword: "shield security",
    miniQuizQuestion: {
      question: "What is the #1 defense against SQL Injection?",
      options: ["Hiding the database name", "Using parameterized queries / prepared statements instead of string concatenation", "Using uppercase SQL keywords", "Adding more comments"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "In JS/Python/Java, always pass parameters separately (e.g. cursor.execute('SELECT * FROM users WHERE id = ?', (user_id,)))", code: "SELECT 'Use Parameterized Queries!' AS security_rule;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "SELECT", expectedMessage: "Write a valid SELECT query." }
    ],
    biteSized: {
      meaning: "Never build SQL queries by gluing user input with + or template strings—an attacker can type ' OR '1'='1 to bypass login or drop tables! Always use parameterized queries (prepared statements like ? or $1) so input is treated strictly as data, never as SQL code.",
      meaningGeneral: "Always use parameterized queries (? / $1) so user input can never alter your SQL logic.",
      funnyEgTamil: "User input-ah direct-ah string-la ottuna hacker Bobby Tables vandhu table-ah kaali panniduvan!",
      funnyEgGeneral: "Remember Little Bobby Tables: string-concatenated SQL is an open invitation to hackers."
    }
  },
  {
    id: 46,
    language: "sql",
    chapter: "Chapter 12: SQL Interview & Real-World Patterns",
    tier: "Interview",
    title: "Clean Table Design & Normalization",
    sticker: "📐",
    codeExample: "CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL);\nCREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);\nCREATE TABLE enrollments (\n  student_id INTEGER,\n  course_id INTEGER,\n  PRIMARY KEY (student_id, course_id),\n  FOREIGN KEY (student_id) REFERENCES students(id),\n  FOREIGN KEY (course_id) REFERENCES courses(id)\n);\nINSERT INTO courses VALUES (1, 'SQL Mastery');\nINSERT INTO students VALUES (10, 'Divya');\nINSERT INTO enrollments VALUES (10, 1);\nSELECT s.name, c.title FROM enrollments e JOIN students s ON e.student_id = s.id JOIN courses c ON e.course_id = c.id;",
    expectedOutput: "name  | title      \n------+------------\nDivya | SQL Mastery",
    gifKeyword: "architect blueprint",
    miniQuizQuestion: {
      question: "How do you model a Many-to-Many relationship (like Students and Courses) in SQL?",
      options: ["Store comma-separated IDs in one text column", "Create a junction (bridge) table with foreign keys to both tables", "Duplicate the student row for each course", "Use a VIEW"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Composite primary key (student_id, course_id) prevents duplicate enrollments", code: "SELECT 'Normalized 3NF Schema' AS design;" }
    ],
    verificationChecks: [
      { type: "requires_syntax", pattern: "FOREIGN\\s+KEY", expectedMessage: "Link tables cleanly using FOREIGN KEYs." }
    ],
    biteSized: {
      meaning: "Good table design (normalization) avoids repeating data and prevents comma-separated lists inside single cells. For Many-to-Many relationships (students <-> courses), create a junction table with a composite PRIMARY KEY and FOREIGN KEYs to both tables.",
      meaningGeneral: "Normalize tables into clean entities and use junction tables for many-to-many links.",
      funnyEgTamil: "Oru column-la 'SQL,Python,Java' nu comma pottu store pannaadha — junction table podu, adhaan pro design!",
      funnyEgGeneral: "Every time you store comma-separated IDs in a SQL column, a database architect sheds a tear."
    }
  }
];
