import { Project, Experience, Skill, Testimonial } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: "Neural Nexus Dashboard",
    description: "A real-time data visualization platform using D3.js and React for AI model monitoring.",
    tags: ["React", "TypeScript", "D3.js", "WebSockets"],
    link: "#",
    image: "https://picsum.photos/600/400?random=1"
  },
  {
    id: 2,
    title: "Quantum E-Commerce",
    description: "Next-gen shopping experience with AR product previews and AI recommendations.",
    tags: ["Next.js", "Tailwind", "Three.js", "OpenAI"],
    link: "#",
    image: "https://picsum.photos/600/400?random=2"
  },
  {
    id: 3,
    title: "Cyber Security Sentinel",
    description: "Automated threat detection system interface with dark mode first design.",
    tags: ["Vue", "Python", "FastAPI"],
    link: "#",
    image: "https://picsum.photos/600/400?random=3"
  }
];

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Senior Frontend Engineer",
    company: "TechNova AI",
    period: "2022 - Present",
    description: "Leading the frontend team in building generative AI interfaces. Improved performance by 40%."
  },
  {
    id: 2,
    role: "UI/UX Developer",
    company: "CyberSystems",
    period: "2019 - 2022",
    description: "Designed and implemented futuristic dashboards for cybersecurity clients using React."
  },
  {
    id: 3,
    role: "Junior Developer",
    company: "WebSolutions",
    period: "2017 - 2019",
    description: "Full stack development for e-commerce platforms using MERN stack."
  }
];

export const skills: Skill[] = [
  { name: "React / Next.js", level: 95, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "Tailwind CSS", level: 95, category: "frontend" },
  { name: "Node.js", level: 80, category: "backend" },
  { name: "Gemini API", level: 85, category: "ai" },
  { name: "Three.js", level: 70, category: "frontend" },
  { name: "Python", level: 75, category: "backend" },
  { name: "Figma", level: 85, category: "tools" }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Conner",
    role: "CTO at Skynet",
    text: "An absolute wizard with React. The interfaces built were not just functional, they were art.",
    avatar: "https://picsum.photos/100/100?random=4"
  },
  {
    id: 2,
    name: "Deckard Cain",
    role: "Project Manager",
    text: "Delivered the project ahead of schedule and the AI integration was seamless.",
    avatar: "https://picsum.photos/100/100?random=5"
  }
];
