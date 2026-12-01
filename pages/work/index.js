// COMPONENTS
import ProjectGrid from "../../components/ProjectGrid";
import Circles from "../../components/Circles";
// MOTION
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
import { socials } from "../../data/site";

const Work = () => {
  return (
    <div className="bg-primary/30 xl:h-full">
      <Circles />
      <div className="page-section">
        <div className="container mx-auto flex flex-col xl:flex-row gap-8 xl:gap-x-12 xl:h-full xl:max-h-[calc(100vh-200px)]">
          {/* TEXT */}
          <div className="text-center xl:text-left xl:w-[26%] shrink-0 xl:pt-8">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 mb-4"
            >
              My Work <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="max-w-[500px] mx-auto xl:mx-0 mb-4"
            >
              A selection of{" "}
              <span className="text-accent font-semibold">
                personal and academic projects
              </span>{" "}
              — web apps, a browser extension, ML and games. Client work from
              my roles is listed under Experience.
            </motion.p>
            <motion.a
              variants={fadeIn("up", 0.35)}
              initial="hidden"
              animate="show"
              exit="hidden"
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-accent hover:underline"
            >
              More on GitHub →
            </motion.a>
          </div>
          {/* GRID */}
          <motion.div
            variants={fadeIn("down", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex-1 xl:overflow-y-auto xl:pr-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent"
          >
            <ProjectGrid />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Work;
