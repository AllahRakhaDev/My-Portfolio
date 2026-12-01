// NEXT
import Link from "next/link";
// FRAMER-MOTION
import { motion } from "framer-motion";
// COMPONENTS
import Socials from "../components/Socials";
import { profile } from "../data/site";

const Header = () => {
  return (
    <header className="absolute top-0 inset-x-0 z-30">
      <div className="container mx-auto xl:pr-28">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-y-3 py-4 sm:py-6 xl:py-8">
          {/* NAME */}
          <Link href="/" aria-label="Go to home page">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.1, delay: 0.5, ease: "easeInOut" }}
              className="text-2xl md:text-3xl xl:text-4xl"
            >
              <div className="headerTitle">
                <span>{profile.name}</span>
                <span aria-hidden="true">{profile.name}</span>
              </div>
            </motion.div>
          </Link>
          {/* SOCIALS + RESUME */}
          <Socials />
        </div>
      </div>
    </header>
  );
};

export default Header;
