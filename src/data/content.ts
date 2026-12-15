export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

export const PLATFORM_MENU: NavDropdownItem[] = [
  {
    label: "Overview",
    description: "One workspace connecting strategy to channel execution.",
    href: "/#walkthrough",
  },
  {
    label: "Jarvis",
    description: "The central AI assistant orchestrating plans from shared context.",
    href: "/#jarvis",
  },
  {
    label: "Content",
    description: "Turn audience insights into briefs, drafts and calendar plans.",
    href: "/#agent-content",
  },
  {
    label: "Performance Marketing",
    description: "Connect campaign insights with creative iteration and review.",
    href: "/#agent-performance",
  },
  {
    label: "SEO & GEO",
    description: "Organize search opportunities and AI-answer discoverability.",
    href: "/#agent-seo",
  },
  {
    label: "Landing Page Optimization",
    description: "Translate conversion hypotheses into structured page tests.",
    href: "/#agent-lpo",
  },
  {
    label: "Experimental Board",
    description: "Prioritize hypotheses, track experiments and capture learnings.",
    href: "/#experimental-board",
  },
  {
    label: "Schedule",
    description: "Coordinate drafts, reviews and launch windows across channels.",
    href: "/#schedule",
  },
];

export const RESOURCES_MENU: NavDropdownItem[] = [
  {
    label: "Product walkthrough",
    description: "Explore how Memory, Jarvis and specialized agents work together.",
    href: "/#walkthrough",
  },
  {
    label: "Growth playbooks",
    description: "Structured operating guides currently in preparation.",
    href: "/resources",
  },
  {
    label: "FAQs",
    description: "Scope, human review controls and how to request early access.",
    href: "/#faq",
  },
];

export const AUDIENCE_STRIP_ITEMS = [
  {
    id: "saas",
    label: "SaaS companies",
    note: "Pipeline & self-serve growth",
  },
  {
    id: "agencies",
    label: "Agencies",
    note: "Multi-client delivery & review",
  },
  {
    id: "coaching",
    label: "Coaching businesses",
    note: "Content, offers & launch cadence",
  },
  {
    id: "smes",
    label: "SMEs",
    note: "Focused execution without stack sprawl",
  },
] as const;

export interface WalkthroughStep {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  formation: "cluster" | "grid" | "flow" | "wave";
  statusTag: string;
  jarvisSummary: string;
}

export const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    id: "understand",
    number: "01",
    label: "Understand",
    title: "Shared context in Memory",
    description:
      "Memory holds your audience segments, core offer, brand voice and quarterly priorities so every workspace workflow starts from the same brief.",
    formation: "cluster",
    statusTag: "MEMORY LOADED",
    jarvisSummary:
      "Context synced: B2B SaaS growth team targeting operations leads. Primary focus: increase qualified demo requests while maintaining brand tone.",
  },
  {
    id: "plan",
    number: "02",
    label: "Plan",
    title: "Prioritized roadmap & tasks",
    description:
      "Jarvis translates your growth objective into a structured plan—linking hypotheses on the Experimental Board with concrete channel tasks.",
    formation: "grid",
    statusTag: "ROADMAP DRAFTED",
    jarvisSummary:
      "Proposed 4-week sprint: 2 high-intent landing page hypotheses, 1 comparison guide cluster, and 3 paid search creative variants queued for review.",
  },
  {
    id: "execute",
    number: "03",
    label: "Execute",
    title: "Specialized agents in draft & review",
    description:
      "Channel agents prepare structured briefs, ad variants, search outlines and page concepts in clear draft and review states—keeping your team in control.",
    formation: "flow",
    statusTag: "AWAITING APPROVAL",
    jarvisSummary:
      "4 deliverables staged for review across Content, Performance Marketing, SEO and LPO. Nothing is scheduled or shipped without human sign-off.",
  },
  {
    id: "learn",
    number: "04",
    label: "Learn",
    title: "Outcomes feed the next cycle",
    description:
      "Illustrative performance signals and experiment notes roll back into Memory so the next round of hypotheses builds on what actually moved the needle.",
    formation: "wave",
    statusTag: "LEARNING CAPTURED",
    jarvisSummary:
      "Demo-page clarity hypothesis logged as a learning note. Recommended next step: carry the proof-first framing into mid-funnel search pages.",
  },
];

