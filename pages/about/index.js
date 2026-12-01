// ICONS
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiRedux,
  SiTailwindcss,
  SiMui,
  SiChartdotjs,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiFastapi,
  SiSocketdotio,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiPrisma,
  SiAmazonaws,
  SiDocker,
  SiPm2,
  SiVercel,
  SiCloudflare,
  SiSupabase,
  SiGit,
  SiStripe,
  SiMeta,
  SiRetool,
} from "react-icons/si";
import { HiAcademicCap, HiBuildingLibrary } from "react-icons/hi2";
// REACT
import { useState } from "react";
import CountUp from "react-countup";
// COMPONENTS
import Circles from "../../components/Circles";
import Bulb from "../../components/Bulb";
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
    ],
  },
  {
    title: "Frontend",
    items: [
      ["React", <SiReact key="react" />],
      ["Next.js (SSR/ISR)", <SiNextdotjs key="next" />],
      ["Angular", <SiAngular key="ng" />],
      ["Redux / Zustand", <SiRedux key="redux" />],
      ["Tailwind CSS", <SiTailwindcss key="tw" />],
      ["MUI", <SiMui key="mui" />],
      ["Chart.js", <SiChartdotjs key="chart" />],
    ],
  },
  {
    title: "Backend",
    items: [
      ["Node.js", <SiNodedotjs key="node" />],
      ["Express", <SiExpress key="express" />],
      ["NestJS", <SiNestjs key="nest" />],
      ["FastAPI", <SiFastapi key="fastapi" />],
      ["WebSockets", <SiSocketdotio key="socket" />],
    ],
  },
  {
    title: "Databases",
    items: [
      ["PostgreSQL", <SiPostgresql key="pg" />],
      ["MongoDB", <SiMongodb key="mongo" />],
      ["MySQL", <SiMysql key="mysql" />],
      ["Redis", <SiRedis key="redis" />],
      ["Prisma / TypeORM", <SiPrisma key="prisma" />],
    ],
  },
  {
    title: "Cloud & Tools",
    items: [
      ["AWS (EC2, S3)", <SiAmazonaws key="aws" />],
      ["Docker", <SiDocker key="docker" />],
      ["PM2", <SiPm2 key="pm2" />],
      ["Vercel", <SiVercel key="vercel" />],
      ["Cloudflare", <SiCloudflare key="cf" />],
      ["Supabase", <SiSupabase key="supabase" />],
      ["Git", <SiGit key="git" />],
    ],
  },
  {
    title: "Integrations",
    items: [
      ["Stripe", <SiStripe key="stripe" />],
      ["Plaid", <HiBuildingLibrary key="plaid" />],
      ["Meta APIs", <SiMeta key="meta" />],
      ["Retool", <SiRetool key="retool" />],
    ],
  },
];

const tabs = ["skills", "education"];

const stats = [
  { end: 2, suffix: "+", label: "Years in production" },
  { end: 200, suffix: "K+", label: "Verified users served" },
  { end: 4, suffix: "", label: "Banking Mini Apps" },
];

const About = () => {
  const [tab, setTab] = useState("skills");
  return (
    <div className="bg-primary/30 xl:h-full relative overflow-hidden">
      <Circles />
      <Bulb />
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
              Shipping products people <span className="text-accent">use</span>.
            </motion.h2>
            <motion.p
              variants={fadeIn("right", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="max-w-[560px] mx-auto xl:mx-0 text-[15px] sm:text-base mb-8 xl:mb-10"
            >
              I&apos;m a full stack developer with 2+ years building{" "}
              <span className="text-accent font-semibold">fintech</span> and{" "}
              <span className="text-accent font-semibold">edtech</span>{" "}
              products. At Walee Technologies I work on Quick Topups and built
              Mini Apps for four Pakistani banking and wallet apps. Before that
              I built Stripe &amp; Plaid payment APIs and NestJS services at NESL
              IT. I care about clean APIs, fast pages and SEO that actually
              ranks.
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
                      <div className="text-sm text-white/50">
                        {e.stage}
                        {e.detail && ` · ${e.detail}`}
                      </div>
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
