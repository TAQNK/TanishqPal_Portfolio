
import "./Footer.css"
const Footer = ({user}) => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <div>{user.fullname}</div>
          <div>@ {user.role}</div>
        </div>
        <div className="footer-top-right">
          <div className="footer-navbar">
            <a href="#Projects">Projects</a>
            <a href="#About">About</a>
            <a href="">Recents</a>
          </div>
          <div className="footer-socials">
            {/* social links same as main navbar */}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>@ {currentYear} {user.fullnameCamel}</div>
      </div>
    </div>
  )
}

export default Footer