export interface ExampleMetric {
  id: string;
  label: string;
  value: string;
  context: string;
  channel: string;
  accentColor: string;
  surfaceColor: string;
  textColor: string;
  sparkline: number[];
  workflowLink: string;
}

export const EXAMPLE_METRICS: ExampleMetric[] = [
  {
    id: "leads",
    label: "Qualified leads",
    value: "148 / mo",
    context: "Example metric · Illustrative data",
    channel: "Content + LPO",
    accentColor: "#A99AF4",
    surfaceColor: "#F4F2FE",
    textColor: "#473699",
    sparkline: [22, 26, 25, 31, 35, 39, 44, 48, 53],
    workflowLink: "Tracked against editorial briefs and demo-page hypotheses.",
  },
  {
    id: "cac",
    label: "Acquisition cost",
    value: "$184",
    context: "Example metric · Illustrative data",
    channel: "Performance Marketing",
    accentColor: "#85B6F9",
    surfaceColor: "#EEF5FF",
    textColor: "#1C4C8C",
    sparkline: [62, 58, 60, 52, 49, 45, 42, 39, 36],
    workflowLink: "Reviewed alongside creative refreshes and message-match checks.",
  },
  {
    id: "visibility",
    label: "Search visibility",
    value: "64% share",
    context: "Example metric · Illustrative data",
    channel: "SEO & GEO",
    accentColor: "#83CEAC",
    surfaceColor: "#EDF9F3",
    textColor: "#185E41",
    sparkline: [18, 21, 24, 29, 33, 38, 43, 49, 54],
    workflowLink: "Mapped across target keyword clusters and AI-citation coverage.",
  },
  {
    id: "conversion",
    label: "Conversion rate",
    value: "4.2%",
    context: "Example metric · Illustrative data",
    channel: "Landing Pages",
    accentColor: "#F2BC79",
    surfaceColor: "#FEF6EB",
    textColor: "#854B0A",
    sparkline: [24, 25, 27, 26, 32, 34, 38, 40, 44],
    workflowLink: "Connected directly to Experimental Board test notes and variants.",
  },
];

export type AgentId = "content" | "performance" | "seo" | "geo" | "lpo";

export interface AgentConfig {
  id: AgentId;
  anchorId: string;
  number: string;
  name: string;
  headline: string;
  copy: string;
  detail: string;
  accent: string;
  surface: string;
  text: string;
  backdropVariant: "mist" | "sand" | "stone" | "dusk" | "earth";
  steps: string[];
}

