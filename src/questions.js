const questions = [
  {
    question: "What is the time complexity of Binary Search?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    correct: "O(log n)",
    explanation: "Binary Search divides the search space into half each time, resulting in logarithmic complexity."
  },
  {
    question: "Which data structure follows FIFO?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    correct: "Queue",
    explanation: "Queue follows First In First Out (FIFO) principle."
  },
  {
    question: "Which of the following is NOT an operating system?",
    options: ["Linux", "Windows", "Oracle", "MacOS"],
    correct: "Oracle",
    explanation: "Oracle is a database system, not an operating system."
  },
  {
    question: "What does SQL stand for?",
    options: [
      "Structured Query Language",
      "Simple Query Language",
      "Sequential Query Language",
      "Structured Question Language"
    ],
    correct: "Structured Query Language",
    explanation: "SQL is used to manage and query relational databases."
  },
  {
    question: "Which memory is volatile?",
    options: ["ROM", "RAM", "Hard Disk", "SSD"],
    correct: "RAM",
    explanation: "RAM loses its data when power is turned off."
  },
  {
    question: "Which algorithm is used to find the shortest path in a graph?",
    options: ["DFS", "BFS", "Dijkstra", "Prim"],
    correct: "Dijkstra",
    explanation: "Dijkstra’s algorithm finds the shortest path from a source node."
  },
  {
    question: "Which of the following is a NoSQL database?",
    options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
    correct: "MongoDB",
    explanation: "MongoDB stores data in document-based (JSON-like) format."
  },
  {
    question: "What does CPU stand for?",
    options: [
      "Central Process Unit",
      "Central Processing Unit",
      "Computer Processing Unit",
      "Control Processing Unit"
    ],
    correct: "Central Processing Unit",
    explanation: "CPU is the brain of the computer that performs calculations."
  },
  {
    question: "Which programming paradigm does Java follow?",
    options: [
      "Procedural",
      "Object-Oriented",
      "Functional",
      "Logic"
    ],
    correct: "Object-Oriented",
    explanation: "Java is primarily an object-oriented programming language."
  },
  {
    question: "What is the default port number for HTTP?",
    options: ["21", "25", "80", "443"],
    correct: "80",
    explanation: "HTTP uses port 80 by default."
  },
  {
    question: "Which of the following is used for version control?",
    options: ["Git", "Docker", "Jenkins", "Kubernetes"],
    correct: "Git",
    explanation: "Git is a distributed version control system."
  },
  {
    question: "Which layer of OSI model handles encryption?",
    options: [
      "Transport Layer",
      "Session Layer",
      "Presentation Layer",
      "Application Layer"
    ],
    correct: "Presentation Layer",
    explanation: "Presentation layer handles encryption, compression, and translation."
  },
  {
    question: "Which sorting algorithm has the best average case complexity?",
    options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"],
    correct: "Merge Sort",
    explanation: "Merge Sort has O(n log n) average time complexity."
  },
  {
    question: "What is a deadlock?",
    options: [
      "Infinite loop",
      "Memory leak",
      "Processes waiting indefinitely",
      "CPU overflow"
    ],
    correct: "Processes waiting indefinitely",
    explanation: "Deadlock occurs when processes wait for resources held by each other."
  },
  {
    question: "Which keyword is used to inherit a class in Java?",
    options: ["this", "extends", "implements", "super"],
    correct: "extends",
    explanation: "The 'extends' keyword is used for inheritance in Java."
  },
  {
    question: "Which of the following is NOT a programming language?",
    options: ["Python", "HTML", "Java", "C++"],
    correct: "HTML",
    explanation: "HTML is a markup language, not a programming language."
  },
  {
    question: "Which protocol is used to send emails?",
    options: ["FTP", "SMTP", "HTTP", "SNMP"],
    correct: "SMTP",
    explanation: "SMTP (Simple Mail Transfer Protocol) is used to send emails."
  },
  {
    question: "What is the full form of API?",
    options: [
      "Application Programming Interface",
      "Advanced Programming Interface",
      "Application Process Integration",
      "Advanced Process Interface"
    ],
    correct: "Application Programming Interface",
    explanation: "API allows different software applications to communicate."
  },
  {
    question: "Which data structure is used in recursion?",
    options: ["Queue", "Array", "Stack", "Linked List"],
    correct: "Stack",
    explanation: "Recursive calls are managed using the stack."
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Microsoft", "Facebook", "Amazon"],
    correct: "Facebook",
    explanation: "React was developed by Facebook (Meta)."
  }
];

export default questions;
