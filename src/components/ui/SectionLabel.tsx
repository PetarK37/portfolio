import { motion } from "framer-motion";
import { fadeUp, inViewProps } from "../../utils/motion";

interface SectionLabelProps {
  index: string;
  name: string;
  title: string;
  subtitle?: string;
}

function SectionLabel({ index, name, title, subtitle }: SectionLabelProps) {
  return (
    <motion.div className="mb-10 md:mb-12" variants={fadeUp} {...inViewProps}>
      <p className="font-mono text-xs uppercase tracking-widest text-text-secondary">
        {`// ${index} — ${name}`}
      </p>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-[60ch] text-text-secondary">{subtitle}</p>}
    </motion.div>
  );
}

export default SectionLabel;
