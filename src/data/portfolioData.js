import projectPlaceholder from "@/assets/hero-dark-mode.png";
import calc from "@/assets/calculator.png";
import cookbook from "@/assets/cookbook.png";
import brilist from "@/assets/brilist.webp";
import ifrs4 from "@/assets/ifrs_4.webp";
import ifrs17 from "@/assets/ifrs_17.webp";
import jobMonitoringTeamsAlert from "@/assets/monitoring.webp";
import certPlaceholder from "@/assets/bnsp.png";
import certPlaceholder2 from "@/assets/ibmSkill.png";
import certPlaceholder3 from "@/assets/ibmDigital.png";
// Ganti dua import di bawah ini dengan file gambar ijazah & transkrip yang sudah disensor nomor serinya
// Hapus dua baris ini:
// import ijazahPdf from "@/assets/ijazah-redacted.pdf";
// import transkripPdf from "@/assets/transkrip-redacted.pdf";

// Karena file berada di folder public/, cukup panggil path URL-nya langsung:
import ijazahImg from "@/assets/credentials/ijazah_portfolio_web_page_1.jpg";
import transkripImg1 from "@/assets/credentials/transkrip_portfolio_web_page_1.jpg";

import transkripImg2 from "@/assets/credentials/transkrip_portfolio_web_page_2.jpg";

import cvPdf from "@/assets/CV - Muhammad Eril Fario.pdf";
import {
  Activity,
  BarChart3,
  BellRing,
  Calculator,
  Database,
  FileSpreadsheet,
  LayoutDashboard,
  ShieldCheck,
  TrendingUp,
  Users,
  Utensils,
  Workflow,
} from "lucide-react";

export const profileConfig = {
  brandName: "Eril",
  fullName: "Muhammad Eril Fario",
  shortName: "Eril Fario",
  role: "Data Engineer • ETL Developer",
  location: "Jakarta, Indonesia",
  email: "m.erilfario14@gmail.com",
  cvUrl: cvPdf,
  cvFileName: "CV - Muhammad Eril Fario.pdf",
  availability: "Open to Data Engineering & BI opportunities",
  githubUrl: "https://github.com/eril19",
  linkedinUrl: "https://www.linkedin.com/in/muhammad-eril-fario",
  // instagramUrl: "https://instagram.com",
};

export const techSkills = [
  "SSIS",
  "Pentaho",
  "Tableau",
  "Power BI",
  "Microsoft SQL Server",
  "PostgreSQL",
  "Python",
  "Oracle IFRS 17",
  "ReactJS",
];

export const legacyTechSkills = [
  "SSIS",
  "Pentaho",
  "SSRS",
  "Tableau",
  "Power BI",
  "Microsoft SQL Server",
  "PostgreSQL",
  "ReactJS",
  "HTML",
  "CSS",
  "JavaScript",
  "AngularJS",
  "Java",
  "TypeScript",
  "Python",
  "Apache Spark",
  "Apache Airflow",
  "Google BigQuery",
  "Hadoop",
  "Kafka",
];

export const aboutStats = [
  { label: "Years Experience", value: "3+" },
  { label: "Core Focus", value: "ETL & BI" },
  { label: "Primary Stack", value: "SQL • SSIS • Python" },
];

export const educationData = [
  {
    degree: "Bachelor of Computer Science (S.Kom)", // Sesuaikan dengan gelar & jurusanmu
    institution: "BINUS University", // Sesuaikan dengan nama universitasmu
    period: "2019 - 2023",
    gpa: "3.79 / 4.00",
    description:
      "Focused on database systems, software engineering, data structures, and web development. Finished within 3.5 Years",
    relevantCourses: [
      "Database Management Systems",
      "Data Warehousing",
      "Algorithms & Data Structures",
      "Web Programming",
    ],
    documents: [
      {
        label: "View Diploma (Ijazah)",
        title: "Academic Diploma — View Only",
        type: "image",
        file: ijazahImg,
      },
      {
        label: "View Transcript",
        title: "Academic Transcript — View Only",
        type: "image",
        files: [transkripImg1, transkripImg2],
      },
    ],
  },
];

