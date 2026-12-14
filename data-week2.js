/* IT112 — Week 3: Basic Concepts and Syntax, Week 4: Control Structures: Selection
   All content comes from the Week 3 and Week 4 PDF handouts. */
window.MODULE_DATA = window.MODULE_DATA || {};

window.MODULE_DATA[3] = {
  n: 3,
  label: "Week 3",
  title: "Basic Concepts and Syntax",
  blurb: "C syntax, tokens, identifiers, variables, data types, format specifiers, input and output, and operators.",
  concepts: [
    {
      id: "w3-syntax",
      topic: "Syntax",
      title: "Syntax",
      def: "Syntax is the set of rules that define the correct structure and arrangement of elements in a programming language.",
      body: [
        "Syntax controls how keywords, operators, symbols, punctuation and other parts are combined to form valid expressions, statements and whole programs that a compiler or interpreter can understand and run.",
        "Each programming language has its own syntax. What works in one language may not work in another.",
        "A simple C program shows the parts: the header #include <stdio.h>, the function int main(), and the body with printf(\"Hello World!\"); inside braces."
      ],
      terms: [
        ["Syntax", "The rules for the correct structure of a program."],
        ["Statement", "One complete instruction in a program."],
        ["Compiler or interpreter", "A tool that reads code and checks it against the syntax rules."]
      ],
      example: "printf(\"Hello World!\"); is valid in C, but the same line with a missing semicolon gives an error.",
      mistake: "Do not assume C syntax works in another language, because each language has its own rules."
    },
    {
      id: "w3-semicolons",
      topic: "Tokens in C",
      title: "Semicolons and Comments",
      def: "A semicolon ends a statement, and a comment is helping text that the compiler ignores.",
      body: [
        "The semicolon is a statement terminator. Each individual statement must end with one, because it marks the end of one logical entity.",
        "Comments are notes for the reader. The compiler ignores them. A single-line comment starts with // and runs to the end of the line.",
        "A multi-line comment starts with /* and ends with */. It can cover many lines, including code."
      ],
      terms: [
        ["Semicolon", "The character that ends a statement in C."],
        ["Comment", "Text in the code that the compiler ignores."],
        ["Single-line comment", "A comment from // to the end of the line."],
        ["Multi-line comment", "A comment between /* and */."]
      ],
      example: "int age = 18; // the age of the user",
      mistake: "Do not forget the semicolon at the end of a statement, because the compiler reads the next line as part of the same statement."
    },
    {
      id: "w3-identifiers",
      topic: "Tokens in C",
      title: "Identifiers and Keywords",
      def: "An identifier is a name you give to a variable, function, array or other item. A keyword is a reserved word with a fixed meaning.",
      body: [
        "Identifiers name program elements so you can refer to them later, for example int money; or double accountBalance;.",
        "An identifier can contain uppercase and lowercase letters, digits and the underscore. The first character must be a letter or an underscore. Identifiers are case-sensitive, so age and Age are different names.",
        "An identifier cannot be a keyword. Keywords are predefined, reserved words with special meaning to the compiler, such as int, double, return, if and while.",
        "In int money;, int is a keyword that says money is a variable of type int. In double accountBalance;, double is a keyword that says the variable has type double."
      ],
      terms: [
        ["Identifier", "A name given to a variable, function or other program element."],
        ["Keyword", "A reserved word with special meaning to the compiler."],
        ["Case-sensitive", "Names that differ in letter case are different names."]
      ],
      example: "total_amount and totalAmount are valid identifiers, but 2total is not, because it starts with a digit.",
      mistake: "Do not name a variable int, because keywords cannot be used as identifiers."
    },
    {
      id: "w3-whitespace",
      topic: "Tokens in C",
      title: "Whitespace and Escape Sequences",
      def: "Whitespace is the spaces, tabs, newlines and comments that separate the parts of a statement.",
      body: [
        "Whitespace tells the compiler where one element ends and the next begins. In int money; there must be at least one whitespace character, usually a space, between int and money.",
        "Escape sequences format the text shown on screen. \\n moves to a new line, and \\t adds a tab.",
        "Escape sequences go inside the string, so printf(\"Line one\\nLine two\"); prints two lines."
      ],
      terms: [
        ["Whitespace", "Spaces, tabs, newlines and comments used to separate parts of a statement."],
        ["\\n", "The escape sequence for a new line."],
        ["\\t", "The escape sequence for a tab."]
      ],
      example: "printf(\"Name:\\tJuan\\nAge:\\t18\\n\"); prints two labelled lines.",
      mistake: "Do not write intmoney instead of int money, because the compiler must see a space between the keyword and the name."
    },
    {
      id: "w3-variables",
      topic: "Variables and data types",
      title: "Variables",
      def: "A variable is a named storage location in memory that holds data which can change while the program runs.",
      body: [
        "To use a variable you declare it with a type. int age; declares a variable named age of type int.",
        "You can also initialize a variable with a value when you declare it, as in int age = 25;. You may declare first and assign later: int myNum; then myNum = 15;.",
        "The type decides how much space the variable takes and how its bits are read."
      ],
      terms: [
        ["Variable", "A named storage location for data that can change."],
        ["Declaration", "Telling the compiler the name and type of a variable."],
        ["Initialization", "Giving a variable its first value when it is declared."],
        ["Assignment", "Putting a value into a variable."]
      ],
      example: "int myNum = 15; declares the variable and gives it the value 15 in one line.",
      mistake: "Do not use a variable before you declare it, because the compiler does not yet know its name or type."
    },
    {
      id: "w3-datatypes",
      topic: "Variables and data types",
      title: "Data Types",
      def: "A data type tells the compiler what kind of value a variable holds, how much space it takes, and how its bits are read.",
      body: [
        "Basic data types hold single values such as a whole number, a decimal number or one character.",
        "Derived data types are built from other types. An array is a collection of elements of the same type, such as int numbers[5];. A pointer stores the memory address of another variable, such as int *ptr;.",
        "Type modifiers change a basic type. short is for smaller integers, long is for larger integers, and unsigned is for values that cannot be negative."
      ],
      terms: [
        ["Data type", "The kind of value a variable holds."],
        ["Array", "A collection of elements of the same type."],
        ["Pointer", "A variable that stores the memory address of another variable."],
        ["short", "A modifier for smaller integers."],
        ["long", "A modifier for larger integers."],
        ["unsigned", "A modifier for values that are not negative."]
      ],
      example: "int numbers[5]; declares an array of five integers, and int *ptr; declares a pointer to an int.",
      mistake: "Do not store a decimal value in an int, because the fraction is lost."
    },
    {
      id: "w3-specifiers",
      topic: "Input and output",
      title: "Format Specifiers",
      def: "A format specifier is a code in printf or scanf that tells the program what type of value to read or show.",
      body: [
        "The common specifiers are %d for an int, %f for a float, %lf for a double, %c for a single char, and %s for a string.",
        "Other specifiers are %u for an unsigned integer, %ld for a long integer, and %p for a memory address.",
        "The specifier must match the type of the variable. A mismatch gives wrong output or undefined behavior."
      ],
      terms: [
        ["Format specifier", "A code that tells printf or scanf the type of a value."],
        ["%d", "The specifier for an integer."],
        ["%f", "The specifier for a float, with six digits after the decimal by default."],
        ["%lf", "The specifier for a double."],
        ["%c", "The specifier for a single character."],
        ["%s", "The specifier for a string."],
        ["%p", "The specifier for a memory address."]
      ],
      example: "printf(\"%d\", 25); shows 25, and printf(\"%f\", 2.5); shows 2.500000.",
      mistake: "Do not use %d for a decimal number, because the value is read as an integer."
    },
    {
      id: "w3-io",
      topic: "Input and output",
      title: "printf and scanf",
      def: "printf shows output on the console, and scanf reads input from the console.",
      body: [
        "printf displays text and values. Its syntax needs the stdio.h header, then int main(), then the call inside the body: printf(\"Hi!\");.",
        "scanf reads a value into a variable. It needs the address of the variable, so the name takes an ampersand: scanf(\"%d\", &age);.",
        "The ampersand matters. Without it, scanf receives a copy of the value instead of the place to store the input."
      ],
      terms: [
        ["printf", "The function that displays output to the console."],
        ["scanf", "The function that reads input from the console."],
        ["&", "The address operator used with scanf to pass the place to store a value."],
        ["console", "The text screen where a program reads and shows data."]
      ],
      example: "printf(\"Enter your age: \"); scanf(\"%d\", &age); asks for a number and stores it in age.",
      mistake: "Do not write scanf(\"%d\", age) without the ampersand, because scanf needs the address of the variable."
    },
    {
      id: "w3-operators",
      topic: "Operators",
      title: "Operators in C",
      def: "An operator is a symbol that performs an operation on one or more values.",
      body: [
        "Arithmetic operators do math: + adds, - subtracts, * multiplies, / divides, and % gives the remainder. The increment ++ and decrement -- operators add or subtract one.",
        "Assignment operators store a value. = assigns, and compound forms such as += add to the current value and store the result.",
        "Comparison operators compare two values and give true or false: ==, !=, <, >, <= and >=.",
        "Logical operators combine conditions: && means and, || means or, and ! means not."
      ],
      terms: [
        ["Arithmetic operator", "An operator that does math, such as + or *."],
        ["Assignment operator", "An operator that stores a value, such as = or +=."],
        ["Comparison operator", "An operator that compares two values, such as == or >."],
        ["Logical operator", "An operator that combines conditions, such as &&, || or !."],
        ["%", "The modulus operator that gives the remainder of a division."]
      ],
      example: "int sum = a + b; uses arithmetic, and if (age >= 18 && age <= 60) uses comparison and logical operators.",
      mistake: "Do not use = when you mean ==, because = assigns a value and == compares two values."
    }
  ],
  questions: {
    mc: [
      { q: "What does a semicolon do in C?", o: ["It ends a statement", "It starts a comment", "It joins two strings", "It prints a new line"], a: 0, r: "The semicolon is the statement terminator in C.", c: "w3-semicolons" },
      { q: "Which comment form runs to the end of the line?", o: ["//", "/*", "#", "<!--"], a: 0, r: "A single-line comment starts with // and runs to the end of the line.", c: "w3-semicolons" },
      { q: "Which is a valid identifier in C?", o: ["total_amount", "2total", "int", "total-amount"], a: 0, r: "An identifier may contain letters, digits and underscores, and must start with a letter or underscore. It cannot be a keyword.", c: "w3-identifiers" },
      { q: "Which escape sequence moves the output to a new line?", o: ["\\n", "\\t", "\\s", "\\0"], a: 0, r: "The \\n escape sequence starts a new line.", c: "w3-whitespace" },
      { q: "Which line declares and initializes a variable in one statement?", o: ["int age = 25;", "int age;", "age = 25;", "int 25 = age;"], a: 0, r: "int age = 25; declares the variable and gives it a value at the same time.", c: "w3-variables" },
      { q: "What is an array?", o: ["A collection of elements of the same type", "A memory address of a variable", "A reserved word in C", "A comment line"], a: 0, r: "An array is a collection of elements of the same type, such as int numbers[5];.", c: "w3-datatypes" },
      { q: "Which format specifier is used for a string?", o: ["%s", "%c", "%d", "%f"], a: 0, r: "%s is the specifier for a string, which is a sequence of characters.", c: "w3-specifiers" },
      { q: "Which specifier reads a double with more precision?", o: ["%lf", "%d", "%u", "%c"], a: 0, r: "%lf is used for a double, which is a long float with more precision.", c: "w3-specifiers" },
      { q: "Why does scanf need the ampersand before a variable name?", o: ["It passes the address where the value is stored", "It prints the value", "It blocks the input", "It clears the variable"], a: 0, r: "scanf needs the address of the variable so it can store the input there.", c: "w3-io" },
      { q: "Which operator gives the remainder of a division?", o: ["%", "/", "*", "&"], a: 0, r: "The modulus operator % gives the remainder.", c: "w3-operators" }
    ],
    id: [
      { q: "What do you call the rules that define the structure of a programming language?", a: "syntax", r: "Syntax is the set of rules for the correct structure of a program.", c: "w3-syntax" },
      { q: "What do you call a name given to a variable, function or other program element?", a: "identifier", r: "Identifiers name program elements such as variables and functions.", c: "w3-identifiers" },
      { q: "What type of variable stores the memory address of another variable?", a: "pointer", r: "A pointer stores the memory address of another variable.", c: "w3-datatypes" },
      { q: "Which function displays output on the console?", a: "printf", r: "printf displays output to the console.", c: "w3-io" },
      { q: "Which function reads formatted input from the console?", a: "scanf", r: "scanf reads input from the console using a format specifier.", c: "w3-io" },
      { q: "What modifier is used for values that cannot be negative?", a: "unsigned", r: "unsigned is a type modifier for non-negative values.", c: "w3-datatypes" }
    ]
  }
};

