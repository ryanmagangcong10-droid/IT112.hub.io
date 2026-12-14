/* IT112 — Week 8: Strings and Text Processing, Weeks 10-11: File Handling,
   Week 13: Sequential Files: Writing. All content comes from the PDF handouts. */
window.MODULE_DATA = window.MODULE_DATA || {};

window.MODULE_DATA[5] = {
  n: 5,
  label: "Week 8",
  title: "Strings and Text Processing",
  blurb: "What a string is, how C stores it, how to read it, and the common string functions.",
  concepts: [
    {
      id: "w8-string",
      topic: "Strings",
      title: "What Is a String",
      def: "A string is an array or collection of characters used to represent text.",
      body: [
        "In C, a string is stored as an array of characters. The name Jenifer Lopez, for example, is a series of characters held one after another.",
        "A string can hold a word, a full name, an address or any other text.",
        "Because a string is an array, the program works with it by its first position and reads characters until it finds the end marker."
      ],
      terms: [
        ["String", "An array or collection of characters that represents text."],
        ["Character", "One single symbol, such as a letter or a digit."],
        ["Text", "A sequence of characters read by a person."]
      ],
      example: "char name[] = \"Maria\"; stores the text Maria as a string.",
      mistake: "Do not treat a string as a number, because it is an array of characters and needs string functions."
    },
    {
      id: "w8-char",
      topic: "Strings",
      title: "Character vs String",
      def: "A character holds one symbol and uses single quotes and %c. A string holds many characters and uses double quotes and %s.",
      body: [
        "A character can only hold a single character. It is written in single quotes, such as 'A', and shown with %c.",
        "A string can hold multiple characters. It is written in double quotes, such as \"Outstanding\", and shown with %s.",
        "The quotes are part of the distinction. Single quotes mark one character; double quotes mark a string."
      ],
      terms: [
        ["char", "The type that holds one character."],
        ["%c", "The specifier for one character."],
        ["%s", "The specifier for a string."],
        ["Single quotes", "The marks around one character, such as 'A'."],
        ["Double quotes", "The marks around a string, such as \"Outstanding\"."]
      ],
      example: "printf(\"%c\", 'A'); prints A, and printf(\"%s\", \"Outstanding\"); prints Outstanding.",
      mistake: "Do not put a word in single quotes, because single quotes hold exactly one character."
    },
    {
      id: "w8-declare",
      topic: "Strings",
      title: "Declaring and Initializing a String",
      def: "A string is declared as a character array, with a fixed size or a size set by its starting text.",
      body: [
        "char name[20]; declares a character array with room for 20 characters.",
        "char name[20] = \"Maria\"; declares the array and fills it with the text Maria.",
        "char name[] = \"Maria\"; lets C set the size from the text. C adds the null character, so the array holds one more element than the visible text."
      ],
      terms: [
        ["char array", "The C form of a string, made of characters in order."],
        ["Fixed size", "A declared number of elements, such as name[20]."],
        ["Initialization", "Giving the string its first text at declaration."]
      ],
      example: "char course[] = \"IT112\"; lets C size the array for the five visible characters plus the null character.",
      mistake: "Do not give a fixed size smaller than the text plus the null character, because the text does not fit."
    },
    {
      id: "w8-null",
      topic: "Strings",
      title: "String Size and the Null Character",
      def: "In C a string always ends with the null character \\0, so it needs one more array element than its visible characters.",
      body: [
        "The text Hey! has four visible characters: H, e, y and !.",
        "C automatically adds the null character \\0 at the end, so the array needs five elements, not four.",
        "The null character marks the end of the string. Functions such as printf look for it to know where the text stops."
      ],
      terms: [
        ["Null character", "The marker \\0 that ends every C string."],
        ["Array element", "One storage slot in an array."],
        ["String length", "The number of visible characters, not counting \\0."]
      ],
      example: "char word[] = \"Hey!\"; uses five array elements: H, e, y, ! and \\0.",
      mistake: "Do not size the array to the visible text only, because the null character needs one more element."
    },
    {
      id: "w8-input",
      topic: "Strings",
      title: "Inputting a String",
      def: "scanf with %s reads one word, and fgets reads a whole line that includes spaces.",
      body: [
        "scanf(\"%s\", name); reads a string from the console, but it stops reading when it meets a space. Only the first word is stored.",
        "Use fgets to read a line with spaces. It takes the array, the maximum number of characters and the input stream, as in fgets(name, 50, stdin);.",
        "A string array name needs no ampersand in scanf, because the array name already gives the address of its first element."
      ],
      terms: [
        ["scanf(\"%s\")", "Reads one word and stops at a space."],
        ["fgets()", "Reads a line of text, including spaces."],
        ["stdin", "The standard input stream, usually the keyboard."]
      ],
      example: "The input Juan Dela Cruz stores only Juan with scanf(\"%s\"), but the full line with fgets.",
      mistake: "Do not use scanf(\"%s\") for a full name, because the reading stops at the first space."
    },
    {
      id: "w8-functions",
      topic: "Strings",
      title: "Common String Operations",
      def: "The string.h library gives functions that find the length, copy, join and compare strings.",
      body: [
        "strlen() finds the length of a string, which is the number of characters before the null character.",
        "strcpy() copies one string into another, and strcat() joins a string to the end of another.",
        "strcmp() compares two strings. It returns 0 when the strings are equal.",
        "These functions need the header #include <string.h>."
      ],
      terms: [
        ["strlen()", "Finds the length of a string."],
        ["strcpy()", "Copies one string into another."],
        ["strcat()", "Joins one string to the end of another."],
        ["strcmp()", "Compares two strings and returns 0 when they are equal."],
        ["string.h", "The library header for string functions."]
      ],
      example: "strlen(\"Maria\") gives 5, and strcmp(\"abc\", \"abc\") gives 0.",
      mistake: "Do not compare two strings with ==, because that compares addresses. Use strcmp instead."
    }
  ],
  questions: {
    mc: [
      { q: "How is a string stored in C?", o: ["As an array of characters", "As a single integer", "As a pointer only", "As a keyword"], a: 0, r: "In C a string is stored as an array of characters.", c: "w8-string" },
      { q: "Which specifier shows a single character?", o: ["%c", "%s", "%d", "%f"], a: 0, r: "%c is used for one character, and the value is in single quotes.", c: "w8-char" },
      { q: "Why does the text Hey! need five array elements?", o: ["C adds the null character at the end", "Each letter needs two slots", "The array starts at 1", "The quotes count as elements"], a: 0, r: "Hey! has four visible characters, and C adds \\0, so five elements are needed.", c: "w8-null" },
      { q: "What does scanf(\"%s\", name) do when the input has a space?", o: ["It stops reading at the space", "It reads the whole line", "It adds a space to the array", "It reads only numbers"], a: 0, r: "scanf with %s stops reading when it meets a space, so it stores only one word.", c: "w8-input" },
      { q: "Which function reads a string that contains spaces?", o: ["fgets()", "strlen()", "strcmp()", "strcat()"], a: 0, r: "fgets() can read a whole line, including spaces.", c: "w8-input" },
      { q: "Which function finds the length of a string?", o: ["strlen()", "strcpy()", "strcat()", "strcmp()"], a: 0, r: "strlen() returns the number of characters before the null character.", c: "w8-functions" },
      { q: "Which function joins one string to the end of another?", o: ["strcat()", "strcpy()", "strlen()", "strcmp()"], a: 0, r: "strcat() appends one string to another.", c: "w8-functions" },
      { q: "What does strcmp() return when two strings are equal?", o: ["0", "1", "-1", "The length"], a: 0, r: "strcmp() returns 0 when the two strings are equal.", c: "w8-functions" }
    ],
    id: [
      { q: "What character marks the end of a C string?", a: "null character", alt: ["null", "\\0", "null terminator"], r: "The null character \\0 ends every C string.", c: "w8-null" },
      { q: "Which function copies one string into another?", a: "strcpy", alt: ["strcpy()"], r: "strcpy() copies a string into another string.", c: "w8-functions" },
      { q: "Which header file is needed for string functions?", a: "string.h", alt: ["<string.h>", "string h"], r: "The string.h library provides the string functions.", c: "w8-functions" },
      { q: "Which function reads a line of text that includes spaces?", a: "fgets", alt: ["fgets()"], r: "fgets() reads a line, so it keeps the spaces.", c: "w8-input" }
    ]
  }
};

