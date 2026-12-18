import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Contact from "./pages/contact/Contact";
import { useState } from "react";
import BackgroundAudio from "./components/backgroundAudio/BackgroundAudio";

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");
 
const user = {
  name: "TANISHQ",
  fullname: "TANISHQ PAL",
  fullnameCamel: "Tanishq Pal",
  role: "Full Stack Developer",
  loc: "Delhi, IN",
  email: "tanishqpal175@gmail.com",

  summary:
    "I'm a full-stack developer who gets a little too excited about making complicated things feel simple. I care about the small details, the edge cases that everyone forgets, and shipping work that genuinely makes someone's day easier.",

  skills: [
    "UI/UX",
    "React.js",
    "Tailwind CSS",
    "TypeScript",
    "Spring / Spring Boot",
    "MVC",
    "Spring Security",
    "Spring Data JPA / Hibernate",
    "Git / GitHub",
    "React Native",
    "GSAP",
    "Node.js / Express.js",
    "Spring AI",
    "Microservices",
  ],

  images: ["/img1.jpeg", "/img2.jpeg"],

  projects: [
    {
      title: "Resumain",
      tags: [
        "JOB APPLICATION",
        "REACT",
        "TYPESCRIPT",
        "TAILWIND CSS",
        "REACT ROUTER",
        "VITE",
        "PUTER.JS",
        "DOCKER",
      ],
      description:
        "An AI-assisted resume builder that helps users tailor their profiles to job descriptions and improve their chances of getting shortlisted.",
      gitLink: "https://github.com/TAQNK/ai_Resume_Analyzer",
      dated: "Sep 10, 2026",
      image: "/project1.jpg",
    },

    {
      title: "MyDrive",
      tags: [
        "REACT 19",
        "NEXT.JS 15",
        "TYPESCRIPT",
        "APPWRITE",
        "SHADCN/UI",
        "CLOUD FILE STORAGE",
      ],
      description:
        "A cloud storage and file-sharing platform inspired by Google Drive.",
      gitLink: "https://github.com/TAQNK/my_drive",
      dated: "Ongoing",
      image: "/project2.jpg",
    },

    {
      title: "Qullix",
      tags: [
        "FULL-STACK",
        "JAVA",
        "JUNIT",
        "JWT",
        "LIBRARY MANAGEMENT SYSTEM",
        "MAVEN",
        "MOCKITO",
        "POSTGRESQL",
        "RBAC",
        "REACT",
        "REST API",
        "SPRING BOOT",
        "SPRING SECURITY",
        "TAILWIND CSS",
      ],
      description:
        "A full-stack library management application built with Java, Spring Boot, React and PostgreSQL. Qullix manages book catalogs, physical inventory, library members, borrowing, returns, and operational reporting through secure, role-based workspaces.",
      gitLink: "https://github.com/TAQNK/Library-Management-System",
      dated: "Nov 18, 2026",
      image: "/project3.jpg",
    },

    {
      title: "IPL Mojj",
      tags: [
        "JAVA",
        "SPRING BOOT",
        "SPRING BATCH",
        "SPRING DATA JPA",
        "REACT.JS",
        "HSQLDB",
        "AWS",
      ],
      description:
        "A full-stack IPL analytics dashboard displaying team statistics, match history, and wins and losses.",
      gitLink: "https://github.com/TAQNK/IPL_dashboard",
      dated: "Dec 20, 2026",
      image: "/project4.jpg",
    },
  ],
};



  return (
    <div>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <BackgroundAudio/>
      {currentPage === "home" ? (
        <Home setCurrentPage={setCurrentPage} user={user} />
      ) : (
        <Contact userEmail={user.email} />
      )}
    </div>
  );
};

export default App;
