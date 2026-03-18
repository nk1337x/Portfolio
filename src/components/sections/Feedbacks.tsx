import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { testimonials } from "../../constants";
import { Header } from "../atoms/Header";
import { TTestimonial } from "../../types";
import { config } from "../../constants/config";
import { SectionWrapper } from "../../hoc";

const FeedbackCard: React.FC<TTestimonial> = ({
  testimonial,
  name,
  designation,
  company,
  image,
}) => (
  <motion.div
    className="bg-black-200 relative w-[280px] shrink-0 rounded-3xl border border-white/10 p-6 xs:w-[340px]"
  >
    <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-white/10 px-2 py-1 text-[10px] font-semibold tracking-[0.12em] text-white/90">
      CERTIFIED
    </span>

    <motion.div
      className="bg-black-100 mb-4 overflow-hidden rounded-xl"
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.25 }}
    >
      <img
        src={image}
        alt={`certificate-${name}`}
        className="h-[190px] w-full object-cover"
        loading="lazy"
      />
    </motion.div>

    <div className="mt-1">
      <p className="text-[15px] tracking-wider text-white">{testimonial}</p>
      <div className="mt-5">
        <p className="text-[16px] font-medium text-white">{name}</p>
        <p className="text-secondary mt-1 text-[12px]">
          {designation} • {company}
        </p>
      </div>
    </div>
  </motion.div>
);

type PreviewCertificate = Pick<TTestimonial, "name" | "image">;

const Feedbacks = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedCertificate, setSelectedCertificate] =
    useState<PreviewCertificate | null>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 640px)");
    setIsMobile(mediaQuery.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="bg-black-100 relative left-1/2 mt-12 w-[100dvw] -translate-x-1/2 overflow-x-clip px-2 py-2 sm:px-4 sm:py-4">
      <div className={`${styles.padding} bg-tertiary min-h-[300px] rounded-2xl`}>
        <Header useMotion={true} {...config.sections.feedbacks} />
      </div>
      <div className={`${styles.paddingX} -mt-20 pb-14`}>
        <div
          className={`certificate-train ${selectedCertificate ? "paused" : ""} ${
            isMobile ? "certificate-train-mobile hide-scrollbar" : ""
          }`}
        >
          <div className="certificate-track">
            {(isMobile ? [0] : [0, 1]).map((segment) => (
              <div className="certificate-segment" key={`segment-${segment}`}>
                {testimonials.map((cert, index) => (
                  <motion.div
                    key={`${segment}-${cert.name}-${index}`}
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 120, damping: 14 }}
                  >
                    <div
                      onClick={() => {
                        setSelectedCertificate({ name: cert.name, image: cert.image });
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedCertificate({ name: cert.name, image: cert.image });
                        }
                      }}
                      aria-label={`Open ${cert.name} certificate`}
                      className="cursor-pointer"
                    >
                      <FeedbackCard {...cert} />
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setSelectedCertificate(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:bg-white/20"
            onClick={() => setSelectedCertificate(null)}
          >
            Close
          </button>
          <img
            src={selectedCertificate.image}
            alt={`${selectedCertificate.name} certificate preview`}
            className="max-h-[90vh] max-w-[95vw] rounded-xl border border-white/15 object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default SectionWrapper(Feedbacks, "certifications");
