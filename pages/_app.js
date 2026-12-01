import "../styles/globals.css";
// NEXT ROUTER
import { useRouter } from "next/router";
// IMPORTING COMPONENTS
import Layout from "../components/Layout";
import Transition from "../components/Transition";
import { pageVariants } from "../variants";
// IMPORTING FRAMER-MOTION
import { motion, AnimatePresence, MotionConfig } from "framer-motion";

// MYAPP FUNCTION
function MyApp({ Component, pageProps }) {
  const router = useRouter();
  return (
    // Respect the OS "reduce motion" setting
    <MotionConfig reducedMotion="user">
      <Layout>
        <AnimatePresence mode="wait">
          <motion.div
            key={router.route}
            className="xl:h-full"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Transition />
            <Component {...pageProps} />
          </motion.div>
        </AnimatePresence>
      </Layout>
    </MotionConfig>
  );
}

export default MyApp;
