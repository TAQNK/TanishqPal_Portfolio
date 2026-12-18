
import { useState, useEffect } from "react";

import {
  Smile,
  Star,
  UserRound,
  LayoutGrid,
  Diamond,
  Heart,
} from "lucide-react";

import dribble from "./../../assests/dribble.svg";
import instagram from "./../../assests/insta.svg";
import linkedIn from "./../../assests/linkedIn.svg";
import leetCode from "./../../assests/leetcode.svg";
import airTicket from "./../../assests/airTicket.svg";
import closeMenuBar from "./../../assests/close.svg";

import "./Navbar.css";

const navigationItems = [
  { label: "Home", icon: Star, id: "home", href: "#home" },
  { label: "About", icon: UserRound, id: "about", href: "#about" },
  { label: "Projects", icon: LayoutGrid, id: "projects", href: "#projects" },
  { label: "Recents", icon: Diamond, id: "activity", href: "#activity" },
];

const socialLinks = [
  {
    name: "instagram",
    icon: instagram,
    href: "https://www.instagram.com/tanishq_pal_0902/?hl=en",
  },
  {
    name: "linkedIn",
    icon: linkedIn,
    href: "https://www.linkedin.com/in/tanishqpal/",
  },
  {
    name: "dribble",
    icon: dribble,
    href: "https://dribbble.com/Thortann",
  },
  {
    name: "leetcode",
    icon: leetCode,
    href: "https://leetcode.com/u/tangama/",
  },
];

function Navbar({ currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // 1. Track active sections while scrolling
  useEffect(() => {
    if (currentPage !== "Home") return;

    const sections = navigationItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const activeSections = new Set();

    let observer;

    const createObserver = () => {
      observer?.disconnect();
      activeSections.clear();

      const height = window.innerHeight;
      const top = Math.round(height * 0.35);
      const bottom = height - top - 2;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              activeSections.add(entry.target.id);
            } else {
              activeSections.delete(entry.target.id);
            }
          });

          const currentSection = [...activeSections]
            .map((id) => sections.find((section) => section.id === id))
            .filter(Boolean)
            .sort(
              (a, b) =>
                a.getBoundingClientRect().top -
                b.getBoundingClientRect().top
            )[0];

          if (currentSection) {
            setActiveSection(currentSection.id);
          } else if (window.scrollY <= 2) {
            setActiveSection("home");
          }
        },
        {
          rootMargin: `-${top}px 0px -${bottom}px 0px`,
          threshold: 0,
        }
      );

      sections.forEach((section) => observer.observe(section));
    };

    createObserver();

    window.addEventListener("resize", createObserver);

    if (window.scrollY <= 2) {
      setActiveSection("home");
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", createObserver);
    };

  }, [currentPage]);
  const [pendingSection , setPendingSection] = useState(null);

  // 2. Handle section navigation
 const handleNavigation = (event, id) => {
  event.preventDefault();

  setActiveSection(id);
  setIsMenuOpen(false);

  // Unlock scrolling after closing mobile menu
  document.body.style.overflow = "";

  // Wait for menu state to update
  if(currentPage !== "home"){
    setPendingSection(id);
    setCurrentPage("home");
    return;
  }
  requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
};

useEffect(() => {
    if (currentPage !== "home") return;

    if (pendingSection) {
        requestAnimationFrame(() => {
            document.getElementById(pendingSection)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });

        setPendingSection(null);
    }
}, [currentPage, pendingSection]);


  // 3. Handle Contact page navigation
  const handleContact = (event) => {
    event.preventDefault();

    setCurrentPage("Contact");
    setIsMenuOpen(false);
  };


  // 4. Return to Home
  const handleHome = (event) => {
    event.preventDefault();

    setIsMenuOpen(false);

    if (currentPage !== "Home") {
      setCurrentPage("Home");
    } else {
      document.getElementById("home")?.scrollIntoView({
        behavior: "smooth",
      });
    }

    setActiveSection("home");
  };


  // 5. Close menu when Escape is pressed
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClose = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleClose);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleClose);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);


  // Restore Home scroll position when returning from Contact
  useEffect(() => {
    if (currentPage === "Home") {
      setActiveSection("home");
      window.scrollTo(0, 0);
    }
  }, [currentPage]);


  return (
    <header className="navbar">

      {/* TOP HEADER */}
      <div className="navbar-top">

        <a href="#home" className="brand" onClick={handleHome}>
          <Smile size={30} />
        </a>

        {/* SOCIAL LINKS AND CONTACT */}
        <div className="nav-actions">

          <div className="social-links">
            {socialLinks.map((socialLink) => (
              <a
                className={`social-icon ${socialLink.name.toLowerCase()}`}
                key={socialLink.name}
                href={socialLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={socialLink.name}
              >
                <img src={socialLink.icon} alt="" />
              </a>
            ))}
          </div>

          <a
            className={`contact-btn ${
              currentPage === "Contact" ? "active" : ""
            }`}
            href="#contact"
            onClick={handleContact}
          >
            <Heart size={19} fill="black" />
            <span>Contact</span>
          </a>

        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="menu-toogle"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <img src={isMenuOpen ? closeMenuBar : airTicket} alt="" />
        </button>

      </div>


      {/* DESKTOP NAVIGATION */}
      <nav className="nav-links" aria-label="Main Navigation">

        {navigationItems.map((navitem) => {
          const Icon = navitem.icon;

          const isActive =
            activeSection === navitem.id;

          return (
            <a
              key={navitem.id}
              href={navitem.href}
              className={`nav-item ${isActive ? "active" : ""}`}
              aria-current={isActive ? "location" : undefined}
              onClick={(event) => handleNavigation(event , navitem.id)}
            >
              <Icon
                className="lucide-shadow"
                size={21}
                strokeWidth={2.5}
                stroke="white"
                fill="black"
              />

              <span>{navitem.label.toUpperCase()}</span>
            </a>
          );
        })}

      </nav>


      {/* MOBILE NAVIGATION */}
      <div
        className={`mobile-navigation ${isMenuOpen ? "show" : ""}`}
        id="mobile-navigation"
        inert={!isMenuOpen}
      >

        <nav className="mobile-nav-links" aria-label="Mobile Navigation">

          {navigationItems.map((navitem) => {
            const Icon = navitem.icon;

            const isActive =
              currentPage === "Home" &&
              activeSection === navitem.id;

            return (
              <a
                key={navitem.id}
                href={navitem.href}
                className={`mobile-nav-item ${isActive ? "active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => handleNavigation(event, navitem.id)}
              >
                <Icon
                  size={23}
                  strokeWidth={2.5}
                  stroke="white"
                  fill="black"
                />

                <span>{navitem.label.toUpperCase()}</span>
              </a>
            );
          })}

        </nav>

        {/* MOBILE CONTACT */}
        <a
          href="#contact"
          className={`mobile-contact ${
            currentPage === "Contact" ? "active" : ""
          }`}
          onClick={handleContact}
        >
          <Heart size={18} fill="black" />
          <span>CONTACT</span>
        </a>

      </div>

    </header>
  );
}

export default Navbar;
