import { motion } from "framer-motion";
import { SKILLS, SKILL_CATEGORIES } from "../../utils/constants";
import SectionLabel from "../ui/SectionLabel";
import Card from "../ui/Card";
import { fadeUp, inViewProps } from "../../utils/motion";

function SkillsSection() {
  return (
    <section id="skills" className="mx-auto w-full max-w-content px-6 py-16 md:py-20">
      <SectionLabel index="02" name="skills" title="My toolbox" subtitle="The stuff I reach for most often." />

      <motion.div variants={fadeUp} {...inViewProps}>
        <Card className="divide-y divide-border px-6 md:px-8">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category} className="grid grid-cols-1 gap-3 py-5 md:grid-cols-[160px_1fr] md:items-center md:gap-8">
              <h3 className="font-mono text-xs uppercase tracking-widest text-text-secondary">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter((s) => s.category === category).map((s) => (
                  <span
                    key={s.id}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium"
                  >
                    {s.icon}
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Card>
      </motion.div>
    </section>
  );
}

export default SkillsSection;
