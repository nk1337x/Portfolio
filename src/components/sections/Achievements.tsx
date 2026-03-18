import { motion } from "framer-motion";

import { achievements } from "../../constants";
import { config } from "../../constants/config";
import { SectionWrapper } from "../../hoc";
import { TAchievement } from "../../types";
import { fadeIn } from "../../utils/motion";
import { Header } from "../atoms/Header";

type AchievementCardProps = {
  achievement: TAchievement;
  index: number;
};

const AchievementCard: React.FC<AchievementCardProps> = ({ achievement, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-tertiary shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
      tabIndex={0}
    >
      <div className="relative h-[280px] overflow-hidden">
        <img
          src={achievement.image}
          alt={achievement.name}
          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/90 via-black/65 to-black/10 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 group-focus-within:opacity-100">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/80">
            {achievement.category}
          </p>
          <h3 className="mt-2 text-[22px] font-black leading-[1.1] text-white">
            {achievement.name}
          </h3>
          <p className="text-secondary mt-2 text-[14px] leading-6">
            {achievement.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
};

const Achievements = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.achievements} />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="text-secondary mt-3 max-w-3xl text-[17px] leading-[30px]"
      >
        {config.sections.achievements.content}
      </motion.p>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {achievements.map((achievement, index) => (
          <AchievementCard
            key={achievement.name}
            achievement={achievement}
            index={index}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Achievements, "achievements");