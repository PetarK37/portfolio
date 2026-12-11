import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";
import Card from "../ui/Card";
import { fadeUp, staggerContainer, inViewProps } from "../../utils/motion";
import { getYearsOfExperience } from "../../utils/helper";
import { COMPANY_COUNT } from "../../utils/experience";

const education = [
  {
    year: "2020 – 2023",
    title: "Faculty of Technical Sciences, Novi Sad",
    desc: "Professional Bachelor of Software · GPA 9.64",
    href: "https://ftn.uns.ac.rs/",
  },
  {
    year: "2016 – 2020",
    title: "Tehnička škola Kosta Abrašević, Šabac",
    desc: "Electrical Technician for Process Control",
    href: "https://www.tehskolasabac.edu.rs/",
  },
  {
    year: "2008 – 2016",
    title: 'Elementary School "Nikola Tesla", Dublje',
    desc: 'Finished with a "Vuk Karadžić" diploma',
    href: "https://nikolatesla.edu.rs/",
  },
];

const stats = [
  { value: `${getYearsOfExperience()}+`, label: "years of experience" },
  { value: `${COMPANY_COUNT}`, label: "companies so far" },
  { value: "5", label: "age I got my first PC" },
  { value: "1", label: "makeshift repair shop" },
];

const languages = [
  { name: "Serbian", level: "native" },
  { name: "English", level: "fluent" },
  { name: "German", level: "Duolingo-level 🦉" },
];

const label = "font-mono text-xs uppercase tracking-widest text-text-secondary";

function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-content px-6 py-16 md:py-20">
      <SectionLabel index="01" name="about" title="The person behind the code" />

      <motion.div className="grid grid-cols-1 gap-5 md:grid-cols-3" variants={staggerContainer(0.08)} {...inViewProps}>
        {/* Story */}
        <motion.div className="md:col-span-2 md:row-span-3" variants={fadeUp}>
          <Card className="h-full p-6 md:p-8">
            <div className="max-w-[62ch] space-y-4 text-text-secondary">
              <p>
                I got my first PC at five and knew right away I'd end up in tech. Growing up I was the family's{" "}
                <strong className="text-text">"IT guy"</strong>, and I even ran a makeshift PC and electronics repair
                shop with my best friend.
              </p>
              <p>
                That tinkering turned into a career. I've taken startup products{" "}
                <strong className="text-text">from a blank canvas to production</strong>, led the build of an AI
                Instagram assistant, and today I work on enterprise and public-sector platforms in .NET and Angular.
              </p>
              <p>
                Beyond technology, I've explored a variety of hobbies. I was an active member of the{" "}
                <strong className="text-text">"Amatersko Pozorište Janko Veselinović"</strong> theatre group, earning
                quite a few medals at amateur festivals across the country. I've also dabbled in poetry recitation,
                hosting local festivals, and even danced traditional Serbian folklore during middle school.
              </p>
              <p>
                I just love exploring new things, so my hobbies keep rotating. These days it's{" "}
                <strong className="text-text">traveling</strong>. Electric guitar and German are on pause for now,
                but I'll circle back to them.
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Based in */}
        <motion.div variants={fadeUp}>
          <Card className="h-full p-5">
            <p className={label}>{"// based in"}</p>
            <p className="mt-2 font-display text-xl font-bold">Novi Sad, Serbia</p>
            <p className="mt-1 text-sm text-text-secondary">CET (UTC+1) · open to remote</p>
          </Card>
        </motion.div>

        {/* Now */}
        <motion.div variants={fadeUp}>
          <Card className="h-full p-5">
            <p className={label}>{"// now"}</p>
            <p className="mt-2 font-display text-xl font-bold leading-snug">
              Building with <span className="highlight">AI agents</span> & Claude Code
            </p>
            <p className="mt-2 text-sm text-text-secondary">Automating my own dev workflow, one agent at a time.</p>
          </Card>
        </motion.div>

        {/* Languages */}
        <motion.div variants={fadeUp}>
          <Card className="h-full p-5">
            <p className={label}>{"// languages"}</p>
            <ul className="mt-3 space-y-1.5">
              {languages.map((l) => (
                <li key={l.name} className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold">{l.name}</span>
                  <span className="font-mono text-xs text-text-secondary">{l.level}</span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>


        {/* Fun stats */}
        <motion.div className="md:col-span-3" variants={fadeUp}>
          <Card className="grid grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
            {stats.map((s) => (
              <div key={s.label} className="p-5 md:px-6">
                <p className="font-display text-4xl font-bold tracking-tight">{s.value}</p>
                <p className="mt-1 font-mono text-xs text-text-secondary">{s.label}</p>
              </div>
            ))}
          </Card>
        </motion.div>

        {/* Education */}
        <motion.div className="md:col-span-3" variants={fadeUp}>
          <Card className="p-6 md:p-8">
            <p className={label}>{"// education"}</p>
            <ul className="mt-4 divide-y divide-border">
              {education.map((edu) => (
                <li key={edu.year} className="py-4 first:pt-0 last:pb-0">
                  <a
                    href={edu.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-1 gap-1 sm:grid-cols-[130px_1fr_auto] sm:items-baseline sm:gap-6"
                  >
                    <span className="font-mono text-xs text-text-secondary">{edu.year}</span>
                    <span>
                      <span className="font-semibold group-hover:underline group-hover:decoration-accent group-hover:decoration-[3px] group-hover:underline-offset-4">
                        {edu.title}
                      </span>
                      <span className="block text-sm text-text-secondary">{edu.desc}</span>
                    </span>
                    <span className="hidden text-text-secondary transition-transform group-hover:translate-x-0.5 sm:block">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default AboutSection;