export const certificationsData = [
  {
    title: "Data Engineer Competency Certification",
    issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
    date: "2026",
    credentialId: "15863507",
    credentialUrl: "https://bnsp.go.id/check-certification",
    image: certPlaceholder,
    description:
      "National professional competency certification validating end-to-end data pipeline design, ETL orchestration, data warehouse modeling, and enterprise data governance standards.",
    skills: ["ETL Architecture", "Data Warehousing", "SQL", "Data Governance"],
  },
  {
    title: "Lifelong Professional Skills",
    issuer: "IBM SkillsBuild",
    date: "Dec 2026",
    credentialId: "74c75350-b094-4a3b-a825-3e0bdf0843f5",
    credentialUrl:
      "https://www.credly.com/badges/74c75350-b094-4a3b-a825-3e0bdf0843f5/public_url",
    image: certPlaceholder2, // Sesuaikan dengan nama variabel import gambar sertifikatmu
    description:
      "Validates essential workplace competencies including structured problem-solving, agile collaboration, professional communication, and continuous adaptability in modern enterprise technology environments.",
    skills: [
      "Problem Solving",
      "Cross-Functional Collaboration",
      "Professional Communication",
      "Agile Mindset",
    ],
  },
  {
    title: "Digital Literacy",
    issuer: "IBM SkillsBuild",
    date: "Nov 2026",
    credentialId: "70597706-347b-4fe3-a36f-649e96e0ae51",
    credentialUrl:
      "https://www.credly.com/badges/70597706-347b-4fe3-a36f-649e96e0ae51/public_url",
    image: certPlaceholder3, // Sesuaikan dengan nama variabel import gambar sertifikatmu
    description:
      "Demonstrates foundational proficiency in digital workflows, information security awareness, data privacy principles, and effective utilization of modern cloud and productivity ecosystems.",
    skills: [
      "Digital Workflows",
      "Information Security",
      "Data Privacy",
      "Cloud Productivity",
    ],
  },
];

export const aboutHighlights = [
  {
    icon: Workflow,
    title: "ETL & Pipeline Automation",
    description:
      "Designing resilient, end-to-end data extraction and transformation workflows using SSIS, Pentaho, and Python.",
  },
  {
    icon: Database,
    title: "Database Architecture",
    description:
      "Optimizing complex T-SQL queries, stored procedures, and schema designs in SQL Server and PostgreSQL.",
  },
  {
    icon: Activity,
    title: "Automated Monitoring",
    description:
      "Building real-time job health checks, capacity tracking, and proactive SLA alerting pipelines.",
  },
  {
    icon: BarChart3,
    title: "Actionable BI Reporting",
    description:
      "Translating raw operational datasets into clear, decision-ready dashboards in Tableau and Power BI.",
  },
];

