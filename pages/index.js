// FRAMER-MOTION
import { motion } from "framer-motion";
import { fadeIn } from "../variants";
// NEXT
import Image from "next/image";
import Link from "next/link";
// COMPONENTS
import ProjectsBtn from "../components/ProjectsBtn";
import ParticlesContainer from "../components/ParticlesContainer";
import Bulb from "../components/Bulb";
import { profile } from "../data/site";
// ICONS
import { HiArrowRight } from "react-icons/hi2";
import { FiDownload } from "react-icons/fi";

const Home = () => {
  return (
    <div className="relative bg-primary/60 min-h-screen min-h-[100dvh] xl:min-h-0 xl:h-full overflow-hidden">
      {/* GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-black/30 to-black/10" />

      {/* RIGHT SIDE DECOR: explosion + particles */}
      <div className="absolute inset-0 xl:left-auto xl:right-0 xl:w-[800px]">
        <div className="hidden xl:block xl:bg-explosion xl:bg-cover xl:bg-no-repeat xl:bg-right w-full h-full absolute mix-blend-color-dodge translate-z-0 [mask-image:linear-gradient(to_right,transparent,black_30%)]" />
        <ParticlesContainer />
      </div>

      {/* DESKTOP PORTRAIT (cut-out, anchored to the bottom) */}
      <motion.div
        variants={fadeIn("up", 0.5)}
        initial="hidden"
        animate="show"
        exit="hidden"
        className="hidden xl:block absolute bottom-0 right-[12%] w-[380px] 2xl:w-[440px] pointer-events-none"
      >
        <Image
          src={profile.photo}
          alt={`${profile.name} portrait`}
          width={900}
          height={1072}
          priority
          sizes="440px"
          className="w-full h-auto [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
        />
      </motion.div>

      {/* CONTENT */}
      <div className="page-section xl:items-center">
        <div className="container mx-auto relative z-20">
          <div className="flex flex-col items-center text-center xl:items-start xl:text-left xl:max-w-[640px]">
            {/* MOBILE / TABLET PORTRAIT */}
            <motion.div
              variants={fadeIn("down", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="xl:hidden mb-6 sm:mb-8 relative w-40 h-40 sm:w-52 sm:h-52 rounded-full p-[3px] bg-gradient-to-tr from-accent via-[#e838cc] to-[#4a22bd] shadow-[0_0_60px_-10px_rgba(241,48,36,0.6)]"
            >
              <div className="relative w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#2e2257] to-primary">
                <Image
                  src={profile.photo}
                  alt={`${profile.name} portrait`}
                  fill
                  priority
                  sizes="(min-width: 640px) 208px, 160px"
                  className="object-cover object-top scale-110 translate-y-2"
                />
              </div>
            </motion.div>

            {/* EYEBROW */}
            <motion.p
              variants={fadeIn("down", 0.25)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[11px] sm:text-xs xl:text-[13px] text-accent font-medium mb-3"
            >
              {profile.role} · {profile.stack}
            </motion.p>

            {/* TITLE */}
            <motion.h1
              variants={fadeIn("down", 0.3)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="text-[28px] sm:text-4xl xl:text-[2.7rem] font-bold leading-[1.2]"
            >
              I build <span className="text-accent">fintech products</span>{" "}
              <br className="hidden sm:block" />
              used by 200,000+ people.
            </motion.h1>

            {/* SUBTITLE */}
            <motion.p
              variants={fadeIn("down", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="max-w-md sm:max-w-xl text-[15px] sm:text-lg mt-4 sm:mt-5"
            >
              Full stack developer at{" "}
              <span className="text-white font-medium">Walee Technologies</span>
              . I build Next.js and Node.js products — from Mini Apps inside
              Easypaisa, Zindagi, Askari and Digitt to Stripe &amp; Plaid
              payment backends. {profile.availability}.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={fadeIn("down", 0.5)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mt-7 flex flex-wrap items-center justify-center xl:justify-start gap-3"
            >
              <Link
                href="/work"
                className="group inline-flex items-center gap-x-2 rounded-full bg-accent px-6 py-3 text-sm sm:text-base font-medium hover:bg-accent/90 transition-all duration-300"
              >
                View my work
                <HiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <a
                href={profile.cv}
                download={profile.cvFileName}
                className="inline-flex items-center gap-x-2 rounded-full border border-white/30 px-6 py-3 text-sm sm:text-base hover:border-accent hover:text-accent transition-all duration-300"
              >
                <FiDownload />
                Download CV
              </a>
            </motion.div>

            {/* ROTATING BUTTON (desktop) */}
            <motion.div
              variants={fadeIn("down", 0.6)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="hidden xl:flex mt-8"
            >
              <ProjectsBtn />
            </motion.div>
          </div>
        </div>
      </div>

      {/* BULB (bottom-left, same as the Services page) */}
      <Bulb />
    </div>
  );
};

export default Home;
