import PetarImage from "../../assets/images/PetarKTransparent.webp";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import Button, { buttonClasses } from "../ui/Button";
import Sticker from "../ui/Sticker";
import { fadeUp, staggerContainer } from "../../utils/motion";
import { getYearsOfExperience } from "../../utils/helper";
import { CV_PATH, NAV_OFFSET } from "../../utils/constants";

function HeroSection() {
  const facts = [`${getYearsOfExperience()}+ yrs shipping`, "zero → production", "AI-first"];

  return (
    <section id="hero" className="mx-auto w-full max-w-content px-6 pb-10 pt-28 md:pb-12 md:pt-32">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer(0.08)}>
          <motion.div variants={fadeUp}>
            <Sticker>
              <span className="h-1.5 w-1.5 rounded-full bg-[#111]" />
              currently @ Tubeiq
            </Sticker>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I'm Petar.
            <span className="mt-2 block text-3xl font-semibold leading-tight text-text-secondary sm:text-4xl lg:text-[2.6rem]">
              I build software that does the <span className="highlight">boring stuff</span> for you.
            </span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 text-base text-text-secondary md:text-lg">
            Full-stack engineer · .NET, Python & AI · Novi Sad, Serbia
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link to="contact" smooth duration={500} offset={NAV_OFFSET} className={buttonClasses("primary")}>
              Get in touch →
            </Link>
            <Button variant="ghost" href={CV_PATH} download>
              Download CV
            </Button>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-10 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-text-secondary">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-text">✦</span>
                {f}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[300px] md:max-w-none"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          <div className="card relative aspect-[4/5] overflow-hidden !bg-photo-bg">
            <div className="absolute inset-x-0 bottom-0 top-[12%] flex items-end justify-center">
              <img src={PetarImage} alt="Petar Komordžić" className="h-full w-auto object-contain object-bottom" />
            </div>
          </div>
          <Sticker tilt="right" className="absolute -right-3 top-6 !bg-surface !text-text">
            powered by coffee ☕
          </Sticker>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