export const projectsData = [
  {
    id: "ifrs-4-journal-pipeline",
    title: "IFRS 4 — Insurance Journal Pipeline",
    category: "On-Premise ETL & Financial Pipeline",
    filterGroup: "ETL & Pipeline",
    icon: FileSpreadsheet,
    role: "Data Engineer",
    timeline: "2024 - Present",
    description:
      "Automated on-premise ETL pipeline extracting insurance transactions from core systems via SQL Server stored procedures into the Finance Data Mart, generating daily CSV journal files with Python & Pandas for Finance ledger ingestion.",
    overview:
      "Built an end-to-end on-premise data pipeline to support insurance journal recording under the IFRS 4 accounting standard in compliance with Bank BRI's on-premise regulations. Data is extracted from core systems, cleansed in a staging database, loaded into the Finance Data Mart, and automatically synced to BRI Life's internal web drive.",
    challenges:
      "Daily journal preparation required strict adherence to accounting templates and on-premise security policies, where manual extraction from core insurance tables was time-consuming and prone to formatting inconsistencies.",
    highlights: [
      "Engineered SQL Server stored procedures to extract, cleanse in staging, and transform transaction data into the Finance Data Mart aligned with journal/ledger templates.",
      "Built Python automation (pandas, pyodbc) to convert daily Data Mart outputs into formatted CSV files synced to BRI Life's internal web drive.",
      "Configured parameterized Windows Task Scheduler jobs (08:05, 10:30, 12:30) using getdate() transaction filters for automated daily runs.",
    ],
    metrics: [
      { label: "Infrastructure", value: "On-Premise (BRI)" },
      { label: "Schedule", value: "3x Daily Automated" },
    ],
    image: ifrs4,
    tags: [
      "SQL Server",
      "Stored Procedure",
      "Python",
      "Pandas",
      "Task Scheduler",
    ],
    link: "",
    github: "",
  },
  {
    id: "ifrs-17-psak-117-pipeline",
    title: "IFRS 17 (PSAK 117) Data Pipeline",
    category: "Regulatory Data Engineering & ETL",
    filterGroup: "ETL & Pipeline",
    icon: ShieldCheck,
    role: "Data Engineer",
    timeline: "2024 - Present",
    description:
      "Regulatory ETL and daily CSV generation pipeline supporting Indonesia's PSAK 117 (IFRS 17) insurance contract reporting based on FWD Group templates, automating SQL Server Data Mart extraction and Python delivery for Finance and Actuarial teams.",
    overview:
      "Designed and automated the on-premise data workflow for IFRS 17 (PSAK 117)—the latest international insurance contract accounting standard replacing IFRS 4—aligned with reporting templates from FWD Group. The pipeline automates core-to-Data Mart transformation and delivers standardized daily CSV outputs to both Finance and Actuarial stakeholders.",
    challenges:
      "Transitioning from IFRS 4 to IFRS 17 (PSAK 117) introduced stricter data granularity and FWD Group reporting template requirements while operating strictly within on-premise Microsoft database environments.",
    highlights: [
      "Developed SQL Server stored procedures for staging cleansing and Finance Data Mart transformation matching IFRS 17 / FWD Group ledger templates.",
      "Automated daily CSV file generation with Python (pandas) and synced outputs directly to BRI Life's shared web drive folders.",
      "Orchestrated scheduled daily batch execution via Windows Task Scheduler with date-filtered parameters for Finance ledger uploads and Actuarial monitoring.",
    ],
    metrics: [
      { label: "Compliance", value: "IFRS 17 / PSAK 117" },
      { label: "Stakeholders", value: "Finance & Actuarial" },
    ],
    image: ifrs17,
    tags: [
      "SQL Server",
      "Python",
      "Pandas",
      "IFRS 17 / PSAK 117",
      "Task Scheduler",
    ],
    link: "",
    github: "",
  },
  {
    id: "dashboard-brilist-portal",
    title: "Dashboard BRILIST Portal",
    category: "Business Intelligence & .NET Portal",
    filterGroup: "BI & Dashboard",
    icon: LayoutDashboard,
    role: "Data Engineer & BI Developer",
    timeline: "2024 - Present",
    description:
      "Internal BRI Life business intelligence portal integrating custom Tableau workbooks into a .NET web application, enabling all directorates to monitor daily-updated metrics across Sales, Product, Persistency, and APE/FBI trends with workbook export capabilities.",
    overview:
      "Developed interactive Tableau workbooks aligned with Business Analyst BRDs and embedded them into BRILIST—PT Asuransi BRI Life's internal .NET reporting portal. The platform serves as a centralized monitoring hub where teams across all directorates track daily business performance and export reports directly.",
    challenges:
      "Stakeholders across multiple directorates needed unified, daily-updated visibility into insurance metrics (Sales, Product, IBS Performance, Persistency, and Commission listings) with multi-dimensional filtering and seamless workbook downloads inside a single internal web portal.",
    highlights: [
      "Built interactive Tableau dashboards adhering to user and Business Analyst BRD specifications across Sales, Product, Persistency IBS, Active Policy Monitoring, and Daily APE/FBI Trends.",
      "Embedded Tableau workbooks into the internal BRILIST .NET website and implemented custom .NET functions for direct workbook downloads.",
      "Delivered daily/real-time refreshed views with cross-directorate filters (Year, Month, BAC, RMBH, Wilayah).",
    ],
    metrics: [
      { label: "Data Freshness", value: "Real-Time / Daily" },
      { label: "Reach", value: "All Directorates" },
    ],
    image: brilist,
    tags: ["Tableau", ".NET", "SQL Server", "Enterprise Reporting"],
    link: "",
    github: "",
  },
  {
    id: "job-monitoring-alert-system",
    title: "Daily Job Monitoring & Teams Alert Automation",
    category: "Data Pipeline & Automation",
    filterGroup: "Automation & ETL",
    icon: BellRing,
    role: "Data Engineer",
    timeline: "2024 - Present",
    description:
      "Automated daily SQL Server Agent job monitoring system using Python and SQL, detecting failed batch jobs and dispatching real-time diagnostic alerts with root-cause logs directly to dedicated Microsoft Teams channels via Webhooks.",
    overview:
      "Engineered an automated monitoring and alerting system to track the health of daily scheduled SQL Server Agent jobs across on-premise servers. Built with Python, pyodbc, and MS Teams Webhooks, the system queries job execution history, detects unnotified failures, extracts exact step errors, and dispatches detailed diagnostic alert cards to the 'Alert - Job Agent Database' channel for immediate operational response.",
    challenges:
      "Managing dozens of daily critical batch jobs across multiple servers made manual failure checks time-consuming and prone to delayed incident resolution. Needed an automated, non-intrusive solution to instantly capture step-level execution failures and notify engineering teams with actionable error logs.",
    highlights: [
      "Developed Python monitoring script using pyodbc to systematically query msdb.dbo.sysjobs and sysjobhistory for failed daily runs.",
      "Implemented a failure tracking mechanism (JobAlertHistory & JobteamAlert) with deduplication to ensure failed jobs are notified exactly once (is_notified flag).",
      "Integrated Microsoft Teams Webhook API with rich Adaptive Cards displaying failed Job Name, Step, Server IP, Execution Timestamp, and full SSIS/Agent error diagnostics.",
    ],
    metrics: [
      { label: "Alert Latency", value: "Real-Time / 3x Daily" },
      { label: "Notification Accuracy", value: "100% Failure Coverage" },
    ],
    image: jobMonitoringTeamsAlert,
    tags: ["Python", "SQL Server", "Microsoft Teams", "Automation"],
    link: "",
    github: "",
  },
  // {
  //   id: "hr-analytic-dashboard",
  //   title: "HR Analytic Dashboard",
  //   category: "Business Intelligence & ETL",
  //   filterGroup: "BI & Dashboard",
  //   icon: Users,
  //   role: "Data Engineer & BI Developer",
  //   timeline: "2024",
  //   description:
  //     "End-to-end HR analytics solution integrating employee attendance, turnover metrics, and performance KPIs using automated SSIS ETL pipelines into PostgreSQL and interactive Power BI visuals.",
  //   overview:
  //     "Built a centralized human resources data warehouse and interactive reporting suite to replace manual spreadsheet tracking. The solution consolidates attendance logs, recruitment funnels, and attrition data into a single source of truth for HR leadership.",
  //   challenges:
  //     "HR records were fragmented across multiple CSV exports and legacy tables with inconsistent employee IDs and date formats, causing weekly reporting delays.",
  //   highlights: [
  //     "Automated daily incremental data ingestion and cleansing using SSIS packages.",
  //     "Designed a star-schema data mart in PostgreSQL for fast analytical queries.",
  //     "Created executive Power BI dashboards tracking attrition rates, headcount growth, and department KPIs.",
  //   ],
  //   metrics: [
  //     { label: "Reporting Time", value: "-80% Manual Work" },
  //     { label: "Data Refresh", value: "Automated Daily" },
  //   ],
  //   image: projectPlaceholder,
  //   tags: ["Power BI", "SSIS", "PostgreSQL"],
  //   link: "",
  //   github: "",
  // },
  // {
  //   id: "sales-analytic-dashboard",
  //   title: "Sales Analytic Dashboard",
  //   category: "Data Warehousing & Reporting",
  //   filterGroup: "BI & Dashboard",
  //   icon: TrendingUp,
  //   role: "ETL & BI Developer",
  //   timeline: "2024",
  //   description:
  //     "Automated multi-region sales reporting pipeline built with Pentaho Data Integration and PostgreSQL, providing real-time revenue tracking and forecasting in Power BI.",
  //   overview:
  //     "Developed an end-to-end sales performance monitoring platform covering regional revenue, product margin analysis, and target achievement tracking.",
  //   challenges:
  //     "Regional branches submitted sales data in varying templates, making cross-region comparisons error-prone and slow.",
  //   highlights: [
  //     "Built standardized Pentaho Data Integration (Kettle) transformations with automated validation rules.",
  //     "Implemented DAX measures in Power BI for YoY growth, rolling averages, and regional drill-downs.",
  //     "Reduced monthly closing reconciliation bottlenecks for the finance and sales teams.",
  //   ],
  //   metrics: [
  //     { label: "Regions Covered", value: "Multi-Branch" },
  //     { label: "Data Accuracy", value: "99.8% Validated" },
  //   ],
  //   image: projectPlaceholder,
  //   tags: ["Power BI", "Pentaho", "PostgreSQL"],
  //   link: "",
  //   github: "",
  // },
  {
    id: "cookbook-web-app",
    title: "Cookbook Web App",
    category: "Frontend Web Development",
    filterGroup: "Web Dev",
    icon: Utensils,
    role: "Frontend Developer",
    timeline: "2021",
    description:
      "Responsive digital recipe catalog as a mini-project for front-end development bootcamp.",
    overview:
      "A clean, distraction-free web application designed for browsing and organizing culinary recipes with structured ingredient checklists and preparation timers.",
    challenges:
      "Ensuring effortless readability on mobile devices while cooking without cluttering the interface. hence using vanilla css to adjust",
    highlights: [
      "Crafted semantic HTML5 and modular CSS layouts with mobile-first responsiveness.",
      "Designed clear visual hierarchy separating ingredients, prep times, and step-by-step instructions.",
    ],
    metrics: [
      { label: "Performance", value: "100% Static Fast" },
      { label: "Responsiveness", value: "Mobile & Desktop" },
    ],
    image: cookbook,
    tags: ["HTML", "CSS"],
    link: "https://eril19.github.io/CookBook/",
    github: "https://github.com/eril19/CookBook",
  },
  {
    id: "interactive-calculator",
    title: "Interactive Calculator",
    category: "JavaScript Application",
    filterGroup: "Web Dev",
    icon: Calculator,
    role: "Frontend Developer",
    timeline: "2021",
    description:
      "Lightweight web-based calculator supporting standard arithmetic operations, keyboard shortcuts, and calculation history.",
    overview:
      "Built a responsive browser calculator focusing on edge-case arithmetic handling, keyboard accessibility, and clean state management in vanilla JavaScript.",
    challenges:
      "Preventing floating-point precision bugs and handling chained operator inputs smoothly.",
    highlights: [
      "Implemented full keyboard input support alongside tactile button states.",
      "Added input sanitization to prevent invalid expressions and division-by-zero errors.",
    ],
    metrics: [
      { label: "Dependencies", value: "Zero (Vanilla JS)" },
      { label: "Input Support", value: "Mouse & Keyboard" },
    ],
    image: calc,
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://eril19.github.io/Kalkulator/",
    github: "https://github.com/eril19/Kalkulator",
  },
];

