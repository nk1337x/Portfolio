import { BrowserRouter } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import {
  About,
  Achievements,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  IntroScreen,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";
import { useEffect } from "react";
import { useState } from "react";
import { config } from "./constants/config";

const App = () => {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  return (
    <BrowserRouter>
      <AnimatePresence>{showIntro && <IntroScreen onEnter={() => setShowIntro(false)} />}</AnimatePresence>
      <div className="bg-primary relative z-0">
        <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Achievements />
        <Feedbacks />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