window.MODULE_DATA[6] = {
  n: 6,
  label: "Weeks 10-11",
  title: "File Handling",
  blurb: "What a file is, the basic file operations, the main functions and the file modes.",
  concepts: [
    {
      id: "w10-file",
      topic: "Files",
      title: "What Is a File",
      def: "A file is a collection of data stored on a disk, which keeps the data permanently after the program stops.",
      body: [
        "A variable lives in memory and is lost when the program ends. A file stays on the disk, so the data can be read again later.",
        "Text files (.txt) hold readable data. Binary files (.bin) hold machine-readable data.",
        "Files are the normal way to keep records between runs of a program."
      ],
      terms: [
        ["File", "A collection of data stored on a disk."],
        ["Text file", "A file that holds readable data, such as .txt."],
        ["Binary file", "A file that holds machine-readable data, such as .bin."],
        ["Permanent storage", "Storage that keeps data after the program stops."]
      ],
      example: "A program saves student names in a .txt file and reads them again the next day.",
      mistake: "Do not keep important records only in variables, because the data is lost when the program ends."
    },
    {
      id: "w10-operations",
      topic: "File handling",
      title: "File Operations and Functions",
      def: "File handling has four basic operations: open, read, write and close.",
      body: [
        "fopen() opens a file and returns a file pointer. fclose() closes the file.",
        "fprintf() writes formatted data, and fscanf() reads formatted data. fgets() and fputs() read and write strings.",
        "The file pointer is what the other functions use. Every file you open must be closed when you finish with it."
      ],
      terms: [
        ["fopen()", "Opens a file and returns a file pointer."],
        ["fclose()", "Closes a file."],
        ["fprintf()", "Writes formatted data to a file."],
        ["fscanf()", "Reads formatted data from a file."],
        ["fgets()", "Reads a string or line from a file."],
        ["fputs()", "Writes a string to a file."],
        ["File pointer", "The handle that names an open file in the program."]
      ],
      example: "fopen(\"data.txt\", \"r\"); opens the file for reading, and fclose(file); closes it.",
      mistake: "Do not use a file after fclose(), because the handle is no longer valid."
    },
    {
      id: "w10-modes",
      topic: "File handling",
      title: "File Modes",
      def: "The file mode tells fopen() what the program will do with the file: read, write, append or more than one of these.",
      body: [
        "\"r\" opens a file for reading. The file must already exist.",
        "\"w\" opens a file for writing. It creates a new file or overwrites an existing one.",
        "\"a\" opens a file for appending. New data goes at the end, and the file is created if it does not exist.",
        "\"r+\" opens for read and write, and the file must exist. \"w+\" opens for write and read, and it creates or overwrites. \"a+\" opens for append and read."
      ],
      terms: [
        ["\"r\"", "Read mode. The file must exist."],
        ["\"w\"", "Write mode. Creates a new file or overwrites the old one."],
        ["\"a\"", "Append mode. Adds data at the end and creates the file if needed."],
        ["\"r+\"", "Read and write mode. The file must exist."],
        ["\"w+\"", "Write and read mode. Creates a new file or overwrites."],
        ["\"a+\"", "Append and read mode."]
      ],
      example: "fopen(\"log.txt\", \"a\"); adds a new line to the end and keeps the old lines.",
      mistake: "Do not open an existing record file with \"w\" when you want to add data, because \"w\" erases the old content."
    }
  ],
  questions: {
    mc: [
      { q: "What is a file?", o: ["A collection of data stored on a disk", "A variable in memory", "A function in string.h", "A type of loop"], a: 0, r: "A file is a collection of data stored on a disk and kept permanently.", c: "w10-file" },
      { q: "Which function opens a file?", o: ["fopen()", "fclose()", "fprintf()", "fscanf()"], a: 0, r: "fopen() opens a file and returns a file pointer.", c: "w10-operations" },
      { q: "Which function closes a file?", o: ["fclose()", "fopen()", "fputs()", "fgets()"], a: 0, r: "fclose() closes the file and flushes the output buffer.", c: "w10-operations" },
      { q: "Which mode adds data to the end of an existing file?", o: ["\"a\"", "\"r\"", "\"w\"", "\"r+\""], a: 0, r: "Append mode \"a\" adds new data at the end and keeps the old data.", c: "w10-modes" },
      { q: "Which mode overwrites an existing file?", o: ["\"w\"", "\"r\"", "\"a\"", "\"a+\""], a: 0, r: "\"w\" creates a new file or overwrites an existing one.", c: "w10-modes" },
      { q: "Which mode needs the file to already exist?", o: ["\"r\"", "\"w\"", "\"a\"", "\"w+\""], a: 0, r: "Read mode \"r\" needs an existing file.", c: "w10-modes" },
      { q: "Which function writes formatted data to a file?", o: ["fprintf()", "fscanf()", "fgets()", "fopen()"], a: 0, r: "fprintf() writes formatted data to a file stream.", c: "w10-operations" }
    ],
    id: [
      { q: "What do you call data storage on a disk that keeps its content after the program stops?", a: "file", r: "A file is a collection of data stored on a disk.", c: "w10-file" },
      { q: "Which function returns a file pointer when it opens a file?", a: "fopen", alt: ["fopen()"], r: "fopen() opens the file and returns the file pointer.", c: "w10-operations" },
      { q: "Which function reads formatted data from a file?", a: "fscanf", alt: ["fscanf()"], r: "fscanf() reads formatted data from a file.", c: "w10-operations" },
      { q: "Which file type holds machine-readable data?", a: "binary", alt: ["binary file", "bin"], r: "Binary files (.bin) hold machine-readable data.", c: "w10-file" }
    ]
  }
};

