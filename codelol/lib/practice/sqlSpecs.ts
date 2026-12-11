// agent-notes: { ctx: "Unified multi-table SQLite sample & hidden schemas plus per-question reference queries (1..100) for exact SQL verification", deps: [], state: "active", last: "antigravity@2026-12-11" }

export const SQL_SAMPLE_SCHEMA = `
CREATE TABLE departments (id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO departments VALUES (1, 'Engineering'), (2, 'Design'), (3, 'HR'), (4, 'Marketing');

CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT,
  first_name TEXT,
  last_name TEXT,
  department TEXT,
  dept_id INTEGER,
  salary INTEGER,
  commission INTEGER,
  manager_id INTEGER,
  gender TEXT
);
INSERT INTO employees VALUES
  (1, 'Asha', 'Asha', 'Rao', 'Engineering', 1, 95000, 5000, NULL, 'F'),
  (2, 'Bala', 'Bala', 'Kumar', 'Engineering', 1, 75000, NULL, 1, 'M'),
  (3, 'Chitra', 'Chitra', 'Devi', 'Design', 2, 62000, 2000, 1, 'F'),
  (4, 'Dev', 'Dev', 'Patel', 'HR', 3, 48000, NULL, 1, 'M'),
  (5, 'Esha', 'Esha', 'Nair', 'Engineering', 1, 88000, 3000, 1, 'F'),
  (6, 'Farhan', 'Farhan', 'Ali', 'Engineering', 1, 52000, NULL, 2, 'M'),
  (7, 'Gita', 'Gita', 'Menon', 'Engineering', 1, 61000, 1000, 2, 'F'),
  (8, 'Hari', 'Hari', 'Das', 'Engineering', 1, 54000, NULL, 2, 'M');

CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, phone_number TEXT, status TEXT);
INSERT INTO customers VALUES
  (1, 'Arun', 'Chennai', '9876543210', 'active'),
  (2, 'Divya', 'Madurai', NULL, 'active'),
  (3, 'Karthik', 'Coimbatore', '9123456780', 'active'),
  (4, 'Meera', 'Bengaluru', NULL, 'archived');

CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, stock INTEGER, discount INTEGER);
INSERT INTO products VALUES
  (1, 'Keyboard', 'Accessories', 450, 12, 10),
  (2, 'Mouse', 'Accessories', 250, 0, NULL),
  (3, 'Monitor', 'Displays', 12000, 5, 500),
  (4, 'USB Cable', 'Accessories', 40, 25, NULL);

CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, delivery_date TEXT, total INTEGER, status TEXT);
INSERT INTO orders VALUES
  (101, 1, '2026-12-01', '2026-12-03', 45000, 'Delivered'),
  (102, 1, '2026-12-05', '2026-12-08', 60000, 'Delivered'),
  (103, 2, '2026-11-15', '2026-11-18', 12000, 'Cancelled'),
  (104, 3, '2026-12-08', '2026-12-10', 8000, 'Shipped');

CREATE TABLE order_items (id INTEGER PRIMARY KEY, order_id INTEGER, product_id INTEGER, quantity INTEGER, price INTEGER, sale_date TEXT);
INSERT INTO order_items VALUES
  (1, 101, 1, 2, 450, '2026-12-01'),
  (2, 101, 2, 1, 250, '2026-12-01'),
  (3, 102, 3, 1, 12000, '2026-12-05');

CREATE TABLE payments (id INTEGER PRIMARY KEY, order_id INTEGER, amount INTEGER, method TEXT);
INSERT INTO payments VALUES (1, 101, 45000, 'UPI'), (2, 102, 60000, 'Card');

CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, grade TEXT, score INTEGER);
INSERT INTO students VALUES (1, 'Anu', 'A', 95), (2, 'Babu', 'B', 82), (3, 'Charan', 'A', 95), (4, 'Deepa', 'C', 68);

CREATE TABLE enrollments (student_id INTEGER, course_id INTEGER, subject TEXT);
INSERT INTO enrollments VALUES (1, 1, 'SQL'), (1, 2, 'Python'), (2, 1, 'SQL'), (3, 1, 'SQL');

CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);
INSERT INTO courses VALUES (1, 'SQL Mastery'), (2, 'Python DSA');

CREATE TABLE movies (id INTEGER PRIMARY KEY, title TEXT, rating REAL, release_year INTEGER);
INSERT INTO movies VALUES (1, 'Code Wars', 8.7, 2024), (2, 'Bug Hunt', 7.5, 2022), (3, 'Legacy', 8.9, 2018);

CREATE TABLE tweets (id INTEGER PRIMARY KEY, content TEXT);
INSERT INTO tweets VALUES (1, 'Short tweet'), (2, '${'A'.repeat(150)}');

CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT, signup_date TEXT, banned TEXT);
INSERT INTO users VALUES
  (1, 'alice', '  Alice@Gmail.com ', '2026-01-10', 'No'),
  (2, 'Anand', 'anand@gmail.com', '2026-01-22', 'No'),
  (3, 'Bob', 'alice@gmail.com', '2026-02-05', 'Yes');

CREATE TABLE archived_customers (id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO archived_customers VALUES (4, 'Meera'), (5, 'Surya');

CREATE TABLE web_users (email TEXT);
INSERT INTO web_users VALUES ('a@lol.dev'), ('b@lol.dev');

CREATE TABLE mobile_users (email TEXT);
INSERT INTO mobile_users VALUES ('b@lol.dev'), ('c@lol.dev');

CREATE TABLE inventory (product_id INTEGER, name TEXT);
INSERT INTO inventory VALUES (1, 'Keyboard'), (2, 'Mouse'), (3, 'Monitor'), (4, 'USB Cable');

CREATE TABLE sizes (sz TEXT);
INSERT INTO sizes VALUES ('S'), ('M');

CREATE TABLE colors (col TEXT);
INSERT INTO colors VALUES ('Red'), ('Blue');

CREATE TABLE weather (id INTEGER PRIMARY KEY, record_date TEXT, temperature INTEGER);
INSERT INTO weather VALUES (1, '2026-12-01', 25), (2, '2026-12-02', 28), (3, '2026-12-03', 26);

CREATE TABLE salary_grades (grade TEXT, min_sal INTEGER, max_sal INTEGER);
INSERT INTO salary_grades VALUES ('G1', 0, 55000), ('G2', 55001, 80000), ('G3', 80001, 200000);

CREATE TABLE logs (id INTEGER PRIMARY KEY, num INTEGER, user_id INTEGER, login_date TEXT);
INSERT INTO logs VALUES (1, 7, 1, '2026-12-01'), (2, 7, 1, '2026-12-02'), (3, 7, 2, '2026-12-01'), (4, 9, 2, '2026-12-03');

CREATE TABLE invoices (id INTEGER PRIMARY KEY, amount INTEGER);
INSERT INTO invoices VALUES (1, 100), (2, 200), (4, 300), (5, 400);

CREATE TABLE bus_queue (person_name TEXT, weight INTEGER, turn INTEGER);
INSERT INTO bus_queue VALUES ('A', 400, 1), ('B', 350, 2), ('C', 250, 3), ('D', 200, 4);

CREATE TABLE friend_requests (requester_id INTEGER, accepter_id INTEGER, status TEXT);
INSERT INTO friend_requests VALUES (1, 2, 'accepted'), (1, 3, 'accepted'), (2, 3, 'accepted'), (4, 1, 'accepted');

CREATE TABLE trips (id INTEGER PRIMARY KEY, client_id INTEGER, driver_id INTEGER, status TEXT, request_at TEXT);
INSERT INTO trips VALUES
  (1, 1, 2, 'completed', '2026-12-01'),
  (2, 1, 2, 'cancelled_by_client', '2026-12-01'),
  (3, 3, 2, 'completed', '2026-12-01');

CREATE TABLE bookings (room_id INTEGER, start_date TEXT, end_date TEXT);
INSERT INTO bookings VALUES (101, '2026-12-01', '2026-12-05'), (101, '2026-12-03', '2026-12-07'), (102, '2026-12-10', '2026-12-12');

CREATE TABLE monthly_sales (month TEXT, amount INTEGER);
INSERT INTO monthly_sales VALUES ('Jan', 1000), ('Feb', 1500), ('Mar', 1200);
`;

