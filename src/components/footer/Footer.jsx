import { Dot } from "lucide-react";
import "./Footer.css";

import dribble from "./../../assests/dribble.svg";
import instagram from "./../../assests/insta.svg";
import linkedIn from "./../../assests/linkedIn.svg";
import leetCode from "./../../assests/leetcode.svg";

const Footer = ({ user }) => {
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

  const currentYear = new Date().getFullYear();

  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <div>{user.fullname}</div>
          <div>
            <Dot color="blue" size={40} />
            <span>@ {user.role}</span>
          </div>
        </div>
        <div className="footer-top-right">
          <div className="footer-navbar">
            <a href="#Projects">Projects</a>
            <a href="#About">About</a>
            <a href="">Recents</a>
          </div>
          <div className="footer-socials">
            {/* social links same as main navbar */}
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
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>
          @ {currentYear} {user.fullnameCamel}
        </div>
      </div>
    </div>
  );
};

export default Footer;
