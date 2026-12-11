import vegaLogo from "../assets/images/VegaItLogo.jpg";
import fortixLogo from "../assets/images/FortixTechLogo.png";
import zenithLogo from "../assets/images/ZenithChatLogo.png";
import tubeiqLogo from "../assets/images/logo-tubeiq.png";

export interface Job {
  company: string;
  /** Set when the role was inside another company (e.g. a startup built at FortixTech) */
  employer?: string;
  role: string;
  date: string;
  logo: string;
  logoBg?: string;
  bullets: string[];
  current?: boolean;
}

export const JOBS: Job[] = [
  {
    company: "Tubeiq",
    role: "Software Engineer",
    date: "Oct 2025 – Present",
    logo: tubeiqLogo,
    current: true,
    bullets: [
      "Building enterprise and public-sector platforms on .NET and Angular as part of Egzakta Group.",
      "Designing clean-architecture backends (CQRS, EF Core, SQL Server) with role-based access for large institutional user bases.",
      "Shipping features end-to-end, from DB migrations and APIs to Angular UI and Excel/report exports.",
    ],
  },
  {
    company: "ZenithChat",
    employer: "FortixTech",
    role: "Lead Software Engineer",
    date: "Jan 2024 – Aug 2025",
    logo: zenithLogo,
    bullets: [
      "A startup we built at FortixTech: an AI Instagram chatbot that replaces repetitive customer conversations.",
      "Ran the whole thing end-to-end, from implementation to marketing and branding.",
      "Took the product from a blank canvas to production: LLMs, embeddings, vector DBs, Python and React.",
    ],
  },
  {
    company: "FortixTech",
    role: "Full-stack Developer",
    date: "Jul 2023 – Aug 2025",
    logo: fortixLogo,
    logoBg: "#fff",
    bullets: [
      "Built and shipped startup and outsourcing projects for clients across industries, with and without AI.",
      "Used the latest AI tooling to cut repetitive work and streamline business operations. ZenithChat was born here.",
    ],
  },
  {
    company: "Vega IT",
    role: "Software Engineer Intern",
    date: "Sep 2022",
    logo: vegaLogo,
    bullets: ["Built a full-stack .NET Core + React app in an agile team and learned clean architecture and best practices."],
  },
];

// Distinct employers, so a startup built inside a company doesn't count twice
export const COMPANY_COUNT = new Set(JOBS.map((j) => j.employer ?? j.company)).size;
