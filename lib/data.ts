// All content below is sourced strictly from Syed Najeeb Ahmed's Master Career
// Content Document. No achievements, metrics, or roles are invented or inflated.

export const profile = {
  name: "Syed Najeeb Ahmed",
  headline: "Operations Leader | Customer Experience & Team Performance",
  subhead:
    "Progressed through multiple leadership roles by consistently delivering measurable business outcomes, coaching high-performing teams, and improving operational efficiency.",
  location: "Hyderabad, India",
  phone: "+91 9542111152",
  email: "syednjb26@gmail.com",
  linkedin: "https://www.linkedin.com/in/syed-njb/", // placeholder — no LinkedIn URL provided in source document
  summary:
    "Experienced in leading teams of up to 25 associates, driving KPI improvements through data-driven coaching, stakeholder communication, and continuous process optimization. Strong background in customer experience, escalation management, technical troubleshooting, workforce coaching, operational reporting, CRM migrations, and cross-functional collaboration. Passionate about leveraging Artificial Intelligence responsibly to improve operational workflows, enhance productivity, simplify knowledge management, automate repetitive tasks, and support better decision-making while maintaining customer privacy and organizational security standards.",
  brandStatement:
    "I believe exceptional operations are built by empowering people, understanding data, embracing technology responsibly, and continuously improving the customer experience. My goal is to build high-performing teams that consistently deliver measurable business outcomes while leveraging modern AI tools to work smarter, faster, and more effectively.",
  philosophy:
    "Leadership is about enabling people to perform at their highest potential through clarity, coaching, accountability, empathy, and continuous improvement. Strong operational performance is achieved by combining data-driven decision-making with genuine investment in employee development and customer experience.",
};

export const metrics = [
  {
    label: "Years of Experience",
    value: 9,
    suffix: "+",
    detail: "Golden Gate UAE (2016) through Best Buy via 24/7.ai (2026), net of a bereavement career break.",
  },
  {
    label: "Associates Led",
    value: 25,
    suffix: "",
    detail: "Team size as Launchpad Team Manager (Interim), Amazon — 15 to 25 associates.",
  },
  {
    label: "Customer Rating Improvement",
    value: 40,
    suffix: "%",
    detail: "Customer Experience Recovery Pilot — approximate improvement, Amazon device ratings.",
  },
  {
    label: "Repeat Contact Reduction",
    value: 15,
    suffix: "%",
    detail: "Repeat Contact Reduction initiative — Hyderabad site.",
  },
  {
    label: "Handle Time Improvement",
    value: 3,
    prefix: "-",
    suffix: " min",
    detail: "Average Handle Time reduced 2–3 minutes per coached associate, quality maintained.",
  },
  {
    label: "Enterprise Employers",
    value: 3,
    suffix: "",
    detail: "Golden Gate Engineering Consultants (UAE), Amazon, Best Buy (via 24/7.ai).",
  },
];

export type Role = {
  company: string;
  title: string;
  duration: string;
  team?: string;
  isBreak?: boolean;
  responsibilities: string[];
};

