import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";
import Card from "../ui/Card";
import { fadeUp, staggerContainer, inViewProps } from "../../utils/motion";

import zenithCover from "../../assets/images/zenthchat.png";
import nadjiCover from "../../assets/images/Nadji.rs.png";
import socialPhysicsCover from "../../assets/images/socialphysics.png";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  link: string;
  linkLabel: string;
  cover?: string;
}

const featured: Project[] = [
  {
    title: "ZenithChat",
    cover: zenithCover,
    description:
      "An AI Instagram assistant that reads your posts, stories and DMs and answers customers for you. You can feed it extra knowledge from your website or files.",
    link: "https://www.linkedin.com/company/zenith-chat",
    linkLabel: "LinkedIn",
    technologies: ["Python", "Django", "OpenAI", "Pinecone"],
  },
  {
    title: "SocialPhysics",
    cover: socialPhysicsCover,
    description:
      "A multimodal AI that watches meetings and surfaces hidden patterns of power, influence and engagement, using speech analysis and gaze tracking.",
    link: "https://socialphysics.co",
    linkLabel: "Visit",
    technologies: ["Python", "OpenAI", "Whisper", "HuggingFace"],
  },
  {
    title: "Nadji.rs",
    cover: nadjiCover,
    description:
      "Every real estate listing in Serbia in one place. It scrapes all the major sites and groups duplicate listings of the same property.",
    link: "https://nadji.in.rs/",
    linkLabel: "Visit",
    technologies: ["C#", ".NET", "React", "Web Scraping"],
  },
];

const side: Project[] = [
  {
    title: "eUprava · Police module",
    description:
      "My part of a student e-government system: a police microservice for checking people and vehicles, filing reports and forwarding cases to the court service.",
    link: "https://github.com/orgs/EUPRAVA-TIM1/repositories",
    linkLabel: "GitHub",
    technologies: ["Go", "Microservices", "Docker", "React"],
  },
  {
    title: "TwitterClone",
    description:
      "A microservices social platform built by our team, with event sourcing, CQRS, an API gateway, Redis caching and Jaeger tracing.",
    link: "https://github.com/orgs/OSSIT-Tim1/repositories",
    linkLabel: "GitHub",
    technologies: ["Go", "Cassandra", "Neo4j", "Docker"],
  },
  {
    title: "RedditClone",
    description:
      "A solo-built community platform with roles, moderation, threaded comments, reactions and full-text search on ElasticSearch.",
    link: "https://github.com/PetarK37/RedditCloneSpring",
    linkLabel: "GitHub",
    technologies: ["Java", "Spring Boot", "Angular", "ElasticSearch"],
  },
  {
    title: "Store Admin",
    description:
      "An admin panel for Instagram/Facebook shops covering inventory analytics, order tracking with automated emails, supplier reminders and role-based access.",
    link: "https://github.com/PetarK37/OnlineStoreManagment",
    linkLabel: "GitHub",
    technologies: [".NET", "React", "MUI", "SQL Server"],
  },
];

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span key={t} className="chip">
          {t}
        </span>
      ))}
    </div>
  );
}

function ProjectLink({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold">
      <span className="group-hover:highlight">{label}</span>
      <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden>
        ↗
      </span>
    </span>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto w-full max-w-content px-6 py-16 md:py-20">
      <SectionLabel
        index="04"
        name="projects"
        title="Things I've built"
        subtitle="The interesting ones that aren't under NDA."
      />

      <motion.div className="grid grid-cols-1 gap-6 md:grid-cols-3" variants={staggerContainer(0.08)} {...inViewProps}>
        {featured.map((p) => (
          <motion.a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            variants={fadeUp}
          >
            <Card hover className="flex h-full flex-col overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden border-b-[1.5px] border-ink">
                <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover object-top" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="flex-1 text-sm text-text-secondary">{p.description}</p>
                <Chips items={p.technologies} />
                <ProjectLink label={p.linkLabel} />
              </div>
            </Card>
          </motion.a>
        ))}
      </motion.div>

      <motion.p
        className="mb-5 mt-14 font-mono text-xs uppercase tracking-widest text-text-secondary"
        variants={fadeUp}
        {...inViewProps}
      >
        {"// academic & side projects"}
      </motion.p>

      <motion.div className="grid grid-cols-1 gap-5 md:grid-cols-2" variants={staggerContainer(0.06)} {...inViewProps}>
        {side.map((p) => (
          <motion.a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            variants={fadeUp}
          >
            <Card hover className="flex h-full flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg font-bold">{p.title}</h3>
                <ProjectLink label={p.linkLabel} />
              </div>
              <p className="flex-1 text-sm text-text-secondary">{p.description}</p>
              <Chips items={p.technologies} />
            </Card>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}

export default ProjectsSection;
