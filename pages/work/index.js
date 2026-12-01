// COMPONENTS
import ProjectGrid from "../../components/ProjectGrid";
import Circles from "../../components/Circles";
import Bulb from "../../components/Bulb";
// MOTION
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

const Work = () => {
  return (
    <div className="bg-primary/30 xl:h-full relative overflow-hidden">
      <Circles />
      <Bulb />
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
              Selected work <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="max-w-[500px] mx-auto xl:mx-0"
            >
              Production products I&apos;ve built at{" "}
              <span className="text-accent font-semibold">
                Walee Technologies, NESL IT
              </span>{" "}
              and as a freelancer — fintech platforms, banking Mini Apps and
              edtech, used by{" "}
              <span className="text-white font-medium">200,000+ people</span>.
            </motion.p>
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