export const experiencesData = [
  {
    period: "Feb 2024 - Present",
    role: "Data Engineer",
    company: "PT Asuransi BRI Life",
    type: "Full-time",
    description:
      "Architecting end-to-end SSIS, SQL Server, and Python ETL pipelines integrating core insurance data into Oracle IFRS 17. Built automated SQL Agent job alerting via Microsoft Teams webhooks, reconciled IFRS 4 financial records, and deployed executive Tableau dashboards.",
    tech: ["SSIS", "SQL Server", "Python", "Oracle IFRS 17", "Tableau", "Git"],
    current: true,
  },
  {
    period: "Jun 2023 - Jan 2024",
    role: "Business Intelligence Developer",
    company: "Lawencon Internasional",
    type: "Full-time",
    description:
      "Engineered automated SSIS ETL pipelines and interactive Power BI dashboards for Marketing and HR analytics, while spearheading AngularJS front-end development for PT Krama Yudha Tiga Berlian Motors' enterprise HRIS reimbursement module.",
    tech: ["SSIS", "Power BI", "SQL Server", "AngularJS", "Java", "REST API"],
    current: false,
  },
  {
    period: "Jan 2023 - Nov 2023",
    role: "Web Developer (PIC)",
    company: "Candidate College",
    type: "Internship",
    description:
      "Led the web development division as Person in Charge (PIC) to redesign and rebuild the platform from scratch, coordinating front-end and back-end workflows and earning a Certificate of Achievement for division performance.",
    tech: ["Web Development", "Frontend", "Backend", "Project Leadership"],
    current: false,
  },
  {
    period: "Feb 2022 - Feb 2023",
    role: "Junior Programmer",
    company: "Unit Pengelola Jakarta Asset Management Centre (UP JAMC)",
    type: "Internship",
    description:
      "Supported BPAD DKI Jakarta asset administration workflows by designing system architectures and developing both web interfaces and a native Android application for operational asset data handling.",
    tech: ["Android Studio", "Java", "HTML", "CSS", "System Design"],
    current: false,
  },
  {
    period: "Oct 2021 - Feb 2022",
    role: "Frontend Developer",
    company: "Jatis Mobile, PT. Informasi Teknologi Indonesia",
    type: "Internship",
    description:
      "Ranked among the top four interns while building responsive web components and integrating Bootstrap 5 interfaces into a Laravel-based CMS.",
    tech: ["Laravel", "Bootstrap 5", "JavaScript", "HTML", "CSS"],
    current: false,
  },
];
