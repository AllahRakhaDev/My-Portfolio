// COMPONENTS
import ServiceGrid from "../../components/ServiceGrid";
import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
// MOTION
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

const Services = () => {
  return (
    <div className="bg-primary/30 xl:h-full relative overflow-hidden">
      <Circles />
      <div className="page-section">
        <div className="container mx-auto">
          <div className="flex flex-col xl:flex-row gap-8 xl:gap-x-12 xl:items-center">
            {/* TEXT */}
            <div className="text-center xl:text-left xl:w-[30%] shrink-0">
              <motion.h2
                variants={fadeIn("up", 0.2)}
                initial="hidden"
                animate="show"
                exit="hidden"
                className="h2 mb-4"
              >
                My Services <span className="text-accent">.</span>
              </motion.h2>
              <motion.p
                variants={fadeIn("up", 0.3)}
                initial="hidden"
                animate="show"
                exit="hidden"
                className="max-w-[500px] mx-auto xl:mx-0"
              >
                I specialise in{" "}
                <span className="text-accent font-semibold">
                  full stack development
                </span>{" "}
                — fast, secure and scalable products built with{" "}
                <span className="text-accent font-semibold">
                  Next.js, Node.js and NestJS
                </span>
                , from the first API to production on AWS.
              </motion.p>
            </div>
            {/* GRID */}
            <motion.div
              variants={fadeIn("down", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="w-full"
            >
              <ServiceGrid />
            </motion.div>
          </div>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Services;
