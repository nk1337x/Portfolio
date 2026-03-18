import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
  TAchievement,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  mongodb,
  git,
  cpp,
  flutter,
  java,
  python,
  tensorflow,
  smveclogo,
  kmmhsslogo,
  syntom,
  zensafe,
  cubesat,
  awsCloudFoundationsCert,
  cresentCert,
  frontendDeveloperCert,
  googleArcadeCert,
  mlFoundationCert,
  pythonDataScienceCert,
  uipCert,
  wiserCert,
  colossusAchievement,
  hackTheHorizonAchievement,
  hackzionAchievement,
  impactxAchievement,
  innovatorsDayAchievement,
  techathonAchievement,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "academics",
    title: "Academics",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "achievements",
    title: "Achievements",
  },
  {
    id: "certifications",
    title: "Certifications",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "AI/ML Specialist",
    icon: web,
  },
  {
    title: "Computer Vision Engineer",
    icon: mobile,
  },
  {
    title: "FullStack Developer",
    icon: backend,
  },
  {
    title: "Generative AI Engineer",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Flutter",
    icon: flutter,
  },
  {
    name: "TensorFlow",
    icon: tensorflow,
  },
  {
    name: "C++",
    icon: cpp,
  },
  {
    name: "Git",
    icon: git,
  },
];

const experiences: TExperience[] = [
  {
    title: "B.Tech – Information Technology ",
    companyName: "Sri Manakula Vinayagar Engineering College",
    icon: smveclogo,
    iconBg: "#383E56",
    date: " 2024 - present",
    points: [
    "Currently pursuing undergraduate degree with a CGPA of 8.8.",
    "Focused on Artificial Intelligence, Machine Learning, and Full-Stack Development.",
    "Worked on real-world projects involving Computer Vision, Generative AI, and IoT systems.",
    "Actively participating in hackathons and technical competitions, securing multiple first prizes."
    ],
  },
  {
    title: "Higher Secondary Education (HSC)",
    companyName: "Krishnasamy Memorial Matriculation Higher Secondary School",
    icon: kmmhsslogo,
    iconBg: "#E6DEDD",
    date: "2023 – 2024",
    points: [
    "Completed Higher Secondary Education with 89%.",
    "Focused on core subjects including Mathematics, Physics, and Computer Science.",
    "Developed strong analytical and problem-solving skills.",
    "Built a foundation for pursuing higher studies in Information Technology.",
    ],
  },
  {
    title: "Secondary School Leaving Certificate (SSLC)",
    companyName: "Krishnasamy Memorial Matriculation Higher Secondary School",
    icon: kmmhsslogo,
    iconBg: "#383E56",
    date: "2021 – 2022",
    points: [
  "Completed SSLC with an overall score of 86%, demonstrating consistent academic performance.",
  "Built a strong foundation in core subjects such as Mathematics and Science.",
  "Developed early interest in technology, logical thinking, and problem-solving.",
  "Actively participated in academic and school-level activities, improving teamwork and communication skills."
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial: "Completed AWS Academy Cloud Foundations program.",
    name: "AWS Academy Graduate",
    designation: "Cloud Foundations",
    company: "AWS Academy",
    image: awsCloudFoundationsCert,
  },
  {
    testimonial: "Certificate earned for Cresent program completion.",
    name: "Cresent Certification",
    designation: "Program Completion",
    company: "Cresent",
    image: cresentCert,
  },
  {
    testimonial: "Verified frontend developer certification.",
    name: "Frontend Developer",
    designation: "Web Development",
    company: "Certification Program",
    image: frontendDeveloperCert,
  },
  {
    testimonial: "Achievement certificate from Google Arcade.",
    name: "Google Arcade",
    designation: "Challenge Achievement",
    company: "Google",
    image: googleArcadeCert,
  },
  {
    testimonial: "Machine Learning Foundation certification completed.",
    name: "Machine Learning Foundation",
    designation: "ML Basics",
    company: "Certification Program",
    image: mlFoundationCert,
  },
  {
    testimonial: "Python for Data Science course certification.",
    name: "Python for Data Science",
    designation: "Data Science",
    company: "Certification Program",
    image: pythonDataScienceCert,
  },
  {
    testimonial: "Certificate awarded for Wiser program completion.",
    name: "Wiser Certification",
    designation: "Program Completion",
    company: "Wiser",
    image: wiserCert,
  },
  {
    testimonial: "Certificate awarded for UIP program achievement.",
    name: "UIP Certification",
    designation: "Program Achievement",
    company: "UIP",
    image: uipCert,
  },
];

const projects: TProject[] = [
  {
    name: "SYNTOM",
    description:
      "Quantum brainwave-based security system that uses EEG signals and post-quantum cryptography for dynamic user-bound key generation. Built an interactive web interface for real-time authentication .",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "green-text-gradient",
      },
      {
        name: "flask",
        color: "pink-text-gradient",
      },
      {
        name: "quantum-computing",
        color: "blue-text-gradient",
      },
    ],
    image: syntom,
    sourceCodeLink: "https://github.com/",
  },
  {
    name: "ZENSAFE",
    description:
      "AI-powered CCTV surveillance system for real-time anomaly detection and intelligent video search. Developed dashboards for monitoring suspicious activities using computer vision and machine learning techniques.",
    tags: [
      {
        name: "mern",
        color: "blue-text-gradient",
      },
      {
        name: "computer-vision",
        color: "green-text-gradient",
      },
      {
        name: "machine-learning",
        color: "pink-text-gradient",
      },
      {
        name: "flutter",
        color: "blue-text-gradient",
      },
    ],
    image: zensafe,
    sourceCodeLink: "https://github.com/",
  },
  {
    name: "Mini Cube Satellite - UHI Monitoring",
    description:
      "IoT and machine learning-based system for Urban Heat Island (UHI) monitoring and prediction, environmental sensing, data visualization, predictive analytics, and climate monitoring for actionable insights.",
    tags: [
      {
        name: "iot",
        color: "blue-text-gradient",
      },
      {
        name: "machine-learning",
        color: "green-text-gradient",
      },
      {
        name: "data-analysis",
        color: "pink-text-gradient",
      },
    ],
    image: cubesat,
    sourceCodeLink: "https://github.com/",
  },
];