export const SPECIALIZED_AGENTS: AgentConfig[] = [
  {
    id: "content",
    anchorId: "agent-content",
    number: "01",
    name: "Content",
    headline: "Turn audience insights into content that supports your growth goals.",
    copy: "Start from Memory—not a blank prompt. Structure editorial briefs, explore topic angles, draft on-brand copy and stage pieces for team review before placing them on the calendar.",
    detail: "Brief → Ideas → Draft → Review → Calendar",
    accent: "#A99AF4",
    surface: "#F4F2FE",
    text: "#473699",
    backdropVariant: "mist",
    steps: ["Brief", "Ideas", "Draft", "Review", "Calendar"],
  },
  {
    id: "performance",
    anchorId: "agent-performance",
    number: "02",
    name: "Performance Marketing",
    headline: "Connect campaign insights with the next creative and optimization decisions.",
    copy: "Spot fatiguing creatives in structured campaign tables, draft targeted hook and angle variants grounded in your positioning, and route proposed updates through a clean review step.",
    detail: "Campaign table → Highlight fatigue → Proposed variant → Review",
    accent: "#85B6F9",
    surface: "#EEF5FF",
    text: "#1C4C8C",
    backdropVariant: "stone",
    steps: ["Campaign table", "Flag creative", "Proposed variant", "Review"],
  },
  {
    id: "seo",
    anchorId: "agent-seo",
    number: "03",
    name: "SEO",
    headline: "Discover search opportunities and organize the work required to improve visibility.",
    copy: "Group buyer-intent queries into clusters, surface page gaps against existing site structure, generate structured content briefs and convert approved priorities into tracked workspace tasks.",
    detail: "Keyword clusters → Page opportunity → Content brief → Task",
    accent: "#83CEAC",
    surface: "#EDF9F3",
    text: "#185E41",
    backdropVariant: "sand",
    steps: ["Keyword clusters", "Page opportunity", "Content brief", "Task"],
  },
  {
    id: "geo",
    anchorId: "agent-geo",
    number: "04",
    name: "GEO",
    headline: "Understand how your brand appears in AI-generated answers and identify opportunities to improve discoverability.",
    copy: "Inspect representative buyer prompts, see which sources are being cited, map visibility gaps across comparison and documentation pages, and queue concrete editorial actions.",
    detail: "Example prompt → Cited sources → Visibility gaps → Suggested action",
    accent: "#ECA5C4",
    surface: "#FDF1F6",
    text: "#892C54",
    backdropVariant: "dusk",
    steps: ["Example prompt", "Cited sources", "Visibility gaps", "Suggested action"],
  },
  {
    id: "lpo",
    anchorId: "agent-lpo",
    number: "05",
    name: "Landing Page Optimization",
    headline: "Turn conversion hypotheses into landing page improvements and experiments.",
    copy: "Compare control and proposed page concepts side by side, document clear hypotheses, organize experiment specs on the board and review example analysis before deciding what to keep.",
    detail: "A/B previews → Hypothesis → Experiment plan → Example analysis",
    accent: "#F2BC79",
    surface: "#FEF6EB",
    text: "#854B0A",
    backdropVariant: "earth",
    steps: ["A/B previews", "Hypothesis", "Experiment plan", "Example analysis"],
  },
];

export interface JarvisRecommendedTask {
  id: string;
  channel: string;
  title: string;
  rationale: string;
  accent: string;
  surface: string;
  text: string;
}

export const JARVIS_DEMO_DATA = {
  prompt: "How can we generate more qualified demos this month?",
  contextChips: [
    "ICP: B2B Ops & Growth Leaders",
    "Primary Offer: Guided Workspace Demo",
    "Active Focus: High-intent search & landing clarity",
  ],
  opportunities: [
    "High-intent comparison visitors drop off before seeing a clear workflow preview.",
    "Three mid-funnel search clusters lack dedicated proof-oriented landing briefs.",
    "Paid search headline angles are decoupled from the demo-page value proposition.",
  ],
  recommendedTasks: [
    {
      id: "j-task-1",
      channel: "Content",
      title: "Draft buyer comparison guide for operations teams",
      rationale: "Addresses recurring evaluation questions stored in Memory.",
      accent: "#A99AF4",
      surface: "#F4F2FE",
      text: "#473699",
    },
    {
      id: "j-task-2",
      channel: "SEO & GEO",
      title: "Structure FAQ & citation-ready product spec page",
      rationale: "Closes visibility gap on category evaluation prompts.",
      accent: "#83CEAC",
      surface: "#EDF9F3",
      text: "#185E41",
    },
    {
      id: "j-task-3",
      channel: "Landing Page",
      title: "Propose hero proof & shorter demo form hypothesis",
      rationale: "Moves workspace preview above the fold for paid & organic traffic.",
      accent: "#F2BC79",
      surface: "#FEF6EB",
      text: "#854B0A",
    },
    {
      id: "j-task-4",
      channel: "Performance",
      title: "Prepare 2 aligned ad copy variants for review",
      rationale: "Mirrors updated landing headline for message consistency.",
      accent: "#85B6F9",
      surface: "#EEF5FF",
      text: "#1C4C8C",
    },
  ] as JarvisRecommendedTask[],
};

