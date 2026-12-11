import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";
import Card from "../ui/Card";
import Sticker from "../ui/Sticker";
import { fadeUp, staggerContainer, inViewProps } from "../../utils/motion";

import { JOBS } from "../../utils/experience";

function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto w-full max-w-content px-6 py-16 md:py-20">
      <SectionLabel index="03" name="experience" title="Where I've worked" />

      <motion.div className="flex flex-col gap-5" variants={staggerContainer(0.08)} {...inViewProps}>
        {JOBS.map((job) => (
          <motion.div key={job.company} variants={fadeUp}>
            <Card className="relative p-5 md:p-7">
              {job.current && (
                <Sticker tilt="right" className="absolute -top-3 right-5">
                  now
                </Sticker>
              )}
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="h-11 w-11 flex-shrink-0 overflow-hidden rounded-lg border-[1.5px] border-ink"
                    style={{ backgroundColor: job.logoBg }}
                  >
                    <img src={job.logo} alt={job.company} className="h-full w-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight">{job.company}</h3>
                    <p className="text-sm text-text-secondary">{job.role}</p>
                  </div>
                </div>
                <span className="self-start whitespace-nowrap rounded-md border border-border px-2.5 py-1 font-mono text-xs text-text-secondary">
                  {job.date}
                </span>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm text-text-secondary md:pl-[60px]">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <span className="mt-[0.55em] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-text" />
                    <span className="max-w-[75ch]">{b}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default ExperienceSection;
