(function () {
  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  function block(label, duration, tasks) {
    return { label, duration, tasks };
  }

  function day(number, title, focusLane, summary, deliverable, checkpoints, learn, build, ship, reflect, time) {
    return {
      number,
      weekday: weekdays[(number - 1) % 7],
      title,
      focusLane,
      time: time || "5-6 focused hours",
      summary,
      deliverable,
      checkpoints,
      blocks: [
        block("Learn", "75-90 min", learn),
        block("Build", "2-2.5 hrs", build),
        block("Ship", "60-90 min", ship),
        block("Reflect", "25-30 min", reflect),
      ],
    };
  }

  function week(number, title, shortTitle, primaryLane, courseMap, summary, mission, outcomes, days) {
    return { number, title, shortTitle, primaryLane, courseMap, summary, mission, outcomes, days };
  }

  window.roadmapData = {
    generatedOn: "2026-03-28",
    totalDays: 112,
    phases: [
      {
        id: "phase-1",
        label: "Phase 1",
        title: "Foundation Builder",
        summary: "Build real web and Python muscle before you touch shiny agent frameworks.",
        longDescription:
          "This phase is about removing beginner fog. You will learn how the web works, how to style pages that do not look broken, how to think in JavaScript and Python, and how to ship small but public proof. The rule here is simple: fundamentals first, AI second.",
        signals: ["HTML/CSS/JS", "Git/GitHub", "Python basics", "Flask first look"],
        projectCount: 4,
        exitCriteria: [
          "A live portfolio site exists on GitHub Pages",
          "You can build and explain small JavaScript interactions without copying blindly",
          "You can write and run Python scripts, use JSON files, and manage a virtual environment",
          "You have shipped at least one tiny Flask app",
        ],
        weeks: [
          week(
            1,
            "Web setup, HTML, CSS, layout systems, and your first public page",
            "Setup + HTML/CSS",
            "Foundations",
            "Paid-course map: Python Mega Course mindset + free web track replacement",
            "Week 1 rewires your environment and your browser habits. You learn the web stack at poster level first, then ship something visible fast.",
            "Finish the week with a live portfolio skeleton and zero mystery around how files become a webpage.",
            ["Editor setup", "Semantic HTML", "CSS fundamentals", "Responsive layout", "First deploy"],
            [
              day(
                1,
                "Set up your machine and understand what a website actually is",
                "Foundations",
                "Install your base tools, connect GitHub, and replace vague ideas about “coding” with a simple browser-server-file mental model.",
                "A working local setup plus a plain-language note called what-the-web-is.md",
                [
                  "Install VS Code, Git, Node, and Python",
                  "Create a GitHub account or clean the one you already have",
                  "Write a one-page explanation of how HTML, CSS, JS, browser, and server relate",
                ],
                [
                  "Read the Odin Project intro modules and command-line basics",
                  "Watch one short browser/network explainer only to anchor the mental model",
                  "Skim GitHub Pages docs so deployment stops feeling scary",
                ],
                [
                  "Create the roadmap site workspace and a separate learning repo",
                  "Configure Git username and email",
                  "Open the terminal inside VS Code and practice pwd, ls, cd, mkdir, touch",
                ],
                [
                  "Commit a README that explains your four-month goal",
                  "Create folders for html-css, javascript, python, and projects",
                  "Push the repo so the first public trace exists",
                ],
                [
                  "List three commands you keep forgetting",
                  "Ask Claude to turn today into notes and a quiz",
                  "Write tomorrow’s start step in one sentence",
                ],
                "5 focused hours"
              ),
              day(
                2,
                "Build semantic HTML without styling distractions",
                "Foundations",
                "Today is about structure only: headings, sections, lists, links, images, forms, and accessibility-minded markup.",
                "A single-page personal profile built with semantic HTML only",
                [
                  "Finish one strong HTML lesson path instead of tab-hopping",
                  "Rebuild the page from memory once",
                  "Use meaningful tags like header, main, section, footer",
                ],
                [
                  "Work through The Odin Project HTML foundations and the first freeCodeCamp reinforcement exercise",
                  "Read MDN entries only for the elements you actually used",
                  "Note the difference between semantic structure and visual layout",
                ],
                [
                  "Build a personal profile page with hero copy, skills list, and links",
                  "Add an image, external links, and a simple contact form skeleton",
                  "Validate that the structure still reads sensibly without CSS",
                ],
                [
                  "Commit the HTML page",
                  "Add comments only where they help future you navigate the file",
                  "Push with a message that describes what changed",
                ],
                [
                  "Write down the tags that felt natural and the ones you had to look up",
                  "Say out loud what makes a page semantic instead of div soup",
                  "Queue one HTML memory drill for tomorrow",
                ]
              ),
              day(
                3,
                "Learn CSS box model, spacing, type, and visual hierarchy",
                "Foundations",
                "You are not decorating yet. You are learning why pages feel readable or chaotic.",
                "Your personal profile page styled into a clean single-column landing page",
                [
                  "Understand margin, padding, border, width, and max-width",
                  "Create one readable type scale and spacing rhythm",
                  "Use classes with intent instead of random one-off names",
                ],
                [
                  "Work through CSS basics and box model sections in The Odin Project",
                  "Reinforce with one freeCodeCamp CSS build",
                  "Study one good website and identify its spacing rhythm",
                ],
                [
                  "Style yesterday’s profile page with one font pair and one accent color",
                  "Create a constrained text column with comfortable line length",
                  "Add button styles, section spacing, and a simple footer",
                ],
                [
                  "Take before and after screenshots",
                  "Commit the stylesheet separately from HTML edits if possible",
                  "Push and note what changed visually",
                ],
                [
                  "Write three CSS rules you want to remember forever",
                  "List one layout mistake you made and how you fixed it",
                  "Ask an AI assistant to quiz you on box model language",
                ]
              ),
              day(
                4,
                "Use Flexbox and Grid to stop stacking everything by accident",
                "Foundations",
                "This is your first real layout day. Learn one-dimensional and two-dimensional layout intentionally.",
                "A responsive services section and project grid added to your page",
                [
                  "Understand when Flexbox is enough and when Grid is cleaner",
                  "Use gap, justify, align, and repeat without guessing",
                  "Make one section collapse gracefully on mobile",
                ],
                [
                  "Finish Flexbox and Grid core lessons in The Odin Project",
                  "Use browser DevTools to inspect layout changes live",
                  "Play one quick Flexbox game only as reinforcement, not as your main lesson",
                ],
                [
                  "Add a three-card services section with Flexbox",
                  "Add a project grid that becomes one column on small screens",
                  "Test the page at mobile and desktop widths",
                ],
                [
                  "Commit with screenshots in the repo if you want a visual record",
                  "Push and view the page in GitHub’s file preview or Live Server",
                  "Note the layout bugs still left",
                ],
                [
                  "Write one sentence explaining Flexbox versus Grid",
                  "List which breakpoints you checked",
                  "Prepare a small copy improvement list for tomorrow",
                ]
              ),
              day(
                5,
                "Turn the page into a believable portfolio homepage",
                "Foundations",
                "Now that structure and layout exist, use them to tell a clear story about who you are becoming and what you are building.",
                "A portfolio homepage with hero, about, skills, projects, and contact sections",
                [
                  "Rewrite the copy so it sounds specific instead of generic",
                  "Show projects as proof, even if some are still placeholders",
                  "Keep the first screen clear and not overloaded",
                ],
                [
                  "Study a few real developer portfolios for structure, not for copying",
                  "Write concise copy for hero, about, and service direction",
                  "Review the frontend-skill rules: one dominant idea per section",
                ],
                [
                  "Upgrade the homepage into portfolio v1",
                  "Add navigation anchors and a visible call to action",
                  "Add placeholder project cards that will be filled over the coming weeks",
                ],
                [
                  "Commit the new homepage structure",
                  "Push and test anchor navigation",
                  "Open the page on mobile and fix one obvious spacing issue",
                ],
                [
                  "Ask Claude to critique the hierarchy and clarity",
                  "Write what you would still improve if you had 30 more minutes",
                  "Decide which screenshot will represent this project later",
                ]
              ),
              day(
                6,
                "Add basic JavaScript behavior and deploy the portfolio",
                "Foundations",
                "Use a tiny amount of JavaScript so the page stops being only static, then publish it to a real URL.",
                "A deployed GitHub Pages portfolio with one interactive behavior",
                [
                  "Add one simple interaction you understand fully",
                  "Deploy the site publicly",
                  "Write a README that points to the live URL",
                ],
                [
                  "Read a tiny intro to script tags, variables, and DOM selection",
                  "Review the GitHub Pages publishing steps carefully",
                  "Decide on one simple interaction such as a mobile nav or theme message",
                ],
                [
                  "Add a small script to handle a nav toggle, dynamic year, or contact CTA message",
                  "Publish the site with GitHub Pages",
                  "Test the live URL from a fresh tab",
                ],
                [
                  "Commit the JavaScript and deployment-related changes",
                  "Add the live URL to your repo description",
                  "Push and verify the public page loads correctly",
                ],
                [
                  "Write down the exact deployment steps from memory",
                  "Note the first bug you found on the live site",
                  "Queue next week’s JavaScript fundamentals with confidence instead of fear",
                ]
              ),
              day(
                7,
                "Review week 1 and harden your memory",
                "Foundations",
                "This is a review day, not a drift day. Tighten the fundamentals and clean your public proof.",
                "A cleaner portfolio plus one week-1 lessons summary page in your notes",
                [
                  "Rebuild one small section from memory",
                  "Clean obvious visual issues on the portfolio",
                  "Summarize what HTML and CSS now feel less mysterious",
                ],
                [
                  "Re-read only your own code, not tutorials",
                  "Take the master prompt through everything you learned this week",
                  "Quiz yourself on semantic HTML, box model, Flexbox, and Grid",
                ],
                [
                  "Refactor one messy class name set or section",
                  "Add alt text and small accessibility improvements",
                  "Prepare a simple project card entry for this portfolio itself",
                ],
                [
                  "Commit the cleanup pass",
                  "Push and record the live URL in your notes",
                  "Write a short week review in markdown",
                ],
                [
                  "List your strongest concept and weakest concept from the week",
                  "Write one sentence that explains why shipping publicly matters early",
                  "Set a crisp goal for week 2",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            2,
            "JavaScript fundamentals and your first real interactive web project",
            "JavaScript basics",
            "Foundations",
            "Paid-course map: AI Coder speed concepts postponed; free JS core first",
            "Week 2 teaches logic, state, events, and browser scripting so you stop feeling like websites are frozen posters.",
            "Finish the week able to write basic JavaScript from scratch and ship a small interactive app.",
            ["Variables", "Functions", "Arrays and objects", "DOM", "Interactive project"],
            [
              day(
                8,
                "Learn variables, data types, and decision-making",
                "Foundations",
                "Start JavaScript with small, concrete rules: storing values, comparing them, and branching based on conditions.",
                "A practice script that computes and displays service quote logic",
                [
                  "Use const and let correctly in simple examples",
                  "Write if/else conditions without copy-pasting",
                  "Run JavaScript in the browser console and in a file",
                ],
                [
                  "Work through JavaScript basics sections in The Odin Project",
                  "Reinforce with one freeCodeCamp JS fundamentals exercise",
                  "Write plain-English notes for number, string, boolean, null, and arrays",
                ],
                [
                  "Create a small quote-logic script for service type, urgency, and budget range",
                  "Print readable outputs to the console",
                  "Test at least five input combinations manually",
                ],
                [
                  "Commit the practice script",
                  "Link the file in your weekly notes",
                  "Push the repo update",
                ],
                [
                  "Write your own explanation of const versus let",
                  "List two condition bugs you hit",
                  "Ask an AI assistant to quiz you with five tiny examples",
                ]
              ),
              day(
                9,
                "Write functions and loop through lists of data",
                "Foundations",
                "Today is about reusable logic and repetition, which is the beginning of program structure instead of copy-paste coding.",
                "A set of reusable utility functions for small freelance math and data tasks",
                [
                  "Write functions with parameters and return values",
                  "Use loops without losing track of what changes each iteration",
                  "Separate tiny helpers from display logic",
                ],
                [
                  "Finish the functions and loops sections in your main JS path",
                  "Practice one loop pattern in the console until it feels normal",
                  "Read your own code back in English after each function",
                ],
                [
                  "Create helpers for total price, rush surcharge, discount, and average task time",
                  "Loop through an array of mock jobs and print summaries",
                  "Refactor any duplicated logic into one reusable function",
                ],
                [
                  "Commit the utilities file",
                  "Add short comments only where the logic is easy to forget",
                  "Push and note which function felt cleanest",
                ],
                [
                  "Write the loop pattern you want to memorize",
                  "Record one return-value bug you corrected",
                  "Decide on one mini app idea for later this week",
                ]
              ),
              day(
                10,
                "Model data with arrays and objects",
                "Foundations",
                "To build real apps you need to store small records sensibly. Today you practice data structures using mock client information.",
                "A mock client-database script with filter and summary functions",
                [
                  "Create arrays of objects without confusion",
                  "Read and update object properties",
                  "Use map, filter, and find in simple ways",
                ],
                [
                  "Finish object and array method lessons",
                  "Write out one example object shape for clients, tasks, and services",
                  "Compare what belongs in an array versus an object",
                ],
                [
                  "Create mock client records with service, budget, status, and due date",
                  "Build filters for active leads and high-budget jobs",
                  "Generate a short summary report in the console",
                ],
                [
                  "Commit the client-data script",
                  "Push and add one code snippet to your notes",
                  "Prepare the HTML shell for tomorrow’s DOM work",
                ],
                [
                  "Define array, object, property, and method in your own words",
                  "Write three real app examples where arrays of objects appear",
                  "Ask for a five-question quiz on map/filter/find",
                ]
              ),
              day(
                11,
                "Manipulate the DOM and react to user events",
                "Foundations",
                "This is the day the browser stops feeling static. You will read inputs, update the page, and respond to clicks.",
                "A working DOM demo that updates a quote preview live in the browser",
                [
                  "Select elements predictably",
                  "Attach click and input event listeners",
                  "Update text and classes without breaking the page",
                ],
                [
                  "Study DOM selection, events, and simple state patterns",
                  "Use the browser console to inspect elements and test small snippets",
                  "Write a mini cheatsheet for querySelector, addEventListener, textContent, and classList",
                ],
                [
                  "Build a live quote preview panel using form inputs",
                  "Update totals and labels as the user changes options",
                  "Handle one validation message cleanly",
                ],
                [
                  "Commit the DOM version of the quote tool",
                  "Push and test in the live deployed page if possible",
                  "Capture one screenshot for future portfolio use",
                ],
                [
                  "Write the event flow in plain English",
                  "List one place you selected the wrong element",
                  "Note one improvement for tomorrow’s full project",
                ]
              ),
              day(
                12,
                "Build a calculator project from scratch with no tutorial open",
                "Foundations",
                "Today is one of your first real confidence days: you build a complete little app and feel the difference between following and solving.",
                "A browser calculator or equivalent interaction-heavy mini app",
                [
                  "Break a project into UI, state, and event steps",
                  "Implement operations and resets without panic",
                  "Style the app to feel deliberate, not unfinished",
                ],
                [
                  "Review your notes and only glance at resource hints when blocked",
                  "Plan the calculator’s buttons and state transitions on paper first",
                  "Write the simplest working version before polishing",
                ],
                [
                  "Build the UI and wire button events",
                  "Handle number input, operator selection, equals, and clear",
                  "Add one polish touch like keyboard support or a small history line",
                ],
                [
                  "Commit the first working app",
                  "Push and deploy if it lives in your portfolio repo",
                  "Write a short README with what the project taught you",
                ],
                [
                  "List which bug took the longest",
                  "Write one rule for state you want to remember",
                  "Tell Claude to review the code like a mentor, not rewrite it",
                ]
              ),
              day(
                13,
                "Turn the quote tool into a client-facing micro product",
                "Foundations",
                "Build something more directly tied to freelancing so your early JavaScript proof already points toward paid work.",
                "A polished freelance service estimator embedded in your portfolio",
                [
                  "Package an interactive tool around a clear business outcome",
                  "Keep the logic readable enough to explain to a client",
                  "Write copy that turns the tool into proof, not a toy",
                ],
                [
                  "Review the calculator lessons you just earned the hard way",
                  "Sketch the service estimator states and outputs",
                  "Define what inputs matter: service type, timeline, add-ons, revision depth",
                ],
                [
                  "Build the estimator in a dedicated portfolio section or page",
                  "Generate a concise summary the user could copy into a brief",
                  "Test edge cases like empty inputs or extreme urgency",
                ],
                [
                  "Commit the portfolio tool",
                  "Push and verify the live version works",
                  "Add one portfolio description sentence under the tool",
                ],
                [
                  "Write why this project would interest a client",
                  "List the exact JavaScript concepts it proves",
                  "Decide what counts as “done enough” on a small tool",
                ]
              ),
              day(
                14,
                "Review week 2 and record your first demo walkthrough",
                "Foundations",
                "You are consolidating logic, not chasing more concepts. End the week with proof that you can explain what you built.",
                "A short screen recording walking through your JavaScript project",
                [
                  "Make your project stable enough to demo",
                  "Explain the logic out loud without freezing",
                  "Capture the project as portfolio proof",
                ],
                [
                  "Review the strongest and weakest parts of your JS notes",
                  "Rebuild one tiny function from memory",
                  "Write a short speaking outline for a demo video",
                ],
                [
                  "Record a 60-90 second walkthrough of the quote estimator or calculator",
                  "Fix one or two obvious UX bugs before you stop",
                  "Add the demo link or GIF to your repo or notes",
                ],
                [
                  "Commit the cleanup and README improvements",
                  "Push and verify that screenshots or GIFs render correctly",
                  "Update the portfolio project card with a short description",
                ],
                [
                  "Summarize week 2 in one paragraph",
                  "List the JavaScript concepts you can now use without dread",
                  "Set the goal for week 3: Python without theory spirals",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            3,
            "Python fundamentals, files, functions, and your first useful command-line app",
            "Python basics",
            "Foundations",
            "Paid-course map: Python Mega Course foundation block replaced with MOOC-driven route",
            "Week 3 shifts from browser code to Python thinking. The goal is not syntax worship; it is building comfort with input, logic, files, and clean functions.",
            "Finish the week with a command-line app you can run, explain, and improve.",
            ["Python syntax", "Functions", "Files and JSON", "CLI habits", "Task tracker"],
            [
              day(
                15,
                "Set up Python properly and meet the REPL without fear",
                "Foundations",
                "Start simple: run Python locally, create a virtual environment, and understand scripts versus the interactive shell.",
                "A working Python project folder with venv, starter script, and README",
                [
                  "Create and activate a virtual environment",
                  "Run Python from the terminal and from VS Code",
                  "Write your first script without magic-copying setup steps",
                ],
                [
                  "Read the Python tutorial intro and venv page once carefully",
                  "Work through MOOC Part 1 start sections",
                  "Write the commands for venv creation and activation into your notes",
                ],
                [
                  "Create a hello-python project folder",
                  "Add a small script that prints your goal and today’s date",
                  "Run it from the terminal until that feels routine",
                ],
                [
                  "Commit the Python project scaffold",
                  "Push with a README that explains how to run it",
                  "Add one screenshot or terminal transcript to your notes",
                ],
                [
                  "List the commands you need to remember for venv and script execution",
                  "Write what the REPL is good for",
                  "Note one difference between JS and Python that stood out",
                ]
              ),
              day(
                16,
                "Use variables, loops, and conditions in Python",
                "Foundations",
                "This is the translation day: many ideas are familiar from JavaScript, but the syntax and rhythm are now Pythonic.",
                "A script that reads mock freelance jobs and prints filtered summaries",
                [
                  "Use indentation correctly",
                  "Write loops and conditions without fighting syntax",
                  "Practice Python lists and dictionaries at small scale",
                ],
                [
                  "Continue MOOC parts on variables, input, conditions, and loops",
                  "Type every example instead of only reading",
                  "Write one comparison note: Python if/for style versus JavaScript",
                ],
                [
                  "Create a list of mock freelance jobs in Python",
                  "Filter by budget and deadline urgency",
                  "Print a simple text report to the terminal",
                ],
                [
                  "Commit the report script",
                  "Push and write one plain-language description of what it does",
                  "Clean variable names if they became messy",
                ],
                [
                  "Write down the colon and indentation rules until they feel obvious",
                  "List the data types you used today",
                  "Prepare to move from inline code to functions tomorrow",
                ]
              ),
              day(
                17,
                "Write reusable Python functions and split logic into modules",
                "Foundations",
                "You are moving from scripts that sprawl into code that has named responsibilities.",
                "A small Python utility package for freelance job filtering and formatting",
                [
                  "Write functions that take inputs and return values cleanly",
                  "Separate helpers from execution flow",
                  "Import from one local module into another",
                ],
                [
                  "Finish MOOC sections on functions",
                  "Read the Python tutorial sections on modules and imports",
                  "Sketch what pieces your job-filter app naturally splits into",
                ],
                [
                  "Create a helpers module with formatting and scoring functions",
                  "Create a main script that imports those helpers",
                  "Refactor yesterday’s code into cleaner units",
                ],
                [
                  "Commit the modular version",
                  "Push and compare the file structure in your README",
                  "Add a short docstring to any function that still feels fuzzy",
                ],
                [
                  "Write your one-sentence rule for when to make a function",
                  "List one import mistake you made",
                  "Ask for a quick function drill from your AI prompt",
                ]
              ),
              day(
                18,
                "Persist data with files and JSON",
                "Foundations",
                "Today you stop losing everything when the script exits. Persistence is the beginning of app feeling.",
                "A CLI script that saves and loads task data from JSON",
                [
                  "Read and write JSON files safely",
                  "Use with blocks and handle file-not-found gracefully",
                  "Understand why structured data matters for apps",
                ],
                [
                  "Finish MOOC sections on files and structured data",
                  "Read the Python docs for json enough to understand dumps and loads",
                  "Design the shape of one task record before coding",
                ],
                [
                  "Create a tasks.json file and seed it with sample data",
                  "Write load, save, and add-task functions",
                  "Test creating and reloading tasks between script runs",
                ],
                [
                  "Commit the persistence layer",
                  "Push and note the JSON shape in the README",
                  "Keep a backup sample file if you want a clean demo state",
                ],
                [
                  "Write why JSON is useful before databases",
                  "List one bug from bad file paths or malformed data",
                  "Prepare the CLI menu you want tomorrow",
                ]
              ),
              day(
                19,
                "Build your first real CLI task tracker",
                "Foundations",
                "This is the culmination of the Python week so far: a small app with a menu, persistence, and simple workflows.",
                "A working task tracker with add, list, complete, and delete actions",
                [
                  "Design a tiny menu loop",
                  "Keep state changes predictable",
                  "Ship something useful instead of adding endless features",
                ],
                [
                  "Review your function and JSON notes only as needed",
                  "Sketch the menu options and task lifecycle on paper",
                  "Decide the minimum feature set before coding",
                ],
                [
                  "Build the menu loop and connect it to your persistence helpers",
                  "Add the ability to mark tasks complete",
                  "Display tasks in a readable terminal format",
                ],
                [
                  "Commit the first complete CLI app",
                  "Push and write a README with usage steps",
                  "Record a small terminal demo if you have time",
                ],
                [
                  "List the app parts that still feel fragile",
                  "Write the smallest useful version definition",
                  "Plan one refactor or upgrade for tomorrow",
                ]
              ),
              day(
                20,
                "Refactor the CLI app and write documentation that looks professional",
                "Foundations",
                "Professionalism starts early: cleaner functions, better names, better instructions, fewer hidden assumptions.",
                "A refactored task tracker repo with a serious README",
                [
                  "Improve code clarity without changing every idea",
                  "Write setup and usage instructions someone else could follow",
                  "Use Git in smaller, understandable commits",
                ],
                [
                  "Read your own code as if a stranger wrote it",
                  "Review Python style only for the problems you actually see",
                  "Study a few good READMEs for structure, not decoration",
                ],
                [
                  "Rename weak variables and functions",
                  "Add one or two user-facing validation checks",
                  "Rewrite the README with install, run, features, and future ideas sections",
                ],
                [
                  "Commit the cleanup pass separately from README changes if possible",
                  "Push and verify markdown renders well on GitHub",
                  "Add the project to your portfolio notes list",
                ],
                [
                  "Write what made the code easier to read after refactoring",
                  "List the README sections every project should have",
                  "Decide how to explain this project to a future client",
                ]
              ),
              day(
                21,
                "Review week 3 and compare your first web and Python projects",
                "Foundations",
                "This day locks in the shift from static pages to programmable tools. You now have two kinds of proof, and that matters.",
                "A week 3 review note plus one improved portfolio entry for the CLI app",
                [
                  "Summarize the Python concepts that feel stable",
                  "Connect the CLI app back to a freelance use case",
                  "Keep your project list updated instead of leaving it vague",
                ],
                [
                  "Re-run the task tracker from scratch in a clean terminal",
                  "Review your notes on functions, JSON, and modular code",
                  "Use the daily learning prompt to compress the week into one study pack",
                ],
                [
                  "Add a project card or coming-soon description to your portfolio",
                  "Improve one screenshot, GIF, or textual project summary",
                  "Decide what data structure skills you still need next week",
                ],
                [
                  "Commit the documentation and portfolio updates",
                  "Push and verify links still work",
                  "Write next week’s goal: data, APIs, Flask",
                ],
                [
                  "List your strongest Python concept and weakest one",
                  "Write one comparison between browser JS projects and CLI Python tools",
                  "Rest enough to keep the pace sustainable",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            4,
            "Python data work, APIs, SQLite, scraping basics, and your first Flask app",
            "Python to backend",
            "Foundations",
            "Paid-course map: Python Mega Course app-building concepts distilled into a free-first week",
            "Week 4 bridges scripting into backend application thinking. You touch APIs, databases, and the first real Python web app surface.",
            "Finish with a tiny Flask app deployed locally and ready to evolve in phase 2.",
            ["OOP and data models", "APIs", "SQLite", "Scraping basics", "Flask intro"],
            [
              day(
                22,
                "Model data cleanly with classes and plain records",
                "Foundations",
                "You do not need deep theory, but you do need a clean way to represent jobs, leads, or tasks in code.",
                "A small set of Python models for leads or tasks plus a comparison note on dicts versus classes",
                [
                  "Use classes for simple data grouping when they help",
                  "Avoid overengineering tiny scripts",
                  "Know when a dictionary is still enough",
                ],
                [
                  "Finish the MOOC sections on classes and objects that matter to you",
                  "Create one lead model and one task model on paper first",
                  "Read your own previous code and identify one place classes might help",
                ],
                [
                  "Implement one small class-based version of your task or lead records",
                  "Add a conversion back to plain dict or JSON-friendly format if needed",
                  "Compare readability with the simpler object literal approach",
                ],
                [
                  "Commit the models experiment",
                  "Push and document your conclusion instead of pretending one style is always correct",
                  "Keep the codebase simple",
                ],
                [
                  "Write when you would use classes as a beginner",
                  "List one way classes made things clearer and one way they made things heavier",
                  "Prepare to fetch real data tomorrow",
                ]
              ),
              day(
                23,
                "Call external APIs and turn raw responses into something useful",
                "Foundations",
                "APIs are where many beginner projects become real. Today you learn how to fetch, inspect, and reshape remote data.",
                "A script that fetches live data and turns it into a readable summary",
                [
                  "Use requests or standard tools to call a public API",
                  "Inspect JSON responses without panic",
                  "Extract only the fields your app actually needs",
                ],
                [
                  "Read a short API intro and one real public API doc",
                  "Study status codes and JSON response shapes at a practical level",
                  "Design a readable output format before writing too much code",
                ],
                [
                  "Fetch weather, news, or similar public data",
                  "Print a clean summary to the terminal",
                  "Handle a failed request path with a useful message",
                ],
                [
                  "Commit the API script",
                  "Push and note the endpoint plus fields you used",
                  "Add one future use case for this data in a web app",
                ],
                [
                  "Write the difference between an endpoint and a response field",
                  "List one failure path you handled",
                  "Prepare to store data locally tomorrow",
                ]
              ),
              day(
                24,
                "Use SQLite for simple persistent app data",
                "Foundations",
                "SQLite is the right first database because it is real, local, and small enough to understand without ceremony.",
                "A tiny SQLite-backed records script for leads or tasks",
                [
                  "Create a table and insert rows from Python",
                  "Read, update, and delete records safely",
                  "Understand the relation between your Python model and stored rows",
                ],
                [
                  "Read the Python sqlite3 basics you need today",
                  "Sketch one table schema before opening the keyboard",
                  "Translate your task or lead shape into table columns",
                ],
                [
                  "Create the database and schema",
                  "Insert sample records and query them back",
                  "Wrap the database operations in helper functions",
                ],
                [
                  "Commit the database version",
                  "Push and document how to recreate the database",
                  "Keep a sample DB or seed script if useful for demos",
                ],
                [
                  "Write one sentence that explains why SQLite is enough for early projects",
                  "List one SQL statement you now understand better",
                  "Prepare to collect public data tomorrow",
                ]
              ),
              day(
                25,
                "Collect public-web data responsibly",
                "Foundations",
                "You are learning the shape of scraping work, not becoming reckless. Respect public pages, structure, and rate limits.",
                "A small scraper that exports a clean CSV or JSON dataset",
                [
                  "Select one public source with predictable structure",
                  "Extract only a small safe dataset",
                  "Export clean results in a client-ready format",
                ],
                [
                  "Read Playwright or Beautiful Soup basics only as needed",
                  "Inspect the target page structure before coding",
                  "Define the exact output fields before scraping",
                ],
                [
                  "Build a script that collects a handful of records",
                  "Export the result to CSV or JSON",
                  "Remove duplicates and obviously broken rows",
                ],
                [
                  "Commit the scraper and sample output",
                  "Push and write down the ethical constraints you followed",
                  "Store one small sample file for portfolio proof later",
                ],
                [
                  "List what made the page easy or hard to scrape",
                  "Write one rule about public data ethics",
                  "Prepare for Flask tomorrow by deciding what data your app should show",
                ]
              ),
              day(
                26,
                "Start Flask with routes and templates",
                "Foundations",
                "This is your first proper Python web app day. Keep it tiny and understandable.",
                "A Flask app that serves a homepage and one data-driven page",
                [
                  "Understand app, route, request, and template at a basic level",
                  "Pass data from Python into HTML templates",
                  "Run the dev server without confusion",
                ],
                [
                  "Start the Flask tutorial from project layout through templates",
                  "Mirror the folder structure carefully",
                  "Write down what each Flask file does",
                ],
                [
                  "Create a Flask app with a homepage and one leads or tasks page",
                  "Render sample data in a template",
                  "Add one navigation path between pages",
                ],
                [
                  "Commit the first Flask app structure",
                  "Push and verify the app runs locally after a clean restart",
                  "Capture one screenshot of the browser output",
                ],
                [
                  "Write the difference between a static HTML page and a template",
                  "List the Flask files that matter most",
                  "Prepare one small form flow for tomorrow",
                ]
              ),
              day(
                27,
                "Add forms and create your first tiny business workflow app",
                "Foundations",
                "Use Flask to accept user input and store or display it, which is the beginning of internal-tool thinking.",
                "A minimal client intake app in Flask",
                [
                  "Read form input and validate the basics",
                  "Store submissions in memory or SQLite",
                  "Display submitted records back to the user",
                ],
                [
                  "Continue the Flask tutorial through form handling and database use",
                  "Sketch the intake fields: name, contact, project type, urgency",
                  "Decide the minimum completion flow before coding",
                ],
                [
                  "Build the intake form and submission handler",
                  "Store or list submitted records",
                  "Add one small success state or admin list view",
                ],
                [
                  "Commit the first workflow app",
                  "Push and update your portfolio notes with this new proof",
                  "Write one short README section on what problem it solves",
                ],
                [
                  "List the app parts you would improve in phase 2",
                  "Write why this kind of tool is sellable to small businesses",
                  "Prepare the week review and phase transition",
                ]
              ),
              day(
                28,
                "Review phase 1 and package the proof you already have",
                "Foundations",
                "Before moving on, make your early proof coherent. Portfolio debt compounds if you ignore it.",
                "A cleaner portfolio with four real proof items and phase 1 notes",
                [
                  "Summarize the full first month honestly",
                  "Update the portfolio so it reflects your actual projects",
                  "Decide what skills are now reliable enough to build on",
                ],
                [
                  "Review your live site, JavaScript tools, Python CLI app, and Flask app",
                  "Use the daily prompt to make a phase 1 master note",
                  "Write a brief self-audit of weak spots",
                ],
                [
                  "Add or update project entries for calculator, task tracker, and Flask app",
                  "Polish the portfolio copy so phase 2 has a stable home",
                  "Fix broken links, broken screenshots, and obvious visual issues",
                ],
                [
                  "Commit the entire portfolio refresh",
                  "Push and verify the live site again",
                  "Write phase 2 goals in one visible note",
                ],
                [
                  "List your three strongest phase 1 skills",
                  "List the three things phase 2 must solve",
                  "Take the evening a little lighter if you need recovery",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
        ],
      },
      {
        id: "phase-2",
        label: "Phase 2",
        title: "Full-Stack Builder",
        summary: "Turn fundamentals into client-facing apps, APIs, and early AI-enhanced tools.",
        longDescription:
          "This phase is where your work starts to resemble deliverables clients can understand. You build CRUD apps, lightweight APIs, reporting dashboards, public-web data flows, and the first AI features that are grounded in normal software rather than hype.",
        signals: ["Flask CRUD", "FastAPI", "SQLite", "Scraping", "AI integrations"],
        projectCount: 5,
        exitCriteria: [
          "You have one Flask CRUD-style app and one FastAPI-backed feature in public proof",
          "You can explain how a frontend talks to a backend",
          "You have built at least one research or reporting automation",
          "You have added AI to a normal workflow in a controlled, honest way",
        ],
        weeks: [
          week(
            5,
            "Flask CRUD, forms, templates, and deployment habits",
            "Flask CRUD",
            "Internal tools",
            "Paid-course map: Python Mega Course web-app themes replaced with Flask tutorial path",
            "Week 5 upgrades your tiny Flask app into something that feels like a small business tool instead of a learning toy.",
            "Finish the week with a deployed CRUD-style app and a clearer sense of what backend work clients are really buying.",
            ["CRUD", "Templates", "SQLite", "Deployment prep", "Internal tool thinking"],
            [
              day(
                29,
                "Set up a proper Flask CRUD project structure",
                "Internal tools",
                "You are building a miniature CRM or client tracker with sensible folders, templates, and database access.",
                "A Flask project skeleton for a client intake CRM",
                [
                  "Create a predictable Flask folder structure",
                  "Decide your models and routes before styling",
                  "Name the project by the business problem it solves",
                ],
                [
                  "Review the Flask tutorial structure one more time",
                  "Define the records you need: lead, note, status, source",
                  "Sketch the route map on paper first",
                ],
                [
                  "Create app files, templates, static assets, and DB helpers",
                  "Add seed data and a list page",
                  "Make the homepage clearly explain the tool’s purpose",
                ],
                [
                  "Commit the structured Flask app",
                  "Push and verify that setup steps are documented",
                  "Note any environment variables you will need later",
                ],
                [
                  "Write what changed when the app became more structured",
                  "List the route names and what each should do",
                  "Prepare the create and edit flows for tomorrow",
                ]
              ),
              day(
                30,
                "Handle create and read flows cleanly",
                "Internal tools",
                "Today is about forms, inserts, and seeing records render back on the page without confusion.",
                "A working create and list flow for CRM records",
                [
                  "Accept form input and validate the minimum required fields",
                  "Store records in SQLite",
                  "Render a list view that feels readable",
                ],
                [
                  "Continue the Flask tutorial sections on forms and DB interaction",
                  "Write the smallest possible validation rules",
                  "Decide which fields are truly required versus optional",
                ],
                [
                  "Build the add-lead form",
                  "Insert records into the DB and redirect cleanly",
                  "Display a table or card list of saved records",
                ],
                [
                  "Commit the create/list milestone",
                  "Push and test a fresh DB run",
                  "Take one screenshot of the form and one of the records view",
                ],
                [
                  "Write the flow from browser input to database row to template output",
                  "List one validation edge case",
                  "Prepare update and delete behavior for tomorrow",
                ]
              ),
              day(
                31,
                "Add update, delete, and status workflows",
                "Internal tools",
                "This is where the app becomes a real operations tool: records do not just appear; they move through a process.",
                "A working edit, status-change, and delete flow",
                [
                  "Handle update actions safely",
                  "Expose status changes clearly in the UI",
                  "Keep destructive actions obvious and limited",
                ],
                [
                  "Review CRUD thinking before you code",
                  "Sketch the edit view and the status update paths",
                  "Decide whether delete is a real delete or a simple archive",
                ],
                [
                  "Build edit routes and forms",
                  "Add status tags such as new, contacted, quoted, won",
                  "Implement delete or archive with a clear confirmation path",
                ],
                [
                  "Commit the full CRUD milestone",
                  "Push and retest the full record lifecycle",
                  "Note any UI friction that makes the workflow hard to scan",
                ],
                [
                  "Write why CRUD thinking matters in freelancing",
                  "List the route or SQL bug that taught you the most today",
                  "Prepare one dashboard metric for tomorrow",
                ]
              ),
              day(
                32,
                "Add summary metrics and small dashboard views",
                "Internal tools",
                "Clients care about useful views, not just forms. Today you create totals and slices that answer operational questions fast.",
                "A simple dashboard view with status counts and recent records",
                [
                  "Compute useful totals from stored data",
                  "Show recent activity clearly",
                  "Avoid overbuilding fake analytics",
                ],
                [
                  "List three metrics a real owner would want",
                  "Review your DB helper functions and add the needed queries",
                  "Sketch the dashboard as a simple layout before styling",
                ],
                [
                  "Add counts by status and a recent-records panel",
                  "Create one quick filter such as urgent or stale leads",
                  "Style the dashboard so it scans quickly",
                ],
                [
                  "Commit the dashboard view",
                  "Push and test with at least 6-10 sample records",
                  "Update the README with the new features",
                ],
                [
                  "Write why fake dashboards are weaker than small useful ones",
                  "List the one metric you almost added but wisely skipped",
                  "Plan tomorrow’s UI polish and deployment prep",
                ]
              ),
              day(
                33,
                "Polish the CRM UI and make it presentable",
                "Internal tools",
                "A rough app can still be good software, but a polished small app is easier to trust and easier to sell.",
                "A presentable CRM UI with clearer states and spacing",
                [
                  "Improve layout, spacing, labels, and empty states",
                  "Make forms easier to scan",
                  "Add a note or help text where beginners usually get lost",
                ],
                [
                  "Review your live layout with the frontend-skill lens",
                  "Identify the top five visual friction points",
                  "Use one calm visual direction, not random styles",
                ],
                [
                  "Improve typography, layout grouping, and button hierarchy",
                  "Add empty-state copy and success messages",
                  "Make the app work on mobile widths without collapsing badly",
                ],
                [
                  "Commit the polish pass",
                  "Push and capture fresh screenshots",
                  "Update the portfolio note with the cleaner UI",
                ],
                [
                  "Write what made the UI feel more trustworthy",
                  "List one change that improved usability more than aesthetics",
                  "Prepare deployment notes for tomorrow",
                ]
              ),
              day(
                34,
                "Deploy the Flask app and learn the minimum production mindset",
                "Internal tools",
                "Deployment turns your project into shareable proof. Learn the environment basics without getting trapped in ops rabbit holes.",
                "A deployed Flask app or a fully deployment-ready package with clear notes",
                [
                  "Understand environment variables, debug mode, and production server basics",
                  "Prepare static assets and DB considerations",
                  "Deploy or document the exact blocker if a free host refuses the stack",
                ],
                [
                  "Read the host docs and compare what is actually free or limited",
                  "Prepare your requirements and run command",
                  "Decide whether the DB stays simple for the demo",
                ],
                [
                  "Deploy to Render or package the app for deployment cleanly",
                  "Fix one deployment bug instead of giving up at the first error",
                  "Verify the live URL on desktop and mobile",
                ],
                [
                  "Commit deployment-related changes",
                  "Push and note the deployed URL",
                  "Add the live link to your portfolio project card",
                ],
                [
                  "Write the three production concepts you touched today",
                  "List which env var or path issue slowed you down",
                  "Prepare the case study wrap tomorrow",
                ]
              ),
              day(
                35,
                "Wrap the CRM into a case study and phase-2 momentum marker",
                "Internal tools",
                "The build is not done until someone else can understand the problem, stack, and result quickly.",
                "A case-study entry for the Flask CRM project",
                [
                  "Describe the problem, approach, and final outcome clearly",
                  "Use screenshots that tell the story fast",
                  "Package the project like proof, not homework",
                ],
                [
                  "Review the live app and the final screenshots",
                  "Draft a simple case-study structure",
                  "Write the client-facing “why this matters” sentence first",
                ],
                [
                  "Create a case-study section on the portfolio or in the repo",
                  "Add screenshots, stack, live link, and top features",
                  "Link the app from your homepage and project pages",
                ],
                [
                  "Commit the portfolio and case-study changes",
                  "Push and test every link",
                  "Take a final round of screenshots for your archive",
                ],
                [
                  "Write what this project proves you can do now",
                  "List what FastAPI needs to solve next week",
                  "Rest enough to protect the pace",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            6,
            "FastAPI, frontend-to-backend integration, and a small live data dashboard",
            "FastAPI + frontend",
            "Research apps",
            "Paid-course map: Python web/API blocks condensed into FastAPI-first path",
            "Week 6 modernizes your backend work. Instead of server-rendering everything, you learn what an API really is and how the frontend consumes it.",
            "Finish the week with a small dashboard that talks to a real backend.",
            ["FastAPI basics", "Validation", "Fetch", "SQLite integration", "Dashboard app"],
            [
              day(
                36,
                "Start FastAPI and read automatic API docs without fear",
                "Research apps",
                "FastAPI feels different from Flask because it emphasizes data contracts. Lean into that instead of fighting it.",
                "A FastAPI project that serves a few simple endpoints with working docs",
                [
                  "Run a FastAPI server locally",
                  "Create path and query endpoints",
                  "Use the generated docs to test routes",
                ],
                [
                  "Work through FastAPI first steps and path/query sections",
                  "Read the interactive docs generated by your own app",
                  "Define two tiny endpoints you would use in a dashboard",
                ],
                [
                  "Create status, leads, or weather placeholder endpoints",
                  "Return JSON with stable field names",
                  "Test everything through the docs UI and the browser",
                ],
                [
                  "Commit the API starter",
                  "Push and write how to run it locally",
                  "Take one screenshot of the generated docs",
                ],
                [
                  "Write what makes an API route different from a page route",
                  "List the endpoint patterns you created",
                  "Prepare request bodies and validation for tomorrow",
                ]
              ),
              day(
                37,
                "Use request bodies, validation, and response models",
                "Research apps",
                "The value of FastAPI is not hype; it is clarity. Validation makes your app sturdier and easier to reason about.",
                "An API that accepts structured input safely and returns clean output",
                [
                  "Define data models clearly",
                  "Reject broken input early",
                  "Think in contracts between frontend and backend",
                ],
                [
                  "Continue the FastAPI tutorial into request bodies and validation",
                  "Sketch one response model and one input model",
                  "Decide which fields should be required",
                ],
                [
                  "Add POST routes for creating data or summaries",
                  "Validate inputs with models",
                  "Return a clean, documented response shape",
                ],
                [
                  "Commit the validated API milestone",
                  "Push and update your README with example requests",
                  "Keep one curl or docs example for later use",
                ],
                [
                  "Write one sentence on why validation saves time",
                  "List one malformed request you tested",
                  "Prepare a frontend fetch flow for tomorrow",
                ]
              ),
              day(
                38,
                "Fetch backend data from a frontend interface",
                "Research apps",
                "This day connects your worlds: JavaScript frontend and Python backend finally talk to each other.",
                "A small frontend that fetches and displays FastAPI data",
                [
                  "Use fetch to call your API",
                  "Handle loading, success, and error states simply",
                  "Render data cleanly in the DOM",
                ],
                [
                  "Review fetch basics and async response handling",
                  "Define the frontend display before coding",
                  "Think through same-origin and local dev URLs carefully",
                ],
                [
                  "Build a minimal frontend panel that requests backend data",
                  "Display cards, rows, or summaries from the response",
                  "Add a useful empty or error state",
                ],
                [
                  "Commit the integrated frontend",
                  "Push and document how to run the pair locally",
                  "Take a screenshot of the end-to-end flow",
                ],
                [
                  "Write the request-response-render chain in plain English",
                  "List one async mistake you made",
                  "Prepare to store real backend data tomorrow",
                ]
              ),
              day(
                39,
                "Store and retrieve data through FastAPI plus SQLite",
                "Research apps",
                "You are now building a more realistic app: API routes connected to real stored data.",
                "A small FastAPI app backed by SQLite",
                [
                  "Connect routes to a real database layer",
                  "Create list and create endpoints backed by SQLite",
                  "Keep the schema modest and readable",
                ],
                [
                  "Read the FastAPI SQL database section",
                  "Reuse what you already know from SQLite in Python",
                  "Define the smallest table set that helps your app",
                ],
                [
                  "Store records through the API",
                  "Fetch them back for frontend display",
                  "Test a few create/list scenarios end to end",
                ],
                [
                  "Commit the DB-backed API version",
                  "Push and update the run instructions",
                  "Write down any schema assumptions in the README",
                ],
                [
                  "Explain how the API and DB now divide work",
                  "List one schema change you might need later",
                  "Prepare the dashboard project for tomorrow",
                ]
              ),
              day(
                40,
                "Build a lightweight dashboard project around live or semi-live data",
                "Research apps",
                "Now you turn your API into a small product. Use clean scope and believable value.",
                "The first version of a weather, news, or operations dashboard",
                [
                  "Pick one focused dashboard question",
                  "Keep the interface calm and scannable",
                  "Use one backend and one frontend flow well",
                ],
                [
                  "Choose the final project direction before coding",
                  "Map inputs, outputs, and states",
                  "List the minimum viable screens or panels",
                ],
                [
                  "Build the dashboard shell and connect it to your API",
                  "Render useful data views such as cards, lists, or small charts",
                  "Handle at least one user input such as city, topic, or status filter",
                ],
                [
                  "Commit the first dashboard milestone",
                  "Push and open the app in multiple browser widths",
                  "Write a short project description while the logic is fresh",
                ],
                [
                  "Write the one question the dashboard answers well",
                  "List what feels cluttered",
                  "Prepare polish and proof for tomorrow",
                ]
              ),
              day(
                41,
                "Polish the dashboard and add one client-minded feature",
                "Research apps",
                "A tiny client-minded addition makes the difference between demo and deliverable. Think exports, summaries, or saved views.",
                "A more useful dashboard with one business-facing feature",
                [
                  "Add a meaningful feature, not random chrome",
                  "Improve readability and navigation",
                  "Write the case-study value in client language",
                ],
                [
                  "Review the dashboard with a user mindset",
                  "Choose one feature: summary text, export, saved filters, or note field",
                  "Plan the simplest implementation path",
                ],
                [
                  "Implement the chosen feature",
                  "Tighten layout, labels, and spacing",
                  "Capture updated screenshots or a short video",
                ],
                [
                  "Commit the feature and polish pass",
                  "Push and verify the app still works after refactoring",
                  "Update your portfolio notes again",
                ],
                [
                  "Write why the added feature matters to a client",
                  "List one thing you deliberately did not add",
                  "Prepare an optional Django comparison for tomorrow",
                ]
              ),
              day(
                42,
                "Do a shallow Django comparison and review week 6",
                "Research apps",
                "This is not a stack-switch day. It is a perspective day so you know what Django is and why it is not the main path right now.",
                "A comparison note covering Flask versus FastAPI versus Django for your current level",
                [
                  "Understand Django’s role without abandoning the roadmap",
                  "Review the strengths of Flask and FastAPI",
                  "Consolidate week 6 proof",
                ],
                [
                  "Skim the first Django tutorial sections",
                  "Write a three-column comparison of Flask, FastAPI, and Django",
                  "Revisit the FastAPI project and notes",
                ],
                [
                  "Fix one bug or polish item in the dashboard",
                  "Add the project card to your portfolio if missing",
                  "Write your stack choice rules for phase 2 projects",
                ],
                [
                  "Commit the cleanup and comparison note if stored in the repo",
                  "Push and verify the portfolio still links correctly",
                  "Take a breath before automation week",
                ],
                [
                  "Write why Django is optional here",
                  "List the type of job where you would choose Flask versus FastAPI",
                  "Set the goal for week 7: public-web data and automation",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            7,
            "Public-web data collection, cleaning, scheduling, and reporting automation",
            "Automation core",
            "Automation",
            "Paid-course map: Python automation and scraping topics condensed into one business-facing week",
            "Week 7 moves you toward research automation and reporting work that clients actually buy early.",
            "Finish with a data collection pipeline that produces clean exports or digest-style output.",
            ["Scraping pipeline", "Cleaning", "Scheduling", "Email/report output", "Automation proof"],
            [
              day(
                43,
                "Define a safe public-web research target and schema",
                "Automation",
                "The first automation decision is not tool choice; it is choosing a source and output small enough to finish.",
                "A research brief with target source, schema, and sample output format",
                [
                  "Choose one public source with obvious value",
                  "Define exact fields before scraping",
                  "Set the project up to respect time and scope",
                ],
                [
                  "Study the target source structure manually",
                  "Write the exact columns you need in CSV or JSON",
                  "Review robots, pacing, and public-data ethics basics",
                ],
                [
                  "Create a seed sample by hand",
                  "Build a first fetch or page load script",
                  "Test selectors on a tiny number of records",
                ],
                [
                  "Commit the research brief and starter script",
                  "Push and document the source plus schema",
                  "Keep a small sample output file in the repo",
                ],
                [
                  "Write why schema-first thinking matters",
                  "List what makes the page easy or hard to automate",
                  "Plan the collector script for tomorrow",
                ]
              ),
              day(
                44,
                "Collect records reliably and export raw data",
                "Automation",
                "Today is about collection only. Do not mix cleaning and analysis too early.",
                "A raw collector script that exports usable records",
                [
                  "Get the data out first",
                  "Handle missing fields gracefully",
                  "Keep logs or print statements clear enough to debug",
                ],
                [
                  "Review Playwright or parsing helpers only where necessary",
                  "Write one collector loop in plain English before coding",
                  "Decide how to represent missing values",
                ],
                [
                  "Build the collector script",
                  "Export raw results to CSV or JSON",
                  "Test a second run to see if the output stays stable",
                ],
                [
                  "Commit the raw collector milestone",
                  "Push and keep one dated sample output",
                  "Document the command to run it",
                ],
                [
                  "Write one thing that made the collector brittle",
                  "List the next cleaning steps needed",
                  "Prepare dedupe and cleanup work for tomorrow",
                ]
              ),
              day(
                45,
                "Clean, deduplicate, and score the collected data",
                "Automation",
                "Data becomes client-usable when duplicates, junk rows, and inconsistent values get handled.",
                "A cleaned dataset plus a simple scoring or tagging rule",
                [
                  "Remove duplicates and broken rows",
                  "Normalize one or two important fields",
                  "Add a light scoring or classification rule",
                ],
                [
                  "Inspect the raw export carefully before writing cleanup logic",
                  "Define what counts as a duplicate or invalid record",
                  "Choose one simple score such as urgency or fit",
                ],
                [
                  "Build a cleanup script or cleanup step",
                  "Export a cleaned dataset",
                  "Add one score or label column that helps a future user",
                ],
                [
                  "Commit the cleaned pipeline",
                  "Push and compare before/after outputs in the README",
                  "Store both raw and cleaned sample files if helpful",
                ],
                [
                  "Write how many records changed after cleaning",
                  "List the messiest field and why",
                  "Prepare the reporting layer for tomorrow",
                ]
              ),
              day(
                46,
                "Turn the data into a readable report or digest",
                "Automation",
                "Collection is only half the job. Now you produce something a client or manager would actually want to receive.",
                "A text or HTML report generated from your cleaned data",
                [
                  "Summarize the dataset in readable language",
                  "Highlight the highest-value records first",
                  "Keep the output short enough to scan fast",
                ],
                [
                  "Design a report format: email, markdown, or HTML snippet",
                  "Choose which fields matter most in the summary",
                  "Write headings before generating the full body",
                ],
                [
                  "Generate a structured report from the cleaned data",
                  "Sort by your score or priority",
                  "Export the report as markdown or HTML",
                ],
                [
                  "Commit the reporting step",
                  "Push and save one example report output",
                  "Link the report file from the README",
                ],
                [
                  "Write why report packaging makes automation more sellable",
                  "List what still feels too noisy",
                  "Prepare scheduling and email delivery for tomorrow",
                ]
              ),
              day(
                47,
                "Schedule the workflow and send output somewhere useful",
                "Automation",
                "Automation becomes real when it runs predictably and sends its results somewhere practical.",
                "A scheduled script or manually triggerable pipeline that sends or stores a report",
                [
                  "Create a reliable run path",
                  "Save outputs in a predictable location or send them to email",
                  "Handle one failure mode visibly",
                ],
                [
                  "Review cron concepts or simple scheduler tools at a basic level",
                  "Choose whether today’s output goes to email, folder, or both",
                  "Define what should happen if the source is empty or broken",
                ],
                [
                  "Add a schedule or one-command runner",
                  "Send the report via email or save it to a dated file path",
                  "Add a clear error message for bad runs",
                ],
                [
                  "Commit the automation wiring",
                  "Push and test at least one full clean run",
                  "Document the run command and output location",
                ],
                [
                  "Write why predictable outputs matter more than clever code",
                  "List the failure mode you handled",
                  "Prepare a tiny UI wrapper for tomorrow if useful",
                ]
              ),
              day(
                48,
                "Wrap the pipeline in a tiny interface or clear operator guide",
                "Automation",
                "Not every tool needs a full UI. But it does need a usable entry point for whoever runs it.",
                "A tiny runner interface or polished operator guide for the pipeline",
                [
                  "Make the pipeline easy to run",
                  "Explain inputs, outputs, and expected run time",
                  "Reduce hidden setup steps",
                ],
                [
                  "Decide if a tiny Flask wrapper, CLI menu, or documentation-first approach is best",
                  "Review your current pain points from running the pipeline",
                  "Design the simplest operator experience",
                ],
                [
                  "Add a run button page, a CLI command menu, or a much stronger README",
                  "Include sample output references",
                  "Make the result easy to inspect",
                ],
                [
                  "Commit the usability layer",
                  "Push and test the flow as if you were a new user",
                  "Update the project card notes",
                ],
                [
                  "Write the single easiest way to explain this project to a client",
                  "List one setup step you successfully removed",
                  "Prepare the portfolio packaging tomorrow",
                ]
              ),
              day(
                49,
                "Package the automation project and review week 7",
                "Automation",
                "The goal is a believable research or reporting offer, not just code that runs on your laptop.",
                "A portfolio-ready automation case study",
                [
                  "Show the workflow in inputs, process, output format",
                  "Document scope and ethics clearly",
                  "Turn the project into a specific offer direction",
                ],
                [
                  "Review screenshots, outputs, and README quality",
                  "Write the business problem statement first",
                  "Define who would pay for this automation and why",
                ],
                [
                  "Create or update the project case study",
                  "Add sample outputs and the pipeline diagram or list",
                  "Link the project from your portfolio homepage",
                ],
                [
                  "Commit the packaging pass",
                  "Push and test all project links again",
                  "Write phase 2 notes for the AI integration week",
                ],
                [
                  "List the most saleable part of the automation",
                  "Write one sentence that distinguishes this from data entry",
                  "Set next week’s rule: AI only where it improves the workflow",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            8,
            "Add AI carefully: Ollama, Gemini, small summaries, and AI-assisted coding discipline",
            "AI integration",
            "Agents",
            "Paid-course map: AI Coder ideas filtered through fundamentals-first rules",
            "Week 8 introduces AI into software that already works. That ordering matters because it keeps you grounded.",
            "Finish with one normal app that became more useful through AI, not one fake “AI app” with no backbone.",
            ["Ollama", "Gemini", "AI summaries", "Prompt discipline", "Careful Codex use"],
            [
              day(
                50,
                "Install Ollama and run your first local model",
                "Agents",
                "Start with local AI so you can experiment without token anxiety. The point is to understand capability and limitations.",
                "A local model running through Ollama plus a small prompt experiment log",
                [
                  "Install Ollama successfully",
                  "Run one small model locally",
                  "Record what local inference feels like on your machine",
                ],
                [
                  "Read the Ollama install and run docs",
                  "Choose one small model that fits your hardware",
                  "Write three practical test prompts before you start",
                ],
                [
                  "Install Ollama and pull a model",
                  "Run prompt tests and record latency plus output quality",
                  "Try one structured prompt such as summary, classification, or bullet extraction",
                ],
                [
                  "Commit your test log or notes if stored in the repo",
                  "Keep the install commands in your study notes",
                  "Do not over-tune prompts yet",
                ],
                [
                  "Write what local AI did well and poorly",
                  "List one task where local AI feels good enough already",
                  "Prepare Gemini for tomorrow’s hosted comparison",
                ]
              ),
              day(
                51,
                "Compare Gemini’s free usage to local AI and design one AI feature responsibly",
                "Agents",
                "Today is architecture selection, not model tourism. Choose the smallest AI feature that improves an existing tool.",
                "A short AI architecture note for one chosen project",
                [
                  "Understand when local models are enough",
                  "Understand when a hosted API might be worth using",
                  "Select one real feature to build",
                ],
                [
                  "Read Gemini pricing and docs enough to understand free usage constraints",
                  "Compare one Ollama output to one Gemini output conceptually",
                  "Choose one target feature such as summarization or intake brief generation",
                ],
                [
                  "Write the input, model step, and output of your chosen feature",
                  "Define the fallback if the model fails",
                  "Prepare the app code where the feature will be inserted",
                ],
                [
                  "Commit the design note if it belongs in the repo",
                  "Push the project preparation changes",
                  "Keep the scope brutally small",
                ],
                [
                  "Write your rule for choosing local versus hosted AI",
                  "List one feature you explicitly refused to build",
                  "Prepare implementation for tomorrow",
                ]
              ),
              day(
                52,
                "Add AI summaries or classification to an existing dashboard or workflow",
                "Agents",
                "This is the right version of “AI integration”: add one helpful step to software you already control.",
                "A project with one AI-backed summary or classification feature",
                [
                  "Keep the non-AI path working",
                  "Feed the model clean inputs",
                  "Display the result as one helpful artifact, not a wall of text",
                ],
                [
                  "Review the existing app flow before touching AI",
                  "Write the prompt as an instruction with one clear output format",
                  "Decide how you will show loading and failure states",
                ],
                [
                  "Implement the model call or local inference step",
                  "Display the result in the app with a small, readable panel",
                  "Test a few cases to see when the output becomes weak",
                ],
                [
                  "Commit the AI feature",
                  "Push and keep one screenshot of the before/after value",
                  "Note whether you used Ollama or Gemini and why",
                ],
                [
                  "Write one improvement the AI feature actually created",
                  "List one case where you would hide or skip the AI output",
                  "Prepare a dedicated AI-first tool tomorrow",
                ]
              ),
              day(
                53,
                "Build an AI service brief generator",
                "Agents",
                "This is one of the most believable early AI tools for freelancers and agencies: turning messy input into a cleaner brief.",
                "A service brief generator app or feature",
                [
                  "Use structured form inputs as model context",
                  "Generate concise, client-ready output",
                  "Keep the results editable and not mystical",
                ],
                [
                  "Design the form inputs carefully: goal, audience, deadline, constraints, tone",
                  "Define the exact brief format you want back",
                  "Write one strict prompt that asks for sections, not rambling",
                ],
                [
                  "Build the form plus generation logic",
                  "Store or export the result",
                  "Test with three different project types",
                ],
                [
                  "Commit the brief generator",
                  "Push and add README guidance on local versus hosted model setup",
                  "Capture screenshots for later use",
                ],
                [
                  "Write why structured inputs improve AI output",
                  "List one prompt revision that made the output cleaner",
                  "Prepare AI-assisted coding discipline tomorrow",
                ]
              ),
              day(
                54,
                "Introduce Copilot Free or Codex carefully into your workflow",
                "Agents",
                "You have enough fundamentals now to use AI coding help without turning your projects into mystery boxes.",
                "A short workflow note on how you use AI coding help responsibly",
                [
                  "Use AI for scoped changes you can review",
                  "Compare AI output against your own plan",
                  "Reject anything you cannot explain back",
                ],
                [
                  "Read the Copilot plan limits and remind yourself of tool boundaries",
                  "Choose one small refactor or boilerplate task",
                  "Write the change plan manually before invoking the assistant",
                ],
                [
                  "Use AI to implement a small, non-critical improvement",
                  "Review every line and edit the output yourself",
                  "Run or test the feature after changes",
                ],
                [
                  "Commit the change with a note about what AI helped with",
                  "Push and document the workflow lesson in your notes",
                  "Keep the task small on purpose",
                ],
                [
                  "Write one prompt pattern that worked well",
                  "List one place AI tried to do too much",
                  "Prepare optional tool comparison tomorrow",
                ]
              ),
              day(
                55,
                "Compare local optional coding environments without derailing your pace",
                "Agents",
                "This is a controlled comparison day for Codex, Antigravity, or OpenCode. The rule is still: shipping beats tool tourism.",
                "A short comparison note for optional coding-agent environments",
                [
                  "Compare tools only through one bounded task",
                  "Keep your main workflow stable",
                  "Decide which optional tools you will ignore for now",
                ],
                [
                  "Review your local environment notes on Codex, Antigravity, and OpenCode",
                  "Choose one tiny comparison task such as README cleanup or a minor refactor",
                  "Write comparison criteria: clarity, control, speed, reviewability",
                ],
                [
                  "Run the same tiny task through one optional tool",
                  "Compare output and review friction",
                  "Write down the decision instead of continuing to explore endlessly",
                ],
                [
                  "Commit any worthwhile improvement",
                  "Push only if the result is genuinely useful",
                  "Store the comparison note in your knowledge folder or repo",
                ],
                [
                  "Write which optional tool, if any, earned a place later",
                  "List one reason not to switch tools constantly",
                  "Prepare the phase review for tomorrow",
                ]
              ),
              day(
                56,
                "Review phase 2 and repackage your growing proof set",
                "Agents",
                "Before phase 3, pause and make the body of work visible. You now have enough proof to start looking like a focused builder.",
                "A phase 2 portfolio refresh with AI-enhanced proof visible",
                [
                  "Show the progression from static page to backend apps to AI-enhanced tools",
                  "Keep the narrative simple and believable",
                  "Identify your strongest two lanes so far",
                ],
                [
                  "Review all phase 2 projects and screenshots",
                  "Use the daily prompt to compress phase 2 into one study note",
                  "Write which projects are client-ready and which are still learning artifacts",
                ],
                [
                  "Refresh project cards and descriptions on the portfolio",
                  "Add one sentence to each project explaining business value",
                  "Fix stale links and inconsistent labels",
                ],
                [
                  "Commit the portfolio refresh",
                  "Push and re-open the live site",
                  "Write your phase 3 goal: automation plus agent systems",
                ],
                [
                  "Name your strongest service lane so far",
                  "List the proof gaps phase 3 needs to fill",
                  "Take one easier evening if needed",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
        ],
      },
      {
        id: "phase-3",
        label: "Phase 3",
        title: "Automation and Agent Systems",
        summary: "Build workflow automation first, then stateful agent systems with a clear eye on cost and product fit.",
        longDescription:
          "This phase focuses on commercial automation and the agent ecosystem without pretending every client needs a frontier multi-agent lab. You start with n8n because it is fast to sell, then learn LangGraph and the OpenAI Agents SDK as architecture tools rather than magic tricks.",
        signals: ["n8n", "Workflow design", "LangGraph", "Agent tradeoffs", "Cost-aware AI"],
        projectCount: 4,
        exitCriteria: [
          "You can show at least two n8n workflows with business outcomes",
          "You can explain a LangGraph state flow and why it is useful",
          "You understand that OpenAI Agents SDK is powerful but paid to run",
          "You can compare frameworks without sounding like you just copied their landing pages",
        ],
        weeks: [
          week(
            9,
            "n8n foundations, webhooks, Gmail workflows, and simple lead routing",
            "n8n core",
            "Automation",
            "Paid-course map: n8n AI Builder foundations translated into official docs flow",
            "Week 9 is about practical automation. The target is a workflow that saves someone time this week, not a futuristic demo.",
            "Finish with 2-3 exported workflows and a clear sense of triggers, nodes, and error handling.",
            ["n8n basics", "Triggers", "Expressions", "Gmail and Sheets", "Webhook flows"],
            [
              day(
                57,
                "Understand the n8n canvas and finish the first simple workflow",
                "Automation",
                "Get comfortable with triggers, nodes, execution paths, and test runs before AI enters the picture.",
                "A first n8n workflow that moves data from one trigger to one output",
                [
                  "Learn the canvas and execution model",
                  "Run one simple trigger-to-output path",
                  "Understand how nodes pass data",
                ],
                [
                  "Read n8n docs: try it out and workflow basics",
                  "Watch how data moves between nodes in one test execution",
                  "Write down trigger, node, and execution in your own words",
                ],
                [
                  "Build a schedule or manual trigger workflow",
                  "Pass simple text or structured JSON through two or three nodes",
                  "Inspect execution logs carefully",
                ],
                [
                  "Export the workflow JSON for storage",
                  "Save a screenshot of the canvas",
                  "Write a short explanation of what the workflow does",
                ],
                [
                  "List the n8n words that were new today",
                  "Write what part of the canvas felt intuitive",
                  "Prepare Gmail or Sheets integration tomorrow",
                ]
              ),
              day(
                58,
                "Connect Gmail or Google Sheets and make the workflow useful",
                "Automation",
                "The first commercially recognizable n8n work often starts here: connect a common business tool and automate one repetitive step.",
                "A workflow that reads from or writes to Gmail or Google Sheets",
                [
                  "Authenticate one common business service",
                  "Read or write structured data through n8n",
                  "Keep the workflow narrow and explainable",
                ],
                [
                  "Read the relevant n8n integration docs only for the nodes you need",
                  "Define the exact input and output fields",
                  "Think of one real repetitive action to automate",
                ],
                [
                  "Build a Gmail-to-Sheets or Sheets-to-email workflow",
                  "Map fields cleanly between services",
                  "Test with a tiny dataset or one controlled email",
                ],
                [
                  "Export the workflow and store screenshots",
                  "Document any setup permissions needed",
                  "Add a note about who would pay for this automation",
                ],
                [
                  "Write the workflow in one sentence using business language",
                  "List one integration field mapping mistake you made",
                  "Prepare webhooks tomorrow",
                ]
              ),
              day(
                59,
                "Receive data through webhooks and route it cleanly",
                "Automation",
                "This is the beginning of lead-routing logic. Webhooks let n8n sit behind forms, apps, and event-driven flows.",
                "A webhook workflow that receives data and stores or routes it",
                [
                  "Create and test a webhook trigger",
                  "Validate incoming fields",
                  "Send the data to a useful destination",
                ],
                [
                  "Read n8n webhook docs and note test versus production URLs",
                  "Define the expected incoming payload shape",
                  "Decide what should happen on missing or broken fields",
                ],
                [
                  "Build a webhook that accepts form-like data",
                  "Log or store the payload",
                  "Route different paths based on one condition",
                ],
                [
                  "Export the workflow JSON",
                  "Store one example payload in your notes",
                  "Write the setup steps clearly",
                ],
                [
                  "Explain webhooks in plain English",
                  "List one payload mismatch bug you hit",
                  "Prepare error handling tomorrow",
                ]
              ),
              day(
                60,
                "Handle conditions, branches, and basic errors",
                "Automation",
                "A workflow is only useful if it behaves sensibly when inputs are messy or services fail.",
                "A workflow with branch logic and one explicit failure path",
                [
                  "Create if/else style workflow routing",
                  "Handle missing required data",
                  "Send or store an error signal when something breaks",
                ],
                [
                  "Read n8n docs for expressions, IF logic, and execution behavior",
                  "List the three most likely failure states in your workflow",
                  "Decide what the workflow should do in each state",
                ],
                [
                  "Add branch logic to your lead or email flow",
                  "Create a fallback notification or error log step",
                  "Test a success case and a failure case",
                ],
                [
                  "Export the improved workflow",
                  "Store screenshots of both execution paths",
                  "Document the failure handling in one paragraph",
                ],
                [
                  "Write why error handling makes an automation feel professional",
                  "List the noisiest branch you simplified",
                  "Prepare the first portfolio workflow tomorrow",
                ]
              ),
              day(
                61,
                "Build a Gmail triage or inbox assistant workflow",
                "Automation",
                "Now you build a workflow with obvious business value: incoming messages are categorized and moved along.",
                "A Gmail triage workflow with labels, logs, or draft responses",
                [
                  "Classify messages into useful buckets",
                  "Send structured results somewhere visible",
                  "Keep the flow small enough to debug",
                ],
                [
                  "Review your previous Gmail integration work",
                  "Define the categories and outputs before adding AI",
                  "Choose a deterministic rule path first",
                ],
                [
                  "Build the classification workflow",
                  "Label, log, or route the result",
                  "Add one human-review checkpoint if the action is sensitive",
                ],
                [
                  "Export the workflow and save visuals",
                  "Write a one-paragraph case-study summary",
                  "Note where AI could help later without being required",
                ],
                [
                  "List the business problem this solves",
                  "Write one reason deterministic routing is still valuable",
                  "Prepare a lead-capture workflow tomorrow",
                ]
              ),
              day(
                62,
                "Build a lead capture to sheet or CRM workflow",
                "Automation",
                "This workflow maps directly to many freelance requests: collect a lead, store it, notify someone, and queue follow-up.",
                "A lead-routing workflow with notification and storage",
                [
                  "Capture lead data through webhook or form feed",
                  "Store the lead in a system of record",
                  "Notify the right channel or person",
                ],
                [
                  "Define the exact lead payload",
                  "Choose a destination such as Google Sheets",
                  "Write one small SLA rule such as urgent notifications",
                ],
                [
                  "Build the lead capture flow",
                  "Add a notification step to Slack, Telegram, or email",
                  "Test at least three sample lead cases",
                ],
                [
                  "Export and document the workflow",
                  "Save screenshots of trigger, routing, and destination",
                  "Add a portfolio note about who would pay for it",
                ],
                [
                  "List the lead fields that truly mattered",
                  "Write the shortest good pitch for this workflow",
                  "Prepare review and documentation tomorrow",
                ]
              ),
              day(
                63,
                "Review week 9 and document your n8n proof clearly",
                "Automation",
                "You now have enough workflow proof to look intentional. Package it while the details are still vivid.",
                "A week 9 workflow portfolio section with exports and screenshots",
                [
                  "Organize workflow exports and screenshots",
                  "Write business-first descriptions",
                  "Decide which automation lane feels strongest so far",
                ],
                [
                  "Review each workflow execution path once more",
                  "Write the problem-solution-output summary for each",
                  "Choose the strongest two for portfolio emphasis",
                ],
                [
                  "Add a workflow gallery or case-study section to your portfolio",
                  "Include screenshots and exported JSON references",
                  "Link the workflows back to your services page notes",
                ],
                [
                  "Commit the packaging work",
                  "Push and open the site or repo to confirm everything renders",
                  "Write next week’s target: higher-value reporting and AI-assisted automation",
                ],
                [
                  "List the workflow you would show first to a client",
                  "Write one sentence on why n8n is commercially strong early",
                  "Take a lighter finish to protect energy",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            10,
            "n8n reporting suites, AI-assisted workflow steps, and operator-friendly packaging",
            "n8n reporting",
            "Automation",
            "Paid-course map: n8n AI Builder advanced practical lane, trimmed for client realism",
            "Week 10 uses n8n for more valuable workflows: reporting, summaries, and operator-friendly automations that save time repeatedly.",
            "Finish with a packaged operations reporting suite that you could realistically offer.",
            ["Reporting workflows", "AI summary steps", "Operator handoff", "Workflow packaging"],
            [
              day(
                64,
                "Plan an operations reporting workflow from end to end",
                "Automation",
                "The key is to begin with a recurring business question: what needs to be reported, from where, and to whom?",
                "A workflow brief for an operations reporting suite",
                [
                  "Choose one recurring reporting problem",
                  "Define sources, transformations, and outputs",
                  "Think about the operator who must trust the result",
                ],
                [
                  "List reporting problems small businesses actually repeat",
                  "Choose one with a simple source set",
                  "Map the workflow on paper before opening n8n",
                ],
                [
                  "Create the shell workflow with trigger, transform, and output placeholders",
                  "Name each node clearly",
                  "Prepare sample source data if live data is unavailable",
                ],
                [
                  "Export the shell workflow",
                  "Write the workflow brief into your notes or repo",
                  "Save the target output example",
                ],
                [
                  "Write the question this workflow answers daily or weekly",
                  "List the source systems involved",
                  "Prepare data ingestion tomorrow",
                ]
              ),
              day(
                65,
                "Ingest source data and clean it inside the workflow",
                "Automation",
                "Data plumbing matters more than AI here. Your summaries are only as good as the data entering the system.",
                "A workflow that ingests and normalizes source data",
                [
                  "Pull the right fields from one or two sources",
                  "Normalize the structure inside the flow",
                  "Keep the transformed output inspectable",
                ],
                [
                  "Review node docs for the connectors you need",
                  "Define the cleaned output shape before wiring everything",
                  "Prepare a sample execution log template",
                ],
                [
                  "Ingest the data and transform it into a consistent structure",
                  "Drop or mark bad rows explicitly",
                  "Store the cleaned output in a visible intermediate step",
                ],
                [
                  "Export the updated workflow",
                  "Take screenshots of the before and after data shapes",
                  "Write the field mappings down while they are fresh",
                ],
                [
                  "List the worst source-data problem you fixed",
                  "Write why cleaned inputs matter before AI summary steps",
                  "Prepare AI summarization tomorrow",
                ]
              ),
              day(
                66,
                "Add AI summarization only after the reporting logic works",
                "Automation",
                "This is the right place for AI: compressing already-cleaned information into readable summaries.",
                "A workflow that generates concise summaries from structured reporting data",
                [
                  "Feed the model structured context instead of noisy dumps",
                  "Ask for one tightly formatted output",
                  "Keep the summary short enough to trust and review",
                ],
                [
                  "Choose Ollama or Gemini based on cost and deployment constraints",
                  "Write a strict summary prompt",
                  "Define the fallback if the model output is empty or vague",
                ],
                [
                  "Insert the model step into the workflow",
                  "Return a formatted summary block",
                  "Test the summary against two different data states",
                ],
                [
                  "Export the workflow with the AI step",
                  "Save one good output example",
                  "Document the model used and why",
                ],
                [
                  "Write one rule that improved output quality",
                  "List a case where you would show raw data beside the summary",
                  "Prepare delivery channels tomorrow",
                ]
              ),
              day(
                67,
                "Deliver the report through email, chat, or dashboard-friendly output",
                "Automation",
                "A report is only valuable if it lands where people already work and looks easy to scan there.",
                "A reporting workflow that delivers output to a real destination",
                [
                  "Choose one delivery channel the operator already uses",
                  "Format the report for that channel",
                  "Preserve enough structure for review",
                ],
                [
                  "Define whether email, Slack, Telegram, or Sheets is the best fit",
                  "Draft the output layout first",
                  "Keep the delivery step simple",
                ],
                [
                  "Send the report to the chosen destination",
                  "Include a short summary and a pointer to the raw data if needed",
                  "Test the delivered output on mobile as well",
                ],
                [
                  "Export and document the full workflow",
                  "Save screenshots of the received report",
                  "Write a one-sentence client pitch for it",
                ],
                [
                  "List what made the delivered format easy or hard to scan",
                  "Write one improvement idea for a future version",
                  "Prepare operator handoff tomorrow",
                ]
              ),
              day(
                68,
                "Build the full operations reporting suite project",
                "Automation",
                "Today is the integrated project day. The goal is a believable small business deliverable, not a clever lab.",
                "A complete operations reporting suite workflow",
                [
                  "Keep the end-to-end flow coherent",
                  "Use named nodes and clean comments",
                  "Think about a future handoff from the start",
                ],
                [
                  "Review the week’s components and trim anything unnecessary",
                  "Define the MVP output path clearly",
                  "Prepare all screenshots and sample runs while building",
                ],
                [
                  "Assemble the full workflow",
                  "Test one normal case and one failure case",
                  "Export the final JSON and save a clear diagram or screenshot sequence",
                ],
                [
                  "Commit or store the final workflow assets",
                  "Update the portfolio notes immediately",
                  "Save every key asset in one organized folder",
                ],
                [
                  "Write what business problem this suite solves",
                  "List one future enhancement and why it is not part of the MVP",
                  "Prepare SOP documentation tomorrow",
                ]
              ),
              day(
                69,
                "Write operator docs and a client-friendly handoff",
                "Automation",
                "Automation work is much easier to sell when you can hand someone a clean runbook instead of saying “just trust me.”",
                "A short SOP and handoff guide for the reporting suite",
                [
                  "Explain setup, run path, and failure states clearly",
                  "Keep the SOP short enough to use",
                  "Write for an operator, not another developer",
                ],
                [
                  "List every step that a future user or client would need",
                  "Write the setup in clean numbered actions",
                  "Add one troubleshooting section",
                ],
                [
                  "Create the SOP in markdown or as a simple page",
                  "Add screenshots of key nodes or outputs",
                  "Link it from the project case study",
                ],
                [
                  "Commit the documentation if it lives in the repo",
                  "Push and verify links to screenshots or files",
                  "Decide which screenshots belong in your main portfolio",
                ],
                [
                  "Write why handoff docs increase trust",
                  "List the setup step most likely to confuse a client",
                  "Prepare the week review tomorrow",
                ]
              ),
              day(
                70,
                "Review week 10 and choose what becomes your main automation offer",
                "Automation",
                "Do not keep all workflow ideas equal. Decide which one becomes a serious service package.",
                "A chosen main automation offer with clearer packaging",
                [
                  "Pick the strongest automation offer",
                  "Summarize its deliverables and boundaries",
                  "Update your service language accordingly",
                ],
                [
                  "Review all week 10 assets and screenshots",
                  "Write short offer descriptions for each workflow type",
                  "Rank them by clarity, value, and fit for you",
                ],
                [
                  "Choose one main automation offer",
                  "Update your portfolio notes or service page draft",
                  "Store weaker ideas as secondary offers",
                ],
                [
                  "Commit or save the packaging notes",
                  "Push any portfolio updates",
                  "Prepare for LangGraph next week with a clean mental slate",
                ],
                [
                  "Write why you chose your main automation offer",
                  "List which workflows stay secondary",
                  "Set the phase 3 week 11 goal: stateful agents",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            11,
            "LangGraph foundations, tool use, memory, and a practical research assistant",
            "LangGraph",
            "Agents",
            "Paid-course map: Agentic framework depth narrowed to LangGraph as the core stateful system",
            "Week 11 introduces the graph mindset so your agent systems remain inspectable, deterministic where needed, and easier to reason about.",
            "Finish with a practical research assistant or report generator built on LangGraph.",
            ["Graph state", "Nodes and edges", "Tools", "Memory", "Research assistant"],
            [
              day(
                71,
                "Learn the graph mental model and build a tiny linear flow",
                "Agents",
                "Forget the buzzwords. A graph is a controlled way for state to move through named steps.",
                "A tiny LangGraph app with a clear state object and linear flow",
                [
                  "Understand state, node, and edge clearly",
                  "Run a simple graph locally",
                  "Inspect input and output state changes",
                ],
                [
                  "Read the LangGraph quickstart and copy only the smallest example",
                  "Write the graph concepts in your own words",
                  "Decide on a toy problem such as summarize then output",
                ],
                [
                  "Build a tiny graph with 2-3 nodes",
                  "Log the state before and after each step",
                  "Keep the problem intentionally tiny",
                ],
                [
                  "Commit the tiny graph experiment",
                  "Push and document what the nodes do",
                  "Store one console transcript or screenshot",
                ],
                [
                  "Write your rule for what belongs in state",
                  "List one thing that felt clearer than a black-box chain",
                  "Prepare tool-calling tomorrow",
                ]
              ),
              day(
                72,
                "Add tool use and route based on intent or state",
                "Agents",
                "This is where the graph becomes useful: it can choose a path and call something external when needed.",
                "A graph that routes to a tool node when appropriate",
                [
                  "Define a tool for one practical action",
                  "Route to the tool only when conditions match",
                  "Return the result cleanly to the main flow",
                ],
                [
                  "Read LangGraph tool or routing examples",
                  "Choose one tool such as search, file output, or data lookup",
                  "Design the condition that triggers tool use",
                ],
                [
                  "Add a tool node to the graph",
                  "Create a conditional edge",
                  "Test both the tool path and the non-tool path",
                ],
                [
                  "Commit the routed graph version",
                  "Push and capture one example run for each path",
                  "Write down the tool input and output shapes",
                ],
                [
                  "Write why conditional routing matters",
                  "List one way the tool result could break the flow",
                  "Prepare memory tomorrow",
                ]
              ),
              day(
                73,
                "Persist memory or checkpoints so the agent is not stateless",
                "Agents",
                "Stateful agents feel more valuable because they can continue a thread or maintain task context across steps.",
                "A graph with basic memory or checkpoint persistence",
                [
                  "Use persistence for one useful purpose",
                  "Store only what helps the workflow continue",
                  "Keep the thread identity understandable",
                ],
                [
                  "Read LangGraph memory or checkpoint docs",
                  "Choose a storage method small enough to manage",
                  "Define what part of the conversation or workflow should persist",
                ],
                [
                  "Add checkpointing or thread persistence",
                  "Re-run the workflow and confirm the memory effect",
                  "Expose the stored context in a debuggable way",
                ],
                [
                  "Commit the memory-enabled graph",
                  "Push and note the storage assumptions",
                  "Keep a screenshot or log of persisted state",
                ],
                [
                  "Write why memory is useful and where it becomes risky",
                  "List one piece of context you chose not to store",
                  "Prepare the research project assembly tomorrow",
                ]
              ),
              day(
                74,
                "Design a research or report-generation assistant around the graph",
                "Agents",
                "Now you turn the graph into a believable application instead of just framework practice.",
                "An architecture sketch for a LangGraph research assistant",
                [
                  "Start from the user question and final output",
                  "Map the nodes before coding",
                  "Keep the first version narrow",
                ],
                [
                  "Choose the exact use case: competitive watch, topic research, or brief generator",
                  "Draw the node sequence and branch logic",
                  "Define the deliverable format: markdown, bullet report, or structured JSON",
                ],
                [
                  "Create the skeleton project and graph file",
                  "Stub the nodes and state shape",
                  "Prepare any tools or sources needed",
                ],
                [
                  "Commit the project skeleton",
                  "Push and store the architecture note",
                  "Write a one-paragraph project goal",
                ],
                [
                  "List the first-version boundaries",
                  "Write one thing the assistant will deliberately not do",
                  "Prepare implementation tomorrow",
                ]
              ),
              day(
                75,
                "Build the LangGraph research assistant v1",
                "Agents",
                "Focus on one high-value path that actually works end to end.",
                "A first working version of your LangGraph assistant",
                [
                  "Implement the core graph path",
                  "Use one tool or source reliably",
                  "Generate one useful output format",
                ],
                [
                  "Review the node design from yesterday",
                  "Keep your prompt or instruction compact",
                  "Define the minimum success case clearly",
                ],
                [
                  "Build the graph and tool integration",
                  "Run it against one realistic query",
                  "Fix the ugliest failure first",
                ],
                [
                  "Commit the working v1",
                  "Push and capture the first useful output",
                  "Write one note on where the graph still feels brittle",
                ],
                [
                  "List what worked unexpectedly well",
                  "Write one design mistake you corrected",
                  "Prepare output polish tomorrow",
                ]
              ),
              day(
                76,
                "Improve outputs, add file export, and make the assistant easier to demo",
                "Agents",
                "A project becomes portfolio material when the output is coherent and easy to show.",
                "A LangGraph assistant that exports or displays a cleaner final report",
                [
                  "Polish output structure",
                  "Export to file or a UI surface",
                  "Keep the workflow easy to explain",
                ],
                [
                  "Define the final report sections",
                  "Choose markdown, text, or a simple UI for output",
                  "Prepare a short demo path",
                ],
                [
                  "Add structured headings and cleaner formatting",
                  "Export the result to a file or visible UI panel",
                  "Run a short demo end to end",
                ],
                [
                  "Commit the polished version",
                  "Push and store output examples",
                  "Update the project notes with stack and problem statement",
                ],
                [
                  "Write why output structure matters for trust",
                  "List the one rough edge still left",
                  "Prepare case-study packaging tomorrow",
                ]
              ),
              day(
                77,
                "Review week 11 and package the LangGraph project",
                "Agents",
                "You now have a stateful-agent proof piece. Package it like a system, not a buzzword.",
                "A case-study entry for the LangGraph assistant",
                [
                  "Explain the problem, graph, tools, and result simply",
                  "Show statefulness as a benefit, not jargon",
                  "Link the project to one clear client use case",
                ],
                [
                  "Review the best output example and screenshots",
                  "Write the case-study outline",
                  "Trim any language that sounds like framework hype",
                ],
                [
                  "Create the case study in your portfolio or repo",
                  "Add screenshots or output snippets",
                  "Link the project from your main portfolio page",
                ],
                [
                  "Commit the packaging work",
                  "Push and verify all links",
                  "Prepare next week’s paid-versus-free framework comparison",
                ],
                [
                  "Write one sentence that explains LangGraph to a client",
                  "List the framework idea you understand best now",
                  "Set your week 12 rule: compare without drifting",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            12,
            "OpenAI Agents SDK comparison, cost-aware architecture choices, and framework positioning",
            "Framework comparison",
            "Agents",
            "Paid-course map: agent frameworks compared honestly, not treated as mandatory beginner stack",
            "Week 12 is not about switching stacks. It is about understanding the paid and optional ecosystem so you can make honest product decisions later.",
            "Finish with a framework comparison note, a clear architecture preference, and no confusion about what is free versus paid.",
            ["OpenAI Agents SDK", "Tracing and tools", "Paid API reality", "CrewAI optional", "AutoGen optional"],
            [
              day(
                78,
                "Understand the OpenAI Agents SDK mental model without pretending it is free",
                "Agents",
                "Treat the SDK as a professional tool you should understand, not the mandatory core of your zero-cost path.",
                "A working notes page on the Agents SDK mental model and cost caveat",
                [
                  "Understand agent, runner, tool, and trace concepts",
                  "Note that the docs are free but API execution is paid",
                  "Compare the mental model to what you already know from LangGraph",
                ],
                [
                  "Read the Agents SDK quickstart and tools pages",
                  "Write a side-by-side comparison with LangGraph vocabulary",
                  "Mark every place where the API cost matters",
                ],
                [
                  "Create a tiny local example scaffold or pseudo-implementation note",
                  "Do not let paid execution block the learning goal",
                  "Define where this SDK would help in a future paid client project",
                ],
                [
                  "Commit or save the comparison note",
                  "Push only if the material belongs in a repo",
                  "Keep the note practical, not academic",
                ],
                [
                  "Write why this SDK is optional in the zero-cost core path",
                  "List one strength it appears to have",
                  "Prepare tools and tracing study tomorrow",
                ]
              ),
              day(
                79,
                "Study tools, handoffs, and tracing as architecture ideas",
                "Agents",
                "Even if you do not run the full SDK heavily yet, the concepts are still valuable.",
                "A framework note covering tools, handoffs, and trace visibility",
                [
                  "Understand tool use as a capability boundary",
                  "Understand handoffs as responsibility changes",
                  "Understand tracing as observability, not decoration",
                ],
                [
                  "Read the relevant SDK docs carefully",
                  "Map each concept to something you already built",
                  "Write one concrete use case for each concept",
                ],
                [
                  "Draw one architecture note with tool and handoff boundaries",
                  "Draft what tracing would help you debug in a real project",
                  "Compare trace thinking to your LangGraph state logs",
                ],
                [
                  "Save or commit the architecture note",
                  "Push if it supports your portfolio knowledge base",
                  "Keep all examples grounded in your own projects",
                ],
                [
                  "Write which concept felt newest",
                  "List one bug tracing would have helped you catch earlier",
                  "Prepare cost-aware architecture decisions tomorrow",
                ]
              ),
              day(
                80,
                "Make a real paid-versus-free architecture decision matrix",
                "Agents",
                "This is a very commercial day. You need to know when to use local models, Gemini, or paid OpenAI tools based on product fit.",
                "A cost-aware architecture matrix for your future client work",
                [
                  "Choose based on reliability, cost, and demo goals",
                  "Separate learning path from production path",
                  "Make the tradeoffs visible in writing",
                ],
                [
                  "Review the pricing pages you are already using in the resources section",
                  "List your likely project types",
                  "Define criteria: zero-cost prototype, public demo, client-facing production, sensitive local workflow",
                ],
                [
                  "Build a comparison table for Ollama, Gemini, and OpenAI API usage",
                  "Write recommended choices by project type",
                  "Store the matrix in your notes or repo",
                ],
                [
                  "Commit the matrix if relevant",
                  "Push and link it from your tool notes if useful",
                  "Keep it honest and current",
                ],
                [
                  "Write your main architecture rule in one sentence",
                  "List the one path you should avoid as a beginner",
                  "Prepare optional CrewAI comparison tomorrow",
                ]
              ),
              day(
                81,
                "Skim CrewAI as an optional team-style framework",
                "Agents",
                "The purpose is ecosystem literacy, not stack drift.",
                "A short note on when CrewAI is useful and why it is not the core route here",
                [
                  "Understand agents, tasks, and crews at a high level",
                  "Identify what kind of project it suits",
                  "Keep the note short and practical",
                ],
                [
                  "Read CrewAI introduction and key concepts",
                  "Map the framework to one or two believable client scenarios",
                  "Compare it briefly with LangGraph and the OpenAI SDK",
                ],
                [
                  "Write a short comparison note",
                  "List one reason it could be attractive later",
                  "List one reason it is not your current main path",
                ],
                [
                  "Save the note and move on",
                  "Do not turn this into a build day unless absolutely necessary",
                  "Keep your momentum for the final comparison tomorrow",
                ],
                [
                  "Write the one idea you want to remember from CrewAI",
                  "List one risk of learning too many frameworks at once",
                  "Prepare AutoGen comparison tomorrow",
                ]
              ),
              day(
                82,
                "Skim AutoGen as an optional architecture-heavy framework",
                "Agents",
                "You only need enough understanding to place it in the ecosystem honestly.",
                "A short note on what AutoGen is good for and when to ignore it",
                [
                  "Understand why AutoGen feels heavier",
                  "Compare it to your current needs",
                  "Prevent framework FOMO from derailing delivery skills",
                ],
                [
                  "Read the AutoGen stable overview and AgentChat framing",
                  "Note what seems strong about its architecture",
                  "Compare it against the kind of client work you want first",
                ],
                [
                  "Write a compact comparison note",
                  "Highlight where it feels advanced for your current sprint",
                  "Store the note in the same comparison bundle",
                ],
                [
                  "Save or commit the note",
                  "Push only if it helps your visible knowledge base",
                  "Close the docs tab once the purpose is complete",
                ],
                [
                  "Write why optional comparison is enough right now",
                  "List the paid or time costs of over-learning frameworks",
                  "Prepare a final decision document tomorrow",
                ]
              ),
              day(
                83,
                "Choose your main agent architecture and write the rulebook",
                "Agents",
                "This day settles the confusion: what is your default stack for free-first work, and what changes in paid production?",
                "A one-page agent architecture rulebook for your future projects",
                [
                  "Pick your default free-first stack",
                  "Pick your optional professional extensions",
                  "Write the rules clearly enough to use later",
                ],
                [
                  "Review your framework notes from the week",
                  "Rank them by beginner fit, zero-cost friendliness, and commercial value",
                  "Write the default stack before polishing the language",
                ],
                [
                  "Create a rulebook such as: local prototype -> Ollama, hosted low-cost demo -> Gemini, stateful control -> LangGraph, paid enterprise path -> OpenAI SDK",
                  "Add one example project under each rule",
                  "Store it where you can reuse it later",
                ],
                [
                  "Commit or save the rulebook",
                  "Push if it belongs in your public notes",
                  "Reference it in your tools or portfolio content if helpful",
                ],
                [
                  "Write why defaults reduce decision fatigue",
                  "List one exception case you foresee",
                  "Prepare phase review tomorrow",
                ]
              ),
              day(
                84,
                "Review phase 3 and package your automation plus agent skill story",
                "Agents",
                "You now have both automation proof and agent architecture literacy. Package them together coherently.",
                "A phase 3 summary with clear automation and agent positioning",
                [
                  "Summarize what you can build now",
                  "Choose the strongest proof pieces to emphasize",
                  "Prepare to spend phase 4 on packaging and launch instead of more random learning",
                ],
                [
                  "Review n8n workflows, LangGraph project, and framework notes",
                  "Use the daily prompt to compress phase 3 into one study pack",
                  "Write the skills that are real versus the ones that are only comparison-level",
                ],
                [
                  "Refresh portfolio copy with phase 3 proof",
                  "Add a note about your free-first architecture philosophy",
                  "Make sure automation and agent projects are easy to find",
                ],
                [
                  "Commit the portfolio updates",
                  "Push and test all links again",
                  "Set the phase 4 mission: capstones, packaging, launch",
                ],
                [
                  "Write the sentence you want clients to understand after seeing your work",
                  "List the final proof gaps phase 4 must close",
                  "Take a strong recovery evening if possible",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
        ],
      },
      {
        id: "phase-4",
        label: "Phase 4",
        title: "Portfolio and Launch",
        summary: "Turn your proof into offers, your offers into profiles, and your profiles into a focused launch system.",
        longDescription:
          "Phase 4 is where you stop consuming and start packaging. You build stronger capstones, rewrite your portfolio around problems solved, and launch profiles on Upwork, Fiverr, and LinkedIn with honest positioning. The key theme is not vanity; it is clarity and response readiness.",
        signals: ["Capstones", "Case studies", "Pricing", "Marketplace launch", "Response systems"],
        projectCount: 2,
        exitCriteria: [
          "Your portfolio presents offers, proof, and contact paths clearly",
          "Your best AI and automation projects are packaged as case studies",
          "Your Upwork, Fiverr, and LinkedIn profiles reflect your real niche",
          "You have a repeatable 7-14 day outreach and response routine",
        ],
        weeks: [
          week(
            13,
            "Capstone sprint 1: business knowledge assistant and proof packaging",
            "Capstone 1",
            "Internal tools",
            "Paid-course map: production ideas simplified into one capstone you can actually finish",
            "Week 13 builds a stronger AI-backed deliverable that still sits inside a believable business boundary.",
            "Finish with a business knowledge assistant or internal help tool that feels shippable.",
            ["Capstone planning", "Knowledge assistant", "Retrieval or structured lookup", "Deployment prep"],
            [
              day(
                85,
                "Choose the exact capstone scope and business context",
                "Internal tools",
                "A strong capstone is narrow enough to finish and clear enough to sell.",
                "A capstone brief with scope, context, data source, and final output",
                [
                  "Pick one believable business use case",
                  "Define the knowledge source and answer boundary",
                  "Refuse any feature that turns this into an endless product",
                ],
                [
                  "Review your best projects to avoid duplication",
                  "Pick one vertical such as agency FAQ, freelancer ops, or service knowledge base",
                  "Write the final user journey before coding",
                ],
                [
                  "Create the capstone project brief",
                  "Define models, retrieval source, or lookup rules",
                  "Set the MVP boundary in writing",
                ],
                [
                  "Commit or save the project brief",
                  "Push if the project repo already exists",
                  "Prepare the skeleton implementation for tomorrow",
                ],
                [
                  "Write why this capstone is more saleable than a generic chatbot",
                  "List the features you will not build",
                  "Prepare the core app shell tomorrow",
                ]
              ),
              day(
                86,
                "Build the assistant shell and answer pipeline",
                "Internal tools",
                "Create the normal app structure first, then the AI-backed answer behavior inside it.",
                "A working capstone shell with one answer flow",
                [
                  "Build the interface and backend shell",
                  "Connect the question input to one answer path",
                  "Keep the output structured and business-minded",
                ],
                [
                  "Review your chosen stack and architecture rulebook",
                  "Set up the project structure",
                  "Define the answer sections and the fallback path",
                ],
                [
                  "Build the UI and backend handler",
                  "Return a first answer using local or hosted AI with clear boundaries",
                  "Log or display confidence limitations honestly",
                ],
                [
                  "Commit the working shell",
                  "Push and capture a first screenshot",
                  "Document setup or model assumptions",
                ],
                [
                  "Write the first thing the app can now do end to end",
                  "List one rough edge you accept temporarily",
                  "Prepare grounding or retrieval tomorrow",
                ]
              ),
              day(
                87,
                "Ground the assistant with business knowledge or structured lookup",
                "Internal tools",
                "A believable assistant should know where its answers come from.",
                "A grounded assistant with document or structured-lookup support",
                [
                  "Connect answers to a real context source",
                  "Show or log the source context when possible",
                  "Avoid hallucination-heavy freeform behavior",
                ],
                [
                  "Choose retrieval, lookup tables, or a hybrid approach",
                  "Prepare the source content in manageable chunks or structured records",
                  "Define what counts as out of scope",
                ],
                [
                  "Implement the context step",
                  "Update the answer prompt to use only the available context",
                  "Test three realistic questions",
                ],
                [
                  "Commit the grounded version",
                  "Push and capture source-backed outputs",
                  "Write down the source format in your README or notes",
                ],
                [
                  "Write one question the assistant should refuse gracefully",
                  "List what grounding improved most",
                  "Prepare polish and deployment tomorrow",
                ]
              ),
              day(
                88,
                "Polish the capstone and prepare it for live proof",
                "Internal tools",
                "Today is about trust: clear UI, clear boundaries, clear output.",
                "A polished capstone ready for public demo",
                [
                  "Improve the interface and messaging",
                  "Make limitations visible and professional",
                  "Prepare a clear demo path",
                ],
                [
                  "Review the app as if you were a client testing it cold",
                  "Identify the top trust issues",
                  "Write the limitation and help text copy first",
                ],
                [
                  "Refine the UI and answer layout",
                  "Add clear empty, loading, and failure states",
                  "Prepare one canned demo scenario",
                ],
                [
                  "Commit the polish pass",
                  "Push and save fresh screenshots",
                  "Draft a case-study structure",
                ],
                [
                  "Write why the app now feels more trustworthy",
                  "List one thing you still would not promise a client",
                  "Prepare case-study writing tomorrow",
                ]
              ),
              day(
                89,
                "Write the capstone case study and connect it to your services",
                "Internal tools",
                "The capstone becomes much more powerful when tied directly to an offer.",
                "A published case study for the business assistant capstone",
                [
                  "Describe the business problem first",
                  "Show stack only after the problem and approach are clear",
                  "Tie the project to a real service package",
                ],
                [
                  "Review screenshots, outputs, and notes",
                  "Write the problem, approach, proof, and next-step sections",
                  "Define the service angle this project supports",
                ],
                [
                  "Publish the case study on the portfolio or in the repo",
                  "Link the project to a service page draft",
                  "Add one CTA toward contact or booking",
                ],
                [
                  "Commit the case study",
                  "Push and test the live link",
                  "Archive the best screenshots in one folder",
                ],
                [
                  "Write which service lane this capstone strengthens most",
                  "List one phrase you removed because it sounded hypey",
                  "Prepare proof capture tomorrow",
                ]
              ),
              day(
                90,
                "Capture final screenshots, a short demo, and a reusable proof pack",
                "Internal tools",
                "Great proof is reusable. Build once, present many times.",
                "A proof pack folder for the capstone with screenshots, demo notes, and summary copy",
                [
                  "Capture clean screenshots systematically",
                  "Prepare a 60-90 second demo path",
                  "Store reusable summary copy",
                ],
                [
                  "List the essential screens and outputs",
                  "Write a short demo script",
                  "Prepare one-liner, short paragraph, and long case-study descriptions",
                ],
                [
                  "Take screenshots and record a short walkthrough",
                  "Organize the files clearly",
                  "Store summary copy next to the visuals",
                ],
                [
                  "Commit or save the proof pack references",
                  "Push any portfolio updates",
                  "Prepare the week review tomorrow",
                ],
                [
                  "Write why a proof pack saves time later",
                  "List the strongest screenshot",
                  "Prepare review day tomorrow",
                ]
              ),
              day(
                91,
                "Review week 13 and tighten the strongest narrative",
                "Internal tools",
                "Your story should be getting sharper, not wider.",
                "A cleaner positioning note after capstone 1",
                [
                  "Summarize what the capstone proves",
                  "Trim anything that sounds inflated",
                  "Lock the strongest narrative before sprint 2",
                ],
                [
                  "Review the proof pack and case study",
                  "Ask Claude to critique clarity, not just style",
                  "Rank the capstone against your other projects",
                ],
                [
                  "Revise the portfolio text if needed",
                  "Update service notes or pricing anchors",
                  "Prepare the second capstone scope tomorrow",
                ],
                [
                  "Commit the narrative revisions",
                  "Push and verify the live site again",
                  "Write the week summary note",
                ],
                [
                  "List the capstone’s strongest and weakest aspects",
                  "Write one sentence you want clients to remember",
                  "Rest enough for week 14",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            14,
            "Capstone sprint 2: competitive intelligence dashboard and proof packaging",
            "Capstone 2",
            "Research apps",
            "Paid-course map: production and research ideas merged into one finishable dashboard sprint",
            "Week 14 creates a second anchor piece in the research and reporting lane.",
            "Finish with a dashboard that ingests, summarizes, and presents information for a narrow niche.",
            ["Dashboard capstone", "Data ingestion", "AI summaries", "Deployment", "Case study"],
            [
              day(
                92,
                "Choose the niche and shape of the intelligence dashboard",
                "Research apps",
                "Pick one vertical or monitoring problem so the project feels specific instead of generic.",
                "A second capstone brief with niche, sources, and outputs",
                [
                  "Choose one narrow monitoring problem",
                  "Define the source list and update rhythm",
                  "Decide what the dashboard should show at a glance",
                ],
                [
                  "Review research-app ideas from earlier weeks",
                  "Pick one niche such as agencies, local businesses, or content operators",
                  "Map inputs, summaries, and outputs on paper",
                ],
                [
                  "Write the capstone brief and schema",
                  "Prepare the repo or project folder",
                  "List the MVP panels clearly",
                ],
                [
                  "Commit or save the brief",
                  "Push if the project repo exists",
                  "Prepare ingestion tomorrow",
                ],
                [
                  "Write why niche specificity helps this project",
                  "List the panels you deliberately left out",
                  "Prepare data collection tomorrow",
                ]
              ),
              day(
                93,
                "Build the ingestion and storage path",
                "Research apps",
                "A dashboard is only as solid as the path that feeds it.",
                "A working ingestion pipeline for the dashboard",
                [
                  "Pull data from one or two chosen sources",
                  "Store it in a stable local structure",
                  "Prepare it for repeat runs",
                ],
                [
                  "Review source structure and target fields",
                  "Choose SQLite, JSON, or another simple store",
                  "Define update and dedupe logic before coding",
                ],
                [
                  "Build the ingestion script or API route",
                  "Store and verify the records",
                  "Keep a clean sample dataset for demos",
                ],
                [
                  "Commit the ingestion step",
                  "Push and document the update process",
                  "Capture one screenshot of source-to-storage flow",
                ],
                [
                  "Write what the data pipeline now does reliably",
                  "List one source quirk you handled",
                  "Prepare summaries tomorrow",
                ]
              ),
              day(
                94,
                "Add AI summaries and digest logic to the dashboard",
                "Research apps",
                "Use AI here to compress information, not to fabricate analysis from nothing.",
                "Dashboard summaries that sit on top of structured data",
                [
                  "Feed structured context into the model",
                  "Generate short summaries or change notes",
                  "Keep source visibility available",
                ],
                [
                  "Decide what summary layers matter: daily digest, recent changes, top alerts",
                  "Write one strict output format prompt",
                  "Prepare fallback behavior when the model is unavailable",
                ],
                [
                  "Implement summary generation",
                  "Display the summary in a dedicated panel",
                  "Test multiple data states",
                ],
                [
                  "Commit the AI summary layer",
                  "Push and capture comparison screenshots",
                  "Note which model path you used and why",
                ],
                [
                  "Write one scenario where the summary is most useful",
                  "List one place the raw data still needs to stay visible",
                  "Prepare UX polish tomorrow",
                ]
              ),
              day(
                95,
                "Polish the dashboard interface and add export or save behavior",
                "Research apps",
                "A reporting tool becomes more useful when the output can leave the app cleanly.",
                "A polished dashboard with one export or save path",
                [
                  "Make the interface readable and trustworthy",
                  "Add one export or save behavior",
                  "Keep the panels focused",
                ],
                [
                  "Audit the current dashboard layout",
                  "Choose one extra feature: export markdown, save report, or shareable summary",
                  "Write the final layout priorities down",
                ],
                [
                  "Improve panel hierarchy and spacing",
                  "Add the chosen export or save behavior",
                  "Test the app in narrow and wide widths",
                ],
                [
                  "Commit the polish and export feature",
                  "Push and save new visuals",
                  "Update the project summary draft",
                ],
                [
                  "Write why export matters for client usefulness",
                  "List one UI section you removed or simplified",
                  "Prepare deployment tomorrow",
                ]
              ),
              day(
                96,
                "Deploy the dashboard and verify the end-to-end experience",
                "Research apps",
                "Public proof requires the app to survive deployment assumptions and not only local execution.",
                "A deployed dashboard or documented deployment-ready package",
                [
                  "Deploy or resolve one blocker at a time",
                  "Verify the production data path",
                  "Test the live demo carefully",
                ],
                [
                  "Review host choice and pricing limits honestly",
                  "Prepare env vars and run commands",
                  "List likely deployment breakpoints before they surprise you",
                ],
                [
                  "Deploy the app or prepare a stable deployment package",
                  "Test the live version",
                  "Fix the highest-impact bug first",
                ],
                [
                  "Commit deployment changes",
                  "Push and note the live URL",
                  "Prepare case-study writing tomorrow",
                ],
                [
                  "Write what changed between local and live",
                  "List one deployment issue you can now recognize faster",
                  "Prepare proof packaging tomorrow",
                ]
              ),
              day(
                97,
                "Create the dashboard case study and add it to your offers",
                "Research apps",
                "Your second capstone should strengthen a specific service lane and pricing anchor.",
                "A published case study for the intelligence dashboard",
                [
                  "Explain the niche, workflow, and output clearly",
                  "Tie the project to a service package",
                  "Avoid drowning the reader in tech labels",
                ],
                [
                  "Review the best screenshots and live behaviors",
                  "Write the case study with problem, build, and result sections",
                  "Decide which service package this supports directly",
                ],
                [
                  "Publish the case study",
                  "Add the project to the services narrative",
                  "Include live link, screenshots, and client angle",
                ],
                [
                  "Commit the portfolio update",
                  "Push and test the link chain",
                  "Archive the proof pack files",
                ],
                [
                  "Write the service pitch this project enables",
                  "List one sentence you trimmed because it sounded vague",
                  "Prepare week review tomorrow",
                ]
              ),
              day(
                98,
                "Review week 14 and choose the three flagship proof pieces",
                "Research apps",
                "You do not need to treat all projects equally now. Flagship proof is what drives offers.",
                "A shortlist of three flagship proof pieces with clear positioning",
                [
                  "Pick your top three projects",
                  "Assign each to one service lane",
                  "Prepare phase 4 launch packaging around them",
                ],
                [
                  "Review your full project set and case studies",
                  "Rank them by clarity, trust, and saleability",
                  "Write down what each proves in one line",
                ],
                [
                  "Choose your flagship three",
                  "Update your portfolio hierarchy to feature them first",
                  "Store the weaker projects lower on the page or as supporting proof",
                ],
                [
                  "Commit the portfolio ordering changes",
                  "Push and verify the homepage still feels clean",
                  "Prepare week 15 launch materials tomorrow",
                ],
                [
                  "Write why these three won",
                  "List which projects remain supporting proof",
                  "Set the next week goal: profiles and offers",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
          week(
            15,
            "Rewrite your portfolio around offers, then launch Upwork, Fiverr, and LinkedIn honestly",
            "Profile build",
            "Launch",
            "Paid-course map: freelance launch content rewritten around current platform reality",
            "Week 15 is where your projects become offers and your offers become profile copy.",
            "Finish with aligned profiles and repeatable messaging, not just one nice homepage.",
            ["Service packaging", "Pricing anchors", "Upwork", "Fiverr", "LinkedIn"],
            [
              day(
                99,
                "Rewrite the portfolio around services instead of chronology",
                "Launch",
                "Clients scan for fit, proof, and contact paths. Reorder your site to support that.",
                "A services-first portfolio structure",
                [
                  "Lead with offers, not your learning history",
                  "Make flagship proof easy to find",
                  "Add clear contact and response paths",
                ],
                [
                  "Audit your current homepage sections ruthlessly",
                  "Write your three service lane headlines",
                  "Choose the top proof block under each offer",
                ],
                [
                  "Reorder the homepage and services page",
                  "Add concise offer descriptions with proof links",
                  "Improve the CTA path toward contact or discovery",
                ],
                [
                  "Commit the portfolio rewrite",
                  "Push and test the live site on mobile and desktop",
                  "Take fresh screenshots of the new structure",
                ],
                [
                  "Write why services-first is stronger than timeline-first",
                  "List one section you cut entirely",
                  "Prepare pricing anchors tomorrow",
                ]
              ),
              day(
                100,
                "Create simple pricing anchors and service package language",
                "Launch",
                "You are not locking yourself into rigid price sheets. You are giving clients a starting shape and range.",
                "A services page with entry pricing anchors and deliverable language",
                [
                  "Add starting ranges without overpromising",
                  "Describe deliverables, not framework soup",
                  "Make the packages easy to compare",
                ],
                [
                  "Review the pricing ladder from the freelance page",
                  "Choose entry, mid, and premium anchors for your strongest offers",
                  "Write deliverables before prices",
                ],
                [
                  "Add pricing anchors to the services page",
                  "Clarify revision, timeline, and handoff language",
                  "Link each package to one relevant project proof",
                ],
                [
                  "Commit the pricing update",
                  "Push and verify formatting",
                  "Save a screenshot for profile reuse",
                ],
                [
                  "Write the difference between an anchor and a hard quote",
                  "List one price you raised because it looked too desperate",
                  "Prepare Upwork tomorrow",
                ]
              ),
              day(
                101,
                "Build your Upwork profile and Project Catalog around proof, not fantasy",
                "Launch",
                "Use your main profile plus clear offers. No specialized-profile dependency.",
                "A completed Upwork main profile draft plus Project Catalog outlines",
                [
                  "Write a service-based title and overview",
                  "Upload your best proof pieces",
                  "Draft 2-3 projectized offers",
                ],
                [
                  "Review the Upwork audit notes and current platform reality",
                  "Choose the three strongest keywords tied to your proof",
                  "Write a direct overview using your service lanes",
                ],
                [
                  "Update title, overview, skills, and proof items",
                  "Draft Project Catalog offers for one internal tool, one automation, and one research app service",
                  "Double-check that the profile reflects real capability",
                ],
                [
                  "Save the profile draft and screenshots",
                  "Update any matching copy on your portfolio",
                  "Store proposal starter links and filters",
                ],
                [
                  "Write the one sentence your Upwork title must communicate",
                  "List one buzzword you removed",
                  "Prepare Fiverr packaging tomorrow",
                ]
              ),
              day(
                102,
                "Create Fiverr gigs that package your offers clearly",
                "Launch",
                "Fiverr works best when the buyer can understand the package in seconds.",
                "Three draft Fiverr gigs matching your three lanes",
                [
                  "Write clear titles and deliverables",
                  "Create structured package differences",
                  "Use screenshots and text-forward thumbnails",
                ],
                [
                  "Review your strongest projects and offers",
                  "Decide what each gig promises and what it does not",
                  "Prepare one thumbnail concept per gig",
                ],
                [
                  "Draft gigs for internal tools, n8n automation, and research dashboards",
                  "Write FAQs for the common buyer questions",
                  "Prepare image assets or screenshot collages",
                ],
                [
                  "Save the gig drafts and creative assets",
                  "Mirror any wording improvements back to your services page",
                  "Keep package boundaries visible",
                ],
                [
                  "Write why productized gigs are easier to understand",
                  "List one delivery promise you refused to make",
                  "Prepare LinkedIn proof tomorrow",
                ]
              ),
              day(
                103,
                "Use LinkedIn as a trust layer, not a vague inspiration board",
                "Launch",
                "LinkedIn helps when someone looks you up after seeing your site or proposal.",
                "A cleaner LinkedIn profile aligned to your site and offers",
                [
                  "Set a direct headline",
                  "Write an About section tied to your proof and offers",
                  "Make your portfolio links easy to find where the platform allows it",
                ],
                [
                  "Review your portfolio headline and service copy",
                  "Write a shorter, cleaner version for LinkedIn",
                  "Choose 2-3 flagship proof links to surface",
                ],
                [
                  "Update headline, About, and experience framing",
                  "Add proof links and project references",
                  "Draft one short build post you can publish during launch week",
                ],
                [
                  "Save screenshots of the updated profile",
                  "Keep the proof links in one notes file",
                  "Sync any wording changes back to the portfolio if needed",
                ],
                [
                  "Write the main role LinkedIn plays in your system",
                  "List one line of About copy you are proud of",
                  "Prepare proposals and filters tomorrow",
                ]
              ),
              day(
                104,
                "Prepare proposal templates and job filters that match your proof",
                "Launch",
                "A weak filter wastes time. A tight filter protects your confidence and your win rate.",
                "A shortlist rulebook plus proposal starter pack",
                [
                  "Create a shortlist rule for jobs you will actually apply to",
                  "Write short proposal templates tied to each lane",
                  "Keep the first message proof-heavy and concise",
                ],
                [
                  "Review the proposal template on the freelance page",
                  "Write one version per service lane",
                  "Define your minimum-fit rules for jobs",
                ],
                [
                  "Create a shortlist checklist such as budget fit, proof fit, scope fit, and client trust signals",
                  "Draft proposal openers for your three main offer types",
                  "Store quick links to your best proof pieces",
                ],
                [
                  "Save the proposal pack and shortlist rules",
                  "Mirror the best wording into any marketplace notes",
                  "Get ready for the first shortlist tomorrow",
                ],
                [
                  "Write why short proposals are often stronger",
                  "List one type of job you will skip completely",
                  "Prepare first outreach prep tomorrow",
                ]
              ),
              day(
                105,
                "Build your first target shortlist and check every link one last time",
                "Launch",
                "Before outreach, remove friction. Broken proof hurts more than an imperfect sentence.",
                "A shortlist of target opportunities plus a fully audited link stack",
                [
                  "Create the first shortlist",
                  "Check portfolio, repo, live app, and profile links",
                  "Prepare to move from packaging into action",
                ],
                [
                  "Review your filters and search terms",
                  "Shortlist opportunities that fit your proof",
                  "Audit every link you might send",
                ],
                [
                  "Open and test your portfolio, flagship demos, repo READMEs, and profile URLs",
                  "Fix or note any broken links immediately",
                  "Save the first 5-10 opportunity targets or categories",
                ],
                [
                  "Commit any final link or copy fixes",
                  "Push and verify the live site again",
                  "Write tomorrow’s launch actions clearly",
                ],
                [
                  "List the most trustworthy piece of proof you now have",
                  "Write the first line you want to send in a proposal",
                  "Rest before launch sprint week",
                ]
              ),
            ]
          ),
          week(
            16,
            "Launch sprint: proposals, responses, public proof, and your next 30-day system",
            "Launch sprint",
            "Launch",
            "Paid-course map: launch tactics rebuilt around honest outreach and repeatable response systems",
            "Week 16 is about action and feedback. The plan is not to wait for magic inbound. It is to create a clean repeatable motion.",
            "Finish with a working launch rhythm you can continue after the 4 months end.",
            ["First proposals", "Follow-up system", "Public proof posts", "Response templates", "30-day plan"],
            [
              day(
                106,
                "Send your first tightly matched proposal batch",
                "Launch",
                "The goal is not volume for its own sake. It is proof-matched outreach done clearly.",
                "Your first 5-10 proposals or outreach messages sent",
                [
                  "Apply only where your proof fits",
                  "Lead with relevant proof, not biography",
                  "Keep each message short and specific",
                ],
                [
                  "Review the shortlist rules one last time",
                  "Pick the best-matching targets first",
                  "Customize the opening sentence around the job or problem",
                ],
                [
                  "Send the first proposal batch",
                  "Track where each proof link was used",
                  "Record what types of jobs you targeted",
                ],
                [
                  "Log the outreach in a simple sheet or note",
                  "Do not rewrite your whole system after one batch",
                  "Store any replies or patterns immediately",
                ],
                [
                  "Write how the first batch felt emotionally and practically",
                  "List one proposal line that felt strong",
                  "Prepare a second batch tomorrow",
                ]
              ),
              day(
                107,
                "Send the second batch and improve based on friction",
                "Launch",
                "Now you adjust with evidence rather than anxiety.",
                "A second proposal batch with better clarity or better proof matching",
                [
                  "Keep good filters",
                  "Improve one thing only",
                  "Continue logging what you send",
                ],
                [
                  "Review yesterday’s sent proposals briefly",
                  "Tighten one weak sentence or link placement",
                  "Pick the next best-matching targets",
                ],
                [
                  "Send the second batch",
                  "Use a stronger proof link where possible",
                  "Note if certain service lanes feel easier to pitch",
                ],
                [
                  "Update the outreach log",
                  "Save any improved proposal wording",
                  "Resist the urge to overhaul everything",
                ],
                [
                  "Write what improved from yesterday",
                  "List one lane that seems easiest to position",
                  "Prepare a public build post tomorrow",
                ]
              ),
              day(
                108,
                "Publish one public proof post and route people back to your portfolio",
                "Launch",
                "A small, useful public post can support your marketplace credibility without begging for attention.",
                "One public proof post linked to your portfolio",
                [
                  "Share a real build, not generic motivation",
                  "Keep the post useful and concise",
                  "Link back to one relevant proof page",
                ],
                [
                  "Choose one flagship project with a clean story",
                  "Write a short post with problem, build, and result",
                  "Select one screenshot or short demo clip",
                ],
                [
                  "Publish on LinkedIn or another relevant place",
                  "Respond to any comments or questions clearly",
                  "Update the post link in your notes if it becomes a proof asset",
                ],
                [
                  "Record where you posted and what you linked",
                  "Do not turn today into full-time social media",
                  "Keep the focus on useful public proof",
                ],
                [
                  "Write which project was easiest to explain publicly",
                  "List one audience that might care about it",
                  "Prepare response systems tomorrow",
                ]
              ),
              day(
                109,
                "Build fast response templates and a small client intake path",
                "Launch",
                "Speed matters once interest appears. Prepare to reply clearly without sounding robotic.",
                "A response system for inquiries and follow-ups",
                [
                  "Prepare first-reply templates",
                  "Create a simple intake or clarification question set",
                  "Reduce delay when a message arrives",
                ],
                [
                  "Review the client reply template from the freelance page",
                  "Write a few variations for different lanes",
                  "List the three questions that clarify scope fastest",
                ],
                [
                  "Create your response templates",
                  "Add a contact or intake form path if missing on the portfolio",
                  "Store everything in one easy-to-reach note",
                ],
                [
                  "Commit any portfolio intake updates",
                  "Push and test the contact flow",
                  "Save the response templates in your working notes",
                ],
                [
                  "Write why quick responses matter",
                  "List one reply you do not want to improvise under pressure",
                  "Prepare a full audit tomorrow",
                ]
              ),
              day(
                110,
                "Audit every public touchpoint and fix trust leaks",
                "Launch",
                "Small trust leaks stack up fast: missing screenshots, vague copy, broken demos, unclear CTAs.",
                "A cleaned public presence across site, repos, and profiles",
                [
                  "Review everything a stranger would see",
                  "Fix the highest-trust issues first",
                  "Make the next 30 days easier on yourself",
                ],
                [
                  "Open the site, flagship repos, demos, and profiles in fresh tabs",
                  "List trust issues by severity",
                  "Start with broken links, bad screenshots, and confusing headings",
                ],
                [
                  "Fix the top trust leaks",
                  "Retest the live paths",
                  "Update screenshots or CTA language if needed",
                ],
                [
                  "Commit the audit fixes",
                  "Push and verify the live site again",
                  "Archive the final set of links in one note",
                ],
                [
                  "Write what changed most from week 1 to now",
                  "List one trust leak you would have missed without a full audit",
                  "Prepare the pricing and focus review tomorrow",
                ]
              ),
              day(
                111,
                "Review positioning, pricing, and the first launch signals",
                "Launch",
                "Use evidence, not fear, to decide what you will emphasize next month.",
                "A short strategy note for the next 30 days of freelancing",
                [
                  "Review which lane feels strongest",
                  "Adjust one price or headline if needed",
                  "Define the repeatable next-month routine",
                ],
                [
                  "Review your outreach log and public proof response",
                  "Rank your offers by confidence and fit",
                  "Write what you now know about your positioning",
                ],
                [
                  "Refine one pricing anchor or headline",
                  "Clarify the main service lane on the portfolio",
                  "Write the next-month weekly routine",
                ],
                [
                  "Commit any copy changes",
                  "Push and store the strategy note",
                  "Prepare the final roadmap close tomorrow",
                ],
                [
                  "Write which service lane should lead next month",
                  "List the signals you still need from the market",
                  "Prepare the final next-steps plan",
                ]
              ),
              day(
                112,
                "Close the 4-month roadmap and hand yourself a realistic next-30-day plan",
                "Launch",
                "This is the finish line for the roadmap, not the end of the journey. The main goal is momentum with clarity.",
                "A next-30-day action plan built on the work you actually finished",
                [
                  "Summarize the four-month transformation honestly",
                  "List the three weekly actions you will keep repeating",
                  "Protect momentum by making the next month simple",
                ],
                [
                  "Review the entire roadmap briefly and note the most valuable shifts",
                  "Write down what you can build now versus what you are still learning",
                  "Choose three repeating actions for the next 30 days",
                ],
                [
                  "Create a one-page next-30-day plan",
                  "Define your weekly rhythm for building, applying, and updating proof",
                  "Celebrate the fact that you finished something big and public",
                ],
                [
                  "Commit the final roadmap notes if they live in the repo",
                  "Push the last cleanup or documentation changes",
                  "Archive your links, demos, and templates in one place",
                ],
                [
                  "Write the clearest one-sentence answer to what you do now",
                  "List the three proof pieces you will keep pushing hardest",
                  "End the roadmap with a real break, not doomscrolling",
                ],
                "4-5 focused hours"
              ),
            ]
          ),
        ],
      },
    ],
  };
})();