export const SQL_HIDDEN_SCHEMA = SQL_SAMPLE_SCHEMA + `
INSERT INTO employees VALUES (9, 'Isha', 'Isha', 'Verma', 'Marketing', 4, 110000, 4000, 1, 'F');
INSERT INTO orders VALUES (105, 3, '2026-12-09', '2026-12-11', 55000, 'Delivered');
`;

/**
 * Exact reference SQLite queries for each of the 100 SQL questions (1-indexed).
 * Executed only inside an isolated :memory: SQLite runner to compute expected rows dynamically;
 * never exposed to the client UI.
 */
export const SQL_REFERENCE_QUERIES: Record<number, string> = {
  1: 'SELECT * FROM employees;',
  2: 'SELECT name, salary FROM employees;',
  3: 'SELECT DISTINCT department FROM employees ORDER BY department;',
  4: 'SELECT name, salary FROM employees WHERE salary > 50000;',
  5: 'SELECT name, price FROM products WHERE price BETWEEN 100 AND 500;',
  6: "SELECT name, city FROM customers WHERE city IN ('Chennai', 'Madurai', 'Coimbatore');",
  7: "SELECT name FROM users WHERE name LIKE 'A%';",
  8: "SELECT email FROM users WHERE LOWER(TRIM(email)) LIKE '%@gmail.com';",
  9: 'SELECT name FROM customers WHERE phone_number IS NULL;',
  10: 'SELECT name, discount FROM products WHERE discount IS NOT NULL;',
  11: 'SELECT name, price FROM products ORDER BY price DESC;',
  12: 'SELECT name, grade FROM students ORDER BY grade DESC, name ASC;',
  13: 'SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 5;',
  14: 'SELECT id, name FROM employees ORDER BY id LIMIT 10 OFFSET 10;',
  15: 'SELECT title, rating, release_year FROM movies WHERE rating > 8.0 AND release_year > 2020;',
  16: 'SELECT name, price, stock FROM products WHERE stock = 0 OR price < 50;',
  17: "SELECT id, status FROM orders WHERE status != 'Cancelled';",
  18: 'SELECT first_name AS employee_name FROM employees;',
  19: 'SELECT name, salary * 0.10 AS bonus FROM employees;',
  20: 'SELECT id, content FROM tweets WHERE LENGTH(content) > 140;',
  21: 'SELECT COUNT(*) AS total_orders FROM orders;',
  22: 'SELECT COUNT(DISTINCT customer_id) AS unique_customers FROM orders;',
  23: 'SELECT MIN(salary) AS min_sal, MAX(salary) AS max_sal, ROUND(AVG(salary), 2) AS avg_sal FROM employees;',
  24: 'SELECT SUM(quantity * price) AS total_revenue FROM order_items;',
  25: 'SELECT department, COUNT(*) AS emp_count FROM employees GROUP BY department;',
  26: 'SELECT department, ROUND(AVG(salary), 2) AS avg_salary FROM employees GROUP BY department;',
  27: 'SELECT department, COUNT(*) AS emp_count FROM employees GROUP BY department HAVING COUNT(*) > 5;',
  28: 'SELECT c.city, SUM(o.total) AS total_sales FROM customers c JOIN orders o ON c.id = o.customer_id GROUP BY c.city HAVING SUM(o.total) > 100000;',
  29: "SELECT name, salary, CASE WHEN salary >= 80000 THEN 'High' WHEN salary >= 60000 THEN 'Medium' ELSE 'Low' END AS level FROM employees;",
  30: 'SELECT name, COALESCE(commission, 0) AS commission FROM employees;',
  31: "SELECT first_name || ' ' || last_name AS full_name FROM employees;",
  32: 'SELECT LOWER(TRIM(email)) AS clean_email FROM users;',
  33: 'SELECT UPPER(SUBSTR(TRIM(name), 1, 1)) || LOWER(SUBSTR(TRIM(name), 2)) AS proper_name FROM users;',
  34: "SELECT SUBSTR(LOWER(TRIM(email)), INSTR(LOWER(TRIM(email)), '@') + 1) AS domain FROM users;",
  35: "SELECT id, order_date FROM orders WHERE order_date LIKE '2026-%';",
  36: "SELECT STRFTIME('%Y-%m', signup_date) AS month, COUNT(*) AS signups FROM users GROUP BY month;",
  37: 'SELECT id, CAST(JULIANDAY(delivery_date) - JULIANDAY(order_date) AS INTEGER) AS days_taken FROM orders;',
  38: "SELECT customer_id, COUNT(*) AS cnt FROM orders WHERE order_date >= DATE('2026-12-10', '-30 days') GROUP BY customer_id HAVING COUNT(*) > 3;",
  39: "SELECT name FROM products WHERE LOWER(name) LIKE '%key%';",
  40: 'SELECT sale_date, COUNT(DISTINCT product_id) AS distinct_items FROM order_items GROUP BY sale_date;',
  41: 'SELECT e.name, d.name AS dept FROM employees e INNER JOIN departments d ON e.dept_id = d.id;',
  42: 'SELECT c.name, o.id AS order_id FROM customers c LEFT JOIN orders o ON c.id = o.customer_id;',
  43: 'SELECT c.name FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.id IS NULL;',
  44: 'SELECT o.id AS order_id, p.amount FROM payments p LEFT JOIN orders o ON p.order_id = o.id;',
  45: 'SELECT s.name, e.subject FROM students s LEFT JOIN enrollments e ON s.id = e.student_id;',
  46: 'SELECT s.sz, c.col FROM sizes s CROSS JOIN colors c;',
  47: 'SELECT e.name FROM employees e JOIN employees m ON e.manager_id = m.id WHERE e.salary > m.salary;',
  48: 'SELECT e.name AS employee, m.name AS manager FROM employees e LEFT JOIN employees m ON e.manager_id = m.id;',
  49: 'SELECT c.name, o.id AS order_id, p.name AS product FROM orders o JOIN customers c ON o.customer_id = c.id JOIN order_items oi ON oi.order_id = o.id JOIN products p ON oi.product_id = p.id;',
  50: 'SELECT a.name AS emp1, b.name AS emp2, a.department FROM employees a JOIN employees b ON a.department = b.department AND a.id < b.id;',
  51: 'SELECT w1.id, w1.record_date FROM weather w1 JOIN weather w2 ON DATE(w1.record_date) = DATE(w2.record_date, "+1 day") WHERE w1.temperature > w2.temperature;',
  52: 'SELECT c.name, COALESCE(SUM(o.total), 0) AS total_spent FROM customers c LEFT JOIN orders o ON c.id = o.customer_id GROUP BY c.id, c.name;',
  53: 'SELECT s.name, COUNT(e.course_id) AS exams FROM students s LEFT JOIN enrollments e ON s.id = e.student_id GROUP BY s.id, s.name;',
  54: 'SELECT name FROM customers UNION SELECT name FROM archived_customers;',
  55: 'SELECT amount FROM monthly_sales UNION ALL SELECT amount FROM monthly_sales;',
  56: 'SELECT email FROM web_users INTERSECT SELECT email FROM mobile_users;',
  57: 'SELECT product_id FROM inventory EXCEPT SELECT product_id FROM order_items;',
  58: 'SELECT e.name, sg.grade FROM employees e JOIN salary_grades sg ON e.salary BETWEEN sg.min_sal AND sg.max_sal;',
  59: 'SELECT p.category, SUM(oi.quantity * oi.price) AS revenue FROM order_items oi JOIN products p ON oi.product_id = p.id GROUP BY p.category;',
  60: 'SELECT m.name, COUNT(e.id) AS reports FROM employees e JOIN employees m ON e.manager_id = m.id GROUP BY m.id, m.name HAVING COUNT(e.id) >= 5;',
  61: 'SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);',
  62: 'SELECT MAX(salary) AS second_highest FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);',
  63: 'SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 2;',
  64: 'SELECT customer_id, total FROM orders WHERE total = (SELECT MAX(total) FROM orders);',
  65: 'SELECT d.name FROM departments d WHERE NOT EXISTS (SELECT 1 FROM employees e WHERE e.dept_id = d.id);',
  66: "SELECT name, price FROM products WHERE price > (SELECT MAX(price) FROM products WHERE category = 'Accessories');",
  67: "SELECT name, salary FROM employees WHERE salary > (SELECT MIN(salary) FROM employees WHERE department = 'HR');",
  68: 'SELECT e.name, e.department, e.salary FROM employees e WHERE e.salary > (SELECT AVG(e2.salary) FROM employees e2 WHERE e2.department = e.department);',
  69: 'WITH high_earners AS (SELECT name, salary FROM employees WHERE salary >= 75000) SELECT name, salary FROM high_earners ORDER BY salary DESC;',
  70: 'WITH m AS (SELECT month, amount FROM monthly_sales) SELECT month, amount FROM m;',
  71: 'SELECT LOWER(TRIM(email)) AS email, COUNT(*) AS cnt FROM users GROUP BY LOWER(TRIM(email)) HAVING COUNT(*) > 1;',
  72: 'SELECT MIN(id) AS keep_id, LOWER(TRIM(email)) AS email FROM users GROUP BY LOWER(TRIM(email));',
  73: "SELECT name, CASE WHEN gender = 'M' THEN 'F' ELSE 'M' END AS swapped_gender FROM employees;",
  74: "SELECT name, CASE WHEN department = 'Engineering' THEN ROUND(salary * 1.15, 0) ELSE salary END AS updated_salary FROM employees;",
  75: 'SELECT id, title FROM courses;',
  76: 'SELECT c.name, COALESCE(SUM(o.total), 0) AS total_spend FROM customers c LEFT JOIN orders o ON c.id = o.customer_id GROUP BY c.id, c.name;',
  77: 'SELECT id, title FROM courses;',
  78: 'SELECT id, customer_id, order_date FROM orders ORDER BY customer_id, order_date;',
  79: 'SELECT name, department, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn FROM employees;',
  80: 'SELECT name, score, RANK() OVER (ORDER BY score DESC) AS rnk, DENSE_RANK() OVER (ORDER BY score DESC) AS dense_rnk FROM students;',
  81: 'WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 100) SELECT n FROM nums;',
  82: 'WITH RECURSIVE org(id, name, lvl) AS (SELECT id, name, 0 FROM employees WHERE manager_id IS NULL UNION ALL SELECT e.id, e.name, o.lvl + 1 FROM employees e JOIN org o ON e.manager_id = o.id) SELECT id, name, lvl FROM org;',
  83: 'WITH r AS (SELECT name, department, salary, DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk FROM employees) SELECT name, department, salary FROM r WHERE rnk <= 3;',
  84: 'SELECT id, order_date, SUM(total) OVER (ORDER BY order_date, id) AS running_total FROM orders;',
  85: 'SELECT id, order_date, ROUND(AVG(total) OVER (ORDER BY order_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW), 2) AS moving_avg FROM orders;',
  86: 'SELECT month, amount, LAG(amount) OVER (ORDER BY rowid) AS prev_amount FROM monthly_sales;',
  87: 'SELECT user_id, login_date, LEAD(login_date) OVER (PARTITION BY user_id ORDER BY login_date) AS next_login FROM logs;',
  88: 'SELECT DISTINCT customer_id, FIRST_VALUE(order_date) OVER (PARTITION BY customer_id ORDER BY order_date) AS first_order FROM orders;',
  89: 'SELECT id, total, NTILE(4) OVER (ORDER BY total DESC) AS quartile FROM orders;',
  90: 'SELECT name, category, ROUND(price * 100.0 / SUM(price) OVER (PARTITION BY category), 2) AS pct FROM products;',
  91: 'SELECT DISTINCT l1.num FROM logs l1 JOIN logs l2 ON l1.id = l2.id - 1 AND l1.num = l2.num;',
  92: 'WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < (SELECT MAX(id) FROM invoices)) SELECT n AS missing_id FROM seq WHERE n NOT IN (SELECT id FROM invoices);',
  93: 'WITH running AS (SELECT person_name, turn, SUM(weight) OVER (ORDER BY turn) AS total_w FROM bus_queue) SELECT person_name FROM running WHERE total_w <= 1000 ORDER BY turn DESC LIMIT 1;',
  94: 'SELECT CASE WHEN id % 2 = 1 AND id < (SELECT MAX(id) FROM students) THEN id + 1 WHEN id % 2 = 0 THEN id - 1 ELSE id END AS new_id, name FROM students ORDER BY new_id;',
  95: 'SELECT ROUND(COUNT(DISTINCT l2.user_id) * 1.0 / COUNT(DISTINCT l1.user_id), 2) AS retention FROM logs l1 LEFT JOIN logs l2 ON l1.user_id = l2.user_id AND DATE(l2.login_date) = DATE(l1.login_date, "+1 day");',
  96: "SELECT SUM(CASE WHEN month='Jan' THEN amount ELSE 0 END) AS Jan, SUM(CASE WHEN month='Feb' THEN amount ELSE 0 END) AS Feb, SUM(CASE WHEN month='Mar' THEN amount ELSE 0 END) AS Mar FROM monthly_sales;",
  97: 'WITH ordered AS (SELECT salary, ROW_NUMBER() OVER (ORDER BY salary) AS rn, COUNT(*) OVER () AS cnt FROM employees) SELECT AVG(salary) AS median_salary FROM ordered WHERE rn IN ((cnt + 1) / 2, (cnt + 2) / 2);',
  98: 'SELECT b1.room_id, b1.start_date, b2.start_date FROM bookings b1 JOIN bookings b2 ON b1.room_id = b2.room_id AND b1.rowid < b2.rowid WHERE b1.start_date < b2.end_date AND b2.start_date < b1.end_date;',
  99: 'WITH all_f AS (SELECT requester_id AS id FROM friend_requests UNION ALL SELECT accepter_id AS id FROM friend_requests) SELECT id, COUNT(*) AS num FROM all_f GROUP BY id ORDER BY num DESC LIMIT 1;',
  100: "SELECT request_at, ROUND(SUM(CASE WHEN status LIKE 'cancelled%' THEN 1.0 ELSE 0 END) / COUNT(*), 2) AS cancel_rate FROM trips GROUP BY request_at;",
};

export function getSqlTableHint(num: number): string {
  if (num <= 3) return 'employees(id, name, department, salary, manager_id)';
  if (num === 5 || num === 10 || num === 11 || num === 16 || num === 39 || num === 66) return 'products(id, name, category, price, stock, discount)';
  if (num === 6 || num === 9) return 'customers(id, name, city, phone_number, status)';
  if (num === 7 || num === 8 || num === 32 || num === 33 || num === 34 || num === 36 || num === 71 || num === 72) return 'users(id, name, email, signup_date, banned)';
  if (num === 12 || num === 80 || num === 94) return 'students(id, name, grade, score)';
  if (num === 15) return 'movies(id, title, rating, release_year)';
  if (num === 20) return 'tweets(id, content)';
  if (num === 21 || num === 22 || num === 35 || num === 37 || num === 38 || num === 64 || num === 84 || num === 85 || num === 88 || num === 89) return 'orders(id, customer_id, order_date, delivery_date, total, status)';
  if (num === 24 || num === 40 || num === 59) return 'order_items(id, order_id, product_id, quantity, price, sale_date)';
  return 'employees, departments, customers, orders, products, students, users';
}
