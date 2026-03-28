window.toolsData = {
  tools: [
    {
      name: "VS Code",
      stage: "Month 1 onward",
      cost: "Free",
      role: "Primary editor and command center",
      summary: "Use it as the one place where you edit, run, commit, and ship. Keep the toolchain simple at the beginning.",
      whenToUse: [
        "Daily coding and debugging",
        "Terminal plus editor workflow",
        "Git commits and repo cleanup",
      ],
      whenNotToUse: [
        "As a replacement for understanding Git or the terminal",
        "As an excuse to install twenty extensions on day one",
      ],
      link: "https://code.visualstudio.com/",
      linkLabel: "VS Code",
    },
    {
      name: "Claude",
      stage: "Month 1 onward",
      cost: "Free tier available",
      role: "Deep explainer and debugging partner",
      summary: "Best for long explanations, architecture review, and turning study sessions into structured notes.",
      whenToUse: [
        "Explaining confusing code or errors",
        "Turning lessons into notes and quizzes",
        "Reviewing a project before you publish it",
      ],
      whenNotToUse: [
        "Blindly generating full projects you cannot debug",
        "Replacing your own practice after every lesson",
      ],
      link: "https://www.anthropic.com/pricing",
      linkLabel: "Claude pricing",
    },
    {
      name: "ChatGPT",
      stage: "Month 1 onward",
      cost: "Free plan available",
      role: "Quick ideation and writing assistant",
      summary: "Useful when you want fast idea generation, copy drafts, or short concept checks.",
      whenToUse: [
        "Brainstorming portfolio copy",
        "Quick concept checks",
        "Generating client-facing wording variations",
      ],
      whenNotToUse: [
        "As your only serious debugging tool",
        "As a pricing oracle or source of fake guarantees",
      ],
      link: "https://openai.com/chatgpt/pricing/",
      linkLabel: "ChatGPT pricing",
    },
    {
      name: "Gemini",
      stage: "Month 2 onward",
      cost: "Free usage exists, API tiers vary",
      role: "Primary web-connected AI build option",
      summary: "Use it for AI features once your normal app logic already works. It is part of the free-first build lane.",
      whenToUse: [
        "Summaries and classification inside projects",
        "Documentation comparison and quick research",
        "Low-cost AI features for demos",
      ],
      whenNotToUse: [
        "Before you have a working non-AI version of the feature",
        "As your only source of truth for platform pricing",
      ],
      link: "https://ai.google.dev/gemini-api/docs/pricing",
      linkLabel: "Gemini pricing",
    },
    {
      name: "GitHub Copilot Free",
      stage: "Month 2 onward",
      cost: "Free tier available",
      role: "Autocomplete and small refactor helper",
      summary: "Introduce it only after you can already build without AI for the basics.",
      whenToUse: [
        "Completing boilerplate you understand",
        "Small refactors and repetitive patterns",
        "Staying in flow while coding familiar structures",
      ],
      whenNotToUse: [
        "Learning first-time syntax by blindly accepting suggestions",
        "Writing business logic you cannot explain",
      ],
      link: "https://github.com/features/copilot/plans",
      linkLabel: "Copilot plans",
    },
    {
      name: "Codex",
      stage: "Month 2 onward",
      cost: "Varies by platform access",
      role: "Task-oriented coding agent",
      summary: "Use it carefully for scoped implementation tasks after you can describe the problem clearly and review the output confidently.",
      whenToUse: [
        "Small app scaffolds after the architecture is clear",
        "Refactors with tests or obvious outputs",
        "Generating boring glue code you can review line by line",
      ],
      whenNotToUse: [
        "Skipping design decisions you have not made yet",
        "Trusting it more than your runtime errors or tests",
      ],
      link: "https://platform.openai.com/docs",
      linkLabel: "OpenAI docs",
    },
    {
      name: "Antigravity",
      stage: "Optional local comparison",
      cost: "Local setup on your machine",
      role: "Optional editor/runtime companion",
      summary: "On your machine it behaves more like a configured coding environment than a required part of this roadmap.",
      whenToUse: [
        "Comparing editor behavior with your normal setup",
        "Local experiments if you already like the environment",
      ],
      whenNotToUse: [
        "Month 1 fundamentals",
        "As a required dependency for following this roadmap",
      ],
      link: null,
      linkLabel: null,
    },
    {
      name: "OpenCode",
      stage: "Optional local comparison",
      cost: "Local setup with cloud-routed options",
      role: "Optional coding-agent environment",
      summary: "Useful only if you want to compare another coding-agent workflow. It is not part of the core free-only skill path.",
      whenToUse: [
        "Comparing agentic coding workflows later in the roadmap",
        "Testing tool routing preferences after fundamentals are stable",
      ],
      whenNotToUse: [
        "As a replacement for learning HTML, JS, Python, or Flask",
        "As a reason to delay shipping actual portfolio work",
      ],
      link: null,
      linkLabel: null,
    },
    {
      name: "Ollama",
      stage: "Month 3 onward",
      cost: "Free local usage",
      role: "Zero-cost local AI runtime",
      summary: "Use it to prototype AI features and agents without paying per token while you are still learning.",
      whenToUse: [
        "Early agent prototypes",
        "Private local experimentation",
        "Demos where a smaller local model is enough",
      ],
      whenNotToUse: [
        "Assuming local models automatically equal better product quality",
        "Deployments where your hardware cannot handle the model comfortably",
      ],
      link: "https://ollama.com/download",
      linkLabel: "Ollama download",
    },
  ],
  matrix: [
    {
      job: "Explain a confusing lesson deeply",
      best: "Claude",
      backup: "ChatGPT",
      rule: "Use Claude first for depth and ask for examples you can type yourself.",
    },
    {
      job: "Brainstorm portfolio copy quickly",
      best: "ChatGPT",
      backup: "Claude",
      rule: "Generate fast options, then tighten the final copy yourself.",
    },
    {
      job: "Build a normal app feature with AI help",
      best: "VS Code plus Copilot or Codex",
      backup: "Claude",
      rule: "Write the plan first, then use AI for scoped implementation only.",
    },
    {
      job: "Add a free-first AI feature to a project",
      best: "Gemini or Ollama",
      backup: "OpenAI Agents SDK later",
      rule: "Do not start with a paid API unless the product really needs it.",
    },
    {
      job: "Compare coding-agent environments",
      best: "Codex",
      backup: "OpenCode or Antigravity",
      rule: "Comparison is optional; shipping work matters more than tool tourism.",
    },
  ],
  prompts: [
    {
      title: "Daily learning accelerator",
      bestFor: "Notes, review, retention",
      summary: "Paste this after every study session to turn raw lessons into notes, drills, and freelance framing.",
      prompt: `Act as my coding mentor for this exact study session.

Today I studied:
- Topic: [topic]
- Resource: [resource name]
- Coverage: [from section X to section Y]
- What I built: [small deliverable]

Now turn this into one complete study pack:
1. Explain the lesson in plain English for a total beginner
2. List the exact syntax or patterns I should memorize
3. Show one real freelance use case for this skill
4. Give me 5 short quiz questions
5. Give me 3 practice tasks: easy, medium, portfolio-level
6. End with a “tomorrow bridge” that tells me what to learn next and why`,
    },
    {
      title: "Debug and deeply understand",
      bestFor: "Errors, broken code, confusion",
      summary: "Use this when you are stuck and want the fix plus the underlying rule, not just a copy-paste answer.",
      prompt: `I am a beginner and I need to understand this bug, not just patch it.

Project:
[project name]

Code or error:
[paste code or error]

Please answer in this order:
1. What exactly is broken
2. Why it is broken at the concept level
3. The corrected code with comments
4. The one rule I should remember next time
5. Two related mistakes I am likely to make this week
6. One mini exercise to prove I actually understood the fix`,
    },
    {
      title: "Project blueprint before coding",
      bestFor: "Planning a new build",
      summary: "Run this before new portfolio projects so the build order stays clean and beginner-safe.",
      prompt: `I am building a beginner-friendly portfolio project.

Project idea:
[idea]

My current skill level:
[what I already know]

Give me a complete blueprint with:
1. The simplest stack that fits this project
2. The exact folder structure
3. The milestone order from first file to deployment
4. The three places I will probably get stuck
5. A client-facing description for my portfolio
6. A “smallest shippable version” plan so I can finish even if I get tired`,
    },
  ],
};
