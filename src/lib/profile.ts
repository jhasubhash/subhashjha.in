// Everything about Subhash that the home and About pages share.

export const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/scjha/" },
  { label: "GitHub", href: "https://github.com/jhasubhash" },
  { label: "X", href: "https://x.com/subhashjha333" },
  { label: "Email", href: "mailto:contact@subhashjha.in" },
];

export const servingWork = [
  {
    title: "The service",
    text: "The production backend that serves generative AI models: the service code, and the API contracts that several client teams build on.",
  },
  {
    title: "Kubernetes",
    text: "Models are deployed and managed on Kubernetes, with Helm charts and Argo handling delivery.",
  },
  {
    title: "Observability",
    text: "Prometheus and Grafana show how the service is behaving in production.",
  },
  {
    title: "Generated bindings",
    text: "LangGraph and LangChain agents write the code that binds a model to the service.",
  },
];

export const photoshopWork = [
  {
    title: "Image filters",
    text: "Clarity, Dehaze, Grain and Temperature/Tint, written in Halide and fast enough to preview while you drag the slider.",
  },
  {
    title: "Canvas rendering",
    text: "Tuned the CPU and GPU compositing pipeline that draws the canvas in real time, with shader prototypes in Metal.",
  },
  {
    title: "Content Authenticity",
    text: "Every edit, AI or not, is tracked and cryptographically signed, so an exported image can prove where it came from.",
  },
  {
    title: "Generative AI in the app",
    text: "Built and shipped generative AI workflows that sit directly inside the creative process.",
  },
  {
    title: "Cloud documents",
    text: "A cloud-native file format, conflict resolution and co-editing, so the same PSD opens on every device.",
  },
  {
    title: "Slack integration",
    text: "Designed, deployed and rolled out the AWS backend that connects Photoshop's collaboration workflows to Slack.",
  },
];

export const otherProducts = [
  {
    name: "Creative Cloud Web",
    years: "2020–23",
    text: "Vector tools that bring desktop-grade drawing to the browser.",
  },
  {
    name: "Adobe XD",
    years: "2019–20",
    text: "Led the web port: a desktop C++ codebase moved to WebAssembly, with a V8-to-Embind bridge that avoided a rewrite.",
  },
  {
    name: "Dreamweaver",
    years: "2017–19",
    text: "Bootstrap 4 support and Dockerized microservices, plus a Language Server Protocol prototype for Brackets.",
  },
  {
    name: "Illustrator",
    years: "2017",
    text: "Moved a legacy C++ interface framework to ES6.",
  },
  {
    name: "Embedded Print Engine",
    years: "2016–17",
    text: "Designed the multi-RIP architecture, which runs several print jobs side by side.",
  },
  {
    name: "Intel LTE modems",
    years: "2015–16",
    text: "Firmware for the measurement modules in the modem's physical layer.",
  },
];

export const agentWork = [
  {
    title: "An Instagram account run by agents",
    text: "I gave agents an empty account and one job: grow it. Once I stopped choosing the topics for them, 167 posts brought 1.25 million views and 2,447 followers in about a month.",
    href: "https://www.instagram.com/diffusedink/",
    cta: "See @diffusedink",
  },
  {
    title: "A small model that knows our services",
    text: "Fine-tuned to answer plain-English questions about 200+ internal services. Correct answers went from 10% to 95%, and it never invents a value.",
    href: "/blog/asking-my-services-questions",
    cta: "Read how it works",
  },
  {
    title: "An on-call agent",
    text: "It triages every alert, gathers the logs and metrics for that moment, and checks its own answer. Across 58 real incidents, a better harness let a mid-tier model match a frontier one in half the time.",
  },
];

export const patents = [
  {
    title: "Quantifying Generative AI Usage in Digital Content",
    text: "Pixel-level tracking of AI-generated and human-created content. A Source Info Mask (SIM) traces pixel origins across layers and operations, then computes a Generative AI Pixel Ratio at export.",
  },
  {
    title: "Light-Aware Dynamic Color Palette Generation",
    text: "Adjusts a colour palette to the lighting in a scene. Designers work with a single palette, and its shades and hues adapt to configurable light sources.",
  },
  {
    title: "Depth-Aware Dynamic Brush Engine",
    text: "A brush engine for surface-intelligent texture painting, where depth shapes how the brush lays texture on a surface.",
  },
];

