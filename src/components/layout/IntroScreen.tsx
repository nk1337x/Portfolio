import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

type IntroScreenProps = {
  onEnter: () => void;
};

const IntroScreen: React.FC<IntroScreenProps> = ({ onEnter }) => {
  const hasExitedRef = useRef(false);

  const exitIntro = () => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    onEnter();
  };

  useEffect(() => {
    const timeout = window.setTimeout(exitIntro, 2200);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#03040d_0%,#100b24_100%)]">

      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <h1 className="select-none text-[clamp(1.05rem,4.6vw,3.6rem)] leading-none text-white">
          <span className="intro-brand-main">NIDHIN</span>
          <span className="intro-brand-signature text-[#dfd9ff]">S</span>
        </h1>

      </motion.div>
    </div>
  );
};

export default IntroScreen;
