// FRAMER-MOTION
import { motion } from "framer-motion";
// ICONS
import {
  RiWhatsappLine,
  RiInstagramLine,
  RiFacebookLine,
  RiLinkedinLine,
  RiGithubLine,
} from "react-icons/ri";
import { TbBrandFiverr } from "react-icons/tb";
import { FiDownload } from "react-icons/fi";
import { profile, socials } from "../data/site";

const links = [
  { label: "LinkedIn", href: socials.linkedin, icon: <RiLinkedinLine /> },
  { label: "GitHub", href: socials.github, icon: <RiGithubLine /> },
  { label: "WhatsApp", href: socials.whatsapp, icon: <RiWhatsappLine /> },
  { label: "Fiverr", href: socials.fiverr, icon: <TbBrandFiverr /> },
  { label: "Instagram", href: socials.instagram, icon: <RiInstagramLine /> },
  { label: "Facebook", href: socials.facebook, icon: <RiFacebookLine /> },
];

const Socials = () => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.1, delay: 0.5, ease: "easeInOut" }}
      className="flex items-center gap-x-3 sm:gap-x-5"
    >
      <div className="flex items-center gap-x-3 sm:gap-x-4 text-xl xl:text-2xl">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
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
        href={profile.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-x-1.5 rounded-full border border-white/30 px-3 py-1 text-sm xl:text-base hover:border-accent hover:text-accent transition-all duration-300"
      >
        <FiDownload />
        <span>Resume</span>
      </a>
    </motion.div>
  );
};

export default Socials;
