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
  {
    label: "Home",
    icon: Star,
    href: "#home",
  },
  {
    label: "About",
    icon: UserRound,
    href: "#about",
  },
  {
    label: "Projects",
    icon: LayoutGrid,
    href: "#projects",
  },
  {
    label: "Recents",
    icon: Diamond,
    href: "#recents",
  },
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
    href: "www.linkedin.com/in/tanishqpal",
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


function Navbar({ currentPage , setCurrentPage}){
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // contact handle
  const handleContact =  (page) => {
    setCurrentPage(page);
    isMenuOpen?setIsMenuOpen(false):"";
  }

  // Close menu when Escape is pressed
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

  const handleNavigation =()=>{
    setCurrentPage("home");
    closeMenu();
  }

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar">

      {/* TOP HEADER */}
      <div className="navbar-top">

        {/* Brand */}
        <a href="#home" className="brand" onClick={closeMenu}>
          <Smile size={30} />
        </a>

        {/* Social links and contact */}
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

          <a className="contact-btn" href="#contact" onClick={handleContact}>
            <Heart size={19} fill="black" />
            <span>Contact</span>
          </a>

        </div>

        {/* Mobile toggle */}
        <button
          className="menu-toogle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <img
            src={isMenuOpen ? closeMenuBar : airTicket}
            alt=""
          />
        </button>

      </div>

      {/* DESKTOP NAVIGATION */}
      <nav className="nav-links" aria-label="Main Navigation">

        {navigationItems.map((navitem, index) => {
          const Icon = navitem.icon;

          return (
            <a
              key={navitem.label}
              href={navitem.href}
              className={`nav-item ${index === 0 ? "active" : ""}`}
              onClick={handleNavigation}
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

          {navigationItems.map((navitem, index) => {
            const Icon = navitem.icon;

            return (
              <a
                key={navitem.label}
                href={navitem.href}
                className={`mobile-nav-item ${index === 0 ? "active" : ""}`}
                onClick={handleNavigation}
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

        {/* Bottom contact */}
        <a
          href="#contact"
          className="mobile-contact"
          onClick={handleContact.bind(this ,"contact" )}
        >
          <Heart size={18} fill="black" />
          <span>CONTACT</span>
        </a>

      </div>

    </header>
  );
};


export default Navbar;