export interface ExperimentItem {
  id: string;
  code: string;
  title: string;
  channel: string;
  stage: "Planned" | "In progress" | "Review" | "Learned";
  impact: "High" | "Medium";
  effort: "Low" | "Medium";
  startCol: number;
  spanCols: number;
  accent: string;
  surface: string;
  text: string;
  hypothesis: string;
  linkedTasks: string[];
  learningNote: string;
}

export const EXPERIMENT_ITEMS: ExperimentItem[] = [
  {
    id: "exp-1",
    code: "EXP-14",
    title: "Above-the-fold interactive product stage on /demo",
    channel: "Landing Page",
    stage: "Learned",
    impact: "High",
    effort: "Medium",
    startCol: 0,
    spanCols: 4,
    accent: "#F2BC79",
    surface: "#FEF6EB",
    text: "#854B0A",
    hypothesis:
      "Showing an interactive workspace preview next to the demo form clarifies product scope earlier in the visit.",
    linkedTasks: ["Draft variant layout spec", "Review copy alignment with Memory"],
    learningNote:
      "Illustrative learning note: Visitors spent longer exploring the walkthrough before starting the form; carry clarity framing into pricing.",
  },
  {
    id: "exp-2",
    code: "EXP-15",
    title: "Structured citation blocks for AI evaluation prompts",
    channel: "GEO",
    stage: "Review",
    impact: "High",
    effort: "Low",
    startCol: 2,
    spanCols: 4,
    accent: "#ECA5C4",
    surface: "#FDF1F6",
    text: "#892C54",
    hypothesis:
      "Adding concise definition tables and explicit product scope answers improves clarity for AI answer engines.",
    linkedTasks: ["Audit 12 category prompts", "Approve structured FAQ additions"],
    learningNote:
      "Illustrative status: Draft structure staged in Review awaiting marketing lead approval.",
  },
  {
    id: "exp-3",
    code: "EXP-16",
    title: "Outcome-led headline alignment for paid search ad group",
    channel: "Performance",
    stage: "In progress",
    impact: "Medium",
    effort: "Low",
    startCol: 4,
    spanCols: 4,
    accent: "#85B6F9",
    surface: "#EEF5FF",
    text: "#1C4C8C",
    hypothesis:
      "Aligning ad group hooks with the exact landing page subheadline reduces early bounce on high-intent queries.",
    linkedTasks: ["Flag fatigued ad set", "Stage 2 compliant variants for review"],
    learningNote:
      "Illustrative status: Active evaluation window in workspace; review checkpoint scheduled Friday.",
  },
  {
    id: "exp-4",
    code: "EXP-17",
    title: "Mid-funnel workflow hub for agency growth operations",
    channel: "SEO",
    stage: "Planned",
    impact: "High",
    effort: "Medium",
    startCol: 6,
    spanCols: 4,
    accent: "#83CEAC",
    surface: "#EDF9F3",
    text: "#185E41",
    hypothesis:
      "Consolidating scattered blog posts into one structured workflow hub improves topical clarity and internal navigation.",
    linkedTasks: ["Approve keyword cluster map", "Generate editorial brief in Content"],
    learningNote:
      "Illustrative status: Prioritized by impact/effort score; linked brief queued for next week.",
  },
];

export interface ScheduleTask {
  id: string;
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri";
  time: string;
  title: string;
  channel: string;
  state: "Draft" | "Review" | "Planned";
  accent: string;
  surface: string;
  text: string;
}

