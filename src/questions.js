export const questions = [
  {
    "id": "u1q1",
    "unit": 1,
    "number": 1,
    "question": "Which of the following is a non-primitive data structure?",
    "options": [
      "Integer",
      "Character",
      "Array",
      "float"
    ],
    "answer": "C"
  },
  {
    "id": "u1q2",
    "unit": 1,
    "number": 2,
    "question": "What is the main advantage of passing a pointer to a function?",
    "options": [
      "It prevents modification of variables",
      "It allows the function to access and modify the original variable",
      "It creates a constant variable",
      "It eliminates the need for parameters"
    ],
    "answer": "B"
  },
  {
    "id": "u1q3",
    "unit": 1,
    "number": 3,
    "question": "Which of the following is a common operation performed on a data structure?",
    "options": [
      "Compilation",
      "Traversal",
      "Linking",
      "Debugging"
    ],
    "answer": "B"
  },
  {
    "id": "u1q4",
    "unit": 1,
    "number": 4,
    "question": "Which of the following correctly initializes an array with all elements set to 0?",
    "options": [
      "int arr[5] = {};",
      "int arr[5] = null;",
      "int arr[5] = {0};",
      "int arr[5] = 0;"
    ],
    "answer": "C"
  },
  {
    "id": "u1q5",
    "unit": 1,
    "number": 5,
    "question": "If int arr[5] and int *ptr = arr;, what does *(ptr + 2) give?",
    "options": [
      "Address of arr[2]",
      "Compiler error",
      "Value of arr[0] plus 2",
      "Value of arr[2]"
    ],
    "answer": "D"
  },
  {
    "id": "u1q6",
    "unit": 1,
    "number": 6,
    "question": "What is the key difference between an array name and a pointer variable pointing to the same array? incremented pointer cannot",
    "options": [
      "There is no difference at all the pointer variable can be reassigned",
      "The array name is a constant address;",
      "The pointer variable cannot be",
      "The array name can be reassigned; the"
    ],
    "answer": "B"
  },
  {
    "id": "u1q7",
    "unit": 1,
    "number": 7,
    "question": "What does the declaration int *arr[5]; represent?",
    "options": [
      "An array of 5 pointers, each",
      "A pointer to an array of 5 integers pointing to an integer",
      "A 2D array of integers",
      "A single pointer to 5 integers"
    ],
    "answer": "A"
  },
  {
    "id": "u1q8",
    "unit": 1,
    "number": 8,
    "question": "What happens when you access arr[10] for int arr[10]; in C? checking) clear error message Array of pointers to strings (e.g., char *names[3] = {\"Ravi\", \"Anjali\", \"Kiran\"};) is",
    "options": [
      "Compiler error",
      "Returns 0",
      "Undefined behavior (no bounds",
      "Program terminates immediately with a"
    ],
    "answer": "C"
  },
  {
    "id": "u1q9",
    "unit": 1,
    "number": 9,
    "question": "commonly used because: alphabetically How is the element at row 2, column 3 (0-indexed) accessed in a 2D array int",
    "options": [
      "It forces all strings to be the same lengths efficiently, without wasting length memory",
      "It allows storing strings of different",
      "It is the only way to store strings in C",
      "It automatically sorts the strings"
    ],
    "answer": "B"
  },
  {
    "id": "u1q10",
    "unit": 1,
    "number": 10,
    "question": "How is the element at row 2, column 3 (0-indexed) accessed in a 2D array int arr[5][5]?",
    "options": [
      "arr[2,3]",
      "arr[3][2]",
      "arr[2][3]",
      "arr(2)(3)"
    ],
    "answer": "C"
  },
  {
    "id": "u1q11",
    "unit": 1,
    "number": 11,
    "question": "Which of the following operations can be performed on structures?",
    "options": [
      "Arithmetic operations",
      "Increment/decrement operations",
      "Assignment operations",
      "Bitwise operations"
    ],
    "answer": "C"
  },
  {
    "id": "u1q12",
    "unit": 1,
    "number": 12,
    "question": "What is the purpose of the typedef keyword in structures? structure.",
    "options": [
      "To declare a global structure.",
      "To create an alias for a structure type",
      "To define the size of a structure",
      "To automatically allocate memory for a"
    ],
    "answer": "B"
  },
  {
    "id": "u1q13",
    "unit": 1,
    "number": 13,
    "question": "struct Date { int day; int month; int year; }; struct Date d; Which statement assigns 21 to day?",
    "options": [
      "d->day = 21;",
      "Date.day = 21;",
      "d.day = 21;",
      "day.d = 21;"
    ],
    "answer": "C"
  },
  {
    "id": "u1q14",
    "unit": 1,
    "number": 14,
    "question": "Which of the following is NOT allowed for structure variables in C?",
    "options": [
      "Assignment",
      "Passing to a function",
      "Returning from a function",
      "Direct comparison using =="
    ],
    "answer": "D"
  },
  {
    "id": "u1q15",
    "unit": 1,
    "number": 15,
    "question": "If a structure contains an array as a member, the array can be accessed using:",
    "options": [
      "Structure member operator.",
      "Pointer operator * only",
      "Address operator & only",
      "Scope resolution operator ::"
    ],
    "answer": "A"
  },
  {
    "id": "u1q16",
    "unit": 1,
    "number": 16,
    "question": "Which of the following is the correct declaration of an array of structures in C?",
    "options": [
      "struct Student s[10];",
      "struct Student s;",
      "struct Student *s;",
      "array struct Student s[10];"
    ],
    "answer": "A"
  },
  {
    "id": "u1q17",
    "unit": 1,
    "number": 17,
    "question": "Consider the following declaration: struct Student { int rollno; char name[20]; }; struct Student s[5]; Which statement is used to access the rollno of the third student?",
    "options": [
      "s.rollno[2]",
      "s[3].rollno",
      "s[2].rollno",
      "s.rollno(2)"
    ],
    "answer": "C"
  },
  {
    "id": "u1q18",
    "unit": 1,
    "number": 18,
    "question": "Consider the following declaration: struct Student { int rollno; float marks; }; struct Student s; struct Student *ptr = &s; Which operator is used to access a structure member through ptr?",
    "options": [
      ".",
      "&",
      "",
      "*"
    ],
    "answer": "C"
  },
  {
    "id": "u1q19",
    "unit": 1,
    "number": 19,
    "question": "Which of the following is equivalent to ptr->rollno?",
    "options": [
      "ptr.rollno",
      "(*ptr).rollno",
      "*ptr.rollno",
      "&(ptr.rollno)"
    ],
    "answer": "B"
  },
  {
    "id": "u1q20",
    "unit": 1,
    "number": 20,
    "question": "What is the major difference between a structure and a union in C? members, whereas union shares memory among members",
    "options": [
      "Structure members share the same",
      "Union members have separate memory memory location locations.",
      "Structure allocates memory for all",
      "There is no difference"
    ],
    "answer": "C"
  },
  {
    "id": "u1q21",
    "unit": 1,
    "number": 21,
    "question": "Which header file contains the functions used for dynamic memory management in C?",
    "options": [
      "<stdio.h>",
      "<memory.h>",
      "<malloc.h>",
      "<stdlib.h>"
    ],
    "answer": "D"
  },
  {
    "id": "u1q22",
    "unit": 1,
    "number": 22,
    "question": "Which function initializes the allocated memory to zero?",
    "options": [
      "malloc()",
      "realloc()",
      "calloc()",
      "free()"
    ],
    "answer": "C"
  },
  {
    "id": "u1q23",
    "unit": 1,
    "number": 23,
    "question": "Where is dynamically allocated memory generally obtained from?",
    "options": [
      "Stack",
      "Heap",
      "Register",
      "ROM"
    ],
    "answer": "B"
  },
  {
    "id": "u1q24",
    "unit": 1,
    "number": 24,
    "question": "What does malloc() return when memory allocation fails?",
    "options": [
      "0 only",
      "-1",
      "NULL",
      "EOF"
    ],
    "answer": "C"
  },
  {
    "id": "u1q25",
    "unit": 1,
    "number": 25,
    "question": "What does free() do?",
    "options": [
      "Allocates memory",
      "Initializes memory",
      "Resizes memory",
      "Releases dynamically allocated memory"
    ],
    "answer": "D"
  },
  {
    "id": "u1q26",
    "unit": 1,
    "number": 26,
    "question": "What happens if dynamically allocated memory is not released using free()?",
    "options": [
      "Syntax error",
      "Memory leak may occur",
      "Program always terminates",
      "Memory automatically becomes zero"
    ],
    "answer": "B"
  },
  {
    "id": "u1q27",
    "unit": 1,
    "number": 27,
    "question": "Which statement is commonly used to allocate memory for a 2D array using a pointer- to-pointer?",
    "options": [
      "a = malloc(rows * sizeof(int *));",
      "a = malloc(rows * cols);",
      "a = malloc(cols * sizeof(int));",
      "a = malloc(sizeof(rows));"
    ],
    "answer": "A"
  },
  {
    "id": "u1q28",
    "unit": 1,
    "number": 28,
    "question": "Which representation is generally more suitable for a polynomial when most coefficients are non-zero?",
    "options": [
      "Sparse representation",
      "Dense representation",
      "Linked representation only",
      "Tree representation"
    ],
    "answer": "B"
  },
  {
    "id": "u1q29",
    "unit": 1,
    "number": 29,
    "question": "What is the main advantage of sparse polynomial representation? non-zero terms",
    "options": [
      "It stores all zero coefficients",
      "It requires more memory",
      "It saves memory by storing only",
      "It can store only constant terms"
    ],
    "answer": "C"
  },
  {
    "id": "u1q30",
    "unit": 1,
    "number": 30,
    "question": "Which polynomial is best suited for sparse representation? Lipschutz, Data Structures, Schaum’s Outlines, Revised 1st Edition, McGraw Hill, 2014.",
    "options": [
      "5x⁴ + 3x³ + 2x² + 7x + 1",
      "x⁵ + 2x⁴ + 3x³ + 4x² + 5x + 6",
      "7x¹⁰⁰ + 5x² + 3",
      "x³ + x² + x + 1"
    ],
    "answer": "C"
  },
  {
    "id": "u2q1",
    "unit": 2,
    "number": 1,
    "question": "What is a stack in data structures?",
    "options": [
      "A LIFO (Last In First Out) structure",
      "A FIFO (First In First Out) structure",
      "A random access structure",
      "A hierarchical tree structure"
    ],
    "answer": "A"
  },
  {
    "id": "u2q2",
    "unit": 2,
    "number": 2,
    "question": "The operation used to insert an element into a stack is called: (",
    "options": [
      "Push (",
      "Pop (",
      "Peek (",
      "Insert"
    ],
    "answer": "A"
  },
  {
    "id": "u2q3",
    "unit": 2,
    "number": 3,
    "question": "Which of the following is NOT a typical application of a stack? (",
    "options": [
      "Evaluation of arithmetic expressions (",
      "Managing function calls (recursion) (",
      "Undo operation in editors (",
      "Breadth First Search (BFS) traversal"
    ],
    "answer": "D"
  },
  {
    "id": "u2q4",
    "unit": 2,
    "number": 4,
    "question": "In an array-based (0-indexed) implementation, what is the value of 'top' for an empty stack? ( In an array-based stack of maximum size MAX (0-indexed), which condition indicates",
    "options": [
      "0 (",
      "1 (",
      "-1 (",
      "NULL"
    ],
    "answer": "C"
  },
  {
    "id": "u2q5",
    "unit": 2,
    "number": 5,
    "question": "In an array-based stack of maximum size MAX (0-indexed), which condition indicates stack overflow?",
    "options": [
      "top == -1",
      "top == 0",
      "top == MAX - 1",
      "top == MAX"
    ],
    "answer": "C"
  },
  {
    "id": "u2q6",
    "unit": 2,
    "number": 6,
    "question": "If the stack contains 10, 20, 30 with 30 at the top, which element will be removed first?",
    "options": [
      "10",
      "20",
      "30",
      "None"
    ],
    "answer": "C"
  },
  {
    "id": "u2q7",
    "unit": 2,
    "number": 7,
    "question": "If top = -1, the stack is:",
    "options": [
      "Full",
      "Partially full",
      "Empty",
      "Overflowed"
    ],
    "answer": "C"
  },
  {
    "id": "u2q8",
    "unit": 2,
    "number": 8,
    "question": "Which of the following is a suitable structure declaration for an integer stack? int front; char top; int rear; }; }; Which of the following operations is not typically associated with a stack?",
    "options": [
      "struct stack {",
      "struct stack { int top; float top; int data[10]; char data; }; };",
      "struct stack {",
      "struct stack {"
    ],
    "answer": "A"
  },
  {
    "id": "u2q9",
    "unit": 2,
    "number": 9,
    "question": "Which of the following operations is not typically associated with a stack?",
    "options": [
      "PUSH",
      "POP",
      "DISPLAY",
      "DEQUEUE"
    ],
    "answer": "D"
  },
  {
    "id": "u2q10",
    "unit": 2,
    "number": 10,
    "question": "What is the correct order of elements in a stack after performing the operations push(1), push(2), push(3), and pop()?",
    "options": [
      "1, 2, 3",
      "1, 2",
      "3, 2",
      "2, 3"
    ],
    "answer": "B"
  },
  {
    "id": "u2q11",
    "unit": 2,
    "number": 11,
    "question": "Which of the following scenarios is an example of a stack's Last-In-First-Out (LIFO) behavior? people are served in the order they served based on priority. arrive.",
    "options": [
      "A queue where elements are served in",
      "Arrangement of plates where the last the order they arrive. plate placed on top is the first one removed.",
      "A line at a ticket counter where",
      "A priority queue where elements are"
    ],
    "answer": "B"
  },
  {
    "id": "u2q12",
    "unit": 2,
    "number": 12,
    "question": "When does top value of the stack changes?",
    "options": [
      "Before deletion",
      "While checking underflow",
      "At the time of deletion",
      "After deletion"
    ],
    "answer": "D"
  },
  {
    "id": "u2q13",
    "unit": 2,
    "number": 13,
    "question": "Which of the following is drawback of stacks top end to element",
    "options": [
      "Allows elements to be inserted",
      "Allows elements to be deleted through through one end top one end top",
      "Display works in the order from the",
      "Stack does not allow random access"
    ],
    "answer": "D"
  },
  {
    "id": "u2q14",
    "unit": 2,
    "number": 14,
    "question": "Which expression represents (A +",
    "options": [
      "AB+CD+*",
      "* (C + ABCD+*+",
      "+AB+CD*",
      "in postfix notation? AB+*CD+"
    ],
    "answer": "A"
  },
  {
    "id": "u2q15",
    "unit": 2,
    "number": 15,
    "question": "The associativity of +, -, *, and / is generally:",
    "options": [
      "Right to left",
      "Top to bottom",
      "Left to right",
      "Random"
    ],
    "answer": "C"
  },
  {
    "id": "u2q16",
    "unit": 2,
    "number": 16,
    "question": "What should happen when a closing parenthesis) is encountered during infix-to-postfix conversion?",
    "options": [
      "Push it onto the stack",
      "Push it onto the stack",
      "Ignore it",
      "Ignore it"
    ],
    "answer": "B"
  },
  {
    "id": "u2q17",
    "unit": 2,
    "number": 17,
    "question": "According to the associativity rule, A ^ B ^ C is interpreted as:",
    "options": [
      "(A ^",
      "^ C (A ^",
      "^ B A ^ (B ^",
      "A ^ B + C"
    ],
    "answer": "C"
  },
  {
    "id": "u2q18",
    "unit": 2,
    "number": 18,
    "question": "While evaluating a postfix expression, when an operator is encountered, the algorithm generally:",
    "options": [
      "Pushes the operator onto the stack",
      "Pops required operands, applies the operator, and pushes the result",
      "Deletes the entire stack",
      "Ignores the operator"
    ],
    "answer": "B"
  },
  {
    "id": "u2q19",
    "unit": 2,
    "number": 19,
    "question": "After completely evaluating a valid postfix expression, the stack should contain:",
    "options": [
      "Empty",
      "Exactly one element",
      "Two elements",
      "All operands"
    ],
    "answer": "B"
  },
  {
    "id": "u2q20",
    "unit": 2,
    "number": 20,
    "question": "Evaluate the postfix expression 5 6 2 + * 12 4 / -",
    "options": [
      "37",
      "36",
      "35",
      "38"
    ],
    "answer": "A"
  },
  {
    "id": "u2q21",
    "unit": 2,
    "number": 21,
    "question": "Which of the following is essential in a recursive function?",
    "options": [
      "Loop condition",
      "Array",
      "Base condition",
      "Pointer"
    ],
    "answer": "C"
  },
  {
    "id": "u2q22",
    "unit": 2,
    "number": 22,
    "question": "Which data structure is used to manage recursive function calls?",
    "options": [
      "Queue",
      "Stack",
      "Array",
      "Linked List"
    ],
    "answer": "B"
  },
  {
    "id": "u2q23",
    "unit": 2,
    "number": 23,
    "question": "Which of the following is the correct recursive statement for Fibonacci numbers?",
    "options": [
      "fib(n) = fib(n-1)",
      "fib(n) = fib(n-1) + fib(n-2)",
      "fib(n) = n * fib(n-1)",
      "fib(n) = fib(n+1) + fib(n-2)"
    ],
    "answer": "B"
  },
  {
    "id": "u2q24",
    "unit": 2,
    "number": 24,
    "question": "What is the minimum number of moves required to solve Tower of Hanoi with 3 disks?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": "C"
  },
  {
    "id": "u2q25",
    "unit": 2,
    "number": 25,
    "question": "What is the value of sum(4) for a function defined as sum(n) = n + sum(n-1), with sum(1) = 1?",
    "options": [
      "6",
      "10",
      "12",
      "16"
    ],
    "answer": "B"
  },
  {
    "id": "u2q26",
    "unit": 2,
    "number": 26,
    "question": "What is the formula for the minimum number of moves required for n disks in Tower of Hanoi?",
    "options": [
      "n²",
      "2n",
      "2ⁿ - 1",
      "n!"
    ],
    "answer": "C"
  },
  {
    "id": "u2q27",
    "unit": 2,
    "number": 27,
    "question": "What happens if a recursive function has no proper base condition?",
    "options": [
      "It executes only once",
      "It automatically terminates",
      "It may cause stack overflow",
      "It produces an array"
    ],
    "answer": "C"
  },
  {
    "id": "u2q28",
    "unit": 2,
    "number": 28,
    "question": "Which data structure is commonly used to check whether parentheses in an expression are balanced?",
    "options": [
      "Queue",
      "Array",
      "Stack",
      "Linked List"
    ],
    "answer": "C"
  },
  {
    "id": "u2q29",
    "unit": 2,
    "number": 29,
    "question": "What is the purpose of the peek() operation in a stack?",
    "options": [
      "To insert an element",
      "To delete the top element",
      "To view the top element without removing it",
      "To delete all elements"
    ],
    "answer": "C"
  },
  {
    "id": "u2q30",
    "unit": 2,
    "number": 30,
    "question": "In Tower of Hanoi, what should be done before moving the largest disk? Lipschutz, Data Structures, Schaum’s Outlines, Revised 1st Edition, McGraw Hill, 2014.",
    "options": [
      "Move the largest disk directly",
      "Move the n-1 disks to the auxiliary rod",
      "Move all disks to the destination",
      "Remove the smallest disk"
    ],
    "answer": "B"
  },
  {
    "id": "u3q1",
    "unit": 3,
    "number": 1,
    "question": "Principle followed by queue is",
    "options": [
      "LIFO",
      "FIFO",
      "FILO",
      "LOFI"
    ],
    "answer": "B"
  },
  {
    "id": "u3q2",
    "unit": 3,
    "number": 2,
    "question": "A data structure in which elements can be inserted or deleted at/from both ends but not in the middle is?",
    "options": [
      "Queue",
      "Circular queue",
      "Dequeue",
      "Priority queue"
    ],
    "answer": "C"
  },
  {
    "id": "u3q3",
    "unit": 3,
    "number": 3,
    "question": "What is the need for a circular queue?",
    "options": [
      "effective usage of memory",
      "easier computations",
      "to delete elements based on priority",
      "implement LIFO principle in queues"
    ],
    "answer": "A"
  },
  {
    "id": "u3q4",
    "unit": 3,
    "number": 4,
    "question": "P, Q, R. S and T are standing in a queue. R is standing between P and T. P is just behind Q and Q is second in the queue. Who is second last in the queue? A queue can accommodate a maximum of six elements. What will happen after ADD",
    "options": [
      "R",
      "P",
      "T",
      "S"
    ],
    "answer": "A"
  },
  {
    "id": "u3q5",
    "unit": 3,
    "number": 5,
    "question": "A queue can accommodate a maximum of six elements. What will happen after ADD operation takes place with front = 2 and rear = 4?",
    "options": [
      "front = 2, rear = 5",
      "front = 3, rear = 5",
      "front = 3, rear = 4",
      "front = 2, rear = 4"
    ],
    "answer": "A"
  },
  {
    "id": "u3q6",
    "unit": 3,
    "number": 6,
    "question": "In a queue, deletion of an element takes place from:",
    "options": [
      "Rear",
      "Middle",
      "Front",
      "Any position"
    ],
    "answer": "C"
  },
  {
    "id": "u3q7",
    "unit": 3,
    "number": 7,
    "question": "In C, a queue implemented using a structure generally contains:",
    "options": [
      "Array and front/rear variables",
      "Only an array",
      "Only pointers",
      "Only front variable"
    ],
    "answer": "A"
  },
  {
    "id": "u3q8",
    "unit": 3,
    "number": 8,
    "question": "Underflow in a queue occurs when: A queue currently contains one element. Which statement is true?",
    "options": [
      "An insertion is attempted in a full",
      "A deletion is attempted in an empty queue queue",
      "Front equals rear",
      "Rear is greater than front"
    ],
    "answer": "B"
  },
  {
    "id": "u3q9",
    "unit": 3,
    "number": 9,
    "question": "A queue currently contains one element. Which statement is true?",
    "options": [
      "front = rear",
      "front > rear",
      "rear = -1",
      "front = -1"
    ],
    "answer": "A"
  },
  {
    "id": "u3q10",
    "unit": 3,
    "number": 10,
    "question": "If front = 3 and rear = 7, the number of elements in the queue is:",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": "B"
  },
  {
    "id": "u3q11",
    "unit": 3,
    "number": 11,
    "question": "Which operation is used to insert an element into a queue?",
    "options": [
      "Delete",
      "Push",
      "Enqueue",
      "Pop"
    ],
    "answer": "C"
  },
  {
    "id": "u3q12",
    "unit": 3,
    "number": 12,
    "question": "Consider the functions below (MAX = 5): void enqueue(int x) { if (rear == MAX-1) { printf(\"Overflow\"); return; } if (front == -1) front = 0; q[++rear] = x; } int dequeue() { if (front==-1 || front>rear) { printf(\"Underflow\"); return -1; } return q[front++]; } Starting with front = rear = -1, the calls enqueue(10); enqueue(20); enqueue(30); dequeue(); are executed in order. What is the value of front afterwards?",
    "options": [
      "-1",
      "0",
      "1",
      "2"
    ],
    "answer": "C"
  },
  {
    "id": "u3q13",
    "unit": 3,
    "number": 13,
    "question": "MAX = 5. Using the enqueue()/dequeue() functions from Q3, the following calls run in order: enqueue(10); enqueue(20); enqueue(30); enqueue(40); enqueue(50); dequeue(); dequeue(); enqueue(60); What happens on the final enqueue(60)?",
    "options": [
      "60 is stored at index 0, reusing the",
      "“Overflow” is printed, even though freed slot indices 0 and 1 are actually free",
      "“Underflow” is printed",
      "front is automatically reset to -1"
    ],
    "answer": "B"
  },
  {
    "id": "u3q14",
    "unit": 3,
    "number": 14,
    "question": "In a circular queue of size MAX, after inserting at index MAX-1, the next rear position is computed as:",
    "options": [
      "rear = rear + 1",
      "rear = 0",
      "rear = (rear + 1) % MAX",
      "rear = MAX"
    ],
    "answer": "C"
  },
  {
    "id": "u3q15",
    "unit": 3,
    "number": 15,
    "question": "Using the “keep one slot free” method, a circular queue is considered FULL when:",
    "options": [
      "front == rear",
      "(rear + 1) % MAX == front",
      "rear == MAX – 1",
      "front == 0"
    ],
    "answer": "B"
  },
  {
    "id": "u3q16",
    "unit": 3,
    "number": 16,
    "question": "In a priority queue, which element is removed first? priority, regardless of arrival order",
    "options": [
      "The element that was inserted first",
      "The element that was inserted last",
      "The element with the highest",
      "A randomly chosen element"
    ],
    "answer": "C"
  },
  {
    "id": "u3q17",
    "unit": 3,
    "number": 17,
    "question": "In an ASCENDING priority queue, elements are removed in which order?",
    "options": [
      "Largest value leaves first",
      "Smallest value leaves first",
      "Same order as insertion",
      "Reverse of insertion order, always"
    ],
    "answer": "B"
  },
  {
    "id": "u3q18",
    "unit": 3,
    "number": 18,
    "question": "What is a linked list?",
    "options": [
      "A collection of elements stored in",
      "A collection of nodes connected using contiguous memory pointers",
      "A collection of arrays",
      "A collection of functions"
    ],
    "answer": "B"
  },
  {
    "id": "u3q19",
    "unit": 3,
    "number": 19,
    "question": "A node in a singly linked list generally contains_____________",
    "options": [
      "Only data",
      "Only a pointer",
      "Data and a pointer to the next node",
      "Two data fields only"
    ],
    "answer": "C"
  },
  {
    "id": "u3q20",
    "unit": 3,
    "number": 20,
    "question": "In a singly linked list, the last node contains",
    "options": [
      "Address of the first node",
      "Address of the previous node",
      "NULL in its next field",
      "Zero in its data field"
    ],
    "answer": "C"
  },
  {
    "id": "u3q21",
    "unit": 3,
    "number": 21,
    "question": "Which pointer is used to access the first node of a linked list?",
    "options": [
      "NULL",
      "HEAD",
      "TAIL",
      "TEMP"
    ],
    "answer": "B"
  },
  {
    "id": "u3q22",
    "unit": 3,
    "number": 22,
    "question": "The main advantage of a linked list over an array is",
    "options": [
      "Faster random access",
      "Dynamic memory allocation",
      "Less memory for every element",
      "Elements are stored contiguously"
    ],
    "answer": "B"
  },
  {
    "id": "u3q23",
    "unit": 3,
    "number": 23,
    "question": "Which declaration correctly represents a node of a singly linked list in C? int data; int *data; struct node next; int next; }; }; struct node *p;",
    "options": [
      "struct node {",
      "struct node { int data; int data; struct node *next; int next; }; };",
      "struct node {",
      "struct node {"
    ],
    "answer": "A"
  },
  {
    "id": "u3q24",
    "unit": 3,
    "number": 24,
    "question": "p = (struct node *)malloc(sizeof(struct node)); What does p contain after successful execution?",
    "options": [
      "Data value of the node",
      "Address of dynamically allocated memory",
      "Address of the first node",
      "NULL"
    ],
    "answer": "B"
  },
  {
    "id": "u3q25",
    "unit": 3,
    "number": 25,
    "question": "Which statement correctly assigns NULL to the next field of a node pointed to by p?",
    "options": [
      "p.next = NULL;",
      "p->next = NULL;",
      "p->next == NULL;",
      "*p.next = NULL;"
    ],
    "answer": "B"
  },
  {
    "id": "u3q26",
    "unit": 3,
    "number": 26,
    "question": "Which of the following is NOT true about linked lists?",
    "options": [
      "They use dynamic memory allocation",
      "They allow efficient insertion/deletion",
      "They require contiguous memory",
      "They can represent stacks and queues"
    ],
    "answer": "C"
  },
  {
    "id": "u3q27",
    "unit": 3,
    "number": 27,
    "question": "Deleting the last node in a singly linked list requires:",
    "options": [
      "Traversing the entire list",
      "Direct pointer access",
      "Constant time operation",
      "No traversal"
    ],
    "answer": "A"
  },
  {
    "id": "u3q28",
    "unit": 3,
    "number": 28,
    "question": "The purpose of a header node in a linked list is:",
    "options": [
      "To store the last element",
      "To simplify insertion/deletion operations",
      "To store the maximum element",
      "To act as a temporary pointer"
    ],
    "answer": "B"
  },
  {
    "id": "u3q29",
    "unit": 3,
    "number": 29,
    "question": "newnode->next = head; head = newnode; What operation is performed? If head == NULL in a singly linked list, what does it indicate?",
    "options": [
      "Deletion of the first node",
      "Insertion of a node at the beginning",
      "Insertion of a node at the end",
      "Traversal of the list"
    ],
    "answer": "B"
  },
  {
    "id": "u3q30",
    "unit": 3,
    "number": 30,
    "question": "If head == NULL in a singly linked list, what does it indicate?",
    "options": [
      "The list contains one node",
      "The list is full",
      "The list is empty",
      "The last node is deleted"
    ],
    "answer": "C"
  },
  {
    "id": "u4q1",
    "unit": 4,
    "number": 1,
    "question": "In a circular linked list, the link field of the last node points to:",
    "options": [
      "NULL",
      "The first node",
      "The previous node",
      "A newly allocated node"
    ],
    "answer": "B"
  },
  {
    "id": "u4q2",
    "unit": 4,
    "number": 2,
    "question": "A node in a doubly linked list normally contains:",
    "options": [
      "Data and one link",
      "Data, previous link and next link",
      "Only two data fields",
      "Data and an index"
    ],
    "answer": "B"
  },
  {
    "id": "u4q3",
    "unit": 4,
    "number": 3,
    "question": "In a circular doubly linked list, the next pointer of the last node points to:",
    "options": [
      "NULL",
      "The first node",
      "The previous node only",
      "The root"
    ],
    "answer": "B"
  },
  {
    "id": "u4q4",
    "unit": 4,
    "number": 4,
    "question": "Which operation is directly supported by the previous pointer of a doubly linked list?",
    "options": [
      "Forward traversal only",
      "Backward traversal",
      "Array indexing",
      "Binary searching"
    ],
    "answer": "B"
  },
  {
    "id": "u4q5",
    "unit": 4,
    "number": 5,
    "question": "A tree is called a binary tree when each node has at most:",
    "options": [
      "One child",
      "Two children",
      "Three children",
      "Four children"
    ],
    "answer": "C"
  },
  {
    "id": "u4q6",
    "unit": 4,
    "number": 6,
    "question": "A node with no children in a tree is called a:",
    "options": [
      "Root",
      "Internal node",
      "Leaf node",
      "Parent node"
    ],
    "answer": "C"
  },
  {
    "id": "u4q7",
    "unit": 4,
    "number": 7,
    "question": "In a binary tree, the node at the topmost level is called the:",
    "options": [
      "Leaf",
      "Root",
      "Sibling",
      "Thread"
    ],
    "answer": "B"
  },
  {
    "id": "u4q8",
    "unit": 4,
    "number": 8,
    "question": "Which traversal follows Root–Left–Right?",
    "options": [
      "Inorder",
      "Postorder",
      "Preorder",
      "Level order"
    ],
    "answer": "C"
  },
  {
    "id": "u4q9",
    "unit": 4,
    "number": 9,
    "question": "Which traversal follows Left–Root–Right?",
    "options": [
      "Preorder",
      "Inorder",
      "Postorder",
      "Reverse order"
    ],
    "answer": "B"
  },
  {
    "id": "u4q10",
    "unit": 4,
    "number": 10,
    "question": "Which traversal follows Left–Right–Root? In a circular singly linked list, which condition is suitable for detecting completion of a traversal when",
    "options": [
      "Preorder",
      "Inorder",
      "Postorder",
      "Level order"
    ],
    "answer": "C"
  },
  {
    "id": "u4q11",
    "unit": 4,
    "number": 11,
    "question": "starting at head? When inserting a new node X between nodes A and B in a doubly linked list, which set of updates is",
    "options": [
      "current == NULL",
      "current->next == NULL",
      "current == head after the first visit",
      "current->data == head->data"
    ],
    "answer": "C"
  },
  {
    "id": "u4q12",
    "unit": 4,
    "number": 12,
    "question": "necessary? >prev=X For an empty circular doubly linked list represented by a single pointer head, the usual initial value of",
    "options": [
      "A->next=X and X->next=B only",
      "X->prev=A and X->next=B only",
      "A->next=X, X->prev=A, X->next=B and B-",
      "A->prev=X and B->next=X only"
    ],
    "answer": "C"
  },
  {
    "id": "u4q13",
    "unit": 4,
    "number": 13,
    "question": "head is:",
    "options": [
      "0 only after insertion",
      "NULL",
      "head->next",
      "The last node"
    ],
    "answer": "B"
  },
  {
    "id": "u4q14",
    "unit": 4,
    "number": 14,
    "question": "Which statement best describes the advantage of a circular linked list over a linear singly linked list?",
    "options": [
      "It always uses less memory first without NULL termination",
      "It permits traversal from the last node to the",
      "It supports random access",
      "It eliminates the need for pointers"
    ],
    "answer": "B"
  },
  {
    "id": "u4q15",
    "unit": 4,
    "number": 15,
    "question": "If a binary tree is stored in an array using 1-based indexing(the array starts at index 1 instead of 0), the left and right children of node at index i are stored at:",
    "options": [
      "i+1 and i+2",
      "2i and 2i+1",
      "i/2 and 2i",
      "2i+1 and 2i+2"
    ],
    "answer": "B"
  },
  {
    "id": "u4q16",
    "unit": 4,
    "number": 16,
    "question": "In the linked representation of a binary tree, each node generally contains:",
    "options": [
      "Only data",
      "Data and two child links",
      "Three child links",
      "Only one link"
    ],
    "answer": "B"
  },
  {
    "id": "u4q17",
    "unit": 4,
    "number": 17,
    "question": "A binary tree in which every node has either zero or exactly two children is called a:",
    "options": [
      "Complete binary tree",
      "Strict binary tree",
      "Skew tree",
      "Threaded tree"
    ],
    "answer": "B"
  },
  {
    "id": "u4q18",
    "unit": 4,
    "number": 18,
    "question": "A complete binary tree is characterized by: with the last filled from left to right",
    "options": [
      "Every node having two children",
      "All levels completely full",
      "All levels except possibly the last are full, B has children D and E, while C has right child F.",
      "Only one child at each node A binary tree has root A, left child B and right child"
    ],
    "answer": "C"
  },
  {
    "id": "u4q19",
    "unit": 4,
    "number": 19,
    "question": "What is the preorder traversal?",
    "options": [
      "D B E A C F",
      "A B D E C F",
      "D E B F C A",
      "A B C D E F"
    ],
    "answer": "B"
  },
  {
    "id": "u4q20",
    "unit": 4,
    "number": 20,
    "question": "For a binary tree with n nodes, the number of edges is: A circular doubly linked list contains nodes A, B and C in that order. If head points to A, which",
    "options": [
      "n",
      "n+1",
      "n-1",
      "2n"
    ],
    "answer": "C"
  },
  {
    "id": "u4q21",
    "unit": 4,
    "number": 21,
    "question": "relationship must hold? While deleting node X from the middle of a doubly linked list, X->prev is P and X->next is N. Which",
    "options": [
      "A->prev = NULL and C->next = NULL",
      "A->prev = C and C->next = A",
      "A->next = C and C->prev = A",
      "B->next = NULL"
    ],
    "answer": "B"
  },
  {
    "id": "u4q22",
    "unit": 4,
    "number": 22,
    "question": "operation correctly bypasses X?",
    "options": [
      "P->next=N and N->prev=P To insert X after C, the",
      "P->prev=N and N->next=P",
      "P->next=X and N->prev=X",
      "X->prev=N and X->next=P Consider a circular singly linked list with head A and nodes A→B→C→"
    ],
    "answer": "A"
  },
  {
    "id": "u4q23",
    "unit": 4,
    "number": 23,
    "question": "correct link change is: A binary tree has 7 nodes. Which traversal sequence can uniquely represent the tree only when combined",
    "options": [
      "X->next=C; C->next=A",
      "X->next=A; C->next=X",
      "C->next=A; A->next=X",
      "A->next=X; X->next=C"
    ],
    "answer": "B"
  },
  {
    "id": "u4q24",
    "unit": 4,
    "number": 24,
    "question": "with another suitable traversal? For the binary tree with root A, left subtree rooted at B with children D and E, and right subtree rooted at",
    "options": [
      "Preorder alone",
      "Inorder alone",
      "Postorder alone",
      "Preorder and inorder together"
    ],
    "answer": "D"
  },
  {
    "id": "u4q25",
    "unit": 4,
    "number": 25,
    "question": "C with children F and G, the postorder traversal is:",
    "options": [
      "A B D E C F G",
      "D E B F G C A",
      "D B E A F C G",
      "D E B G F C A"
    ],
    "answer": "B"
  },
  {
    "id": "u4q26",
    "unit": 4,
    "number": 26,
    "question": "In a binary tree rooted at level 0, the maximum number of nodes at level k is Which statement correctly explains why an array representation may be inefficient for a highly skewed",
    "options": [
      "k",
      "2k",
      "2^k",
      "k^2"
    ],
    "answer": "C"
  },
  {
    "id": "u4q27",
    "unit": 4,
    "number": 27,
    "question": "binary tree?",
    "options": [
      "Arrays cannot store binary trees between stored nodes",
      "Many array positions may remain unused",
      "Linked representation requires more pointers",
      "Traversal is impossible in arrays"
    ],
    "answer": "B"
  },
  {
    "id": "u4q28",
    "unit": 4,
    "number": 28,
    "question": "In a single-threaded binary tree, threads are generally used in:",
    "options": [
      "Both left and right NULL links of every node depending on the threading scheme",
      "Either the left or the right NULL links,",
      "Only the root node",
      "Only nodes having two children"
    ],
    "answer": "B"
  },
  {
    "id": "u4q29",
    "unit": 4,
    "number": 29,
    "question": "In a double-threaded binary tree, NULL links may be replaced by threads to: successor A typical doubly threaded binary-tree node needs indicator fields because its two link fields may",
    "options": [
      "Only the root",
      "Only the parent",
      "The inorder predecessor and inorder",
      "Only leaf nodes"
    ],
    "answer": "C"
  },
  {
    "id": "u4q30",
    "unit": 4,
    "number": 30,
    "question": "represent: Lipschutz, Data Structures, Schaum’s Outlines, Revised 1st Edition, McGraw Hill, 2014.",
    "options": [
      "Only data values predecessor/successor threads",
      "Either child links or inorder",
      "Only parent links",
      "Array indices only"
    ],
    "answer": "B"
  },
  {
    "id": "u5q1",
    "unit": 5,
    "number": 1,
    "question": "In a Binary Search Tree (BST), the values in the left subtree of a node are generally:",
    "options": [
      "Greater than the node",
      "Less than the node",
      "Equal to the node",
      "Unrelated to the node"
    ],
    "answer": "B"
  },
  {
    "id": "u5q2",
    "unit": 5,
    "number": 2,
    "question": "In a BST, the values in the right subtree of a node are generally:",
    "options": [
      "Less than the node",
      "Greater than the node",
      "Always zero",
      "Always equal to the root"
    ],
    "answer": "B"
  },
  {
    "id": "u5q3",
    "unit": 5,
    "number": 3,
    "question": "Which traversal of a Binary Search Tree gives the elements in sorted order?",
    "options": [
      "Preorder",
      "Postorder",
      "Inorder",
      "Level order"
    ],
    "answer": "C"
  },
  {
    "id": "u5q4",
    "unit": 5,
    "number": 4,
    "question": "Which node is inserted first while constructing a Binary Search Tree?",
    "options": [
      "Leaf node",
      "Root node",
      "Smallest node",
      "Largest node"
    ],
    "answer": "B"
  },
  {
    "id": "u5q5",
    "unit": 5,
    "number": 5,
    "question": "An expression tree is mainly used to represent:",
    "options": [
      "Arithmetic expressions",
      "Graph edges",
      "Hash tables",
      "Linked lists"
    ],
    "answer": "A"
  },
  {
    "id": "u5q6",
    "unit": 5,
    "number": 6,
    "question": "In an expression tree, the leaf nodes normally contain:",
    "options": [
      "Operators",
      "Operands",
      "Pointers only",
      "Hash values"
    ],
    "answer": "B"
  },
  {
    "id": "u5q7",
    "unit": 5,
    "number": 7,
    "question": "A graph consists mainly of:",
    "options": [
      "Rows and columns",
      "Vertices and edges",
      "Roots and leaves",
      "Keys and hash values"
    ],
    "answer": "B"
  },
  {
    "id": "u5q8",
    "unit": 5,
    "number": 8,
    "question": "A graph in which edges have a direction is called a:",
    "options": [
      "Undirected graph",
      "Directed graph",
      "Complete tree",
      "Binary graph"
    ],
    "answer": "B"
  },
  {
    "id": "u5q9",
    "unit": 5,
    "number": 9,
    "question": "Which matrix is commonly used to represent connections between vertices of a graph?",
    "options": [
      "Identity matrix",
      "Adjacency matrix",
      "Diagonal matrix",
      "Sparse polynomial matrix"
    ],
    "answer": "B"
  },
  {
    "id": "u5q10",
    "unit": 5,
    "number": 10,
    "question": "The main purpose of a hash function is to: While searching for a value in a BST, if the search value is smaller than the current node,",
    "options": [
      "Sort data",
      "Convert a key into a table index",
      "Traverse a tree",
      "Delete a graph vertex"
    ],
    "answer": "B"
  },
  {
    "id": "u5q11",
    "unit": 5,
    "number": 11,
    "question": "the search continues in the:",
    "options": [
      "Right subtree",
      "Left subtree",
      "Root only",
      "Both subtrees"
    ],
    "answer": "B"
  },
  {
    "id": "u5q12",
    "unit": 5,
    "number": 12,
    "question": "When inserting a new value into a BST, the new node is normally inserted as a:",
    "options": [
      "Root always",
      "Leaf node",
      "Parent of the root",
      "Random node"
    ],
    "answer": "B"
  },
  {
    "id": "u5q13",
    "unit": 5,
    "number": 13,
    "question": "A BST node having no children can be deleted by:",
    "options": [
      "Simply removing the node",
      "Replacing the complete tree",
      "Deleting the root",
      "Adding another child"
    ],
    "answer": "A"
  },
  {
    "id": "u5q14",
    "unit": 5,
    "number": 14,
    "question": "Which traversal of an expression tree produces a postfix expression?",
    "options": [
      "Preorder",
      "Inorder",
      "Postorder",
      "Level order"
    ],
    "answer": "C"
  },
  {
    "id": "u5q15",
    "unit": 5,
    "number": 15,
    "question": "Which traversal of an expression tree produces a prefix expression?",
    "options": [
      "Preorder",
      "Inorder",
      "Postorder",
      "Reverse inorder"
    ],
    "answer": "A"
  },
  {
    "id": "u5q16",
    "unit": 5,
    "number": 16,
    "question": "In an adjacency matrix for an unweighted graph, a value 1 generally indicates:",
    "options": [
      "No connection",
      "An edge exists",
      "A vertex is deleted",
      "The graph is empty"
    ],
    "answer": "B"
  },
  {
    "id": "u5q17",
    "unit": 5,
    "number": 17,
    "question": "In adjacency-list representation, each vertex maintains:",
    "options": [
      "A list of its adjacent vertices",
      "A complete matrix",
      "Only its own value",
      "A binary tree"
    ],
    "answer": "A"
  },
  {
    "id": "u5q18",
    "unit": 5,
    "number": 18,
    "question": "When two different keys produce the same hash table index, it is called:",
    "options": [
      "Traversal",
      "Collision",
      "Recursion",
      "Sorting"
    ],
    "answer": "B"
  },
  {
    "id": "u5q19",
    "unit": 5,
    "number": 19,
    "question": "Which technique handles hash collisions by storing collided elements in a linked list?",
    "options": [
      "Chaining",
      "Inorder traversal",
      "Binary search",
      "Matrix representation"
    ],
    "answer": "A"
  },
  {
    "id": "u5q20",
    "unit": 5,
    "number": 20,
    "question": "In linear probing, when a collision occurs, the algorithm generally checks:",
    "options": [
      "The root node",
      "The next available table position",
      "A random tree",
      "The previous graph vertex only"
    ],
    "answer": "B"
  },
  {
    "id": "u5q21",
    "unit": 5,
    "number": 21,
    "question": "A BST contains 50, 30, 70, 20 and 40. What is the left child of 50?",
    "options": [
      "20",
      "30",
      "40",
      "70"
    ],
    "answer": "B"
  },
  {
    "id": "u5q22",
    "unit": 5,
    "number": 22,
    "question": "A BST contains 50, 30, 70, 20, 40, 60 and 80. What is its inorder traversal?",
    "options": [
      "50, 30, 20, 40, 70, 60, 80",
      "20, 30, 40, 50, 60, 70, 80",
      "20, 40, 30, 60, 80, 70, 50",
      "50, 70, 80, 60, 30, 40, 20"
    ],
    "answer": "B"
  },
  {
    "id": "u5q23",
    "unit": 5,
    "number": 23,
    "question": "When deleting a BST node having two children, it can be replaced by its:",
    "options": [
      "Inorder successor or predecessor",
      "Root only",
      "Any random node",
      "Left child only"
    ],
    "answer": "A"
  },
  {
    "id": "u5q24",
    "unit": 5,
    "number": 24,
    "question": "For the expression (A+",
    "options": [
      "A",
      "*C, what is the root of its expression tree? +",
      "*",
      "C"
    ],
    "answer": "C"
  },
  {
    "id": "u5q25",
    "unit": 5,
    "number": 25,
    "question": "For the expression (A+ For an undirected graph with vertices A, B and C, if edges are A-B and B-C, how many",
    "options": [
      "+AB*C",
      "*C, which is the postfix expression? AB+C*",
      "ABC+*",
      "*+ABC"
    ],
    "answer": "B"
  },
  {
    "id": "u5q26",
    "unit": 5,
    "number": 26,
    "question": "entries containing 1 appear in its adjacency matrix? Which graph representation is generally more memory-efficient for a graph having very",
    "options": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answer": "C"
  },
  {
    "id": "u5q27",
    "unit": 5,
    "number": 27,
    "question": "few edges? A hash table has size 10 and uses h(k) = k % 10. At which index will key 37 be stored if",
    "options": [
      "Adjacency matrix",
      "Adjacency list",
      "Full matrix only",
      "Binary tree representation"
    ],
    "answer": "B"
  },
  {
    "id": "u5q28",
    "unit": 5,
    "number": 28,
    "question": "there is no collision? A hash table of size 10 uses h(k) = k % 10. Keys 25 and 35 both map to index 5. This",
    "options": [
      "3",
      "7",
      "10",
      "37"
    ],
    "answer": "B"
  },
  {
    "id": "u5q29",
    "unit": 5,
    "number": 29,
    "question": "situation is called: A hash table uses h(k) = k % 10 with linear probing. If index 5 is occupied when key 25 is",
    "options": [
      "Overflow",
      "Collision",
      "Traversal",
      "Underflow"
    ],
    "answer": "B"
  },
  {
    "id": "u5q30",
    "unit": 5,
    "number": 30,
    "question": "inserted, which position is checked next? Lipschutz, Data Structures, Schaum’s Outlines, Revised 1st Edition, McGraw Hill, 2014.",
    "options": [
      "4",
      "5 again",
      "6",
      "0"
    ],
    "answer": "C"
  }
];

export const units = [
  {
    "id": 1,
    "name": "Pointers, Arrays & Structures"
  },
  {
    "id": 2,
    "name": "Stacks"
  },
  {
    "id": 3,
    "name": "Queues & Linked Lists"
  },
  {
    "id": 4,
    "name": "Linked Lists & Trees"
  },
  {
    "id": 5,
    "name": "BST, Expression Trees, Graphs & Hashing"
  }
];
