type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    details: {
      email: string;
      mobile: string;
      whatsapp: string;
      github: string;
      linkedin: string;
    };
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    achievements: Required<TSection>;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Nidhin Portfolio",
    fullName: "Nidhin",
    email: "nidhins1807@gmail.com",
  },
  hero: {
    name: "Nidhin",
    p: ["I develop 3D visuals, user", "interfaces and web applications"],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    details: {
      email: "nidhins1807@gmail.com",
      mobile: "9361776167",
      whatsapp: "https://wa.me/919361776167",
      github: "https://github.com/nk1337x",
      linkedin: "https://www.linkedin.com/in/nidhin1805/",
    },
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "About.",
      content: `Motivated Information Technology undergraduate with experience in front-end development, machine learning, and
      computer vision, seeking opportunities to apply technical skills and problem-solving ability in a challenging industry
      environment`,
    },
    experience: {
      p: "My academic achievements",
      h2: "Academics.",
    },
    feedbacks: {
      p: "My professional credentials",
      h2: "Certifications.",
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `Following projects showcases my skills and experience through
    real-world examples of my work. Each project is briefly described to
    highlight my approach and outcomes. It reflects my ability to solve
    complex problems, work with different technologies,
    and manage projects effectively.`,
    },
    achievements: {
      p: "Moments that mattered",
      h2: "Achievements.",
      content: `A curated archive of first-prize wins across hackathons. Each card highlights a winning moment that reflects strong problem-solving, teamwork, and technical execution.`,
    },
  },
};