export const SCHEDULE_TASKS: ScheduleTask[] = [
  {
    id: "sch-1",
    day: "Mon",
    time: "10:00",
    title: "Review Q2 positioning brief",
    channel: "Content",
    state: "Review",
    accent: "#A99AF4",
    surface: "#F4F2FE",
    text: "#473699",
  },
  {
    id: "sch-2",
    day: "Tue",
    time: "11:30",
    title: "Inspect ad creative fatigue notes",
    channel: "Performance",
    state: "Draft",
    accent: "#85B6F9",
    surface: "#EEF5FF",
    text: "#1C4C8C",
  },
  {
    id: "sch-3",
    day: "Wed",
    time: "14:00",
    title: "Approve SEO cluster brief",
    channel: "SEO",
    state: "Review",
    accent: "#83CEAC",
    surface: "#EDF9F3",
    text: "#185E41",
  },
  {
    id: "sch-4",
    day: "Thu",
    time: "09:30",
    title: "GEO citation gap check-in",
    channel: "GEO",
    state: "Planned",
    accent: "#ECA5C4",
    surface: "#FDF1F6",
    text: "#892C54",
  },
  {
    id: "sch-5",
    day: "Fri",
    time: "15:00",
    title: "Review EXP-16 hypothesis notes",
    channel: "Landing Page",
    state: "Review",
    accent: "#F2BC79",
    surface: "#FEF6EB",
    text: "#854B0A",
  },
];

export const GROWTH_LOOP_STEPS = [
  {
    step: "01",
    title: "Context",
    description:
      "Capture your audience, positioning, offers and goals once in Memory so every workflow stays grounded.",
    fragmentLabel: "Memory · Brand & ICP",
    fragmentDetail: "Tone: Clear, editorial · Goal: Qualified demos",
    accent: "#BFC9D8",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "Work with Jarvis to turn priorities into sequenced hypotheses, channel briefs and scheduled checkpoints.",
    fragmentLabel: "Jarvis · Sprint Plan",
    fragmentDetail: "4 cross-channel priorities prioritized by impact",
    accent: "#A99AF4",
  },
  {
    step: "03",
    title: "Execute",
    description:
      "Coordinate specialized agents across content, ads, SEO, GEO and landing pages—with human review before action.",
    fragmentLabel: "Agents · Staged Drafts",
    fragmentDetail: "3 items ready for review · 0 unapproved changes",
    accent: "#85B6F9",
  },
  {
    step: "04",
    title: "Learn",
    description:
      "Log experiment notes and performance signals back into the workspace so each cycle starts smarter than the last.",
    fragmentLabel: "Board · Learning Log",
    fragmentDetail: "Outcome recorded → informs next roadmap cycle",
    accent: "#83CEAC",
  },
];

export const WORKFLOW_COMPARISON = {
  disconnected: [
    "Strategy sits in slide decks disconnected from weekly execution",
    "Brand context is re-explained in every single AI chat prompt",
    "Content, ads, SEO and landing page edits live in separate tools",
    "Manual handoffs between spreadsheets, docs and review threads",
    "Learnings from finished tests rarely inform the next campaign",
  ],
  colift: [
    "Shared Memory keeps audience, offer and brand voice in one place",
    "Jarvis connects high-level growth goals to structured channel tasks",
    "Content, paid media, SEO, GEO and LPO coordinate in one workspace",
    "Built-in draft and human review states before anything moves forward",
    "Experimental Board learnings feed directly into the next planning cycle",
  ],
};

export interface AudienceTabItem {
  id: "saas" | "agencies" | "coaching" | "smes";
  label: string;
  headline: string;
  description: string;
  highlights: string[];
  workspaceTitle: string;
  activeChannels: { name: string; task: string; status: string; accent: string; surface: string; text: string }[];
  memorySnippet: string;
}

