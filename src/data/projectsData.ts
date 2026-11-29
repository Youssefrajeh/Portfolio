import type { Project, ProjectFilter } from './types';

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'Breast Cancer Decision Tree',
    category: 'cpp',
    image: '/images/v2/breast_cancer.webp',
    description: 'Machine learning project using decision trees to analyze breast cancer data, featuring data preprocessing, model training, and accuracy evaluation.',
    link: 'https://github.com/Youssefrajeh/BreastCancerDecisionTree',
    duration: 'Oct 2025',
    role: 'Lead AI Engineer',
    detailedDescription: 'An analytical and predictive application designed to help identify breast cancer markers using a custom-built machine learning decision tree algorithm. The program processes clinical dataset attributes, establishes logical classification splits, and predicts cancer classification with statistical accuracy reports.',
    techStack: [
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { name: 'Machine Learning', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' }
    ],
    features: [
      'Recursive entropy-based information gain computations for tree splits',
      'Data cleaning pipeline parsing CSV reports and resolving missing/null attributes',
      'Cross-validation testing evaluating prediction precision, recall, and F1-score',
      'Visual decision path generator showing logical branches created by the model'
    ],
    challenges: 'Designing dynamic tree nodes without bloated memory allocations. Resolved by writing a strict pointer-based node manager in C++ that recursively prunes subtrees using custom threshold metrics, reducing memory footprint by 40% and preventing stack overflow errors on large training runs.'
  },
  {
    id: 2,
    title: 'FileUsage Analyzer',
    category: 'cpp',
    image: '/images/v2/fileusage.webp',
    description: 'Command-line utility built in C++ to analyze file system usage, providing detailed statistics and helping optimize storage management.',
    link: 'https://github.com/Youssefrajeh/fileusage',
    duration: 'Nov 2025',
    role: 'Solo Developer',
    detailedDescription: 'A high-performance C++ command-line utility that indexes directory paths, aggregates file sizes, and generates visual storage usage reports. Designed to mimic Linux disk utilization commands but optimized for cross-platform speed and deep path nesting.',
    techStack: [
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { name: 'File System APIs', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' }
    ],
    features: [
      'Multi-threaded directory traversing using system-level APIs',
      'Formatted terminal output with graphical bar charts showing usage splits',
      'Advanced filter flags supporting file extension types, size ranges, and modification dates',
      'Direct JSON and CSV export capabilities for scripting automation'
    ],
    challenges: 'Handling access denied folders and circular symlinks without breaking traversal loops. Solved by implementing an error pipeline that silently flags unreadable files while tracking directory inodes to detect and bypass infinite loop paths.'
  },
  {
    id: 3,
    title: 'Newcomb-Benford Statistics',
    category: 'cpp',
    image: '/images/v2/benfords_law.webp',
    description: "Statistical analysis tool implementing Benford's Law to detect fraud and anomalies in numerical data sets using C++ algorithms.",
    link: 'https://github.com/Youssefrajeh/nbstats',
    duration: 'Dec 2025',
    role: 'Algorithm Engineer',
    detailedDescription: "A mathematical tool implementing Benford's Law (Law of Anomalous Numbers) to audit numerical datasets. It extracts the leading digits of input values and correlates their distribution against logarithmic expectations to identify evidence of data manipulation, auditing irregularities, or reporting fraud.",
    techStack: [
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' }
    ],
    features: [
      'High-speed parsing of thousands of numeric entries in text and CSV formats',
      'Calculates Chi-Square and Kolmogorov-Smirnov statistical goodness-of-fit metrics',
      'Generates direct ASCII bar plots representing digit frequencies vs. theoretical curves',
      'Automated outlier flag highlighting digits deviating past acceptable standard deviations'
    ],
    challenges: 'Parsing raw numbers containing formatted currencies, scientific notations, and decimal configurations. Solved by building a regex-driven parsing token system that sanitizes input numbers and isolates the first non-zero digit before casting to float.'
  },
  {
    id: 4,
    title: 'Expression Evaluator',
    category: 'cpp',
    image: '/images/v2/expression_evaluator.webp',
    description: 'Mathematical expression parser and evaluator built in C++ using advanced algorithms for handling complex mathematical operations.',
    link: 'https://github.com/Youssefrajeh/Expression-Evaluator',
    duration: 'Jan 2026',
    role: 'Solo Developer',
    detailedDescription: 'A mathematical interpreter that parses text expressions containing operators, brackets, and functional variables, compiling them into abstract syntax trees (AST) to evaluate results in real-time. Features recursive descent parsing and infix-to-postfix stack compilers.',
    techStack: [
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' }
    ],
    features: [
      'Evaluates standard arithmetic, trigonometry, logarithms, and user-defined functions',
      'Recursive descent parser with dynamic operator precedence mapping',
      'Detailed syntax error highlighting pointing to precise invalid token indices',
      'Variable symbol table for solving equations with dynamic value substitution'
    ],
    challenges: 'Resolving operator associativity and bracket-matching edge cases in complex nested equations. Solved by implementing the Shunting-yard algorithm backed by an AST tree node builder, ensuring mathematical order of operations is strictly followed.'
  },
  {
    id: 5,
    title: 'XO Game',
    category: 'web',
    image: '/images/v2/xo_game.webp',
    description: 'Interactive Tic-Tac-Toe game built with HTML, CSS, and JavaScript featuring responsive design and smooth animations.',
    link: 'https://github.com/Youssefrajeh/XO-game',
    duration: 'Feb 2026',
    role: 'Frontend Developer',
    detailedDescription: 'A modern, responsive Tic-Tac-Toe application highlighting CSS variables, CSS grid layouts, and clean state machine logic in vanilla JavaScript. Includes interactive audio, hover highlights, and local storage record tracking.',
    techStack: [
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' }
    ],
    features: [
      'Interactive board with smooth CSS keyframe animations and sound effects',
      'Local score tracking keeping record histories between browser reloads',
      'Smart AI opponent built using a Minimax algorithm for unbeatable play',
      'Responsive design ensuring touch interactions work seamlessly on mobile browsers'
    ],
    challenges: 'Creating an unbeatable AI opponent without delaying the game loop. Solved by executing a minimax tree search with alpha-beta pruning in JavaScript, ensuring calculations execute in under 5 milliseconds.'
  },
  {
    id: 6,
    title: 'Prayer Times',
    category: 'web',
    image: '/images/v2/prayer_times.webp',
    description: 'Web application providing accurate prayer times based on location with beautiful UI and real-time updates for Muslims worldwide.',
    link: 'https://github.com/Youssefrajeh/prayertimes',
    duration: 'Mar 2026',
    role: 'Full-Stack Developer',
    detailedDescription: 'An interactive web dashboard that queries geolocation APIs to serve real-time prayer schedules based on astronomical calculation methods. Features automated countdown timers, dynamic background changes reflecting the time of day, and location overrides.',
    techStack: [
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' }
    ],
    features: [
      'Automated geographical location parsing via HTML5 Geolocation API fallback',
      'Dynamic countdown timers indicating the remaining hours/minutes for the next event',
      'Fully responsive UI layout adjusting background gradients according to calculations',
      'Supports multiple computation methods (ISNA, MWL, Egyptian Authority) via settings panel'
    ],
    challenges: 'Managing time zone offsets and daylight savings changes across global queries. Solved by shifting calculation structures to parse Unix timestamps directly and using astronomical coordinate equations computed locally in JavaScript.'
  },
  {
    id: 7,
    title: 'Microwave Simulator',
    category: 'java',
    image: '/images/v2/microwave_simulator.webp',
    description: 'Java application simulating microwave oven functionality with GUI, timer controls, and realistic cooking operations.',
    link: 'https://github.com/Youssefrajeh/Microwave',
    duration: 'Apr 2026',
    role: 'Lead Developer',
    detailedDescription: 'An object-oriented Java Swing application simulating the operation of a physical microwave oven. Features comprehensive state modeling representing status changes (idle, heating, paused, open door) and real-time thread synchronization.',
    techStack: [
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' }
    ],
    features: [
      'Fully simulated control panel supporting input times, start/stop commands, and preset modes',
      'Asynchronous countdown thread modeling microwave heating with a visual progress dial',
      'Dynamic state locking preventing heating when the virtual oven door is toggled open',
      'Interactive alert system sounding virtual bleep signals on timer completion'
    ],
    challenges: 'Synchronizing GUI state updates across background threads without encountering race conditions. Solved by utilizing SwingWorker and wrapping display events within EventQueue.invokeLater, keeping state locks thread-safe.'
  },
  {
    id: 8,
    title: 'Android Assignment',
    category: 'android',
    image: '/images/v2/android_assignment.webp',
    description: 'Native Android application built with Kotlin featuring modern UI components, user interactions, and following Android development best practices.',
    link: 'https://github.com/Youssefrajeh/AndroidAssignment',
    duration: 'May 2026',
    role: 'Mobile Developer',
    detailedDescription: 'A native Android application showcasing material design, structured fragments, and structured Kotlin workflows. Features lists built using RecyclerView, custom adapters, and SQLite database integrations.',
    techStack: [
      { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' },
      { name: 'Android SDK', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg' }
    ],
    features: [
      'Responsive listing components loading data efficiently via custom adapters',
      'Dynamic search filter capabilities refining card lists instantly',
      'SQLite repository backend caching user edits and entries',
      'Seamless multi-activity navigation using Android Navigation Components'
    ],
    challenges: 'Preventing memory leaks when rotating the device and managing layout configurations. Solved by structuring the application using the Model-View-ViewModel (MVVM) pattern and managing data state inside ViewModel holders.'
  },
  {
    id: 21,
    title: 'ApplyMate',
    category: 'android',
    image: '/images/v2/applymate.webp',
    imageType: 'screenshot',
    description: 'A Kotlin Android job application tracker that reads job postings for you: scan or paste a posting and on-device ML Kit pulls out the deadline, contacts, and required skills.',
    link: 'https://github.com/Youssefrajeh/ApplyMate',
    video: 'https://drive.google.com/file/d/1218Q37yS12PV7Nht-EfsHS-CLifBTt_y/view?usp=sharing',
    duration: 'Oct 2026',
    role: 'Team Project (3 developers)',
    detailedDescription: 'A native Android app built in Kotlin with MVVM. Photograph or paste a job posting and ApplyMate reads it with on-device Google ML Kit, extracts the deadline, contact details and required skills, scores the posting against your own skills, and saves it as an application you can track from Saved to Offer. Built as a group project for Mobile Development Advanced at Fanshawe College.',
    techStack: [
      { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' },
      { name: 'Android SDK', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg' },
      { name: 'Google ML Kit', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg' }
    ],
    features: [
      'Scan a posting from a photo or screenshot (Text Recognition v2) or paste its text',
      'Entity Extraction finds the email, phone number, website, address, and deadline automatically',
      'Skill match score comparing the posting against your skills, listing the ones you are missing',
      'Application tracking from Saved to Applied, Interview, Offer, or Rejected, with notes and a stats dashboard',
      'Detects non-English postings and translates them on the device; Smart Reply suggests responses to recruiters'
    ],
    challenges: 'Matching skills accurately in free-form posting text, so "Java" does not match "JavaScript" while "REST APIs" still matches "REST API". Solved with a plain-Kotlin SkillMatcher using whole-word matching against about 45 common skills plus the user\'s own, covered by unit tests. All ML runs on the device, so after a one-time model download the app works offline.'
  },
  {
    id: 9,
    title: 'Grades Tracking System',
    category: 'csharp',
    image: '/images/v2/grades_tracking.webp',
    description: 'JSON-based grade tracking system with C# console application featuring data validation, course management, evaluation tracking, and automated grade calculations with JSON schema validation.',
    link: 'https://github.com/Youssefrajeh/Grades-Tracking-System',
    duration: 'Sep 2025',
    role: 'Systems Developer',
    detailedDescription: 'A robust C# application that parses student profiles, registers custom courses, imports grade categories, and exports academic transcripts. Backed by structured JSON storage validation.',
    techStack: [
      { name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' }
    ],
    features: [
      'Comprehensive JSON schema validation ensuring imported dataset structures are clean',
      'Calculates weighted grade categories, GPAs, and course progress indicators',
      'CLI menu offering prompt controls, file path queries, and error feedback',
      'Automated HTML transcript generator converting JSON objects to printable summaries'
    ],
    challenges: 'Validating nested evaluation categories to verify total weights add up to exactly 100%. Solved by building a validation filter that runs recursive checksum audits on imported JSON files before loading them into active memory.'
  },
  {
    id: 23,
    title: 'CampusHub',
    category: 'fullstack',
    image: '/images/v2/campushub.webp',
    imageType: 'screenshot',
    description: 'A campus platform for Fanshawe students, built as a team capstone: marketplace, lost & found, events, study groups and real-time messaging behind verified college email sign-up.',
    link: 'https://github.com/Youssefrajeh/Campus_hub',
    demo: 'https://campus-hub-229x.onrender.com',
    featured: true,
    duration: 'Sep 2026 – Present',
    role: 'Front-end Lead (team of 3)',
    detailedDescription: 'CampusHub is a capstone project (INFO-5103, Fall 2026) by team Binary Minds. It gives Fanshawe College students one verified place to buy and sell, find lost items, join events, form study groups and share course notes. Every member signs up with a Fanshawe email and confirms it with an emailed one-time code, so students know they are dealing with other students. The front end is React and TypeScript; the API is Node.js and Express with Prisma over MongoDB, and Socket.IO powers real-time chat.',
    techStack: [
      { name: 'React / TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Node.js / Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'MongoDB / Prisma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'Socket.IO', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg' }
    ],
    features: [
      'Registration with a Fanshawe email, emailed one-time verification codes and password reset',
      'Marketplace listings with photos, search and filters, plus lost & found posts',
      'Real-time messaging with message requests, read tracking, typing indicators and blocking',
      'Events with RSVP, and study groups by course with their own group chat and shared files',
      'Content reporting and an administrator review flow',
      'API and UI test suites that run in a GitHub Actions CI pipeline before changes are merged'
    ],
    challenges: 'Student marketplaces and group chats are hard to trust because anyone can join. CampusHub solves this by putting every feature behind college email verification: sign-up requires a Fanshawe address and a one-time code sent to it, and JWT-protected routes keep unverified accounts out.'
  },
  {
    id: 10,
    title: 'Full-Stack E-Commerce Platform',
    category: 'fullstack',
    image: '/images/v2/full_stack.webp',
    description: 'An e-commerce store with product browsing by brand, a shopping cart, orders and order history, backed by an ASP.NET Core REST API and PostgreSQL.',
    link: 'https://github.com/Youssefrajeh/FullStack',
    demo: 'https://fullstack-lofy.onrender.com/',
    featured: true,
    duration: 'Oct 2025',
    role: 'Full-Stack Developer',
    detailedDescription: 'A full-stack e-commerce case study for INFO3181 (Full Stack Web Development). A Vue.js 3 + Quasar frontend talks to an ASP.NET Core 8 REST API, which uses Entity Framework Core to store products, customers, orders and branches in PostgreSQL. Customers register and log in with JWT authentication, browse products by brand, manage a cart, place orders and review their order history. The app is packaged with a multi-stage Docker build and deployed to Render.',
    techStack: [
      { name: 'C# / ASP.NET Core 8', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
      { name: 'Vue.js 3 + Quasar', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' }
    ],
    features: [
      'User registration and login with salted password hashing and JWT-protected routes',
      'Product catalogue filtered by brand, with images and pricing',
      'Shopping cart and order placement with stock validation, plus itemized order history',
      'Branch locator: enter an address to see the 3 closest stores on a TomTom map',
      'RESTful controllers with Entity Framework Core data-access objects over PostgreSQL'
    ],
    challenges: 'Finding the nearest store branches for any address a customer types in. Solved by geocoding the address with the TomTom API and ranking branches by great-circle distance using the Haversine formula, returning the three closest from a single API endpoint.'
  },
  {
    id: 11,
    title: 'Student Loan Calculator',
    category: 'java',
    image: '/images/v2/student_loan.webp',
    description: 'Java application for managing student loans, calculating monthly payments, and handling invalid input with custom exceptions. Implements OOP, interfaces, and exception handling.',
    link: 'https://github.com/Youssefrajeh/Student-Loan-Calculator',
    duration: 'Nov 2025',
    role: 'Lead Developer',
    detailedDescription: 'An analytical Java application designed to calculate compound interest schedules for student loans. Focuses on strict interface modeling, unit testing coverage, and custom nested exception flows.',
    techStack: [
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' }
    ],
    features: [
      'Calculates amortized loan payment schedules including interest splits over time',
      'Custom exception structures catching invalid rates, negative inputs, and out-of-bound ranges',
      'OOP architecture leveraging interfaces to support swap-in calculation algorithms',
      'Comprehensive JUnit test suites validating calculation accuracies'
    ],
    challenges: 'Handling currency rounding discrepancies across extended amortization tables. Solved by shifting internal values to BigDecimal objects and setting precise banking round modes (ROUND_HALF_EVEN).'
  },
  {
    id: 12,
    title: 'Rajehtube Downloader',
    category: 'csharp',
    image: '/images/v2/rajehtube.webp',
    description: 'A professional-quality Windows desktop application for downloading YouTube videos and playlists. Acts as a wrapper for yt-dlp and ffmpeg, featuring real-time progress tracking, quality selection, and automatic conversion.',
    link: 'https://github.com/Youssefrajeh/RajehtubeDownloader',
    demo: 'https://rajehtubedownloader.onrender.com/',
    duration: 'Dec 2025',
    role: 'Solo Developer',
    detailedDescription: 'A high-performance Windows desktop downloader built in C# using WPF and the MVVM architecture. It interfaces directly with yt-dlp and FFmpeg to queue downloads, extract audio, mux formats, and save media with real-time download speed reports.',
    techStack: [
      { name: 'C# / WPF', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
      { name: 'yt-dlp', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows/windows-original.svg' },
      { name: 'FFmpeg', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' }
    ],
    features: [
      'Multi-threaded queuing system allowing concurrent file downloads',
      'Real-time output stream parsing displaying percentage steps, speeds, and ETA indicators',
      'Integrated FFmpeg scripts automatically merging high-definition video files and audio channels',
      'Advanced options panel supporting playlist ranges and audio extraction presets'
    ],
    challenges: 'Parsing output stdout logs from CLI child processes in real-time without locking the WPF UI thread. Solved by launching CLI routines asynchronously and parsing stdout lines using reactive regex events dispatched back to the UI thread.',
  },
  {
    id: 13,
    title: 'WordleGame',
    category: 'csharp',
    image: '/images/v2/wordle_game.webp',
    description: 'A distributed Wordle clone built with C#, ASP.NET Core, and gRPC. Features a multi-service architecture including a game server, word provider, and a console-based UI.',
    link: 'https://github.com/Youssefrajeh/WordleGame',
    video: 'https://drive.google.com/file/d/1miNb5oR6wud_Ob3oO7CZ5cqoaF2tLMx0/view?usp=sharing',
    duration: 'Jan 2026',
    role: 'Microservices Architect',
    detailedDescription: 'A high-throughput distributed implementation of the popular Wordle game. Built using ASP.NET Core microservices communicating via gRPC. Includes a centralized game logic engine, dictionary services, and a CLI client.',
    techStack: [
      { name: 'C# / .NET', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
      { name: 'gRPC', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg' },
      { name: 'Microservices', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' }
    ],
    features: [
      'gRPC service communication layer ensuring low-latency RPC requests',
      'Distributed game session storage keeping tracking of multiple concurrent users',
      'Separate dictionary service managing dictionary checks and word lists',
      'Robust error-handling middle layers recovering sessions from server drops'
    ],
    challenges: 'Maintaining synchronized game state across stateless microservice boundaries. Solved by designing a lightweight gRPC session token framework that routes state payloads in header contexts, avoiding db bottlenecks.'
  },
  {
    id: 22,
    title: 'Arithmetic Expression Evaluator',
    category: 'csharp',
    description: 'A C# console application that converts arithmetic expressions between infix, prefix, and postfix notation and evaluates them with compiled LINQ Expression Trees.',
    link: 'https://github.com/Youssefrajeh/ArithmeticExpressionEvaluator',
    video: 'https://drive.google.com/file/d/1ImSWxFvl3bT8En0a_FRiqrxYRIITuxOb/view?usp=sharing',
    duration: 'Mar 2026',
    role: 'Solo Developer',
    detailedDescription: 'A .NET 9 console application that reads infix expressions from an XML file, converts each one to prefix and postfix notation, and evaluates both forms by building and compiling LINQ Expression Trees. It checks that the prefix and postfix results match, prints a summary table to the console, and generates a styled HTML report.',
    techStack: [
      { name: 'C# / .NET 9', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
      { name: 'LINQ Expression Trees', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg' }
    ],
    features: [
      'Deserializes the input expressions from an XML file with System.Xml.Serialization',
      'Infix to postfix conversion with Dijkstra\'s shunting-yard algorithm',
      'Infix to prefix conversion using the reverse-then-shunting-yard technique',
      'Builds and compiles LINQ Expression Trees to evaluate both prefix and postfix forms',
      'Compares the two results and writes a console summary table plus an HTML report via StreamWriter extension methods'
    ],
    challenges: 'Getting prefix and postfix evaluation to agree on every expression, including nested brackets like (7-3)*9+6. Solved by evaluating both notations independently through expression trees and comparing the results with a custom IComparer, so any conversion bug shows up as a mismatch in the report.'
  },
  {
    id: 14,
    title: 'Stoichiometry',
    category: 'csharp',
    image: '/images/v2/stoichiometry.webp',
    description: 'A component-based .NET 9.0 application for chemical formula analysis and molecular mass calculations. Includes a reusable class library and a command-line client.',
    link: 'https://github.com/Youssefrajeh/Stoichiometry',
    duration: 'Feb 2026',
    role: 'Solo Developer',
    detailedDescription: 'A .NET 9.0 class library and console application designed to parse complex chemical formulas (like CuSO4 or Fe2(SO4)3), balance chemical equations, and compute molecular mass. Leverages parser tokenizers and dictionary trees.',
    techStack: [
      { name: 'C# / .NET 9', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' }
    ],
    features: [
      'Chemical formula tokenizer parsing element quantities, sub-brackets, and hydrate dots',
      'Balances unbalanced chemical equations using matrix reduction algebra',
      'Retrieves element weights dynamically using a built-in periodic table system',
      'Exposes fully reusable class library APIs for integration into other applications'
    ],
    challenges: 'Correctly parsing nested brackets (e.g. Fe(NO3)3) and hydrates in chemical equations. Solved by implementing a stack-based token parser that recursively expands formula nodes and accumulates element atomic counts.'
  },
  {
    id: 16,
    title: 'CamCounter',
    category: 'fullstack',
    description: 'A real-time computer vision system for webcams, RTSP cameras, and video files that detects, tracks, and counts people through an interactive web dashboard.',
    link: 'https://github.com/Youssefrajeh/CamCounter',
    duration: 'Aug 2026',
    role: 'Solo Developer',
    detailedDescription: 'An AI-powered people counter and surveillance analytics platform. A FastAPI backend runs YOLO person detection with ByteTrack for persistent multi-camera tracking, streamed live over WebSockets to a browser dashboard where tripwires and polygon zones can be drawn directly on the video feed for entrance/exit counts and occupancy monitoring.',
    techStack: [
      { name: 'Python / FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
      { name: 'YOLO + OpenCV', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
      { name: 'JavaScript / Chart.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' }
    ],
    features: [
      'Multi-source video pipeline: USB webcams, RTSP/IP cameras, MJPEG streams, and uploaded video files',
      'YOLO person detection with ByteTrack ID persistence, CUDA-accelerated with automatic CPU fallback',
      'On-screen editor for drawing directional tripwires and polygon occupancy zones directly on the live feed',
      'Live KPI dashboard (occupancy, in/out totals, peak, FPS) with CSV export and snapshot capture',
      'Optional opt-in age/gender/emotion analysis via a separate background worker, off by default for privacy and performance'
    ],
    challenges: 'Running face-attribute analysis without dropping video framerate. Solved by moving it to a separate background thread per camera that refreshes each tracked ID every few seconds instead of every frame, so the detection/capture loop never blocks on it - and it is entirely opt-in given the biometric privacy implications of face-based inference.'
  },
  {
    id: 17,
    title: 'Real-Time Chat App',
    category: 'fullstack',
    image: '/images/v2/chatrooms.webp',
    imageType: 'screenshot',
    description: 'A full-stack real-time chat application with multiple rooms, authentication, and persistent history - built to practice WebSockets and database integration.',
    link: 'https://github.com/Youssefrajeh/Chatrooms',
    demo: 'https://chatrooms-biax.onrender.com/',
    duration: 'May 2026',
    role: 'Solo Developer',
    detailedDescription: 'A Socket.IO-powered chat application supporting multiple rooms with real-time message delivery, secure authentication, and a persistent MongoDB-backed history so conversations survive reloads and reconnects.',
    techStack: [
      { name: 'React / Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Node.js / Socket.IO', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' }
    ],
    features: [
      'Real-time messaging across multiple chat rooms via Socket.IO',
      'User registration and login with bcrypt-hashed passwords',
      'Persistent chat history stored in MongoDB via Mongoose',
      'Edit and delete controls for your own past messages',
      'Responsive dark-mode UI built with React and Material UI'
    ],
    challenges: 'Keeping message edits/deletes and live delivery consistent across every connected client in a room. Solved by treating Socket.IO as the single source of truth for room state - the server persists to MongoDB first, then broadcasts the confirmed change, so clients never show an edit that failed to save.'
  },
  {
    id: 18,
    title: 'TechTies',
    category: 'fullstack',
    image: '/images/v2/techties.webp',
    imageType: 'screenshot',
    description: 'A full-stack networking platform for tech professionals to connect and collaborate through skill-based match recommendations.',
    link: 'https://github.com/Youssefrajeh/Techties-main',
    demo: 'https://techties-main.vercel.app/',
    featured: true,
    duration: 'Apr 2026',
    role: 'Solo Developer',
    detailedDescription: 'A networking platform connecting tech professionals through an intelligent, skill-based match recommendation system - complete with profile onboarding, skill tagging, and an admin dashboard for platform moderation.',
    techStack: [
      { name: 'React / Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' }
    ],
    features: [
      'JWT-based authentication and session management',
      'Guided onboarding with profile editing and skill tagging',
      'Skill-based match recommendation engine suggesting relevant connections',
      'Admin dashboard for centralized user, feedback, and platform monitoring',
      'Fully responsive UI built with modular vanilla CSS'
    ],
    challenges: 'Keeping the match-recommendation logic decoupled from the rest of the API as the skill-tagging schema evolved. Solved with a strict separation between the React frontend, the Express REST layer, and dedicated Mongoose models/controllers, so the matching algorithm could be iterated on without touching auth or profile code.'
  },
  {
    id: 19,
    title: 'Mithaq',
    category: 'web',
    image: '/images/v2/mithaq.webp',
    imageType: 'screenshot',
    description: 'A private, intentional matchmaking platform for serious, marriage-focused connections - built around compatibility, trust, and privacy rather than swiping.',
    link: 'https://github.com/Youssefrajeh/Mithaq',
    demo: 'https://mithaq-delta.vercel.app/',
    duration: 'Aug 2026',
    role: 'Solo Developer',
    detailedDescription: 'A product-focused matchmaking platform designed for intentional marriage-minded connections instead of casual dating - no swipe decks or superficial ratings. Includes a 7-step onboarding wizard, compatibility-ranked discovery, tiered photo privacy, mutual matches, and direct messaging, plus an admin operations hub for identity verification and trust & safety review.',
    techStack: [
      { name: 'Next.js / React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' }
    ],
    features: [
      '7-step guided onboarding capturing values, life goals, and marriage timelines',
      'Compatibility-ranked discovery feed with multi-factor filtering',
      'Tiered photo privacy (public, blurred pending mutual approval, or private) and city-only location',
      'Mutual matches view and a desktop split-panel / mobile direct messaging experience',
      'Admin operations hub for identity verification and trust & safety reporting'
    ],
    challenges: 'Designing a privacy model expressive enough for a serious-matchmaking product - not just public/private photos, but a mutual-approval-gated "blurred" tier - without the UI getting confusing. Solved with a single privacy-state enum threaded through the profile, discovery, and admin views so every screen agrees on what a given viewer is allowed to see.'
  },
  {
    id: 20,
    title: 'Design Patterns Quiz & Study App',
    category: 'web',
    image: '/images/v2/design_patterns.webp',
    imageType: 'screenshot',
    description: 'An interactive study and quiz application for mastering software design patterns, built for an INFO 3137 course - study mode plus a randomized, scored quiz mode.',
    link: 'https://github.com/Youssefrajeh/Software-Design-patterns.',
    demo: 'https://youssefrajeh.github.io/Software-Design-patterns./',
    duration: 'Aug 2025',
    role: 'Solo Developer',
    detailedDescription: 'A browser-based study tool covering seven software design patterns (Bridge, Decorator, Memento, State, Observer, Facade, Mediator). Study mode breaks down each pattern\'s participants, interactions, and consequences; quiz mode draws from 50+ randomized multiple-choice and true/false questions with immediate feedback and a full results review.',
    techStack: [
      { name: 'JavaScript (ES6+)', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' }
    ],
    features: [
      'Interactive pattern browser covering seven design patterns in depth',
      'Customizable quiz mode: choose which patterns and question types to include',
      'Immediate visual feedback with detailed explanations after every answer',
      'Progress bar, question counter, and a full results review with score breakdown',
      'Fully responsive, dependency-free static app - runs from a single HTML file'
    ],
    challenges: 'Keeping study content and quiz questions in sync as more patterns were added. Solved by centralizing each pattern\'s participants/interactions/consequences and its question bank in one data object per pattern, so the study view and the quiz engine both read from the same source instead of duplicating pattern knowledge.'
  }
];

export const projectFilters: ProjectFilter[] = [
  { id: 'all', name: 'All' },
  { id: 'web', name: 'Web' },
  { id: 'fullstack', name: 'Full Stack' },
  { id: 'cpp', name: 'C++' },
  { id: 'java', name: 'Java' },
  { id: 'csharp', name: 'C#' },
  { id: 'android', name: 'Android' }
];

export function getProjectById(id: number): Project | undefined {
  return projectsData.find((p) => p.id === id);
}
