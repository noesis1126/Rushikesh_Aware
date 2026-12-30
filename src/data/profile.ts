export const PROFILE = {
  name: "Rushikesh Aware",
  role: "Full Stack Developer",
  city: "Pune, India",
  email: "rushikeshaware11@gmail.com",
  phone: "+91 7057205190",
  whatsapp: "917057205190",
  resume: "/Rushikesh_Aware_Resume.pdf",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Rushikeshawar" },
  { label: "LinkedIn", href: "https://linkedin.com/in/rushikesh-aware-879946257" },
  { label: "LeetCode", href: "https://leetcode.com/u/Rushikesh_aware_" },
];

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const SKILLS: Record<string, string[]> = {
  Frontend: ["React.js", "TypeScript", "JavaScript", "Redux Toolkit", "Angular", "Tailwind CSS", "Bootstrap"],
  Backend: ["ASP.NET Core", "Node.js", "Express.js", "Entity Framework Core", "REST APIs", "Microservices", "WebRTC", "SignalR"],
  Mobile: ["Flutter", "Dart", "GetX", "Riverpod", "Firebase", "Google Maps SDK"],
  Databases: ["MySQL", "PostgreSQL", "SQL Server", "Firestore", "Redis"],
  "Cloud and tools": ["Microsoft Azure", "Azure DevOps", "Docker", "Git", "Postman", "Razorpay", "Stripe"],
  Languages: ["C#", "Java", "Python", "PHP", "SQL"],
};

export const EXPERIENCE = [
  {
    company: "MyTown Venture", role: "Full Stack Developer", period: "Jan 2026 to now",
    points: [
      "Build REST APIs with ASP.NET Core, Entity Framework Core and MySQL for a multi-role commerce and delivery platform.",
      "Build responsive React interfaces for business owners, shoppers, senders, transporters and couriers.",
      "Integrated Razorpay, JWT authentication and role-based access, and set up Azure App Service with CI/CD.",
    ],
  },
  {
    company: "Software Giant", role: "Full Stack Developer", period: "Feb 2025 to Jan 2026",
    points: [
      "Led development of Planet Crusader, a civic-tech mobile app under the Swachh Bharat Mission with 5,000+ users.",
      "Built the stack with Flutter, Node.js, Firebase and MySQL, handling 10,000+ requests a day at 99.9% uptime.",
      "Delivered GPS check-ins, offline sync, English and Hindi support and push notifications.",
    ],
  },
];

export const EDUCATION = [
  { title: "Master of Computer Applications", place: "MES IMCC, Pune", period: "2023 to 2025" },
  { title: "BBA in Computer Applications", place: "BMCC, Pune", period: "2019 to 2023" },
];

export const CERTS = [
  "Google Data Analytics Professional Certificate",
  "JavaScript Mastery, Geekster",
  "Java and MySQL, Core2Web",
  "200+ DSA problems solved on LeetCode and HackerRank",
];