export const AUDIENCE_TABS: AudienceTabItem[] = [
  {
    id: "saas",
    label: "SaaS",
    headline: "Coordinate acquisition content, paid campaigns, search and demo-page experiments.",
    description:
      "Align product marketing, demand gen and web experimentation around pipeline quality instead of isolated channel checklists.",
    highlights: [
      "Keep ICP, category narrative and product positioning synced in Memory",
      "Connect mid-funnel SEO/GEO briefs with high-intent landing page tests",
      "Review paid creative iterations alongside landing page message match",
    ],
    workspaceTitle: "SaaS Growth Workspace · Q2 Pipeline Sprint",
    memorySnippet: "ICP: VP Ops & RevOps · Core CTA: Interactive product demo",
    activeChannels: [
      {
        name: "Content",
        task: "Comparison narrative for mid-market operations buyers",
        status: "In review",
        accent: "#A99AF4",
        surface: "#F4F2FE",
        text: "#473699",
      },
      {
        name: "SEO & GEO",
        task: "Structured workflow specification for AI citation coverage",
        status: "Draft ready",
        accent: "#83CEAC",
        surface: "#EDF9F3",
        text: "#185E41",
      },
      {
        name: "Landing Page",
        task: "EXP-18: Interactive walkthrough above demo request form",
        status: "Planned",
        accent: "#F2BC79",
        surface: "#FEF6EB",
        text: "#854B0A",
      },
    ],
  },
  {
    id: "agencies",
    label: "Agencies",
    headline: "Organize client growth priorities, deliverables and review cycles.",
    description:
      "Give strategists and account leads one structured system to keep each client's context clean, stage deliverables clearly and run repeatable weekly reviews.",
    highlights: [
      "Isolate brand voice, offers and notes per client workspace",
      "Stage content, ad variants and page hypotheses in clear approval states",
      "Track experiment learnings across sprints without scattered spreadsheets",
    ],
    workspaceTitle: "Agency Client Workspace · Retainer Cadence",
    memorySnippet: "Client: Northline Industrial · Brand rules & approval list loaded",
    activeChannels: [
      {
        name: "Performance",
        task: "Monthly creative refresh proposals for Client Paid Search",
        status: "Client review",
        accent: "#85B6F9",
        surface: "#EEF5FF",
        text: "#1C4C8C",
      },
      {
        name: "Content",
        task: "4 LinkedIn & newsletter drafts aligned to product launch",
        status: "Draft ready",
        accent: "#A99AF4",
        surface: "#F4F2FE",
        text: "#473699",
      },
      {
        name: "Experimental Board",
        task: "Q2 CRO roadmap ranked by impact vs. implementation effort",
        status: "Approved",
        accent: "#F2BC79",
        surface: "#FEF6EB",
        text: "#854B0A",
      },
    ],
  },
  {
    id: "coaching",
    label: "Coaching businesses",
    headline: "Connect educational content, offer pages and campaign planning.",
    description:
      "Turn your signature methodology into consistent authority content, clear enrollment pages and calm launch schedules—all anchored in your voice.",
    highlights: [
      "Store client objections, frameworks and tone inside Memory",
      "Map educational articles and posts directly to your core offer pages",
      "Coordinate launch tasks and creative drafts on one weekly schedule",
    ],
    workspaceTitle: "Coaching Growth Workspace · Cohort Launch",
    memorySnippet: "Offer: 12-Week Executive Leadership Cohort · Voice: Direct, grounded",
    activeChannels: [
      {
        name: "Content",
        task: "5-part educational series addressing executive transition hurdles",
        status: "Scheduled",
        accent: "#A99AF4",
        surface: "#F4F2FE",
        text: "#473699",
      },
      {
        name: "Landing Page",
        task: "Clarify curriculum breakdown & FAQ section on cohort page",
        status: "In review",
        accent: "#F2BC79",
        surface: "#FEF6EB",
        text: "#854B0A",
      },
      {
        name: "Performance",
        task: "Test workshop registration angle for retargeting audience",
        status: "Draft ready",
        accent: "#85B6F9",
        surface: "#EEF5FF",
        text: "#1C4C8C",
      },
    ],
  },
  {
    id: "smes",
    label: "SMEs",
    headline: "Organize growth work without managing a fragmented stack.",
    description:
      "Give lean teams a single operating rhythm for search visibility, website improvements and campaign planning—without juggling six disconnected subscriptions.",
    highlights: [
      "Focus limited weekly hours on the highest-leverage growth tasks",
      "See upcoming content, search and website priorities on one calendar",
      "Keep human oversight on every draft, brief and page update",
    ],
    workspaceTitle: "SME Growth Workspace · Monthly Rhythm",
    memorySnippet: "Focus: Local & regional B2B services · 6 hrs/week growth budget",
    activeChannels: [
      {
        name: "SEO",
        task: "Update top 3 service pages with clearer buyer FAQs",
        status: "In progress",
        accent: "#83CEAC",
        surface: "#EDF9F3",
        text: "#185E41",
      },
      {
        name: "GEO",
        task: "Verify business profile & service descriptions for AI summaries",
        status: "Planned",
        accent: "#ECA5C4",
        surface: "#FDF1F6",
        text: "#892C54",
      },
      {
        name: "Schedule",
        task: "Weekly 30-minute review block for approved briefs & tests",
        status: "Recurring",
        accent: "#BFC9D8",
        surface: "#F2F4F8",
        text: "#3A495E",
      },
    ],
  },
];