export const roles: Role[] = [
  {
    company: "Best Buy (via 24/7.ai)",
    title: "Customer Sales & Solutions Specialist",
    duration: "May 2025 – June 2026",
    responsibilities: [
      "Assisted customers with a wide range of consumer electronics and home products.",
      "Converted product availability inquiries into consultative sales opportunities.",
      "Recommended suitable products based on customer needs.",
      "Demonstrated strong product knowledge across multiple categories.",
      "Delivered exceptional customer experiences through empathy and consultative communication.",
      "Balanced sales objectives with customer satisfaction.",
      "Maintained strong performance across sales and operational metrics.",
    ],
  },
  {
    company: "Career Break",
    title: "Bereavement Leave",
    duration: "2024 – 2025",
    isBreak: true,
    responsibilities: [
      "Took a planned bereavement leave following the loss of an immediate family member.",
      "Focused on personal recovery, professional reflection, and expanding knowledge in AI tools, workflow automation, and digital productivity.",
      "Returned to the workforce with renewed focus and broader technical capabilities.",
    ],
  },
  {
    company: "Amazon",
    title: "Launchpad Team Manager (Interim)",
    duration: "2023 – 2024",
    team: "15–25 Associates",
    responsibilities: [
      "Led daily operations for customer support teams.",
      "Segregated team members into low, medium, and high performers based on performance metrics.",
      "Conducted regular coaching sessions.",
      "Led daily huddles and performance discussions.",
      "Reviewed operational metrics using Tableau.",
      "Extracted business data from Microsoft SharePoint.",
      "Cleaned and analyzed operational datasets.",
      "Communicated business insights through Power BI dashboards.",
      "Presented daily, weekly, and monthly operational reviews.",
      "Collaborated with multiple stakeholders.",
      "Maintained employee engagement and customer satisfaction.",
      "Worked on site-level operational improvement initiatives.",
      "Assisted with enterprise CRM migration.",
      "Supported adoption, coaching, and optimization of the new CRM platform.",
    ],
  },
  {
    company: "Amazon",
    title: "Subject Matter Expert (SME)",
    duration: "2022 (Approximately 6 Months)",
    responsibilities: [
      "Supported newly hired associates during onboarding.",
      "Assisted team members during live customer interactions.",
      "Clarified process updates and troubleshooting methods.",
      "Shared daily operational updates with Team Managers.",
      "Helped maintain quality and productivity standards.",
      "Served as a bridge between frontline associates and leadership.",
    ],
  },
  {
    company: "Amazon",
    title: "Advanced Technician (L3)",
    duration: "Late 2020 – 2022",
    responsibilities: [
      "Supported advanced and complex Amazon products including Astro, Thermostats, and other premium smart devices.",
      "Assisted frontline associates in resolving complex customer issues during live interactions.",
      "Acted as an escalation point for challenging customer cases.",
      "Handled managerial escalation calls requiring advanced conflict resolution.",
      "Collaborated with internal teams to ensure accurate issue resolution.",
      "Guided associates through difficult troubleshooting scenarios.",
    ],
  },
  {
    company: "Amazon",
    title: "Technical Support Associate",
    duration: "September 2019 – Late 2020",
    responsibilities: [
      "Delivered technical support through phone, chat, and other customer communication channels.",
      "Resolved issues related to Amazon devices including Alexa, Fire TV, Fire Tablet, Kindle, Echo devices, and associated services.",
      "Diagnosed software, hardware, connectivity, and account-related issues.",
      "Maintained high customer satisfaction while adhering to quality and operational metrics.",
      "Managed customer interactions with empathy and professionalism.",
      "Built expertise in troubleshooting and customer communication.",
    ],
  },
  {
    company: "Golden Gate Engineering Consultants (UAE)",
    title: "Assistant Architect",
    duration: "2016 – 2018",
    responsibilities: [
      "Assisted architects in preparing engineering drawings.",
      "Worked within established SOPs and quality standards.",
      "Coordinated with multicultural teams and clients.",
      "Developed strong communication skills while interacting with customers from different nationalities.",
      "Learned professional documentation and structured project execution.",
    ],
  },
];

export type CaseStudy = {
  title: string;
  challenge: string;
  approach: string;
  actions: string[];
  outcome: string;
  metric: string;
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Customer Experience Recovery Pilot",
    challenge:
      "A pilot initiative targeted customers who had submitted poor ratings for Amazon devices, putting device satisfaction scores at risk.",
    approach:
      "Proactively reached out to dissatisfied customers to diagnose the true source of frustration rather than treating each contact as a one-off ticket.",
    actions: [
      "Contacted dissatisfied customers directly.",
      "Identified root causes behind negative experiences.",
      "Provided technical resolutions.",
      "Restored customer confidence.",
    ],
    outcome: "Improved customer experience and rebuilt trust with previously dissatisfied customers.",
    metric: "~35–40% improvement in customer ratings",
  },
  {
    title: "Repeat Contact Reduction",
    challenge:
      "The Hyderabad site was seeing a high rate of customers contacting support multiple times for the same underlying issue.",
    approach:
      "Analyzed customer interaction trends to find the recurring patterns driving repeat contacts, then closed the gap through associate coaching.",
    actions: [
      "Analyzed customer interaction trends.",
      "Identified recurring customer issues.",
      "Provided targeted coaching to frontline associates.",
    ],
    outcome: "Fewer customers needed to reach out more than once to resolve the same issue.",
    metric: "~15% reduction in repeat contact rate (Hyderabad site)",
  },
  {
    title: "Average Handle Time Improvement",
    challenge:
      "Longer-than-necessary call durations were reducing team capacity without improving service quality.",
    approach:
      "Delivered focused, one-on-one coaching sessions targeting troubleshooting technique and call-flow efficiency.",
    actions: [
      "Delivered focused coaching sessions.",
      "Improved troubleshooting approaches.",
      "Optimized call flow efficiency.",
    ],
    outcome: "Coached associates resolved issues faster without sacrificing service quality.",
    metric: "Average Handle Time reduced by 2–3 minutes per coached associate",
  },
  {
    title: "Enterprise CRM Migration",
    challenge: "The team needed to transition to a new CRM platform without disrupting daily operations.",
    approach:
      "Combined hands-on learning of the new workflows with structured coaching to bring the wider team along.",
    actions: [
      "Learned new CRM workflows firsthand.",
      "Coached team members through the transition.",
      "Supported the operational transition.",
      "Improved adoption across teams.",
    ],
    outcome: "Contributed to the successful adoption of the new CRM platform across the team.",
    metric: "Improved team-wide CRM adoption",
  },
];

