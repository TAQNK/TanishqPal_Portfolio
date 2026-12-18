import PolaroidCard from "../../components/polaroidCard/PolaroidCard"
import ScrollTexts from "../../components/scrollTexts/ScrollTexts"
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
        <PolaroidCard image={user.images[0]}/>
        <PolaroidCard image={user.images[1]} text={"Me here only"}/>
      </div>
      <ScrollTexts user={user}/>
    </div>
  )
}

export default About