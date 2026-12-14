/* IT112 — Week 1: Introduction to Programming, Week 2: Flowcharting and Algorithms
   All content comes from the Week 1 and Week 2 PDF handouts. */
window.MODULE_DATA = window.MODULE_DATA || {};

window.MODULE_DATA[1] = {
  n: 1,
  label: "Week 1",
  title: "Introduction to Programming",
  blurb: "What programming is, the kinds of programming languages, C, and the tools you need to start.",
  concepts: [
    {
      id: "w1-programming",
      topic: "Programming",
      title: "What Programming Is",
      def: "Programming is the process of designing and writing instructions that a computer can execute.",
      body: [
        "The instructions are called code. Code tells the computer how to perform a specific task, from a simple calculation to a complex simulation.",
        "Programming is a collaboration between a person and a computer. The person writes the instructions, and the computer follows them. The instructions must be in a form that the computer can understand."
      ],
      terms: [
        ["Programming", "Designing and writing instructions that a computer can execute."],
        ["Code", "The instructions a programmer writes for a computer."],
        ["Task", "The specific job the program must perform."]
      ],
      example: "A programmer writes code that adds two numbers and shows the result on the screen.",
      mistake: "Do not treat programming as typing only. The main work is designing the steps before you write them."
    },
    {
      id: "w1-language",
      topic: "Programming languages",
      title: "Programming Languages",
      def: "A programming language is a formal language made of a set of instructions that produce different kinds of output.",
      body: [
        "Developers use programming languages to write code that tells a computer how to perform a task, solve a problem or process data.",
        "A programming language also carries algorithms. It is the bridge that lets a person and a machine communicate.",
        "Languages are grouped by how close they are to the machine and by the style of programming they support."
      ],
      terms: [
        ["Programming language", "A formal language used to write instructions for a computer."],
        ["Algorithm", "A step-by-step method for solving a problem."],
        ["Output", "The result a program produces."]
      ],
      example: "C, Python, Java, JavaScript, C#, C++ and PHP are all programming languages.",
      mistake: "Do not confuse a programming language with a program. The language is the tool; the program is what you build with it."
    },
    {
      id: "w1-lowlevel",
      topic: "Types of programming languages",
      title: "Low-Level Languages",
      def: "Low-level languages are close to the hardware. They include machine language and assembly language.",
      body: [
        "Machine language is the most basic level. It is binary code made of 0s and 1s that the hardware can execute directly. It is very efficient, but very hard for a person to read, write and debug.",
        "Assembly language is one step above machine language. It uses mnemonic codes and symbols for machine-level instructions, so instead of 10101000 you write MOV A, 5.",
        "Low-level code gives the programmer direct control over hardware, but it depends on the machine and takes more effort to write."
      ],
      terms: [
        ["Machine language", "Binary code of 0s and 1s that the hardware runs directly."],
        ["Assembly language", "A low-level language that uses mnemonics in place of binary instructions."],
        ["Mnemonic", "A short, readable code such as MOV that stands for a machine instruction."]
      ],
      example: "MOV A, 5 is an assembly instruction that puts the value 5 into register A.",
      mistake: "Do not call assembly language high-level, because each instruction still matches one machine operation."
    },
    {
      id: "w1-highlevel",
      topic: "Types of programming languages",
      title: "High-Level Languages",
      def: "High-level languages are designed to be easy for people to read and write, and they are farther from the hardware.",
      body: [
        "High-level languages are easier to understand, so they take less time to write and to maintain. They must be translated before the computer can run them.",
        "They come in several styles. Procedural languages follow a sequence of well-structured procedures and functions. Object-oriented languages build a program around objects, which are instances of classes, and they support code reuse, modularity and easier maintenance.",
        "Functional languages treat computation as the evaluation of mathematical functions and avoid changing state or mutable data. Scripting languages are used for short programs that automate tasks, and they are usually interpreted rather than compiled.",
        "Declarative languages describe what the program should accomplish, not how. Logic languages such as Prolog use rules and facts, and query languages such as SQL fall in this group too."
      ],
      subs: [
        { h: "Procedural", p: "A sequence of procedures and functions that run in order." },
        { h: "Object-oriented", p: "Programs built from objects and classes, with inheritance, encapsulation and polymorphism." },
        { h: "Functional", p: "Computation as the evaluation of functions, without changing state." },
        { h: "Scripting", p: "Short programs that automate tasks and are usually interpreted." },
        { h: "Declarative", p: "Describes what the result should be, not the control flow that produces it." }
      ],
      terms: [
        ["Procedural language", "A language that runs a sequence of procedures and functions."],
        ["Object", "An instance of a class that holds data and behavior."],
        ["Class", "The template that defines the data and behavior of its objects."],
        ["Inheritance", "Building a new class on the features of an existing class."],
        ["Encapsulation", "Keeping data and the code that uses it together and hidden."],
        ["Polymorphism", "One interface used for different underlying types."],
        ["Interpreted", "Run line by line by an interpreter instead of compiled first."],
        ["Query language", "A language for asking for data, such as SQL."]
      ],
      example: "C is procedural, Java is object-oriented, Haskell is functional, and Python is often used as a scripting language.",
      mistake: "Do not say that declarative languages have no logic, because they describe the logic without naming the control flow."
    },
    {
      id: "w1-other",
      topic: "Types of programming languages",
      title: "Domain-Specific, System and Markup Languages",
      def: "These three groups cover languages built for one field, languages that control hardware, and languages that annotate text.",
      body: [
        "Domain-specific languages (DSLs) are made for one application domain. They offer high-level constructs that fit that domain well, so a task in the field takes less code.",
        "System programming languages are used to write system software that operates and controls the hardware and gives a platform for application software. They are often low-level and give the developer control over memory and hardware resources.",
        "Markup languages are not traditional programming languages. They annotate text or data and define how it is displayed or structured, instead of naming a sequence of operations. Examples are HTML, XML and Markdown."
      ],
      terms: [
        ["Domain-specific language (DSL)", "A language built for one application domain."],
        ["System programming language", "A language used to write system software that controls hardware."],
        ["Markup language", "A language that annotates and structures text or data."],
        ["System software", "Software that runs the hardware and supports application software."]
      ],
      example: "HTML marks up a web page, while C is often used to write system software.",
      mistake: "Do not call HTML a programming language, because it structures content and does not give a sequence of operations."
    },
    {
      id: "w1-c",
      topic: "The C language",
      title: "The C Language",
      def: "C is a general-purpose programming language created by Dennis Ritchie at Bell Laboratories in 1972.",
      body: [
        "C is still popular because it is a fundamental language in computer science. It is strongly linked to UNIX, since it was developed to write the UNIX operating system.",
        "Learning C builds a strong foundation in programming logic. It also helps you understand how a computer works at a low level, because you work close to memory.",
        "A C program has a header, a function and a body. The header includes a library such as stdio.h, int main() starts the program, and the braces hold the statements."
      ],
      terms: [
        ["C", "A general-purpose language created by Dennis Ritchie in 1972."],
        ["Header", "The part of a C program that includes a library, such as #include <stdio.h>."],
        ["int main()", "The function where a C program starts."],
        ["stdio.h", "The standard input and output library header in C."]
      ],
      example: "The first C program prints Hello World! with printf inside int main().",
      mistake: "Do not forget the semicolon after a statement, because C uses it to mark the end of the statement."
    },
    {
      id: "w1-env",
      topic: "Programming environment",
      title: "IDE and Compiler",
      def: "A programming environment is the set of tools that help you write, compile and debug code. Its two key parts are the IDE and the compiler.",
      body: [
        "An Integrated Development Environment (IDE) is one software application that gives the programmer many facilities for development. It usually holds a text editor, a compiler or interpreter, a debugger, build automation tools and version control integration.",
        "A compiler translates the source code you write in a high-level language such as C into machine code that the processor can execute. Popular C compilers are GCC, Clang and Microsoft Visual C++ (MSVC).",
        "The editor is where you type the source code. The compiler is what turns that text into a program the machine can run."
      ],
      terms: [
        ["IDE", "One application that combines an editor, compiler or interpreter, debugger and build tools."],
        ["Compiler", "A tool that translates source code into machine code."],
        ["Source code", "The program text a programmer writes."],
        ["Debugger", "A tool that helps find and fix errors in a program."],
        ["GCC", "The GNU Compiler Collection, a popular C compiler."],
        ["MSVC", "Microsoft Visual C++, a popular C compiler."]
      ],
      example: "You type a C program in the IDE editor, then the compiler turns it into an executable file.",
      mistake: "Do not expect the editor to run the code by itself, because the compiler must translate it first."
    }
  ],
  questions: {
    mc: [
      { q: "What is programming?", o: ["Designing and writing instructions a computer can execute", "Installing an operating system", "Repairing computer hardware", "Drawing a flowchart only"], a: 0, r: "Programming is the process of designing and writing instructions, called code, that a computer can execute.", c: "w1-programming" },
      { q: "Which pair belongs to low-level languages?", o: ["Machine language and assembly language", "Procedural and object-oriented languages", "HTML and XML", "SQL and Prolog"], a: 0, r: "Low-level languages are close to the hardware and include machine language and assembly language.", c: "w1-lowlevel" },
      { q: "What does assembly language use instead of binary instructions?", o: ["Mnemonic codes and symbols", "Only 0s and 1s", "Plain English sentences", "HTML tags"], a: 0, r: "Assembly language uses mnemonic codes and symbols, so MOV A, 5 replaces a binary instruction.", c: "w1-lowlevel" },
      { q: "Which group of high-level languages is built around objects that are instances of classes?", o: ["Object-oriented languages", "Scripting languages", "Markup languages", "Machine languages"], a: 0, r: "Object-oriented languages are built around objects, which are instances of classes.", c: "w1-highlevel" },
      { q: "What do declarative languages focus on?", o: ["What the program should accomplish", "How the control flow runs step by step", "The binary form of each instruction", "The layout of a web page"], a: 0, r: "Declarative languages express the logic of computation and focus on what should be accomplished, not how.", c: "w1-highlevel" },
      { q: "Why is a markup language not a traditional programming language?", o: ["It annotates and structures text or data", "It runs only on old computers", "It cannot be saved in a file", "It has no keywords"], a: 0, r: "Markup languages define how text is displayed or structured instead of naming a sequence of operations.", c: "w1-other" },
      { q: "Who created the C language and in what year?", o: ["Dennis Ritchie, 1972", "James Gosling, 1995", "Guido van Rossum, 1991", "Bjarne Stroustrup, 1983"], a: 0, r: "C was created by Dennis Ritchie at Bell Laboratories in 1972.", c: "w1-c" },
      { q: "What does a compiler do?", o: ["Translates source code into machine code", "Edits the source code for you", "Stores the program on a disk", "Draws the flowchart"], a: 0, r: "A compiler translates source code written in a high-level language into machine code.", c: "w1-env" },
      { q: "Which of these is part of an IDE?", o: ["Debugger", "Flowchart", "Algorithm", "Markup"], a: 0, r: "An IDE usually includes a text editor, compiler or interpreter, debugger, build tools and version control.", c: "w1-env" }
    ],
    id: [
      { q: "What do you call the instructions a programmer writes for a computer?", a: "code", alt: ["source code", "program code"], r: "The instructions are known as code.", c: "w1-programming" },
      { q: "What language level uses binary code of 0s and 1s that the hardware runs directly?", a: "machine language", alt: ["machine code"], r: "Machine language is binary code the hardware can execute directly.", c: "w1-lowlevel" },
      { q: "What is the name of the tool that translates source code into machine code?", a: "compiler", r: "The compiler translates high-level source code into machine code.", c: "w1-env" },
      { q: "What does IDE stand for?", a: "integrated development environment", alt: ["integrated development environment ide"], r: "IDE means Integrated Development Environment.", c: "w1-env" },
      { q: "What language type is built for one specific application domain?", a: "domain-specific language", alt: ["dsl", "domain specific language"], r: "Domain-specific languages (DSLs) are designed for one application domain.", c: "w1-other" }
    ]
  }
};