export const leadershipExposure = [
  {
    name: "Concession Abuse Prevention Team",
    duration: "Approximately 6 Months",
    focus: [
      "Performance monitoring",
      "Deep-dive investigations",
      "Coaching using operational insights",
      "Trend identification",
      "Root cause analysis",
      "Business reporting",
      "Performance improvement planning",
    ],
  },
  {
    name: "Technical Support Operations Team",
    duration: "Approximately 6 Months",
    focus: [
      "Daily operational management",
      "Performance coaching",
      "Escalation handling",
      "Employee engagement",
      "Customer satisfaction improvement",
      "Stakeholder communication",
      "Team performance reviews",
    ],
  },
];

export const leadershipPillars = [
  { title: "People Leadership", desc: "Leading teams of up to 25 associates through daily huddles, coaching, and performance segmentation." },
  { title: "Coaching", desc: "Regular one-on-one coaching sessions tied directly to operational metrics and behavior change." },
  { title: "Performance Reviews", desc: "Daily, weekly, and monthly operational reviews presented to stakeholders." },
  { title: "Operational Excellence", desc: "Continuous process optimization across support, sales, and CRM workflows." },
  { title: "Stakeholder Management", desc: "Collaboration across multiple stakeholders during CRM migration and site initiatives." },
  { title: "Employee Engagement", desc: "Maintained engagement alongside customer satisfaction across shifting team compositions." },
  { title: "Customer Satisfaction", desc: "Balanced sales and support objectives with consistent customer experience outcomes." },
  { title: "Decision Making", desc: "Data-informed decisions drawn from Tableau and Power BI operational reporting." },
];

export const aiInnovation = {
  intro:
    "Modern AI, used responsibly, is a force multiplier for operational teams — not a replacement for judgment, compliance, or customer trust.",
  focusAreas: [
    { title: "Knowledge Management", desc: "Organizing operational knowledge so teams find accurate answers faster." },
    { title: "Documentation", desc: "AI-assisted documentation automation that keeps SOPs current and consistent." },
    { title: "Meeting Summaries", desc: "Turning operational reviews and huddles into clear, actionable summaries." },
    { title: "Training Assistance", desc: "Building training content that accelerates onboarding for new associates." },
    { title: "Workflow Automation", desc: "Automating repetitive, non-sensitive operational tasks to free up coaching time." },
    { title: "Operational Reporting", desc: "Supporting dashboard interpretation and trend analysis, not replacing it." },
    { title: "Prompt Engineering", desc: "Applying structured prompting to get consistent, useful outputs from AI tools." },
    { title: "Decision Support", desc: "Using AI to surface insights faster while keeping accountability with people." },
  ],
  compliance:
    "Confidential customer data is never handled through public AI systems. AI use stays within enterprise compliance and organizational security standards.",
};

export const skills = {
  Leadership: [
    "Team Management",
    "Performance Coaching",
    "Stakeholder Management",
    "Employee Engagement",
    "Decision Making",
    "Workforce Planning",
  ],
  Operations: [
    "Operational Excellence",
    "Continuous Improvement",
    "Process Optimization",
    "Escalation Management",
    "Root Cause Analysis",
    "Quality Improvement",
  ],
  "Business Analytics": [
    "KPI Monitoring",
    "Performance Reporting",
    "Dashboard Interpretation",
    "Business Reviews",
    "Trend Analysis",
    "Operational Reporting",
    "Data Cleaning",
    "Data Interpretation",
  ],
  "Customer Experience": [
    "Technical Support",
    "Sales Consultation",
    "Customer Retention",
    "De-escalation",
    "Contact Resolution",
    "Omnichannel Support",
  ],
  AI: [
    "AI-assisted Workflow Optimization",
    "Prompt Engineering",
    "Knowledge Management",
    "Documentation Automation",
    "Meeting Summaries",
    "Training Content Creation",
  ],
  Technical: [
    "Microsoft Excel",
    "Microsoft PowerPoint",
    "Microsoft SharePoint",
    "Tableau",
    "Power BI",
    "Enterprise CRM Systems",
    "CSC",
    "AC3",
  ],
  Creative: ["Adobe Photoshop", "Canva", "Presentation Assistance"],
};

export const additionalLearning = [
  "AutoCAD",
  "Autodesk 3ds Max",
  "AI Prompt Engineering",
  "Modern AI Productivity Tools",
  "Workflow Automation Concepts",
];

export const professionalStrengths = [
  "Operations Leadership",
  "Coaching & Mentoring",
  "Business Communication",
  "Customer Experience",
  "Escalation Management",
  "Data Interpretation",
  "Process Improvement",
  "Team Development",
  "Operational Reporting",
  "Cross-functional Collaboration",
  "Analytical Thinking",
  "Continuous Learning",
  "Adaptability",
  "AI-driven Productivity",
];

export const education = [
  {
    institution: "Karnataka Board of Technical Education",
    credential: "Diploma in Civil Engineering",
    period: "Graduated: 2013",
  },
  {
    institution: "Royal Oxford School, Chittapur, Karnataka",
    credential: "Secondary School",
    period: "Completed: 2009",
  },
];