export const INTEGRATION_CATEGORIES = [
  {
    category: "Analytics",
    status: "Planned connectors",
    description: "Bring traffic, conversion funnel and cohort signals into workspace reviews.",
    accent: "#BFC9D8",
  },
  {
    category: "Advertising",
    status: "Planned connectors",
    description: "Inspect paid campaign performance and organize creative testing workflows.",
    accent: "#85B6F9",
  },
  {
    category: "Search",
    status: "Planned connectors",
    description: "Surface query visibility, indexing signals and AI-answer citation checks.",
    accent: "#83CEAC",
  },
  {
    category: "Content",
    status: "Planned connectors",
    description: "Sync approved editorial briefs and drafts with your CMS and publishing calendar.",
    accent: "#A99AF4",
  },
  {
    category: "Website",
    status: "Planned connectors",
    description: "Coordinate landing page hypotheses, previews and structured experiment plans.",
    accent: "#F2BC79",
  },
];

export const CONTROL_PRINCIPLES = [
  {
    title: "Human review first",
    description:
      "Suggested briefs, creative variants, and page hypotheses enter clear draft and review states so your team decides what moves forward.",
  },
  {
    title: "Transparent context",
    description:
      "Memory makes the business context behind every recommendation visible and editable—no black-box prompt drift.",
  },
  {
    title: "Scoped control",
    description:
      "Keep strategy, task coordination and learning notes inside one workspace while retaining full ownership of your channels and brand.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "What is Colift?",
    answer:
      "Colift is an agentic growth workspace designed to connect strategy, planning, execution workflows and learning in one system. Rather than acting as an isolated AI writing tool or a static reporting dashboard, it brings Jarvis, shared Memory, specialized channel workflows (Content, Performance Marketing, SEO, GEO and Landing Page Optimization), the Experimental Board and Schedule into one coordinated environment.",
  },
  {
    question: "Who is it for?",
    answer:
      "Colift is built for SaaS companies, agencies, coaching businesses and SMEs that want a structured, repeatable growth operating system without stitching together disconnected tools and repetitive AI prompts.",
  },
  {
    question: "What does Jarvis do?",
    answer:
      "Jarvis is the central AI assistant inside the Colift workspace. Using the business context stored in Memory—such as your audience, offer, brand voice and priorities—Jarvis helps turn a growth question or objective into prioritized opportunities, structured channel tasks and hypotheses for your team to review.",
  },
  {
    question: "How do growth agents work together?",
    answer:
      "Specialized agents for Content, Performance Marketing, SEO, GEO and Landing Page Optimization draw from the same Memory and roadmap priorities. For example, a positioning insight or landing page hypothesis can directly inform editorial briefs, search outlines and ad copy proposals so your channels reinforce the same goal.",
  },
  {
    question: "Can I review suggested actions?",
    answer:
      "Yes. Human review and control are core design principles. Workspace demos and workflows are designed around explicit Draft, Review and Approved states. Advanced external publishing, automated ad-account edits and live third-party connectors are planned capabilities and will remain subject to team review controls.",
  },
  {
    question: "How do I get access?",
    answer:
      "Use any Get a demo button on this site to open the demo request form and share your team's growth priorities. Note that this preview site validates your request locally until our live onboarding intake endpoint is connected.",
  },
];
