// ICONS
import {
  HiHome,
  HiUser,
  HiViewColumns,
  HiRectangleGroup,
  HiBriefcase,
  HiEnvelope,
} from "react-icons/hi2";
// NEXT
import Link from "next/link";
import { useRouter } from "next/router";
// FRAMER-MOTION
import { motion } from "framer-motion";

export const navData = [
  { name: "home", path: "/", icon: <HiHome /> },
  { name: "about", path: "/about", icon: <HiUser /> },
  { name: "experience", path: "/experience", icon: <HiBriefcase /> },
  { name: "services", path: "/services", icon: <HiRectangleGroup /> },
  { name: "work", path: "/work", icon: <HiViewColumns /> },
  { name: "contact", path: "/contact", icon: <HiEnvelope /> },
];

const Nav = () => {
  const { pathname } = useRouter();
  return (
    <nav
      aria-label="Main"
      className="fixed z-50 bottom-0 inset-x-0 xl:inset-x-auto xl:right-[2%] xl:top-0 xl:flex xl:items-center"
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="flex items-center justify-around w-full bg-primary/80 backdrop-blur-md border-t border-white/10 px-1 sm:px-10 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]
          xl:flex-col xl:justify-center xl:gap-y-8 xl:w-14 xl:py-8 xl:px-0 xl:rounded-full xl:border xl:bg-white/10"
      >
        {navData.map((link) => {
          const active = link.path === pathname;
          return (
            <Link
              href={link.path}
              key={link.name}
              aria-label={link.name}
              aria-current={active ? "page" : undefined}
              className={`${
                active ? "text-accent" : "text-white"
              } relative flex flex-col items-center gap-y-1 min-w-[48px] group hover:text-accent transition-all duration-300`}
            >
              {/* TOOLTIP (desktop) */}
              <div className="absolute pr-14 right-0 top-1/2 -translate-y-1/2 hidden xl:group-hover:flex">
                <div className="bg-white text-primary relative flex items-center p-[6px] rounded-[3px]">
                  <div className="text-[12px] capitalize leading-none font-semibold whitespace-nowrap">
                    {link.name}
                  </div>
                  <div className="border-solid border-l-white border-l-8 border-y-[6px] border-y-transparent border-r-0 absolute -right-2"></div>
                </div>
              </div>
              {/* ICON */}
              <div className="text-[22px] sm:text-2xl xl:text-xl">{link.icon}</div>
              {/* LABEL (mobile / tablet) */}
              <span className="text-[10px] sm:text-xs capitalize leading-none xl:hidden">
                {link.name}
              </span>
            </Link>
          );
        })}
      </motion.div>
    </nav>
  );
};

export default Nav;
