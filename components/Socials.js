// FRAMER-MOTION
import { motion } from "framer-motion";
// ICONS
import { RiLinkedinLine, RiGithubLine, RiMailLine } from "react-icons/ri";
import { FiDownload } from "react-icons/fi";
import { profile, socials } from "../data/site";

// Kept to the links a hiring manager actually checks.
const links = [
  { label: "LinkedIn", href: socials.linkedin, icon: <RiLinkedinLine /> },
  { label: "GitHub", href: socials.github, icon: <RiGithubLine /> },
  { label: "Email", href: `mailto:${profile.email}`, icon: <RiMailLine /> },
];

const Socials = () => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.1, delay: 0.5, ease: "easeInOut" }}
      className="flex items-center gap-x-4 sm:gap-x-5"
    >
      <div className="flex items-center gap-x-4 text-xl xl:text-2xl">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
            className="hover:text-accent transition-all duration-300"
          >
            {link.icon}
          </a>
        ))}
      </div>
      <a
        href={profile.cv}
        download={profile.cvFileName}
        className="flex items-center gap-x-1.5 rounded-full border border-white/30 px-3 py-1 text-sm xl:text-base hover:border-accent hover:text-accent transition-all duration-300"
      >
        <FiDownload />
        <span>CV</span>
      </a>
    </motion.div>
  );
};

export default Socials;