window.MODULE_DATA[4] = {
  n: 4,
  label: "Week 4",
  title: "Control Structures: Selection",
  blurb: "Conditional statements: the if statement, the if-else statement and the switch statement.",
  concepts: [
    {
      id: "w4-conditional",
      topic: "Conditional statements",
      title: "Conditional Statements",
      def: "A conditional statement runs a block of code only when a condition is true.",
      body: [
        "A condition is a test that gives true or false. The program checks the test and chooses which block to run.",
        "C has three selection statements: the if statement, the if-else statement and the switch statement.",
        "Selection lets one program handle many inputs, instead of running the same steps every time."
      ],
      terms: [
        ["Conditional statement", "A statement that runs code only when a condition is true."],
        ["Condition", "A test that gives true or false."],
        ["Selection", "Choosing which block of code to run."]
      ],
      example: "A program prints Pass only when the grade is 75 or higher.",
      mistake: "Do not think a condition must be a comparison only, because any expression with a non-zero value counts as true in C."
    },
    {
      id: "w4-if",
      topic: "Conditional statements",
      title: "if and if-else",
      def: "The if statement runs a block when a condition is true, and if-else also gives a block for the false case.",
      body: [
        "The if statement checks a condition in parentheses and runs the block in braces only when the condition is true.",
        "The if-else statement adds an else block. That block runs when the condition is false, so one of the two blocks always runs.",
        "You can chain tests with else if. C checks them in order and runs the first block whose condition is true. If no test is true, the final else runs."
      ],
      terms: [
        ["if", "The statement that runs a block when a condition is true."],
        ["else", "The block that runs when the if condition is false."],
        ["else if", "An extra test used after a failed if condition."]
      ],
      example: "if (grade >= 75) { printf(\"Pass\"); } else { printf(\"Fail\"); } prints one of the two messages.",
      mistake: "Do not put a semicolon right after the condition, because the if then has an empty body and the block runs every time."
    },
    {
      id: "w4-switch",
      topic: "Conditional statements",
      title: "switch Statement",
      def: "A switch statement compares one value against a list of case labels and runs the matching case.",
      body: [
        "switch tests one integer or character value. Each case holds one possible value, and the matching case runs.",
        "The break statement stops the flow at the end of a case. Without break, the program falls through and runs the next case too.",
        "The default label runs when no case matches. It handles invalid input, such as a number outside 1 to 7 in a day-of-the-week program."
      ],
      terms: [
        ["switch", "A statement that selects one case by comparing a value."],
        ["case", "One possible value in a switch statement."],
        ["break", "The statement that stops the flow and leaves the switch."],
        ["default", "The label that runs when no case matches."],
        ["fall through", "Running the next case because break is missing."]
      ],
      example: "A switch on a number from 1 to 7 prints the matching day, and default prints Invalid input.",
      mistake: "Do not forget break after a case, because the code then falls through into the next case."
    }
  ],
  questions: {
    mc: [
      { q: "Which three selection statements does C have?", o: ["if, if-else and switch", "for, while and do-while", "printf, scanf and puts", "int, float and char"], a: 0, r: "The conditional statements in C are the if statement, the if-else statement and the switch statement.", c: "w4-conditional" },
      { q: "When does the else block run?", o: ["When the if condition is false", "When the if condition is true", "Always, before the if", "Only inside a loop"], a: 0, r: "The else block runs when the if condition is false.", c: "w4-if" },
      { q: "What happens if a case in a switch has no break?", o: ["The flow falls through to the next case", "The program stops", "The switch is skipped", "A syntax error appears"], a: 0, r: "Without break, the program continues into the next case, which is called fall through.", c: "w4-switch" },
      { q: "Which label runs when no case matches in a switch?", o: ["default", "else", "break", "case 0"], a: 0, r: "The default label runs when no case value matches.", c: "w4-switch" },
      { q: "Which statement in a switch stops the flow at the end of a case?", o: ["break", "return", "continue", "exit"], a: 0, r: "break leaves the switch and stops fall through.", c: "w4-switch" },
      { q: "Why is a semicolon after an if condition a mistake?", o: ["The if gets an empty body", "The condition is skipped", "The else is required", "The block runs twice"], a: 0, r: "The semicolon becomes the whole body of the if, so the following block runs every time.", c: "w4-if" }
    ],
    id: [
      { q: "Which statement compares one value against a list of cases?", a: "switch", alt: ["switch statement"], r: "A switch statement compares a value against case labels.", c: "w4-switch" },
      { q: "Which block runs when the if condition is false?", a: "else", alt: ["else block"], r: "The else block handles the false case.", c: "w4-if" },
      { q: "What do you call running the next case because break is missing?", a: "fall through", alt: ["fallthrough", "fall-through"], r: "Missing break makes the flow fall through to the next case.", c: "w4-switch" },
      { q: "Which statement runs code only when a condition is true?", a: "if", alt: ["if statement"], r: "The if statement runs its block only when the condition is true.", c: "w4-if" }
    ]
  }
};
