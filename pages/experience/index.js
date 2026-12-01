// MOTION
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
// COMPONENTS
import Circles from "../../components/Circles";
import Bulb from "../../components/Bulb";
import { experience } from "../../data/site";

const Experience = () => {
  return (
    <div className="bg-primary/30 xl:h-full relative overflow-hidden">
      <Circles />
      <Bulb />
      <div className="page-section">
        <div className="container mx-auto flex flex-col xl:flex-row gap-8 xl:gap-x-12 xl:h-full xl:max-h-[calc(100vh-200px)]">
          {/* TEXT */}
          <div className="text-center xl:text-left xl:w-[28%] shrink-0 xl:pt-8">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 mb-4"
            >
              Experience <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="max-w-[500px] mx-auto xl:mx-0"
            >
              2+ years building{" "}
              <span className="text-accent font-semibold">
                fintech and edtech products
              </span>{" "}
              in production — payments, banking Mini Apps, admin tools and
              SEO that ranks #1.
            </motion.p>
          </div>

          {/* TIMELINE */}
          <motion.ol
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="relative flex-1 xl:overflow-y-auto xl:pr-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent space-y-6"
          >
            {experience.map((job, i) => (
              <li key={`${job.company}-${job.period}`} className="relative pl-8 sm:pl-10 before:absolute before:left-[6px] before:top-4 before:-bottom-6 last:before:bottom-0 before:w-px before:bg-white/10">
                {/* DOT */}
                <span
                  className={`absolute left-0 top-2 w-3.5 h-3.5 rounded-full border-2 ${
                    i === 0
                      ? "bg-accent border-accent shadow-[0_0_12px_rgba(241,48,36,0.8)]"
                      : "bg-primary border-white/40"
                  }`}
                />
                <div className="rounded-xl bg-white/5 border border-white/10 p-4 sm:p-5 hover:border-accent/40 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                    <h3 className="text-base sm:text-lg font-semibold">
                      {job.role}{" "}
                      <span className="text-accent">@ {job.company}</span>
                    </h3>
                    <span className="text-xs sm:text-sm text-white/50 whitespace-nowrap">
                      {job.period} · {job.mode}
                    </span>
                  </div>
                  <ul className="space-y-1.5 mb-3">
                    {job.points.map((pt) => (
                      <li
                        key={pt}
                        className="text-[13px] sm:text-sm text-white/65 font-light leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent/70"
                      >
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] rounded-full bg-accent/10 text-accent/90 px-2.5 py-0.5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </div>
  );
};

export default Experience;