export type Role = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
  stack: string;
};

export const roles: Role[] = [
  {
    title: "Senior Computer Scientist, AI model serving",
    company: "Adobe",
    period: "Jun 2026 – Present",
    bullets: [
      "Deploy and manage generative AI models in production on Kubernetes, with Helm, Argo CI/CD, Prometheus and Grafana.",
      "Built the backend service that serves them: the service code, and the API contracts used by multiple client teams.",
      "Use LangGraph and LangChain agents to generate model-binding code.",
    ],
    stack: "Python, Kubernetes, Helm, Argo, vLLM, LangGraph, LangChain, Prometheus, Grafana",
  },
  {
    title: "Senior Computer Scientist, Photoshop",
    company: "Adobe",
    period: "Jun 2023 – Jun 2026",
    bullets: [
      "Optimized Photoshop's CPU/GPU compositing pipeline for real-time canvas rendering.",
      "Built high-performance image filters (Clarity, Dehaze, Grain, Temperature/Tint) in Halide, with GPU shader prototypes in Metal.",
      "Architected Content Authenticity Initiative (CAI) instrumentation across all Photoshop workflows. Every edit is tracked and cryptographically signed for provenance at export.",
      "Designed and deployed a Slack-integration backend on AWS for Photoshop collaboration workflows.",
    ],
    stack: "C++, Python, Halide, Metal, AWS",
  },
  {
    title: "Computer Scientist 2",
    company: "Adobe",
    period: "Jul 2020 – Jun 2023",
    bullets: [
      "Engineered cloud document sync for Photoshop desktop: a cloud-native file format, conflict resolution, and co-editing for concurrent PSD access across devices.",
      "Implemented vector tooling for Creative Cloud Web, bringing desktop-grade drawing to the browser.",
    ],
    stack: "C++, JavaScript, WebAssembly",
  },
  {
    title: "Computer Scientist",
    company: "Adobe",
    period: "Jan 2019 – Jul 2020",
    bullets: [
      "Led the Adobe XD web port. Moved the desktop C++ codebase to WebAssembly with Emscripten, and built a V8-Embind bridge that reused the existing desktop bindings and avoided a full rewrite.",
    ],
    stack: "C++, JavaScript, WebAssembly, Emscripten/Embind, V8",
  },
  {
    title: "Senior Member of Technical Staff",
    company: "Adobe",
    period: "Mar 2017 – Jan 2019",
    bullets: [
      "Shipped Bootstrap 4 support in Adobe Dreamweaver and containerized its microservices with Docker.",
      "Prototyped Language Server Protocol integration for the Brackets code editor.",
      "Migrated Adobe Illustrator's legacy C++ UI framework to the ES6-based Torq framework.",
    ],
    stack: "C++, JavaScript, Docker",
  },
  {
    title: "Member of Technical Staff",
    company: "Adobe",
    period: "Mar 2016 – Mar 2017",
    bullets: [
      "Designed the multi-RIP architecture for the Adobe Embedded Print Engine, running multiple instances concurrently for higher throughput.",
      "Implemented multiDoc, which handles several jobs at once for better resource use.",
    ],
    stack: "C, C++, PostScript, PDF",
  },
  {
    title: "Firmware Engineer, LTE PHY",
    company: "Intel",
    period: "Jun 2015 – Mar 2016",
    bullets: [
      "Developed measurement modules for LTE modem firmware, supporting physical-layer signal processing and diagnostics.",
    ],
    stack: "C++",
  },
];

export const skills = [
  { label: "Languages", items: "C, C++, Python, JavaScript, TypeScript, Swift, PostScript" },
  { label: "Cloud and deployment", items: "Kubernetes, Helm, Argo CI/CD, Docker, AWS, Prometheus, Grafana" },
  { label: "AI", items: "Model serving, LLM inference with vLLM, diffusion models, LangGraph, LangChain, agentic workflows, fine-tuning" },
  { label: "Distributed systems", items: "Cloud document sync, conflict resolution, co-editing, distributed job processing" },
  { label: "Performance and graphics", items: "Halide, Metal, WebAssembly, CPU/GPU compositing" },
];
