import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Sticker from "../ui/Sticker";
import { fadeUp, staggerContainer, inViewProps } from "../../utils/motion";
import { EMAIL } from "../../utils/constants";

const socials = [
  { href: "https://www.linkedin.com/in/petar-komordzic/", icon: "mdi:linkedin", label: "LinkedIn" },
  { href: "https://github.com/PetarK37", icon: "mdi:github", label: "GitHub" },
  { href: "https://www.instagram.com/petar__k/", icon: "mdi:instagram", label: "Instagram" },
];

function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="mx-auto w-full max-w-content px-6 pb-10 pt-16 md:pt-20">
      <motion.div variants={staggerContainer(0.08)} {...inViewProps}>
        <motion.p variants={fadeUp} className="font-mono text-xs uppercase tracking-widest text-text-secondary">
          {"// 05 — contact"}
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl"
        >
          Got a boring problem?
          <br />
          <span className="highlight">Let's automate it.</span>
        </motion.h2>

        <motion.div variants={fadeUp} className="mt-10 max-w-xl">
          <Card className="relative flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <Sticker className="absolute -top-3 left-5">say hi 👋</Sticker>
            <span className="pt-2 font-mono text-sm sm:pt-0 sm:text-base">{EMAIL}</span>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={copyEmail} className="!px-4 !py-2">
                {copied ? "Copied!" : "Copy"}
              </Button>
              <Button href={`mailto:${EMAIL}`} className="!px-4 !py-2">
                Email me
              </Button>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-8 flex gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="card card-hover grid h-11 w-11 place-items-center !rounded-lg"
            >
              <Icon icon={s.icon} className="h-5 w-5" />
            </a>
          ))}
        </motion.div>
      </motion.div>

      <footer className="mt-20 flex flex-col gap-2 border-t border-border pt-6 font-mono text-xs text-text-secondary sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Petar Komordžić</span>
        <span>built with React, Tailwind & too much coffee ☕</span>
      </footer>
    </section>
  );
}

export default ContactSection;