const achievements: TAchievement[] = [
  {
    name: "Colossus",
    category: "Hackathon - First Prize",
    description:
      "Secured First Prize at Colossus by delivering a strong hackathon solution under competitive time constraints.",
    image: colossusAchievement,
  },
  {
    name: "Hack the Horizon 2.0",
    category: "Hackathon - First Prize",
    description:
      "Won First Prize at Hack the Horizon 2.0 through rapid prototyping, effective teamwork, and impactful execution.",
    image: hackTheHorizonAchievement,
  },
  {
    name: "HackZion V2",
    category: "Hackathon - First Prize",
    description:
      "Achieved First Prize at HackZion V2 for building and presenting an innovative, solution-focused project.",
    image: hackzionAchievement,
  },
  {
    name: "ImpactX 3.0",
    category: "Hackathon - First Prize",
    description:
      "Earned First Prize at ImpactX 3.0 by demonstrating practical innovation and measurable real-world impact.",
    image: impactxAchievement,
  },
  {
    name: "Innovators Day",
    category: "Hackathon - First Prize",
    description:
      "Secured First Prize at Innovators Day with a creative and technically sound hackathon presentation.",
    image: innovatorsDayAchievement,
  },
  {
    name: "Techathon",
    category: "Hackathon - First Prize",
    description:
      "Won First Prize at Techathon by combining fast execution, technical depth, and strong collaboration.",
    image: techathonAchievement,
  },
];

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  achievements,
};
