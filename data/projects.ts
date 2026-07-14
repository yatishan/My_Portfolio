export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageSrc: string; // New field for the asset path
  liveLink?: string;
  codeLink?: string;
}

export const projects: Project[] = [
  {
    title: "Moon Cafe — Food Ordering & Booking",
    description: "A full-stack food ordering and table reservation platform. Features a smooth user interface, modern routing, and an interactive frontend shopping cart handling asynchronous item persistence.",
    tags: ["Laravel", "Bootstrap CSS", "JavaScript", "Local Storage"],
    imageSrc: "/image/project1.jpg", 
    codeLink: "https://github.com/yatishan/Moon_Cafe.git"
  },
  {
    title: "AuraGlow — Skincare & Cosmetics E-Commerce",
    description: "A full-stack beauty e-commerce web app featuring a dynamic multi-tier product catalog, many-to-many checkout data pipelines, and an automated live stock inventory tracking system.",
    tags: ["PHP", "JavaScript", "Bootstrap", "MySQL"], // Fixed casing for PHP and MySQL
    imageSrc: "/image/project2.png", 
    codeLink: "https://github.com/yatishan/Skincare_And_Cosmetic_Shop",
    liveLink: "some"
  },
  {
    title: "Ticketwave — Event Ticket Reservation & Verification System",
    description: "A production-ready full-stack event ticketing platform. Features real-time seat locking mechanisms, secure UUID-based ticket token generation, dynamic SVG QR code rendering with client-side persistence, and an integrated live camera scanner for instant admin ticket verification.",
    tags: ["Laravel", "React", "TypeScript", "Bootstrap", "MySQL", "HTML5-QRcode"],
    imageSrc: "/image/project3.png", 
    codeLink: "https://github.com/yatishan/Ticketwave.git", 
    liveLink: "some"
  },
  {
    title: "Moon Cafe — Food Ordering & Booking",
    description: "A full-stack food ordering and table reservation platform. Features a smooth user interface, modern routing, and an interactive frontend shopping cart handling asynchronous item persistence.",
    tags: ["Laravel", "Bootstrap CSS", "JavaScript", "Local Storage"],
    imageSrc: "/image/project1.jpg", 
    codeLink: "https://github.com/yatishan/Moon_Cafe.git"
  },
];