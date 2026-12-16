export const projects = [
  {
    id: "dualmind",
    chapter: "01",
    title: "DualMind",
    description:
      "A full-stack cognitive gaming suite with ML-driven telemetry analytics.",
    technologies: ["React", "FastAPI", "Scikit-Learn"],
    repositoryUrl: "https://github.com/BandameediJayanth/Dual-Mind",
  },
  {
    id: "mlops",
    chapter: "02",
    title: "Self-Adaptive MLOps",
    description:
      "Automated ML lifecycle management with real-time data drift detection.",
    technologies: ["Docker", "CI/CD"],
    repositoryUrl:
      "https://github.com/BandameediJayanth/Auto-deployment-of-trained-models-Devops",
  },
  {
    id: "gaming-assistant",
    chapter: "03",
    title: "Gaming Assistant",
    description:
      "A scalable MERN analytics platform processing real-time gameplay data for strategy insights.",
    technologies: ["MERN Stack", "Analytics"],
    repositoryUrl: null,
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];
