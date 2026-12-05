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
  provider: string;
  name: string;
  short: string;
  summary: string;
  audience: string;
  lessons: Lesson[];
}

export const trainingCourses: TrainingCourse[] = [
  {
    slug: "chatgpt-mastery",
    provider: "OpenAI",
    name: "ChatGPT & OpenAI Mastery",
    short: "ChatGPT / OpenAI",
    summary: "Master OpenAI's ChatGPT across isolated Projects, Canvas, Deep Research, Custom GPTs, Scheduled Tasks, and supervised Operator workflows.",
    audience: "Professionals using OpenAI's ChatGPT on a personal, Plus, Team, or Enterprise plan.",
    lessons: [
      {
        title: "Getting set up safely",
        duration: "25 min",
        objectives: [
          "Create or sign in to an OpenAI account at chatgpt.com",
          "Compare Personal, Plus, Team, and Enterprise privacy protections",
          "Configure data controls, isolated Project Memory, and connected apps",
        ],
        videoChapters: [
          { time: "0:00", label: "Welcome and OpenAI's modern workspace tools" },
          { time: "6:30", label: "Personal vs. OpenAI Team and Enterprise accounts" },
          { time: "14:00", label: "Data controls, Memory, and app permissions walkthrough" },
        ],
        slides: [
          { title: "What ChatGPT does well", points: ["First drafts and live Canvas revisions", "Multi-source Deep Research reports", "Voice brainstorming and visual Q&A", "Repeatable Projects and Custom GPTs"] },
          { title: "What it does not replace", points: ["Your professional judgment", "Primary source verification", "Approval from clients, colleagues, or leadership"] },
          { title: "The Golden Rule", points: ["Never paste anything you wouldn't email to a stranger", "Use only tools and plans your workplace approves"] },
          { title: "OpenAI settings to check today", points: ["Data controls (model-improvement toggle)", "Global Memory vs. isolated Project Memory", "Connected apps and permissions"] },
        ],
        plan: [
          "Watch the setup video (15 min)",
          "Open Settings → Data controls in ChatGPT and review each option",
          "Review connected apps and decide whether global Memory should be on or off",
          "Ask one harmless question using voice or text to confirm everything works",
        ],
        exercise: "Ask ChatGPT to explain a recent change in your industry in plain English, then verify its claims against an official source.",
      },
      {
        title: "The Context + Task + Format formula",
        duration: "35 min",
        objectives: [
          "Write clear prompts in three parts",
          "Refine specific paragraphs inline using OpenAI Canvas",
          "Improve weak drafts with targeted follow-ups and save templates",
        ],
        videoChapters: [
          { time: "0:00", label: "Why vague requests get vague answers" },
          { time: "8:00", label: "Building a prompt live" },
          { time: "20:00", label: "Side-by-side editing in Canvas" },
        ],
        slides: [
          { title: "Context", points: ["Who you are", "Who the audience is", "What source notes already exist"] },
          { title: "Task", points: ["One clear action", "Limits: length, tone, must-include points"] },
          { title: "Format", points: ["Bullets, table, email, or executive brief", "Ask for a strong first draft, not a final one"] },
          { title: "Canvas & follow-ups", points: ["Highlight one paragraph in Canvas to shorten or clarify", "\"What did you assume?\"", "\"Flag anything missing rather than guessing\""] },
        ],
        plan: [
          "Watch the formula and Canvas walkthrough",
          "Rewrite three of your past requests using Context + Task + Format",
          "Open a draft in Canvas and revise two sections inline",
          "Save your best prompt template for reuse",
        ],
        exercise: "Draft a client follow-up email using all three parts, open it in Canvas to tighten the middle paragraph, and ask ChatGPT what it assumed.",
      },
      {
        title: "Projects, Deep Research and verified briefings",
        duration: "40 min",
        objectives: [
          "Organize ongoing initiatives inside OpenAI Projects with isolated Project Memory",
          "Run multi-step Deep Research, steer it mid-run, and limit to trusted domains",
          "Export reports and verify every cited claim against primary sources",
        ],
        videoChapters: [
          { time: "0:00", label: "Projects and isolated Project Memory" },
          { time: "12:00", label: "Working safely with uploaded files" },
          { time: "24:00", label: "Deep Research: steering, trusted domains, and source checks" },
        ],
        slides: [
          { title: "OpenAI Projects", points: ["Bundle instructions, permitted files, and Project-only memory", "Keep context for one initiative from leaking into unrelated chats"] },
          { title: "Deep Research", points: ["Builds structured, cited reports from dozens of sources in minutes", "Steer focus mid-run or restrict searches to trusted websites", "Export to Word, PDF, or Markdown for review"] },
          { title: "Verification habit", points: ["Open every linked citation", "Check publication dates and primary data", "Mark unverified claims before sharing"] },
        ],
        plan: [
          "Create one Project for a low-risk initiative with clear instructions",
          "Upload a public report and request a summary with page references",
          "Run a Deep Research query, check three cited links, and export the brief",
        ],
        exercise: "Produce a one-page briefing on a public industry topic using Deep Research, open every primary source, and label each claim as verified or unconfirmed.",
      },
      {
        title: "Custom GPTs, Scheduled Tasks, Operator & Codex Sites",
        duration: "35 min",
        objectives: [
          "Build a Custom GPT or Scheduled Task for recurring low-risk work",
          "Supervise OpenAI Operator and browser/app actions with approval gates",
          "Turn permitted notes into interactive dashboards or review pages via Codex Sites without coding",
        ],
        videoChapters: [
          { time: "0:00", label: "Custom GPTs and Scheduled Tasks" },
          { time: "11:00", label: "Operator and supervised multi-step actions" },
          { time: "23:00", label: "Creating shareable briefing pages with Codex Sites" },
        ],
        slides: [
          { title: "Custom GPTs & Scheduled Tasks", points: ["Custom GPTs standardize repeat instructions for you or your team", "Scheduled Tasks compile recurring public briefings automatically"] },
          { title: "Operator & connected tools", points: ["Takes multi-step actions across approved apps or a sandboxed browser", "Always pause for human approval before sending, submitting, or buying"] },
          { title: "Interactive briefs (Codex Sites)", points: ["Turn structured notes and permitted data into clean, interactive review pages", "Review every number before sharing a workspace link"] },
        ],
        plan: [
          "Watch the Custom GPT, Task, and Operator walkthrough",
          "Design one weekly briefing task and mark where human review sits",
          "Write a two-minute approval checklist for any agentic workflow",
        ],
        exercise: "Document one recurring weekly workflow as a Custom GPT or Scheduled Task specification with explicit human sign-off steps.",
      },
    ],
  },
  {
    slug: "anthropic-claude",
    provider: "Anthropic",
    name: "Claude for Work",
    short: "Claude",
    summary: "Use Anthropic's Claude for thoughtful writing, interactive Artifacts, Coordinator Projects, Claude Cowork, and safe MCP app connections.",
    audience: "Professionals using Claude at claude.ai, in the Claude desktop app, or on a Team or Enterprise workspace.",
    lessons: [
      {
        title: "Getting started safely with Claude",
        duration: "25 min",
        objectives: [
          "Set up Claude on the web or desktop app and choose the right plan",
          "Understand Anthropic's privacy settings, training toggles, and Team/Enterprise protections",
          "Know when to use fast answers vs. adaptive deeper reasoning",
        ],
        videoChapters: [
          { time: "0:00", label: "Welcome and where Claude shines" },
          { time: "7:00", label: "Personal, Team, and Enterprise accounts" },
          { time: "15:00", label: "Privacy controls and safe sharing walkthrough" },
        ],
        slides: [
          { title: "What Claude does well", points: ["Natural, clear writing without robotic phrasing", "Reading and comparing long, complex documents", "Building editable Artifacts (docs, slides, calculators)", "Multi-step desktop work with Claude Cowork"] },
          { title: "What it does not replace", points: ["Your professional judgment", "Fact and citation verification", "Human sign-off on sensitive communications"] },
          { title: "The Golden Rule", points: ["Never paste anything you wouldn't email to a stranger", "Verify company approval before connecting drives or email"] },
          { title: "Settings to check today", points: ["Privacy and model-training preferences", "Connected apps and MCP integrations", "Whether work belongs in a dedicated Project"] },
        ],
        plan: [
          "Watch the setup video (15 min)",
          "Open Settings → Privacy in Claude and verify your data preferences",
          "List which document and drafting tasks are permitted under company policy",
          "Test one harmless question to see how adaptive reasoning works",
        ],
        exercise: "Ask Claude to explain a complex concept from your field in plain English for a board member, then verify every factual point.",
      },
      {
        title: "Writing, tone, and interactive Artifacts",
        duration: "35 min",
        objectives: [
          "Apply Context + Task + Format to get clear, human-sounding drafts",
          "Match your own voice using redacted writing samples",
          "Build, revise, version, and share interactive Artifacts—or save them as standalone tools",
        ],
        videoChapters: [
          { time: "0:00", label: "Structuring requests and matching your voice" },
          { time: "12:00", label: "Creating documents, slides, and calculators in Artifacts" },
          { time: "24:00", label: "Versioning, sharing, and installing Artifacts as desktop tools" },
        ],
        slides: [
          { title: "Context + Task + Format", points: ["Who you are and who reads the result", "One focused job with clear limits", "Exact length, tone, and structure"] },
          { title: "Interactive Artifacts", points: ["Side-by-side documents, slide outlines, and interactive checklists", "Edit by asking in plain English without losing version history", "Share via link or pin an Artifact as a standalone desktop tool"] },
          { title: "Follow-ups that sharpen quality", points: ["\"Keep every fact, cut length by a third\"", "\"List any assumptions you made\"", "\"Highlight claims that need a source\""] },
        ],
        plan: [
          "Watch the Artifacts walkthrough",
          "Share a redacted writing sample and ask Claude to capture your tone rules",
          "Build an interactive meeting checklist or project budget table as an Artifact",
          "Revise one section directly and save the prompt pattern",
        ],
        exercise: "Create a project briefing or client checklist as a Claude Artifact, request two targeted edits, and check every figure by hand.",
      },
      {
        title: "Long documents and Claude Projects",
        duration: "40 min",
        objectives: [
          "Analyze and compare lengthy PDFs or reports with exact quotes",
          "Organize recurring work inside Claude Projects with shared Project Knowledge",
          "Coordinate multi-part deliverables across parallel threads cleanly",
        ],
        videoChapters: [
          { time: "0:00", label: "Comparing long reports with exact citations" },
          { time: "13:00", label: "Setting up Claude Projects and Project Knowledge" },
          { time: "26:00", label: "Coordinating multi-part research and drafting" },
        ],
        slides: [
          { title: "Long-document review", points: ["Upload only permitted or public files", "Ask for section headings, page numbers, and verbatim quotes", "Spot contradictions or missing clauses between two drafts"] },
          { title: "Claude Projects", points: ["Keep reusable tone guides and reference documents together", "Keep coordinator threads focused while breaking large tasks into clean pieces"] },
          { title: "Verification first", points: ["Check quoted passages in the original PDF", "Confirm numbers and dates before circulating summaries"] },
        ],
        plan: [
          "Create one Claude Project for an ongoing, low-risk topic",
          "Upload two public policy or industry documents and ask for a comparison table",
          "Verify three cited sections against the original files",
        ],
        exercise: "Compare two public documents inside a Claude Project and produce a verification table confirming every reported difference.",
      },
      {
        title: "Claude Cowork, MCP connectors, and supervised workflows",
        duration: "35 min",
        objectives: [
          "Understand Claude Cowork for folder-level and browser-assisted work",
          "Evaluate Model Context Protocol (MCP) app connectors safely before granting access",
          "Keep human approval checkpoints on computer-use and multi-step tasks",
        ],
        videoChapters: [
          { time: "0:00", label: "What Claude Cowork does with approved files and browser panels" },
          { time: "12:00", label: "Understanding MCP connectors in plain English" },
          { time: "23:00", label: "Designing a human-approved weekly workflow" },
        ],
        slides: [
          { title: "Claude Cowork", points: ["Works directly across approved folders and a side-panel browser", "Useful for organizing messy files, compiling summaries, or updating reports", "Runs multi-step tasks while you review outputs"] },
          { title: "MCP connectors (plain English)", points: ["A secure bridge letting Claude read approved tools like Drive or Slack", "Grant only read-only or minimum access your company permits"] },
          { title: "Human in the loop", points: ["Never let unattended browser or computer-use actions send emails or spend money", "Require a clear review step before anything leaves your desk"] },
        ],
        plan: [
          "Watch the Cowork and MCP connector demo",
          "Audit which apps are connected to your AI accounts today",
          "Write a repeatable Cowork or Research workflow with an explicit approval gate",
        ],
        exercise: "Design a weekly report workflow using Claude Research or Cowork and write a 5-point human verification checklist.",
      },
    ],
  },
  {
    slug: "perplexity-research",
    provider: "Perplexity",
    name: "Perplexity for Research",
    short: "Perplexity",
    summary: "Use Perplexity for citation-backed Deep Research, collaborative Spaces, the Comet AI browser, and Labs deliverables with primary-source auditing.",
    audience: "Professionals who need fast, sourced answers, competitive scans, and structured briefings without sifting through search links.",
    lessons: [
      {
        title: "Answer engines vs. chatbots: getting started safely",
        duration: "25 min",
        objectives: [
          "Understand how Perplexity differs from Google search and standard chatbots",
          "Compare Free, Pro, and Enterprise Pro plans at perplexity.ai",
          "Configure AI Data Retention, Incognito mode, and query privacy habits",
        ],
        videoChapters: [
          { time: "0:00", label: "Why an answer engine changes how you research" },
          { time: "8:00", label: "Free, Pro, and Enterprise Pro plans" },
          { time: "16:00", label: "AI Data Retention, Incognito mode, and the Golden Rule" },
        ],
        slides: [
          { title: "What Perplexity does well", points: ["Live web answers with numbered inline citations", "Fast multi-source vendor, market, and policy comparisons", "Collaborative Spaces and Deep Research reports", "In-flow assistance inside the Comet browser"] },
          { title: "What it does not replace", points: ["Reading primary documents yourself", "Professional, legal, or financial judgment", "Private internal records"] },
          { title: "Privacy & settings to check today", points: ["Turn off AI Data Retention when appropriate", "Use Incognito mode for sensitive-topic public searches", "Never type client names or confidential numbers into search prompts"] },
        ],
        plan: [
          "Watch the setup video (15 min)",
          "Open Settings in Perplexity and check your AI Data Retention toggle",
          "Ask one public question and open two numbered citations to inspect the sources",
          "Write down which research tasks are safe under your workplace policy",
        ],
        exercise: "Ask Perplexity about a recent public regulation or industry shift, then click two source links to confirm exact dates and wording.",
      },
      {
        title: "Asking sharper research questions",
        duration: "30 min",
        objectives: [
          "Write structured research prompts that surface authoritative sources",
          "Use Focus modes (Web, Academic, Finance/SEC) to narrow search quality",
          "Use follow-ups to verify dates, geography, and opposing views",
        ],
        videoChapters: [
          { time: "0:00", label: "Moving beyond two-word keyword searches" },
          { time: "10:00", label: "Using Focus modes for higher-trust sources" },
          { time: "20:00", label: "Follow-ups that test assumptions and recency" },
        ],
        slides: [
          { title: "Structured research prompts", points: ["State your decision and audience", "Specify timeframe, region, and preferred source types", "Ask for a comparison table or pros-and-cons matrix"] },
          { title: "Focus modes", points: ["Web for current news and official guidance", "Academic for peer-reviewed studies", "Finance / filings for public company reports"] },
          { title: "Evidence-testing follow-ups", points: ["\"Rely only on primary government, university, or official filings\"", "\"What changed in the last 12 months?\"", "\"What are the strongest counterarguments or caveats?\""] },
        ],
        plan: [
          "Watch the research prompting video",
          "Compare a short keyword query against a structured Context + Scope + Format query",
          "Test Academic or Finance focus on a public industry topic",
          "Save two verification follow-ups you can reuse anytime",
        ],
        exercise: "Research a vendor category or public rule with a set timeframe and ask Perplexity to separate official primary sources from blog commentary.",
      },
      {
        title: "Auditing citations, Spaces, and Labs deliverables",
        duration: "35 min",
        objectives: [
          "Audit numbered citations in 60 seconds to catch secondary or outdated claims",
          "Organize recurring research inside shared Spaces with files and custom instructions",
          "Turn verified findings into formatted tables, reports, and interactive views with Labs",
        ],
        videoChapters: [
          { time: "0:00", label: "How to audit a citation before trusting it" },
          { time: "12:00", label: "Organizing team knowledge in Perplexity Spaces" },
          { time: "24:00", label: "Creating formatted deliverables with Labs (Create files & apps)" },
        ],
        slides: [
          { title: "Citation hygiene", points: ["A footnote proves where a sentence came from, not that the source is reliable", "Favor primary agencies, filings, and original studies over recycled summaries", "Confirm statistics directly on the source page"] },
          { title: "Perplexity Spaces", points: ["Group threads, uploaded public PDFs, and custom formatting rules", "Collaborate with teammates only within approved privacy settings"] },
          { title: "Labs & artifact outputs", points: ["Turn research into clean tables, executive briefs, or interactive comparison views", "Review every figure before sharing"] },
        ],
        plan: [
          "Open three citations in a Perplexity answer and evaluate each source's authority",
          "Create one Space for an ongoing market or industry topic",
          "Use Labs / Create files to format a clean comparison table from verified threads",
        ],
        exercise: "Build a one-page briefing inside a Space and verify every single statistic against its original primary source link.",
      },
      {
        title: "Deep Research and the Comet AI browser",
        duration: "35 min",
        objectives: [
          "Run Perplexity Deep Research for comprehensive, multi-source reports",
          "Work side by side with the Comet AI browser to summarize and compare live web pages",
          "Build a repeatable, human-verified weekly briefing workflow",
        ],
        videoChapters: [
          { time: "0:00", label: "When to run Perplexity Deep Research" },
          { time: "12:00", label: "In-flow research with the Comet browser assistant" },
          { time: "24:00", label: "Human verification and governance checklist" },
        ],
        slides: [
          { title: "Perplexity Deep Research", points: ["Runs dozens of searches and reads scores of sources automatically", "Compiles a structured, cited briefing in minutes", "Best for market scans, vendor shortlists, and backgrounders"] },
          { title: "Comet browser", points: ["Assistant travels with you across tabs instead of forcing constant copy-paste", "Summarize long pages, compare vendor specs, and check details in place", "Keep browser-assistant actions read-only unless you explicitly approve"] },
          { title: "Weekly briefing habit", points: ["Run Deep Research on approved topics", "Audit top claims and dates", "Attach primary links when briefing colleagues"] },
        ],
        plan: [
          "Run one Deep Research report on a low-risk industry question",
          "Verify the top five claims and dates against their linked primary sources",
          "Write a short checklist for a recurring monthly or weekly scan",
        ],
        exercise: "Run a Deep Research comparison of three public options in your field, audit four key claims by hand, and produce a brief recommendation memo.",
      },
    ],
  },
  {
    slug: "microsoft-copilot",
    provider: "Microsoft",
    name: "Microsoft Copilot for Work",
    short: "Copilot",
    summary: "Put Microsoft 365 Copilot to work across Word, Excel, Outlook, Teams, Pages, @mention agents, Analyst, Researcher, and Copilot Studio.",
    audience: "Teams on Microsoft 365 with Copilot licenses.",
    lessons: [
      {
        title: "Copilot across Microsoft 365",
        duration: "25 min",
        objectives: [
          "Find Copilot Chat and embedded tools across Word, Excel, Outlook, PowerPoint, and Teams",
          "Understand Microsoft Graph permissions and sensitivity labels",
          "Know your organization's rules for work vs. web grounding",
        ],
        videoChapters: [
          { time: "0:00", label: "Tour of Copilot Chat and Microsoft 365 apps" },
          { time: "10:00", label: "Work data vs. web results" },
          { time: "18:00", label: "Microsoft Graph permissions and sensitivity labels" },
        ],
        slides: [
          { title: "Where Copilot lives", points: ["Copilot Chat as your central hub", "Side panels inside Word, Excel, PowerPoint", "Outlook and Teams meetings"] },
          { title: "What it can see", points: ["Only files and emails you already have permission to open", "Respects Microsoft Purview sensitivity labels"] },
          { title: "Ground rules", points: ["Never bypass sensitivity rules", "Ask IT which external connectors or web toggles are approved"] },
        ],
        plan: [
          "Watch the tour",
          "Open Copilot Chat and Copilot inside Word and Outlook",
          "Check your organization's AI policy and sensitivity label rules",
        ],
        exercise: "Ask Copilot Chat to list your recent files on a project and confirm permissions and accuracy on each one.",
      },
      {
        title: "Word, Outlook, and collaborative Copilot Pages",
        duration: "35 min",
        objectives: [
          "Draft documents grounded in your own SharePoint/OneDrive reference files",
          "Summarize long email threads and coach tone in Outlook",
          "Turn Copilot Chat drafts into live Copilot Pages for team editing",
        ],
        videoChapters: [
          { time: "0:00", label: "Drafting from reference files in Word" },
          { time: "12:00", label: "Outlook summaries and tone coaching" },
          { time: "23:00", label: "Collaborating in Copilot Pages" },
        ],
        slides: [
          { title: "Draft with references", points: ["Point Copilot directly to approved files", "Ask for a structured outline before full prose"] },
          { title: "Outlook & Copilot Pages", points: ["Summarize lengthy threads and draft replies", "Move strong answers into Copilot Pages so teammates can edit together"] },
          { title: "Before you send", points: ["Read every line", "Verify names, dates, commitments, and numbers"] },
        ],
        plan: [
          "Draft a memo in Word grounded in one reference document",
          "Summarize your longest email thread in Outlook",
          "Send a draft to Copilot Pages and refine two sections",
        ],
        exercise: "Write a status update in Word using one reference file, convert key next steps into a Copilot Page, and verify every figure.",
      },
      {
        title: "Excel Analyst, Teams recaps, and @mention agents",
        duration: "35 min",
        objectives: [
          "Call specialized @mention agents (Excel, Word, PowerPoint, Planner, Analyst) from Copilot Chat",
          "Analyze tables and test formulas in Excel with Analyst",
          "Audit Teams meeting recaps and action items with owners",
        ],
        videoChapters: [
          { time: "0:00", label: "Using @mention agents inside Copilot Chat" },
          { time: "12:00", label: "Excel tables, charts, and Analyst reasoning" },
          { time: "23:00", label: "Teams recaps, decisions, and action items" },
        ],
        slides: [
          { title: "@mention agents & Excel", points: ["Summon Word, Excel, PowerPoint, or Analyst directly in Copilot Chat", "Format data cleanly as a table before asking for trends"] },
          { title: "Check the math", points: ["Spot-check totals and subtotals by hand", "Read every formula before trusting a chart"] },
          { title: "Teams", points: ["Review recaps and action items immediately", "Confirm owners and deadlines with real attendees"] },
        ],
        plan: [
          "Analyze a sample spreadsheet using Excel or the Analyst agent",
          "Spot-check two calculations by hand",
          "Review a Teams meeting recap for missed nuances",
        ],
        exercise: "Generate a chart and three-sentence summary from sample sales data, verifying every total manually.",
      },
      {
        title: "Researcher, Cowork, and Copilot Studio governance",
        duration: "35 min",
        objectives: [
          "Use Microsoft's Researcher agent for multi-source internal + web briefings",
          "Understand Copilot Cowork and custom Copilot Studio agents in plain English",
          "Map human approval gates into team processes",
        ],
        videoChapters: [
          { time: "0:00", label: "Researcher agent walkthrough" },
          { time: "12:00", label: "How Cowork and Copilot Studio agents work" },
          { time: "23:00", label: "Governance and human approval points" },
        ],
        slides: [
          { title: "Researcher & Cowork", points: ["Researcher combines internal docs and web sources into a cited brief", "Cowork executes multi-step tasks across M365 apps under IT governance"] },
          { title: "Copilot Studio agents", points: ["Custom team assistants built with company-approved connectors", "Must operate within least-privilege permissions"] },
          { title: "Human in the loop", points: ["Verify sources before acting", "Require human approval before external emails or record updates"] },
        ],
        plan: [
          "Run one Researcher request on a permitted topic",
          "Verify three internal or web sources it cites",
          "Write a team approval checklist for any shared Copilot agent",
        ],
        exercise: "Map one multi-step team process and mark every point where a human reviewer must verify and approve.",
      },
    ],
  },
  {
    slug: "google-gemini",
    provider: "Google",
    name: "Google Gemini Essentials",
    short: "Gemini",
    summary: "Use Google Gemini across Gmail, Docs, Sheets, Meet, Canvas, Deep Research, Gems, and source-grounded Gemini Notebooks (NotebookLM).",
    audience: "Individuals and teams on Google Workspace or a Google account.",
    lessons: [
      {
        title: "Getting started with Gemini",
        duration: "25 min",
        objectives: [
          "Open Gemini at gemini.google.com and inside Workspace side panels",
          "Understand Google Workspace enterprise privacy vs. personal Google accounts",
          "Review Gemini Apps Activity and connected Workspace extensions",
        ],
        videoChapters: [
          { time: "0:00", label: "The Gemini app and Workspace side panels" },
          { time: "8:00", label: "Google Workspace vs. personal account privacy" },
          { time: "16:00", label: "Activity settings and connected Workspace apps" },
        ],
        slides: [
          { title: "Two ways in", points: ["Gemini web/mobile app for research and Canvas", "Side panel directly inside Gmail, Docs, Sheets, Slides, and Drive"] },
          { title: "Account matters", points: ["Workspace work accounts keep data under company governance", "Personal accounts have separate activity and training controls"] },
          { title: "Privacy checks", points: ["Review Gemini Apps Activity settings", "Check which Workspace extensions are enabled"] },
        ],
        plan: [
          "Watch the intro",
          "Open the Gemini side panel in Docs or Gmail",
          "Review your Gemini Apps Activity and connected app settings",
        ],
        exercise: "Ask Gemini to explain a public news topic and click the source links it provides to verify accuracy.",
      },
      {
        title: "Gmail, Docs, and Canvas editing",
        duration: "35 min",
        objectives: [
          "Draft replies and summarize long threads in Gmail",
          "Reference permitted Drive files directly inside Docs",
          "Refine longer drafts and interactive briefs side by side in Gemini Canvas",
        ],
        videoChapters: [
          { time: "0:00", label: "Help me write and thread summaries in Gmail" },
          { time: "12:00", label: "Grounding Docs in your Drive files" },
          { time: "23:00", label: "Editing and formatting inside Gemini Canvas" },
        ],
        slides: [
          { title: "Gmail & Docs", points: ["Summarize threads and draft polite replies", "Tag permitted Drive files so drafts stay grounded in real notes"] },
          { title: "Gemini Canvas", points: ["Side-by-side workspace for editing reports, outlines, and briefs", "Adjust tone, length, or reading level section by section"] },
          { title: "Review", points: ["Check names, dates, and commitments", "Nothing sends without your explicit review"] },
        ],
        plan: [
          "Draft three email replies in Gmail and edit each for your voice",
          "Create a Docs outline grounded in a permitted Drive file",
          "Open a draft in Canvas and refine two sections",
        ],
        exercise: "Turn raw meeting notes into a polished summary document in Docs or Canvas and verify every action item.",
      },
      {
        title: "Sheets, Meet, and Gemini Notebook (NotebookLM)",
        duration: "35 min",
        objectives: [
          "Organize tables, summaries, and formulas in Google Sheets",
          "Use Take notes for me in Google Meet responsibly",
          "Build source-grounded notebooks in NotebookLM (Gemini Notebook) with Audio Overviews and strict citations—and plug them straight into Gemini",
        ],
        videoChapters: [
          { time: "0:00", label: "Gemini in Sheets and Meet notes" },
          { time: "12:00", label: "Building a source-grounded NotebookLM collection" },
          { time: "24:00", label: "Audio Overviews and plugging notebooks into Gemini chats" },
        ],
        slides: [
          { title: "Sheets & Meet", points: ["Build trackers and test formulas by hand", "Use Take notes for me in Meet and notify attendees clearly"] },
          { title: "NotebookLM (Gemini Notebook)", points: ["Upload only your vetted PDFs, Docs, and links", "Get answers strictly grounded in those sources with clickable citations", "Generate Audio Overviews or mind maps to prep fast for meetings"] },
          { title: "Notebooks inside Gemini", points: ["Attach an entire Notebook directly in a Gemini chat", "Draft reports using only your curated source collection"] },
        ],
        plan: [
          "Build a simple tracker in Sheets and verify two formulas manually",
          "Create a NotebookLM notebook with two public PDFs or guides",
          "Ask a question in the notebook, check the inline citation, and try an Audio Overview",
        ],
        exercise: "Create a small NotebookLM collection from public industry reports, attach it inside Gemini to draft a 5-bullet brief, and verify every citation.",
      },
      {
        title: "Deep Research, Gems, and Workspace Studio workflows",
        duration: "35 min",
        objectives: [
          "Run Gemini Deep Research and export directly into Docs or Canvas",
          "Build reusable Gems (custom AI specialists) for recurring tasks",
          "Automate simple Workspace routines safely with human sign-off",
        ],
        videoChapters: [
          { time: "0:00", label: "Deep Research reports into Docs and Canvas" },
          { time: "12:00", label: "Building and testing reusable Gems" },
          { time: "24:00", label: "Supervised Workspace Studio flows" },
        ],
        slides: [
          { title: "Deep Research", points: ["Autonomously searches multiple sources and builds a structured report", "Export to Docs or Canvas, then open every cited source"] },
          { title: "Gems", points: ["Save reusable instructions and reference rules for repeat tasks", "Keep each Gem focused on one clear job"] },
          { title: "Agents & Workspace Studio", points: ["Use automated multi-step flows for gathering or drafting", "Keep a human approval step before sending or publishing"] },
        ],
        plan: [
          "Run one Deep Research report and verify three primary sources",
          "Build one Gem for a weekly status or briefing format",
          "Mark the human review checkpoint in your workflow",
        ],
        exercise: "Create a Gem that formats your weekly update from rough bullet notes, test it twice, and document your review checklist.",
      },
    ],
  },
  {
    slug: "apple-intelligence",
    provider: "Apple",
    name: "Apple Intelligence Essentials",
    short: "Apple Intelligence",
    summary: "Use Apple Intelligence across Mac, iPhone, and iPad—system-wide Writing Tools, Mail summaries, Visual Intelligence, Private Cloud Compute, and optional ChatGPT handoffs.",
    audience: "Professionals using Apple devices (iPhone, iPad, or Mac) across Mail, Notes, Pages, Messages, and Safari.",
    lessons: [
      {
        title: "Getting started safely on Mac, iPhone, and iPad",
        duration: "25 min",
        objectives: [
          "Enable Apple Intelligence on supported Mac, iPhone, and iPad devices",
          "Understand how on-device processing and Private Cloud Compute (PCC) protect data",
          "Review Apple Intelligence & Siri privacy settings and ChatGPT extension permissions",
        ],
        videoChapters: [
          { time: "0:00", label: "Why built-in device AI feels different from a browser chatbot" },
          { time: "8:00", label: "On-device processing vs. Private Cloud Compute" },
          { time: "16:00", label: "Reviewing Apple Intelligence, Siri, and ChatGPT handoff settings" },
        ],
        slides: [
          { title: "What Apple Intelligence does well", points: ["System-wide Writing Tools in Mail, Notes, and Pages", "Priority Inbox and notification summaries", "Audio note transcription and summaries in Notes", "Private on-device help without opening another browser tab"] },
          { title: "How Apple handles privacy", points: ["Simple tasks stay directly on your device", "Larger requests use Apple's Private Cloud Compute without storing your data", "External ChatGPT requests ask for your explicit permission first"] },
          { title: "Settings to check today", points: ["System Settings → Apple Intelligence & Siri", "Check whether the ChatGPT extension is on, off, or set to ask every time", "Verify workplace IT rules for work-managed devices"] },
        ],
        plan: [
          "Watch the setup video (15 min)",
          "Open Settings → Apple Intelligence & Siri on your Mac or iPhone",
          "Check the ChatGPT extension setting and confirm it asks before sending anything",
          "Try one harmless Writing Tools summary on a public webpage in Safari",
        ],
        exercise: "Open a public article in Safari Reader, use Summarize, and compare Apple Intelligence's key points against the full text.",
      },
      {
        title: "Writing Tools in Mail, Notes, and Pages",
        duration: "30 min",
        objectives: [
          "Proofread, rewrite, and change tone (Friendly, Professional, Concise) inside any Apple app",
          "Turn messy bullet points into tables or structured summaries directly in Notes or Pages",
          "Keep your own voice and catch subtle changes before clicking Send",
        ],
        videoChapters: [
          { time: "0:00", label: "Highlighting text to summon Writing Tools" },
          { time: "10:00", label: "Proofread vs. Rewrite vs. Describe Your Change" },
          { time: "20:00", label: "Reviewing edits before sending email" },
        ],
        slides: [
          { title: "Writing Tools everywhere", points: ["Works right inside Mail, Notes, Pages, and supported third-party apps", "No copy-pasting sensitive drafts into random websites"] },
          { title: "Picking the right action", points: ["Proofread for grammar without changing your voice", "Concise or Professional when tightening long replies", "Summary, Key Points, List, or Table for dense notes"] },
          { title: "Before you send", points: ["Check names, dates, and numbers—rewrites can soften critical caveats", "Reject any edit that changes your intended meaning"] },
        ],
        plan: [
          "Watch the Writing Tools walkthrough",
          "Use Proofread on a draft note and review each suggested fix",
          "Convert a messy meeting note into Key Points and a clean Table",
        ],
        exercise: "Write a 200-word draft email in Mail or Notes, run Concise and Professional rewrites side by side, and verify every factual detail.",
      },
      {
        title: "Priority Mail, Notes audio, and Visual Intelligence",
        duration: "35 min",
        objectives: [
          "Tame busy inboxes with Priority Messages and multi-message thread summaries in Apple Mail",
          "Record, transcribe, and summarize meetings or voice memos in Apple Notes",
          "Use Visual Intelligence and Clean Up responsibly on screenshots, whiteboards, and documents",
        ],
        videoChapters: [
          { time: "0:00", label: "Priority Mail and notification summaries" },
          { time: "12:00", label: "Recording and summarizing audio inside Apple Notes" },
          { time: "23:00", label: "Visual Intelligence and Clean Up in Photos" },
        ],
        slides: [
          { title: "Inbox & notifications", points: ["Priority Messages surfaces time-sensitive emails at the top", "Summarize long Mail threads in one tap—then read the latest message yourself"] },
          { title: "Audio in Apple Notes", points: ["Record approved meetings or voice thoughts and get an instant transcript + summary", "Always tell participants before recording"] },
          { title: "Visual Intelligence", points: ["Point your camera at a printed flyer, whiteboard, or sign to extract dates or summaries", "Review extracted text and numbers before saving to Calendar"] },
        ],
        plan: [
          "Test Mail thread summaries on a harmless multi-reply thread",
          "Record a 60-second voice memo in Notes and inspect the transcript and summary",
          "Try Visual Intelligence on a public event poster or printed handout",
        ],
        exercise: "Record a short practice voice briefing in Apple Notes, generate a summary, and correct any misheard names or figures.",
      },
      {
        title: "Context-aware Siri, Shortcuts, and ChatGPT handoffs",
        duration: "30 min",
        objectives: [
          "Use Siri's on-screen and personal context across Mail, Calendar, and Messages",
          "Combine Apple Shortcuts with Writing Tools for repeatable daily routines",
          "Decide when to stay on-device/PCC vs. approving an optional ChatGPT handoff",
        ],
        videoChapters: [
          { time: "0:00", label: "On-screen awareness and Type to Siri" },
          { time: "11:00", label: "Simple Apple Shortcuts paired with Writing Tools" },
          { time: "21:00", label: "Managing ChatGPT handoffs and workplace boundaries" },
        ],
        slides: [
          { title: "Siri & personal context", points: ["Type or speak naturally—even when you correct yourself mid-sentence", "Ask Siri to find a file, message, or calendar detail without hunting across apps"] },
          { title: "Knowing the boundary", points: ["Stay on-device or in Private Cloud Compute for routine personal/work writing", "Approve ChatGPT handoffs only for non-confidential tasks or approved accounts"] },
          { title: "Repeatable routines", points: ["Build a one-tap Shortcut that summarizes your day's notes for review", "Keep human approval before sending any message"] },
        ],
        plan: [
          "Practice Type to Siri on Mac or iPhone for a calendar or note lookup",
          "Check your Siri & ChatGPT handoff prompt behavior",
          "Document one morning or post-meeting routine using Notes + Writing Tools",
        ],
        exercise: "Write a 3-step Apple routine (capture note → summarize with Writing Tools → human review) and test it on a sample task.",
      },
    ],
  },
];

export const getCourse = (slug?: string) => trainingCourses.find((c) => c.slug === slug);
