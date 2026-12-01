// ICONS
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiPhp,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiMui,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiFastapi,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiDocker,
  SiAmazonaws,
  SiGit,
  SiVercel,
  SiSupabase,
  SiCloudflare,
  SiSocketdotio,
  SiStripe,
} from "react-icons/si";
import { HiAcademicCap } from "react-icons/hi2";
// REACT
import { useState } from "react";
import CountUp from "react-countup";
// COMPONENTS
import Circles from "../../components/Circles";
// MOTION
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
import { education } from "../../data/site";

const skillGroups = [
  {
    title: "Languages",
    items: [
      ["TypeScript", <SiTypescript key="ts" />],
      ["JavaScript", <SiJavascript key="js" />],
      ["Python", <SiPython key="py" />],
      ["C/C++", <SiCplusplus key="cpp" />],
      ["PHP", <SiPhp key="php" />],
    ],
  },
  {
    title: "Frontend",
    items: [
      ["React", <SiReact key="react" />],
      ["Next.js", <SiNextdotjs key="next" />],
      ["Redux / Zustand", <SiRedux key="redux" />],
      ["Tailwind CSS", <SiTailwindcss key="tw" />],
      ["Material UI", <SiMui key="mui" />],
    ],
  },
  {
    title: "Backend",
    items: [
      ["Node.js", <SiNodedotjs key="node" />],
      ["Express", <SiExpress key="express" />],
      ["NestJS", <SiNestjs key="nest" />],
      ["FastAPI", <SiFastapi key="fastapi" />],
      ["Socket.IO", <SiSocketdotio key="socket" />],
      ["Stripe / Plaid", <SiStripe key="stripe" />],
    ],
  },
  {
    title: "Databases",
    items: [
      ["MongoDB", <SiMongodb key="mongo" />],
      ["PostgreSQL", <SiPostgresql key="pg" />],
      ["MySQL", <SiMysql key="mysql" />],
      ["Prisma", <SiPrisma key="prisma" />],
      ["Redis", <SiRedis key="redis" />],
    ],
  },
  {
    title: "Cloud & Tools",
    items: [
      ["AWS", <SiAmazonaws key="aws" />],
      ["Docker", <SiDocker key="docker" />],
      ["Git", <SiGit key="git" />],
      ["Vercel", <SiVercel key="vercel" />],
      ["Supabase", <SiSupabase key="supabase" />],
      ["Cloudflare", <SiCloudflare key="cf" />],
    ],
  },
];

const tabs = ["skills", "education"];

const stats = [
  { end: 2, suffix: "+", label: "Years of experience" },
  { end: 3, suffix: "", label: "Companies" },
  { end: 20, suffix: "+", label: "Finished projects" },
];

const About = () => {
  const [tab, setTab] = useState("skills");
  return (
    <div className="bg-primary/30 xl:h-full">
      <Circles />
      <div className="page-section">
        <div className="container mx-auto flex flex-col xl:flex-row gap-10 xl:gap-x-12 items-center">
          {/* TEXT */}
          <div className="flex-1 flex flex-col text-center xl:text-left">
            <motion.h2
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 mb-4 xl:mb-6"
            >
              Building products that <span className="text-accent">matter</span>.
            </motion.h2>
            <motion.p
              variants={fadeIn("right", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="max-w-[560px] mx-auto xl:mx-0 text-[15px] sm:text-base mb-8 xl:mb-10"
            >
              I&apos;m a full stack engineer focused on{" "}
              <span className="text-accent font-semibold">fintech</span> and
              web platforms. I&apos;ve shipped payment integrations with Stripe
              &amp; Plaid, built NestJS services for an e-learning platform, and
              now build{" "}
              <span className="text-accent font-semibold">
                secure payment workflows
              </span>{" "}
              at Walee Technologies with Next.js, AWS and Redis.
            </motion.p>
            {/* COUNTERS */}
            <motion.div
              variants={fadeIn("right", 0.5)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="grid grid-cols-3 max-w-[520px] w-full mx-auto xl:mx-0"
            >
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`px-2 ${
                    i < stats.length - 1 ? "border-r border-white/10" : ""
                  }`}
                >
                  <div className="text-3xl xl:text-4xl text-accent font-extralight mb-1">
                    <CountUp start={0} end={s.end} delay={1} duration={4} />
                    {s.suffix}
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-[1px] leading-[1.4] text-white/80">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* TABS */}
          <motion.div
            variants={fadeIn("left", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex flex-col w-full xl:max-w-[52%]"
          >
            <div
              role="tablist"
              className="flex gap-x-6 mb-6 mx-auto xl:mx-0"
            >
              {tabs.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`${
                    tab === t ? "text-accent after:w-full" : "after:w-8"
                  } capitalize text-base sm:text-lg relative pb-1 after:h-[2px] after:bg-white after:absolute after:left-0 after:-bottom-1 after:transition-all after:duration-300`}
                >
                  {t}
                </button>
              ))}
            </div>

            {tab === "skills" ? (
              <div className="flex flex-col gap-y-4">
                {skillGroups.map((group) => (
                  <div
                    key={group.title}
                    className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4"
                  >
                    <div className="sm:w-[120px] shrink-0 text-xs uppercase tracking-widest text-white/50 sm:pt-2 text-center sm:text-left">
                      {group.title}
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                      {group.items.map(([name, icon]) => (
                        <span
                          key={name}
                          className="inline-flex items-center gap-x-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-xs sm:text-sm text-white/80 hover:border-accent/60 hover:text-white transition-colors"
                        >
                          <span className="text-accent text-sm sm:text-base">
                            {icon}
                          </span>
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-y-4">
                {education.map((e) => (
                  <div
                    key={e.title}
                    className="flex items-start gap-x-4 rounded-xl bg-white/5 border border-white/10 p-4 text-left"
                  >
                    <HiAcademicCap className="text-accent text-2xl shrink-0 mt-0.5" />
                    <div>
                      <div className="text-white">{e.title}</div>
                      <div className="text-sm text-white/50">{e.stage}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
