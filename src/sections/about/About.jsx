import TextDrawBox from "../../components/text_draw_box/TextDrawBox"
import "./About.css"
const About = ({user}) => {
  return (
    <div className="about" id="about">
      <TextDrawBox text={"what's up"} color="black"/>
      <p className="professional-summary">
        {user.summary}
      </p>
      <div className="about-img-container">
        <div className="about-img"></div>
        <div className="about-img"></div>
      </div>
      <div className="about-scroll-skills">
        {/* logic of scrolling animations of skills */}
      </div>
    </div>
  )
}

export default About