window.MODULE_DATA[7] = {
  n: 7,
  label: "Week 13",
  title: "Sequential Files: Writing",
  blurb: "How a sequential file is written, the functions that write data, and the common file errors.",
  concepts: [
    {
      id: "w13-sequential",
      topic: "Sequential files",
      title: "Sequential Files",
      def: "A sequential file stores data in a specific order, the order in which the data is written.",
      body: [
        "The records go into the file one after another, and a reader goes through them in that same order.",
        "This order matters when a file is created or updated with new information. New data is added at the end.",
        "The four steps in writing a sequential file are: open the file, write the data, write formatted data, and close the file with fclose()."
      ],
      terms: [
        ["Sequential file", "A file that stores data in the order it is written."],
        ["Record", "One complete unit of data in a file."],
        ["Order", "The sequence in which records are stored."]
      ],
      example: "A log file keeps each entry after the one written before it.",
      mistake: "Do not expect to insert a record in the middle of a sequential file, because new data goes at the end."
    },
    {
      id: "w13-write",
      topic: "Writing to a sequential file",
      title: "Writing Functions",
      def: "The standard library gives fputc, fputs and fprintf to write data, and fclose to save it.",
      body: [
        "fputc() writes a single character to the file. fputs() writes a string.",
        "fprintf() writes formatted data to the file. It works like printf, but it writes to a file stream instead of the screen.",
        "fclose() closes the file and flushes the output buffer if that has not happened yet. Always close the file to prevent data corruption or loss."
      ],
      terms: [
        ["fputc()", "Writes a single character to the file."],
        ["fputs()", "Writes a string to the file."],
        ["fprintf()", "Writes formatted data to the file, like printf for a file."],
        ["fclose()", "Closes the file and flushes the output buffer."],
        ["Output buffer", "The temporary memory area that holds data before it is written to the disk."]
      ],
      example: "fprintf(file, \"%s %d\\n\", name, score); writes a name and a score on one line.",
      mistake: "Do not skip fclose(), because data still in the buffer may never reach the disk."
    },
    {
      id: "w13-errors",
      topic: "Common file errors",
      title: "Common File Handling Errors",
      def: "Most file errors come from a wrong path, a missing permission, an interrupted process or the wrong mode.",
      body: [
        "File not found: the filename or path is invalid. Check the file path.",
        "Cannot write: the program lacks permission. Run it with the correct privileges.",
        "Corrupted file: the process was interrupted. Always close the file properly.",
        "Overwritten data: the program used \"w\" instead of \"a\". Use append mode to keep the old data."
      ],
      terms: [
        ["File not found", "An error caused by an invalid filename or path."],
        ["Unable to write", "An error caused by missing permission."],
        ["Corrupted file", "A file damaged by an interrupted process."],
        ["Overwritten data", "Old data lost because the file was opened in write mode."]
      ],
      example: "A program opens a report with \"w\" every day and loses yesterday's lines. It should use \"a\".",
      mistake: "Do not ignore the fopen() result, because a failed open gives a null pointer and every later call fails."
    }
  ],
  questions: {
    mc: [
      { q: "In what order does a sequential file store data?", o: ["In the order it is written", "In alphabetical order", "From largest to smallest", "In random order"], a: 0, r: "A sequential file stores data in the order it is written.", c: "w13-sequential" },
      { q: "Which function writes a single character to a file?", o: ["fputc()", "fputs()", "fprintf()", "fscanf()"], a: 0, r: "fputc() writes one character to the file.", c: "w13-write" },
      { q: "Which function writes a string to a file?", o: ["fputs()", "fputc()", "fgets()", "fopen()"], a: 0, r: "fputs() writes a string to the file.", c: "w13-write" },
      { q: "Why must you close a file with fclose()?", o: ["To save the changes and avoid corruption", "To delete the file", "To read it again", "To change its mode"], a: 0, r: "fclose() flushes the buffer and saves the changes, which prevents corruption or loss.", c: "w13-write" },
      { q: "Which error happens when the program uses \"w\" instead of \"a\"?", o: ["Overwritten data", "File not found", "Cannot write", "Corrupted file"], a: 0, r: "Write mode overwrites the file, so the old data is lost. Append mode prevents this.", c: "w13-errors" },
      { q: "What causes a corrupted file?", o: ["An interrupted process", "A long filename", "A missing comment", "A small buffer"], a: 0, r: "An interrupted process can corrupt a file, so always close it properly.", c: "w13-errors" }
    ],
    id: [
      { q: "What type of file stores data in the order it is written?", a: "sequential file", alt: ["sequential"], r: "A sequential file keeps data in the order it is written.", c: "w13-sequential" },
      { q: "Which function writes formatted data to a file?", a: "fprintf", alt: ["fprintf()"], r: "fprintf() writes formatted data to a file stream.", c: "w13-write" },
      { q: "Which error happens when the file path is invalid?", a: "file not found", alt: ["not found"], r: "An invalid filename or path gives the file not found error.", c: "w13-errors" },
      { q: "Which function must you call to save changes to a file?", a: "fclose", alt: ["fclose()"], r: "fclose() closes the file and flushes the output buffer.", c: "w13-write" }
    ]
  }
};
