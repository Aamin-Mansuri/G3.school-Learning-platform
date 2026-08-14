import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";

import User from "../models/User.js";
import Course from "../models/Course.js";
import Module from "../models/Module.js";
import Lesson from "../models/Lesson.js";

dotenv.config();

const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// ============================================================
// COURSE CONTENT DATA
// Each course -> modules -> lessons. Adding a new language or
// topic later is just adding another object to this array —
// no code changes needed elsewhere.
// ============================================================

const courseDefs = [
  // ----------------------------------------------------------
  // HTML
  // ----------------------------------------------------------
  {
    title: "HTML",
    description:
      "The building blocks of the web: elements, structure, forms, and semantic markup.",
    category: "Web Development",
    language: "HTML",
    difficulty: "Beginner",
    duration: "5 hours",
    modules: [
      {
        title: "HTML Basics",
        level: "Beginner",
        lessons: [
          {
            title: "Introduction to HTML",
            content:
              "HTML (HyperText Markup Language) is the standard language for creating web pages. It describes the structure of a page using elements made of tags.",
            codeExamples: [
              {
                language: "html",
                code: `<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
  </body>
</html>`,
              },
            ],
            practiceQuestions: ["Create a minimal HTML document with a <title> of 'My Page'."],
          },
          {
            title: "Elements & Tags",
            content:
              "HTML elements are defined by a start tag, content, and an end tag. Some elements, like <img> and <br>, are self-closing and have no content.",
            codeExamples: [
              { language: "html", code: `<p>This is a paragraph.</p>\n<br>\n<img src="cat.jpg" alt="A cat">` },
            ],
            practiceQuestions: ["Write a <p> element containing your name."],
          },
          {
            title: "Attributes",
            content:
              "Attributes provide additional information about elements, written as name=\"value\" pairs inside the opening tag. Common ones include id, class, src, and href.",
            codeExamples: [
              { language: "html", code: `<a href="https://example.com" target="_blank">Visit</a>` },
            ],
            practiceQuestions: ["Add an id attribute of 'main-title' to an <h1> tag."],
          },
          {
            title: "Headings & Paragraphs",
            content:
              "HTML has six heading levels, <h1> through <h6>, with <h1> being the most important. Use <p> for paragraphs of text.",
            codeExamples: [
              { language: "html", code: `<h1>Main Title</h1>\n<h2>Subtitle</h2>\n<p>Some body text here.</p>` },
            ],
            practiceQuestions: ["Create an <h2> heading followed by two paragraphs."],
          },
          {
            title: "Links and Images",
            content:
              "The <a> tag creates hyperlinks using the href attribute, and <img> embeds images using src and alt (for accessibility).",
            codeExamples: [
              { language: "html", code: `<a href="page2.html">Next page</a>\n<img src="logo.png" alt="Site logo" width="120">` },
            ],
            practiceQuestions: ["Create an image tag that links to an external image with proper alt text."],
          },
        ],
      },
      {
        title: "HTML Intermediate",
        level: "Intermediate",
        lessons: [
          {
            title: "Lists",
            content:
              "Use <ul> for unordered (bulleted) lists and <ol> for ordered (numbered) lists. Each item goes inside an <li> tag.",
            codeExamples: [{ language: "html", code: `<ul>\n  <li>Tea</li>\n  <li>Coffee</li>\n</ul>` }],
            practiceQuestions: ["Create an ordered list of your top 3 favorite movies."],
          },
          {
            title: "Tables",
            content:
              "Tables are built with <table>, rows with <tr>, header cells with <th>, and data cells with <td>.",
            codeExamples: [
              {
                language: "html",
                code: `<table>
  <tr><th>Name</th><th>Age</th></tr>
  <tr><td>Alex</td><td>25</td></tr>
</table>`,
              },
            ],
            practiceQuestions: ["Build a 2x2 table showing two students and their grades."],
          },
          {
            title: "Forms",
            content:
              "Forms collect user input using <form> and elements like <input>, <textarea>, and <button>. The type attribute controls the input's behavior.",
            codeExamples: [
              {
                language: "html",
                code: `<form>
  <input type="text" placeholder="Your name">
  <input type="email" placeholder="Your email">
  <button type="submit">Send</button>
</form>`,
              },
            ],
            practiceQuestions: ["Create a form with a text input and a submit button."],
          },
          {
            title: "Semantic HTML5",
            content:
              "Semantic elements like <header>, <nav>, <main>, <article>, and <footer> describe their meaning to both browsers and developers, improving accessibility and SEO.",
            codeExamples: [
              { language: "html", code: `<header><h1>My Site</h1></header>\n<main>\n  <article>Content goes here</article>\n</main>\n<footer>© 2026</footer>` },
            ],
            practiceQuestions: ["Rewrite a <div>-only layout using semantic tags like <header> and <main>."],
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------
  // CSS
  // ----------------------------------------------------------
  {
    title: "CSS",
    description:
      "Style and layout the web: selectors, the box model, Flexbox, Grid, and responsive design.",
    category: "Web Development",
    language: "CSS",
    difficulty: "Beginner",
    duration: "6 hours",
    modules: [
      {
        title: "CSS Basics",
        level: "Beginner",
        lessons: [
          {
            title: "Introduction to CSS",
            content:
              "CSS (Cascading Style Sheets) controls the visual presentation of HTML. You can write it inline, in a <style> tag, or in an external .css file.",
            codeExamples: [{ language: "css", code: `body {\n  background-color: #f5f5f5;\n  font-family: sans-serif;\n}` }],
            practiceQuestions: ["Write a CSS rule that makes all <p> text blue."],
          },
          {
            title: "Selectors",
            content:
              "Selectors target which elements a rule applies to: element selectors, .class selectors, #id selectors, and combinations of them.",
            codeExamples: [{ language: "css", code: `.card { padding: 1rem; }\n#header { font-weight: bold; }\nh2, h3 { color: #333; }` }],
            practiceQuestions: ["Write a selector that targets an element with class 'btn' and id 'submit'."],
          },
          {
            title: "Colors & Backgrounds",
            content:
              "Colors can be named, hex (#ff0000), rgb(), or hsl(). background-color, background-image, and background-size control backgrounds.",
            codeExamples: [{ language: "css", code: `.hero {\n  background-color: rgb(47, 111, 235);\n  color: white;\n}` }],
            practiceQuestions: ["Set a background color using hex and the text color using rgb()."],
          },
          {
            title: "The Box Model",
            content:
              "Every element is a box made of content, padding, border, and margin. Understanding this model is key to controlling layout and spacing.",
            codeExamples: [{ language: "css", code: `.box {\n  padding: 16px;\n  border: 2px solid #333;\n  margin: 20px;\n}` }],
            practiceQuestions: ["Give a .card class 10px padding and a 1px solid border."],
          },
          {
            title: "Text & Fonts",
            content:
              "font-family, font-size, font-weight, and line-height control typography. text-align controls horizontal alignment.",
            codeExamples: [{ language: "css", code: `h1 {\n  font-family: 'Segoe UI', sans-serif;\n  font-size: 2rem;\n  text-align: center;\n}` }],
            practiceQuestions: ["Style a paragraph with a 1.5 line-height and centered text."],
          },
        ],
      },
      {
        title: "CSS Layout",
        level: "Intermediate",
        lessons: [
          {
            title: "Flexbox",
            content:
              "Flexbox is a one-dimensional layout system. Setting display: flex on a container lets you align and distribute its children with justify-content and align-items.",
            codeExamples: [{ language: "css", code: `.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}` }],
            practiceQuestions: ["Use Flexbox to center a single div both horizontally and vertically."],
          },
          {
            title: "CSS Grid",
            content:
              "Grid is a two-dimensional layout system for rows and columns at once. grid-template-columns defines the column structure.",
            codeExamples: [{ language: "css", code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}` }],
            practiceQuestions: ["Create a 2-column grid layout with a 20px gap."],
          },
          {
            title: "Positioning",
            content:
              "The position property (static, relative, absolute, fixed, sticky) controls how an element is placed relative to its normal flow or an ancestor.",
            codeExamples: [{ language: "css", code: `.badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}` }],
            practiceQuestions: ["Position a 'New' badge in the top-right corner of a relatively-positioned card."],
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------
  // JAVASCRIPT
  // ----------------------------------------------------------
  {
    title: "JavaScript",
    description:
      "Learn JavaScript from the ground up: variables, functions, arrays, objects, the DOM, and async programming.",
    category: "Web Development",
    language: "JavaScript",
    difficulty: "Beginner",
    duration: "12 hours",
    modules: [
      {
        title: "JavaScript Basics",
        level: "Beginner",
        lessons: [
          {
            title: "Variables",
            content:
              "JavaScript variables store data values. Use `let` for values that change, and `const` for values that don't.",
            codeExamples: [{ language: "javascript", code: `let age = 25;\nconst name = "Alex";\nconsole.log(name, age);`, output: "Alex 25" }],
            practiceQuestions: ["Declare a const named `city` and log it to the console."],
          },
          {
            title: "Data Types",
            content:
              "JavaScript has primitive types: string, number, boolean, null, undefined, and symbol, plus the object type.",
            codeExamples: [{ language: "javascript", code: `typeof "hello"; // "string"\ntypeof 42;      // "number"\ntypeof true;    // "boolean"` }],
            practiceQuestions: ["What does `typeof null` return?"],
          },
          {
            title: "Conditionals",
            content:
              "if, else if, and else run different code blocks based on conditions. The ternary operator is a compact alternative for simple cases.",
            codeExamples: [{ language: "javascript", code: `const age = 20;\nif (age >= 18) {\n  console.log("Adult");\n} else {\n  console.log("Minor");\n}`, output: "Adult" }],
            practiceQuestions: ["Write an if/else that logs 'Even' or 'Odd' for a given number."],
          },
          {
            title: "Loops",
            content:
              "for, while, and for...of loops repeat code. for...of is the cleanest way to iterate over arrays.",
            codeExamples: [{ language: "javascript", code: `for (const fruit of ["apple", "pear"]) {\n  console.log(fruit);\n}`, output: "apple\npear" }],
            practiceQuestions: ["Write a for loop that logs numbers 1 through 5."],
          },
          {
            title: "Functions",
            content:
              "Functions are reusable blocks of code. They can be declared or written as arrow functions.",
            codeExamples: [{ language: "javascript", code: `function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));`, output: "5" }],
            practiceQuestions: ["Write an arrow function `square` that returns x * x."],
          },
          {
            title: "Arrays",
            content:
              "Arrays store ordered lists of values and come with useful methods like map, filter, and reduce.",
            codeExamples: [{ language: "javascript", code: `const nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled);`, output: "[2, 4, 6]" }],
            practiceQuestions: ["Use `.filter()` to get only even numbers from `[1,2,3,4,5,6]`."],
          },
          {
            title: "Objects",
            content: "Objects store key-value pairs. Access values with dot notation or bracket notation.",
            codeExamples: [{ language: "javascript", code: `const user = { name: "Alex", age: 25 };\nconsole.log(user.name);`, output: "Alex" }],
            practiceQuestions: ["Create an object `car` with `brand` and `year` properties, then log both."],
          },
        ],
      },
      {
        title: "JavaScript Intermediate",
        level: "Intermediate",
        lessons: [
          {
            title: "DOM Selection",
            content: "Use `document.querySelector` to select elements from the page, and `document.querySelectorAll` for multiple matches.",
            codeExamples: [{ language: "javascript", code: `const btn = document.querySelector("#submit");\nbtn.addEventListener("click", () => alert("Clicked!"));` }],
            practiceQuestions: ["Select all `<p>` tags using `querySelectorAll`."],
          },
          {
            title: "Events",
            content: "addEventListener attaches behavior to user actions like click, input, and submit without overwriting existing handlers.",
            codeExamples: [{ language: "javascript", code: `input.addEventListener("input", (e) => {\n  console.log(e.target.value);\n});` }],
            practiceQuestions: ["Attach a 'mouseover' listener to a div that logs 'Hovered!'."],
          },
          {
            title: "ES6+ Syntax",
            content: "Template literals (`${}`), destructuring, and the spread operator make modern JavaScript more concise and readable.",
            codeExamples: [{ language: "javascript", code: `const { name, age } = { name: "Alex", age: 25 };\nconsole.log(\`\${name} is \${age}\`);`, output: "Alex is 25" }],
            practiceQuestions: ["Destructure `first` and `second` out of the array `[10, 20, 30]`."],
          },
          {
            title: "Array Methods Deep Dive",
            content: "reduce() folds an array down to a single value, and find()/some()/every() search or test elements against a condition.",
            codeExamples: [{ language: "javascript", code: `const total = [1,2,3].reduce((sum, n) => sum + n, 0);\nconsole.log(total);`, output: "6" }],
            practiceQuestions: ["Use `.reduce()` to find the maximum value in `[4, 9, 2, 7]`."],
          },
        ],
      },
      {
        title: "Asynchronous JavaScript",
        level: "Advanced",
        lessons: [
          {
            title: "Promises",
            content: "A Promise represents a value that may not be available yet. It has three states: pending, fulfilled, and rejected.",
            codeExamples: [{ language: "javascript", code: `const wait = new Promise((resolve) => {\n  setTimeout(() => resolve("done"), 1000);\n});\nwait.then(console.log);` }],
            practiceQuestions: ["Create a Promise that rejects after 1 second with the message 'timeout'."],
          },
          {
            title: "Async/Await",
            content: "async/await is syntax sugar over Promises that lets asynchronous code read like synchronous code.",
            codeExamples: [{ language: "javascript", code: `async function getUser() {\n  const res = await fetch("/api/user");\n  return res.json();\n}` }],
            practiceQuestions: ["Rewrite a `.then()` chain of two fetch calls using async/await."],
          },
          {
            title: "The Fetch API",
            content: "fetch() makes HTTP requests and returns a Promise that resolves to a Response object, which you typically parse with .json().",
            codeExamples: [{ language: "javascript", code: `fetch("/api/courses")\n  .then(res => res.json())\n  .then(data => console.log(data));` }],
            practiceQuestions: ["Write a fetch call to POST JSON data to '/api/login'."],
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------
  // PYTHON
  // ----------------------------------------------------------
  {
    title: "Python",
    description: "A beginner-friendly introduction to Python syntax, data structures, and scripting.",
    category: "Programming Languages",
    language: "Python",
    difficulty: "Beginner",
    duration: "10 hours",
    modules: [
      {
        title: "Python Basics",
        level: "Beginner",
        lessons: [
          {
            title: "Variables and Types",
            content: "Python is dynamically typed — variables don't need an explicit type declaration.",
            codeExamples: [{ language: "python", code: `name = "Alex"\nage = 25\nprint(name, age)`, output: "Alex 25" }],
            practiceQuestions: ["Create a variable `pi` set to 3.14 and print its type using `type()`."],
          },
          {
            title: "Conditionals",
            content: "if, elif, and else run code based on conditions. Python uses indentation instead of curly braces to define blocks.",
            codeExamples: [{ language: "python", code: `age = 20\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")`, output: "Adult" }],
            practiceQuestions: ["Write an if/elif/else that prints 'positive', 'negative', or 'zero'."],
          },
          {
            title: "Loops",
            content: "for loops iterate over sequences like lists and ranges. while loops repeat until a condition becomes false.",
            codeExamples: [{ language: "python", code: `for i in range(3):\n    print(i)`, output: "0\n1\n2" }],
            practiceQuestions: ["Write a while loop that counts down from 5 to 1."],
          },
          {
            title: "Functions",
            content: "def defines a function. Python functions can have default argument values and return multiple values as a tuple.",
            codeExamples: [{ language: "python", code: `def add(a, b=0):\n    return a + b\n\nprint(add(2, 3))`, output: "5" }],
            practiceQuestions: ["Write a function `is_even(n)` that returns True or False."],
          },
          {
            title: "Lists",
            content: "Lists are ordered, mutable collections. Common operations include append(), slicing, and list comprehensions.",
            codeExamples: [{ language: "python", code: `nums = [1, 2, 3]\nnums.append(4)\nprint(nums)`, output: "[1, 2, 3, 4]" }],
            practiceQuestions: ["Use a list comprehension to square every number in `[1,2,3,4]`."],
          },
          {
            title: "Dictionaries",
            content: "Dictionaries store key-value pairs, similar to objects in JavaScript. Access values with square brackets or .get().",
            codeExamples: [{ language: "python", code: `user = {"name": "Alex", "age": 25}\nprint(user["name"])`, output: "Alex" }],
            practiceQuestions: ["Create a dictionary `car` with keys `brand` and `year`, then print both values."],
          },
        ],
      },
      {
        title: "Python Intermediate",
        level: "Intermediate",
        lessons: [
          {
            title: "Error Handling",
            content: "try/except catches exceptions so a program can handle errors gracefully instead of crashing.",
            codeExamples: [{ language: "python", code: `try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")`, output: "Cannot divide by zero" }],
            practiceQuestions: ["Write a try/except that catches a `ValueError` from `int('abc')`."],
          },
          {
            title: "File Handling",
            content: "The `with open(...)` pattern safely opens and automatically closes files, whether reading or writing.",
            codeExamples: [{ language: "python", code: `with open("notes.txt", "w") as f:\n    f.write("Hello, file!")` }],
            practiceQuestions: ["Write code that reads all lines from a file called 'data.txt'."],
          },
          {
            title: "Classes & OOP",
            content: "class defines a blueprint for objects. __init__ is the constructor, and self refers to the instance.",
            codeExamples: [{ language: "python", code: `class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        return f"{self.name} says woof!"` }],
            practiceQuestions: ["Create a `Car` class with a `brand` attribute and a `honk()` method."],
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------
  // SQL
  // ----------------------------------------------------------
  {
    title: "SQL",
    description: "Query and manage relational databases: SELECT, filtering, joins, and aggregate functions.",
    category: "Databases",
    language: "SQL",
    difficulty: "Beginner",
    duration: "6 hours",
    modules: [
      {
        title: "SQL Basics",
        level: "Beginner",
        lessons: [
          {
            title: "Introduction to SQL",
            content: "SQL (Structured Query Language) is used to communicate with relational databases made up of tables, rows, and columns.",
            codeExamples: [{ language: "sql", code: `SELECT * FROM students;` }],
            practiceQuestions: ["Write a query that selects all columns from a table called 'orders'."],
          },
          {
            title: "SELECT & WHERE",
            content: "SELECT chooses which columns to return, and WHERE filters rows based on a condition.",
            codeExamples: [{ language: "sql", code: `SELECT name, age FROM students WHERE age > 18;` }],
            practiceQuestions: ["Select 'title' and 'price' from a 'products' table where price is under 50."],
          },
          {
            title: "ORDER BY & LIMIT",
            content: "ORDER BY sorts results (ASC or DESC), and LIMIT restricts how many rows are returned.",
            codeExamples: [{ language: "sql", code: `SELECT * FROM students ORDER BY age DESC LIMIT 5;` }],
            practiceQuestions: ["Write a query returning the 3 cheapest products, sorted ascending by price."],
          },
          {
            title: "INSERT INTO",
            content: "INSERT INTO adds new rows to a table by specifying columns and matching values.",
            codeExamples: [{ language: "sql", code: `INSERT INTO students (name, age) VALUES ('Alex', 25);` }],
            practiceQuestions: ["Write an INSERT statement adding a new product with a name and price."],
          },
        ],
      },
      {
        title: "SQL Intermediate",
        level: "Intermediate",
        lessons: [
          {
            title: "UPDATE & DELETE",
            content: "UPDATE modifies existing rows and DELETE removes them — both should always be paired with a WHERE clause to avoid affecting every row.",
            codeExamples: [{ language: "sql", code: `UPDATE students SET age = 26 WHERE name = 'Alex';\nDELETE FROM students WHERE age < 0;` }],
            practiceQuestions: ["Write an UPDATE that sets a product's price to 0 where its stock is 0."],
          },
          {
            title: "JOIN",
            content: "JOIN combines rows from two or more tables based on a related column, most commonly with INNER JOIN.",
            codeExamples: [{ language: "sql", code: `SELECT orders.id, students.name\nFROM orders\nJOIN students ON orders.student_id = students.id;` }],
            practiceQuestions: ["Write a JOIN between 'orders' and 'products' on 'product_id'."],
          },
          {
            title: "GROUP BY & Aggregates",
            content: "GROUP BY groups rows sharing a value so aggregate functions like COUNT(), SUM(), and AVG() can summarize each group.",
            codeExamples: [{ language: "sql", code: `SELECT category, COUNT(*) FROM products GROUP BY category;` }],
            practiceQuestions: ["Write a query showing the average price per product category."],
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------
  // JAVA
  // ----------------------------------------------------------
  {
    title: "Java",
    description: "A structured introduction to Java: syntax, control flow, and object-oriented basics.",
    category: "Programming Languages",
    language: "Java",
    difficulty: "Beginner",
    duration: "10 hours",
    modules: [
      {
        title: "Java Basics",
        level: "Beginner",
        lessons: [
          {
            title: "Introduction to Java",
            content: "Java is a statically-typed, object-oriented language. Every application starts from a `main` method inside a class.",
            codeExamples: [{ language: "java", code: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, World!");\n  }\n}`, output: "Hello, World!" }],
            practiceQuestions: ["Write a Java program that prints your name."],
          },
          {
            title: "Variables & Data Types",
            content: "Java requires explicit types like int, double, boolean, and String when declaring variables.",
            codeExamples: [{ language: "java", code: `int age = 25;\nString name = "Alex";\ndouble price = 9.99;` }],
            practiceQuestions: ["Declare an int `count` and a boolean `isActive`, then print both."],
          },
          {
            title: "Operators",
            content: "Java supports arithmetic (+, -, *, /, %), comparison (==, !=, >), and logical (&&, ||, !) operators.",
            codeExamples: [{ language: "java", code: `int a = 10, b = 3;\nSystem.out.println(a % b); // remainder`, output: "1" }],
            practiceQuestions: ["Write an expression checking if a number is divisible by 3 using %."],
          },
          {
            title: "Control Flow",
            content: "if/else if/else branches execution based on boolean conditions, just like in most C-family languages.",
            codeExamples: [{ language: "java", code: `int age = 20;\nif (age >= 18) {\n  System.out.println("Adult");\n} else {\n  System.out.println("Minor");\n}`, output: "Adult" }],
            practiceQuestions: ["Write an if/else that prints 'Pass' or 'Fail' based on a score >= 50."],
          },
          {
            title: "Loops",
            content: "for, while, and do-while loops repeat blocks of code. for is most common when the number of iterations is known.",
            codeExamples: [{ language: "java", code: `for (int i = 0; i < 3; i++) {\n  System.out.println(i);\n}`, output: "0\n1\n2" }],
            practiceQuestions: ["Write a for loop that prints even numbers from 0 to 10."],
          },
        ],
      },
      {
        title: "Java Intermediate",
        level: "Intermediate",
        lessons: [
          {
            title: "Methods",
            content: "Methods are reusable blocks of code defined inside a class, with a return type, name, and parameters.",
            codeExamples: [{ language: "java", code: `static int add(int a, int b) {\n  return a + b;\n}` }],
            practiceQuestions: ["Write a method `isEven(int n)` that returns a boolean."],
          },
          {
            title: "Classes & Objects",
            content: "A class is a blueprint; objects are instances of it. Fields hold state, and constructors initialize new objects.",
            codeExamples: [{ language: "java", code: `class Dog {\n  String name;\n  Dog(String name) { this.name = name; }\n  void bark() { System.out.println(name + " says woof!"); }\n}` }],
            practiceQuestions: ["Create a `Car` class with a `brand` field and a `honk()` method."],
          },
          {
            title: "Arrays",
            content: "Arrays hold a fixed-size, ordered collection of elements of the same type, accessed via a zero-based index.",
            codeExamples: [{ language: "java", code: `int[] nums = {1, 2, 3};\nSystem.out.println(nums[0]);`, output: "1" }],
            practiceQuestions: ["Create an int array of 5 numbers and print their sum using a loop."],
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------
  // C++
  // ----------------------------------------------------------
  {
    title: "C++",
    slug: "cpp",
    description: "Learn C++ fundamentals: syntax, control flow, functions, and pointers.",
    category: "Programming Languages",
    language: "C++",
    difficulty: "Beginner",
    duration: "10 hours",
    modules: [
      {
        title: "C++ Basics",
        level: "Beginner",
        lessons: [
          {
            title: "Introduction to C++",
            content: "C++ is a compiled, statically-typed language. Programs start execution from the `main()` function.",
            codeExamples: [{ language: "cpp", code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello, World!";\n  return 0;\n}`, output: "Hello, World!" }],
            practiceQuestions: ["Write a C++ program that prints your favorite number."],
          },
          {
            title: "Variables & Data Types",
            content: "Common C++ types include int, double, char, bool, and string (from <string>). Types must be declared explicitly.",
            codeExamples: [{ language: "cpp", code: `int age = 25;\ndouble price = 9.99;\nchar grade = 'A';` }],
            practiceQuestions: ["Declare a double `pi` and a char `letter`, then print both with cout."],
          },
          {
            title: "Input & Output",
            content: "cout sends output to the console, and cin reads user input, both using the << and >> stream operators.",
            codeExamples: [{ language: "cpp", code: `int age;\ncout << "Enter your age: ";\ncin >> age;\ncout << "You are " << age;` }],
            practiceQuestions: ["Write code that reads a name from cin and greets the user."],
          },
          {
            title: "Control Flow",
            content: "if/else if/else statements branch execution based on boolean conditions.",
            codeExamples: [{ language: "cpp", code: `int age = 20;\nif (age >= 18) {\n  cout << "Adult";\n} else {\n  cout << "Minor";\n}`, output: "Adult" }],
            practiceQuestions: ["Write an if/else that prints whether a number is positive or negative."],
          },
          {
            title: "Loops",
            content: "for, while, and do-while loops repeat a block of code until a condition is false.",
            codeExamples: [{ language: "cpp", code: `for (int i = 0; i < 3; i++) {\n  cout << i << " ";\n}`, output: "0 1 2" }],
            practiceQuestions: ["Write a while loop that sums numbers from 1 to 10."],
          },
        ],
      },
      {
        title: "C++ Intermediate",
        level: "Intermediate",
        lessons: [
          {
            title: "Functions",
            content: "Functions in C++ have an explicit return type and parameter types, and must be declared before use (or forward-declared).",
            codeExamples: [{ language: "cpp", code: `int add(int a, int b) {\n  return a + b;\n}` }],
            practiceQuestions: ["Write a function `isEven(int n)` that returns a bool."],
          },
          {
            title: "Arrays",
            content: "Arrays store a fixed-size sequence of same-typed elements, accessed by a zero-based index.",
            codeExamples: [{ language: "cpp", code: `int nums[3] = {1, 2, 3};\ncout << nums[0];`, output: "1" }],
            practiceQuestions: ["Create an array of 5 integers and print their sum using a loop."],
          },
          {
            title: "Pointers (Introduction)",
            content: "A pointer stores the memory address of a variable. The & operator gets an address, and * dereferences a pointer to access its value.",
            codeExamples: [{ language: "cpp", code: `int x = 10;\nint* p = &x;\ncout << *p; // 10`, output: "10" }],
            practiceQuestions: ["Declare an int variable and a pointer to it, then print the value via the pointer."],
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------
  // C
  // ----------------------------------------------------------
  {
    title: "C",
    description: "The foundational systems language: variables, control flow, functions, and pointers.",
    category: "Programming Languages",
    language: "C",
    difficulty: "Beginner",
    duration: "10 hours",
    modules: [
      {
        title: "C Basics",
        level: "Beginner",
        lessons: [
          {
            title: "Introduction to C",
            content: "C is a low-level, compiled language that underlies most operating systems. Every program starts execution in `main()`.",
            codeExamples: [{ language: "c", code: `#include <stdio.h>\n\nint main() {\n  printf("Hello, World!");\n  return 0;\n}`, output: "Hello, World!" }],
            practiceQuestions: ["Write a C program that prints your name."],
          },
          {
            title: "Variables & Data Types",
            content: "C's basic types include int, float, double, and char. Variables must be declared with a type before use.",
            codeExamples: [{ language: "c", code: `int age = 25;\nfloat price = 9.99;\nchar grade = 'A';` }],
            practiceQuestions: ["Declare an int and a float, then print both using printf."],
          },
          {
            title: "Operators",
            content: "C supports arithmetic, relational (==, !=, <), and logical (&&, ||, !) operators, similar to most C-family languages.",
            codeExamples: [{ language: "c", code: `int a = 10, b = 3;\nprintf("%d", a % b); // remainder`, output: "1" }],
            practiceQuestions: ["Write an expression checking if a number is even using %."],
          },
          {
            title: "Control Flow",
            content: "if/else if/else statements branch execution. C treats any non-zero value as 'true'.",
            codeExamples: [{ language: "c", code: `int age = 20;\nif (age >= 18) {\n  printf("Adult");\n} else {\n  printf("Minor");\n}`, output: "Adult" }],
            practiceQuestions: ["Write an if/else that prints whether a number is positive or negative."],
          },
          {
            title: "Loops",
            content: "for, while, and do-while loops repeat code. for is typically used when the number of iterations is known ahead of time.",
            codeExamples: [{ language: "c", code: `for (int i = 0; i < 3; i++) {\n  printf("%d ", i);\n}`, output: "0 1 2" }],
            practiceQuestions: ["Write a for loop that prints numbers 10 down to 1."],
          },
        ],
      },
      {
        title: "C Intermediate",
        level: "Intermediate",
        lessons: [
          {
            title: "Functions",
            content: "C functions have an explicit return type and must be declared (via a prototype) before they're used if defined later in the file.",
            codeExamples: [{ language: "c", code: `int add(int a, int b) {\n  return a + b;\n}` }],
            practiceQuestions: ["Write a function `isEven(int n)` that returns 1 or 0."],
          },
          {
            title: "Arrays",
            content: "Arrays are a fixed-size block of contiguous memory holding elements of the same type, accessed by index.",
            codeExamples: [{ language: "c", code: `int nums[3] = {1, 2, 3};\nprintf("%d", nums[0]);`, output: "1" }],
            practiceQuestions: ["Create an array of 5 ints and print their sum using a loop."],
          },
          {
            title: "Pointers (Introduction)",
            content: "A pointer holds a memory address. & gets the address of a variable, and * dereferences a pointer to get the value stored there.",
            codeExamples: [{ language: "c", code: `int x = 10;\nint *p = &x;\nprintf("%d", *p); // 10`, output: "10" }],
            practiceQuestions: ["Declare an int and a pointer to it, then print the value through the pointer."],
          },
        ],
      },
    ],
  },
];

const run = async () => {
  try {
    await connectDB();

    console.log("Removing old Course indexes...");
    try {
      await Course.collection.dropIndexes();
      console.log("Old Course indexes removed.");
    } catch {
      console.log("Course indexes could not be removed or no indexes exist.");
    }
    await Course.syncIndexes();
    console.log("Course indexes recreated.");

    console.log("Clearing existing data...");
    await Promise.all([
      User.deleteMany(),
      Course.deleteMany(),
      Module.deleteMany(),
      Lesson.deleteMany(),
    ]);

    console.log("Creating users...");
    const admin = await User.create({
      name: "Admin",
      email: "admin@eschool.dev",
      password: "Admin123!",
      role: "admin",
      isEmailVerified: true,
    });

    await User.create({
      name: "Sam Student",
      email: "student@eschool.dev",
      password: "Student123!",
      role: "student",
      isEmailVerified: true,
    });

    console.log(`Creating ${courseDefs.length} courses with full content...`);

    let totalModules = 0;
    let totalLessons = 0;

    for (let ci = 0; ci < courseDefs.length; ci++) {
      const def = courseDefs[ci];
      const course = await Course.create({
        title: def.title,
        slug: def.slug || slugify(def.title),
        description: def.description,
        category: def.category,
        language: def.language,
        difficulty: def.difficulty,
        duration: def.duration,
        order: ci + 1,
        createdBy: admin._id,
      });

      for (let mi = 0; mi < def.modules.length; mi++) {
        const modDef = def.modules[mi];
        const courseModule = await Module.create({
          course: course._id,
          title: modDef.title,
          level: modDef.level,
          order: mi + 1,
        });
        totalModules++;

        for (let li = 0; li < modDef.lessons.length; li++) {
          const lessonDef = modDef.lessons[li];
          await Lesson.create({
            course: course._id,
            module: courseModule._id,
            title: lessonDef.title,
            slug: slugify(lessonDef.title),
            content: lessonDef.content,
            codeExamples: lessonDef.codeExamples || [],
            practiceQuestions: lessonDef.practiceQuestions || [],
            order: li + 1,
          });
          totalLessons++;
        }
      }

      console.log(`  \u2713 ${def.title} (${def.modules.length} modules)`);
    }

    console.log("");
    console.log("======================================");
    console.log("        SEED COMPLETE SUCCESSFULLY");
    console.log("======================================");
    console.log("");
    console.log(`Courses:  ${courseDefs.length}`);
    console.log(`Modules:  ${totalModules}`);
    console.log(`Lessons:  ${totalLessons}`);
    console.log("");
    console.log("Admin login:   admin@eschool.dev / Admin123!");
    console.log("Student login: student@eschool.dev / Student123!");
    console.log("");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("");
    console.error("======================================");
    console.error("           SEED ERROR");
    console.error("======================================");
    console.error("");
    console.error(error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

run();
