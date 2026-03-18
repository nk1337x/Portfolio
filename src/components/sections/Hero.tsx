import { useEffect, useState } from "react";

import nidhinPolyart from "../../assets/nidhin_polyart.jpeg";
import codImage from "../../assets/Cod.png";

const Hero = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });
  const [isMobile, setIsMobile] = useState(false);
  const spotlightRadius = "clamp(90px, 11vw, 170px)";

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 640px)");
    setIsMobile(mediaQuery.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <section className={`relative mx-auto h-screen w-full`}>
      <div
        className="absolute inset-0 overflow-hidden"
        onPointerEnter={() => !isMobile && setIsHovering(true)}
        onPointerMove={(e) => {
          if (!isMobile) handlePointerMove(e);
        }}
        onPointerLeave={() => !isMobile && setIsHovering(false)}
      >
        <img
          src={nidhinPolyart}
          alt="Nidhin polyart"
          className="h-full w-full object-cover"
          loading="eager"
        />

        {!isMobile && (
          <img
            src={codImage}
            alt="Nidhin cod portrait"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              clipPath: `circle(${isHovering ? spotlightRadius : "0px"} at ${spotlight.x}% ${spotlight.y}%)`,
              opacity: isHovering ? 1 : 0,
              transition: "opacity 90ms linear",
              willChange: "clip-path, opacity",
            }}
          />
        )}

      </div>

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 text-center">
        <h2 className="hero-quote max-w-4xl text-[clamp(1.3rem,3.9vw,3.575rem)] leading-[1.04] text-white drop-shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
          I code the calm-where
          <span className="block" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>
            systems feel like art.
          </span>
        </h2>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <a
          href="#about"
          aria-label="Scroll to About"
          className="inline-flex items-center justify-center text-4xl leading-none text-white"
        >
          &darr;
        </a>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-px w-full bg-gradient-to-r from-transparent via-white/70 to-transparent" />
    </section>
  );
};

export default Hero;