window.MODULE_DATA[2] = {
  n: 2,
  label: "Week 2",
  title: "Flowcharting and Algorithms",
  blurb: "Algorithms, pseudocode, flowchart symbols and the steps to draw a correct flowchart.",
  concepts: [
    {
      id: "w2-algorithm",
      topic: "Algorithms",
      title: "Algorithm",
      def: "An algorithm is a well-defined, step-by-step procedure or set of rules that performs a specific task or solves a particular problem.",
      body: [
        "In programming, an algorithm names the logic and the sequence of operations that a program must follow to reach the wanted result. It works as a blueprint for the code.",
        "An algorithm has four typical parts. Input is the data or parameters to process. Output is the result after processing. Steps are the finite instructions that change input into output. Termination is a clear end point, so the algorithm does not run forever.",
        "A good algorithm is clear, has a finite number of steps, and always ends."
      ],
      terms: [
        ["Algorithm", "A step-by-step procedure or set of rules that solves a problem."],
        ["Input", "The data or parameters the algorithm processes."],
        ["Output", "The result the algorithm produces."],
        ["Termination", "A clear end point so the algorithm stops."]
      ],
      example: "To find the largest of three numbers, an algorithm inputs a, b and c, compares them, prints the largest, then ends.",
      mistake: "Do not leave out termination, because an algorithm without an end point can run indefinitely."
    },
    {
      id: "w2-flowchart",
      topic: "Flowcharts",
      title: "Flowchart",
      def: "A flowchart is a graphical representation of an algorithm or process that uses standard symbols and connecting arrows.",
      body: [
        "The symbols and arrows show the sequence of steps, the decisions, the inputs and outputs, and the flow of control.",
        "A flowchart is important because it gives visual clarity, simplifies a complex process, helps communication between people, and supports debugging and analysis.",
        "It also serves as documentation and as a planning and design tool before code is written."
      ],
      terms: [
        ["Flowchart", "A diagram of an algorithm or process that uses standard symbols and arrows."],
        ["Flow of control", "The order in which the steps of a process run."],
        ["Documentation", "A record that explains how a process or program works."]
      ],
      example: "A flowchart for summing two numbers starts with an oval, reads two inputs in parallelograms, adds them in a rectangle, prints the sum and ends.",
      mistake: "Do not draw a flowchart without start and end symbols, because the reader cannot see where the process begins or stops."
    },
    {
      id: "w2-symbols",
      topic: "Flowcharts",
      title: "Flowchart Symbols",
      def: "Each flowchart symbol has one meaning, so the diagram can be read the same way by every reader.",
      body: [
        "The oval is the terminator. It marks the start and the end of the process.",
        "The rectangle is the process. It marks an action or operation, such as a calculation or data processing.",
        "The parallelogram is input or output. It marks where data comes in from the user or goes out to the screen.",
        "The diamond is the decision. It marks a point where the flow can branch on a condition.",
        "The arrow is the flowline. It shows the direction from one step to the next.",
        "The circle is the connector. It joins parts of a flowchart that are spread over pages or areas."
      ],
      terms: [
        ["Oval", "The terminator symbol for the start and end points."],
        ["Rectangle", "The process symbol for an action or operation."],
        ["Parallelogram", "The input or output symbol."],
        ["Diamond", "The decision symbol where the flow can branch."],
        ["Arrow", "The flowline that shows the direction of flow."],
        ["Circle", "The connector symbol that joins separated parts."]
      ],
      example: "In a program that tests a grade, the question is in a diamond and the pass and fail messages are in parallelograms.",
      mistake: "Do not use a rectangle for a decision, because a branch must use a diamond."
    },
    {
      id: "w2-pseudocode",
      topic: "Pseudocode",
      title: "Pseudocode",
      def: "Pseudocode describes how an algorithm, process or program works in plain English, before the real code is written.",
      body: [
        "Pseudocode outlines the steps that solve a problem. It ignores the syntax of one language, so the plan can be turned into any language later.",
        "A simple example for the sum of two numbers: BEGIN, INPUT num1, INPUT num2, SET sum = num1 + num2, OUTPUT sum, END.",
        "Pseudocode sits between the algorithm and the flowchart. The algorithm asks what steps to perform, pseudocode writes those steps in a structured form, and the flowchart shows them as a picture."
      ],
      terms: [
        ["Pseudocode", "A plain-language description of the steps of an algorithm."],
        ["BEGIN / END", "Words that mark the start and the end of pseudocode."],
        ["INPUT / OUTPUT", "Pseudocode words for reading data and showing a result."]
      ],
      example: "BEGIN, INPUT num1, INPUT num2, SET sum = num1 + num2, OUTPUT sum, END.",
      mistake: "Do not worry about semicolons in pseudocode, because it is not tied to the syntax of one language."
    },
    {
      id: "w2-steps",
      topic: "Flowcharts",
      title: "Steps to Create a Flowchart",
      def: "A good flowchart is built in ten ordered steps, from defining the purpose to distributing the final version.",
      body: [
        "First define the purpose of the flowchart, then identify the process steps. Choose the right symbols, map out the structure and draw the diagram.",
        "Then review and simplify it, add notes and labels, test it, and make revisions. The last step is to document and distribute the result.",
        "Testing matters because a flowchart can look correct and still follow the wrong logic."
      ],
      terms: [
        ["Purpose", "The question the flowchart must answer."],
        ["Process steps", "The actions the flowchart must show."],
        ["Revision", "A change made after review or testing."]
      ],
      example: "You draw a flowchart for the sum of two numbers, test it with 2 and 3, see 5, then share the final version.",
      mistake: "Do not skip testing, because a neat flowchart can still have a wrong branch."
    }
  ],
  questions: {
    mc: [
      { q: "Which four parts does an algorithm typically have?", o: ["Input, output, steps and termination", "Header, body, comment and semicolon", "Editor, compiler, debugger and linker", "Oval, rectangle, diamond and arrow"], a: 0, r: "An algorithm has input, output, finite steps and a clear termination point.", c: "w2-algorithm" },
      { q: "Which symbol marks a decision in a flowchart?", o: ["Diamond", "Oval", "Rectangle", "Parallelogram"], a: 0, r: "The diamond represents a decision point where the flow can branch.", c: "w2-symbols" },
      { q: "Which symbol marks input or output?", o: ["Parallelogram", "Rectangle", "Diamond", "Circle"], a: 0, r: "The parallelogram shows where data is received or displayed.", c: "w2-symbols" },
      { q: "What is pseudocode?", o: ["A plain-English description of the steps of a program", "A compiler for C programs", "A flowchart symbol for a loop", "A type of machine language"], a: 0, r: "Pseudocode describes how an algorithm works in plain English before the code is written.", c: "w2-pseudocode" },
      { q: "What is the last step in creating an effective flowchart?", o: ["Document and distribute it", "Draw the shapes", "Choose the symbols", "Define the purpose"], a: 0, r: "The ten steps end with documenting and distributing the flowchart.", c: "w2-steps" },
      { q: "Which symbol marks the start and the end of a flowchart?", o: ["Oval", "Diamond", "Rectangle", "Arrow"], a: 0, r: "The oval, or terminator, marks where the process begins and ends.", c: "w2-symbols" }
    ],
    id: [
      { q: "What do you call a step-by-step procedure or set of rules that solves a problem?", a: "algorithm", r: "An algorithm is a well-defined, step-by-step procedure that solves a problem.", c: "w2-algorithm" },
      { q: "What is the plain-English method that outlines the steps before coding?", a: "pseudocode", r: "Pseudocode describes the steps of an algorithm in plain English.", c: "w2-pseudocode" },
      { q: "Which flowchart symbol is the rectangle?", a: "process", alt: ["process symbol"], r: "The rectangle represents a process, action or operation.", c: "w2-symbols" },
      { q: "What part of an algorithm makes sure it does not run forever?", a: "termination", alt: ["termination point", "end point"], r: "Termination is the clear end point that stops the algorithm.", c: "w2-algorithm" }
    ]
  }
};
