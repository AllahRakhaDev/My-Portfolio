// IMPORTING FRAMER-MOTION
import { motion } from "framer-motion";

// A thin accent bar across the top of the screen: it sweeps in while the old
// page leaves, then fades out as the new page arrives.
const barVariants = {
  initial: { scaleX: 1, opacity: 1 },
  animate: {
    scaleX: 1,
    opacity: 0,
    transition: { duration: 0.4, delay: 0.1, ease: "easeOut" },
  },
  exit: {
    scaleX: [0, 1],
    opacity: 1,
    transition: { duration: 0.18, ease: "easeInOut" },
  },
};

const Transition = () => {
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left pointer-events-none bg-gradient-to-r from-accent via-[#e838cc] to-[#4a22bd] shadow-[0_0_12px_rgba(241,48,36,0.7)]"
      variants={barVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    />
  );
};

export default Transition;
