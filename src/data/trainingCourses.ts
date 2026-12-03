export interface Slide { title: string; points: string[] }
export interface Lesson {
  title: string;
  duration: string;
  objectives: string[];
  videoUrl?: string; // embed URL, added once the recording is published
  videoChapters: { time: string; label: string }[];
  slides: Slide[];
  plan: string[];
  exercise: string;
}
export interface TrainingCourse {
  slug: string; // matches workshops.slug in the portal
  name: string;
  short: string;
  summary: string;
  audience: string;
  lessons: Lesson[];
}

export const trainingCourses: TrainingCourse[] = [
  {
    slug: "chatgpt-mastery",
    name: "ChatGPT Mastery",
    short: "ChatGPT",
    summary: "Use ChatGPT for drafting, summarizing, research and Projects — with privacy settings and verification habits built in.",
    audience: "Professionals using ChatGPT on their own or with a company plan.",
    lessons: [
      {
        title: "Getting set up safely",
        duration: "25 min",
        objectives: ["Create or sign in to an account at chatgpt.com", "Choose the right plan for personal or company use", "Turn off chat history training where appropriate"],
        videoChapters: [{ time: "0:00", label: "Welcome and what ChatGPT is good at" }, { time: "6:30", label: "Plans and company accounts" }, { time: "14:00", label: "Privacy and data controls walkthrough" }],
        slides: [
          { title: "What ChatGPT does well", points: ["First drafts", "Summaries of long material", "Brainstorming options", "Explaining unfamiliar topics"] },
          { title: "What it does not replace", points: ["Your judgment", "Fact checking", "Approval from the right people"] },
          { title: "The Golden Rule", points: ["Never paste anything you wouldn't email to a stranger", "Use only tools your workplace approves"] },
          { title: "Settings to check today", points: ["Data controls", "Memory on or off", "Connected apps and their permissions"] },
        ],
        plan: ["Watch the setup video (15 min)", "Open Settings → Data controls and review each option", "Write down which work tasks are allowed under your company policy", "Ask one harmless question to confirm everything works"],
        exercise: "Ask ChatGPT to explain a term from your industry in plain English, then check the answer against a trusted source.",
      },
      {
        title: "The Context + Task + Format formula",
        duration: "35 min",
        objectives: ["Write clear prompts in three parts", "Improve a weak answer with follow-ups", "Save prompts that work"],
        videoChapters: [{ time: "0:00", label: "Why vague requests get vague answers" }, { time: "8:00", label: "Building a prompt live" }, { time: "20:00", label: "Follow-ups that fix a draft" }],
        slides: [
          { title: "Context", points: ["Who you are", "Who the audience is", "What already exists"] },
          { title: "Task", points: ["One clear action", "Limits: length, tone, must-include points"] },
          { title: "Format", points: ["Bullets, table, email, outline", "Ask for a better first draft, not a final one"] },
          { title: "Follow-ups", points: ["\"Shorter\"", "\"More formal\"", "\"What did you assume?\""] },
        ],
        plan: ["Watch the formula video", "Rewrite three of your past requests using the formula", "Compare the answers side by side", "Save your best prompt in a note"],
        exercise: "Draft a client follow-up email using all three parts, then ask ChatGPT what it assumed and correct it.",
      },
      {
        title: "Projects, files and deep research",
        duration: "40 min",
        objectives: ["Organize ongoing work with Projects", "Summarize documents you're allowed to share", "Use deep research and check its sources"],
        videoChapters: [{ time: "0:00", label: "Setting up a Project" }, { time: "12:00", label: "Working with uploaded files" }, { time: "25:00", label: "Deep research and source checking" }],
        slides: [
          { title: "Projects", points: ["Keep instructions and files together", "One Project per ongoing piece of work"] },
          { title: "Files", points: ["Only upload what policy allows", "Ask for page references"] },
          { title: "Deep research", points: ["Good for overviews", "Open every source it cites", "Watch for outdated dates"] },
        ],
        plan: ["Create one Project for a real, low-risk task", "Upload a public document and request a summary with page references", "Run a deep research question and verify three sources"],
        exercise: "Produce a one-page briefing on a public industry topic and mark each claim as verified or not.",
      },
      {
        title: "Agents and everyday workflows",
        duration: "30 min",
        objectives: ["Understand what agent mode can do", "Keep a human approval step", "Turn a repeated task into a checklist"],
        videoChapters: [{ time: "0:00", label: "What an AI agent is" }, { time: "9:00", label: "Supervised example task" }, { time: "20:00", label: "Building your repeatable workflow" }],
        slides: [
          { title: "Agents", points: ["Take several steps for you", "Must stop for your approval on anything important"] },
          { title: "Where to start", points: ["Research", "Comparisons", "Drafting — never purchases or sending without review"] },
          { title: "Your workflow", points: ["Prompt", "Review", "Approve", "Save"] },
        ],
        plan: ["Watch the agent demo", "Pick one weekly task and write its steps", "Mark where you must review before anything is sent"],
        exercise: "Document one weekly task as a reusable prompt plus a review checklist.",
      },
    ],
  },
  {
    slug: "microsoft-copilot",
    name: "Microsoft Copilot for Work",
    short: "Copilot",
    summary: "Put Microsoft 365 Copilot to work inside Word, Excel, Outlook and Teams, within your organization's approved settings.",
    audience: "Teams on Microsoft 365 with Copilot licenses.",
    lessons: [
      {
        title: "Copilot across Microsoft 365",
        duration: "25 min",
        objectives: ["Find Copilot in each app", "Understand what data Copilot can see", "Know your organization's rules"],
        videoChapters: [{ time: "0:00", label: "Tour of Copilot in each app" }, { time: "10:00", label: "Work vs. web results" }, { time: "18:00", label: "Permissions and sensitivity labels" }],
        slides: [
          { title: "Where Copilot lives", points: ["Copilot Chat", "Word, Excel, PowerPoint", "Outlook and Teams"] },
          { title: "What it can see", points: ["Files you already have access to", "Not files you can't open"] },
          { title: "Ground rules", points: ["Follow sensitivity labels", "Ask IT when unsure"] },
        ],
        plan: ["Watch the tour", "Open Copilot in Word and Outlook", "Check your company's AI policy page"],
        exercise: "Ask Copilot Chat to list your recent files on a project and confirm each one is correct.",
      },
      {
        title: "Writing and editing in Word and Outlook",
        duration: "35 min",
        objectives: ["Draft documents from your own files", "Summarize long email threads", "Adjust tone before sending"],
        videoChapters: [{ time: "0:00", label: "Drafting from a reference file" }, { time: "12:00", label: "Rewriting and tone" }, { time: "22:00", label: "Email thread summaries" }],
        slides: [
          { title: "Draft with references", points: ["Point Copilot to the right file", "Ask for an outline first"] },
          { title: "Outlook", points: ["Summarize threads", "Coaching on tone and clarity"] },
          { title: "Before you send", points: ["Read every line", "Check names, dates and numbers"] },
        ],
        plan: ["Draft a memo from an existing document", "Summarize your longest email thread", "Review and correct both"],
        exercise: "Write a status update in Word using one reference file and verify every figure.",
      },
      {
        title: "Excel and Teams meetings",
        duration: "35 min",
        objectives: ["Ask questions of a table in plain English", "Get meeting recaps and action items", "Check formulas and totals"],
        videoChapters: [{ time: "0:00", label: "Formatting data as a table" }, { time: "10:00", label: "Asking Copilot about your data" }, { time: "22:00", label: "Teams recaps and action items" }],
        slides: [
          { title: "Excel", points: ["Format data as a table", "Ask for trends, charts, formulas"] },
          { title: "Check the math", points: ["Spot-check totals", "Read formulas before trusting them"] },
          { title: "Teams", points: ["Recap and action items", "Confirm owners and deadlines with people"] },
        ],
        plan: ["Analyze a sample spreadsheet", "Spot-check two calculations by hand", "Review a meeting recap for accuracy"],
        exercise: "Create a chart and a three-sentence summary from sample sales data, verifying the totals.",
      },
      {
        title: "Agents and Copilot workflows",
        duration: "30 min",
        objectives: ["Use built-in agents such as Researcher", "Know when an agent needs approval", "Plan a team workflow"],
        videoChapters: [{ time: "0:00", label: "What Copilot agents do" }, { time: "10:00", label: "Researcher walkthrough" }, { time: "20:00", label: "Designing a team process" }],
        slides: [
          { title: "Agents", points: ["Multi-step help", "Built-in and company-made"] },
          { title: "Human in the loop", points: ["Review before anything goes out", "Keep a record of decisions"] },
        ],
        plan: ["Run one Researcher request", "Verify its sources", "Write a team checklist for review"],
        exercise: "Map one team process and mark the human approval points.",
      },
    ],
  },
  {
    slug: "google-gemini",
    name: "Google Gemini Essentials",
    short: "Gemini",
    summary: "Use Gemini in Gmail, Docs, Sheets and Meet, plus the Gemini app for research — with Workspace privacy in mind.",
    audience: "Individuals and teams on Google Workspace or a Google account.",
    lessons: [
      {
        title: "Getting started with Gemini",
        duration: "25 min",
        objectives: ["Open Gemini at gemini.google.com and in Workspace", "Understand Workspace vs. personal accounts", "Review activity settings"],
        videoChapters: [{ time: "0:00", label: "The Gemini app" }, { time: "8:00", label: "Gemini in Workspace" }, { time: "16:00", label: "Activity and privacy settings" }],
        slides: [
          { title: "Two ways in", points: ["Gemini app", "Side panel in Gmail, Docs, Sheets"] },
          { title: "Account matters", points: ["Work account follows company rules", "Personal account has its own settings"] },
          { title: "Privacy", points: ["Check Gemini Apps Activity", "Review connected apps"] },
        ],
        plan: ["Watch the intro", "Open the side panel in Docs", "Review your activity settings"],
        exercise: "Ask Gemini to explain a public news topic and check the source links it gives.",
      },
      {
        title: "Gmail and Docs",
        duration: "35 min",
        objectives: ["Draft and reply in Gmail", "Write and refine in Docs", "Use your own files as references"],
        videoChapters: [{ time: "0:00", label: "Help me write" }, { time: "12:00", label: "Summarizing email" }, { time: "22:00", label: "Docs with file references" }],
        slides: [
          { title: "Gmail", points: ["Draft replies", "Summarize threads"] },
          { title: "Docs", points: ["Outline first", "Refine tone and length"] },
          { title: "Review", points: ["Names, dates, promises", "Nothing sends without you"] },
        ],
        plan: ["Draft three replies", "Create a Docs outline from a reference file", "Edit for accuracy"],
        exercise: "Turn meeting notes into a polished summary doc and verify every action item.",
      },
      {
        title: "Sheets and Meet",
        duration: "30 min",
        objectives: ["Organize and analyze data in Sheets", "Use Take notes for me in Meet", "Check outputs for errors"],
        videoChapters: [{ time: "0:00", label: "Gemini in Sheets" }, { time: "12:00", label: "Meet notes" }, { time: "22:00", label: "Checking the results" }],
        slides: [
          { title: "Sheets", points: ["Build tables and formulas", "Ask for summaries"] },
          { title: "Meet", points: ["Automatic notes", "Tell attendees notes are being taken"] },
        ],
        plan: ["Build a tracker in Sheets", "Review a set of meeting notes", "Correct anything wrong"],
        exercise: "Create a project tracker with Gemini and test two formulas by hand.",
      },
      {
        title: "Research, Gems and agents",
        duration: "30 min",
        objectives: ["Run deep research and check sources", "Create a Gem for a repeated task", "Supervise multi-step help"],
        videoChapters: [{ time: "0:00", label: "Deep research" }, { time: "10:00", label: "Building a Gem" }, { time: "20:00", label: "Supervised agent tasks" }],
        slides: [
          { title: "Deep research", points: ["Broad reports", "Open every cited source"] },
          { title: "Gems", points: ["Saved instructions for repeat tasks", "Keep them simple"] },
          { title: "Agents", points: ["Approve before actions", "Start with research tasks"] },
        ],
        plan: ["Run one research report", "Verify three sources", "Build one Gem"],
        exercise: "Create a Gem that drafts your weekly update, then test it twice.",
      },
    ],
  },
];

export const getCourse = (slug?: string) => trainingCourses.find((c) => c.slug === slug);
