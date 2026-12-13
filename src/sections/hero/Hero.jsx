import TextBlocks from "../../components/text blocks/TextBlocks";
import "./Hero.css";
import { Dot,ArrowUpRight } from "lucide-react";
import locLoop from "./../../assests/loc-pin-loop.gif";
import devLoop from "./../../assests/devLoop.gif";
import TextSlips from "../../components/text slips/TextSlips";
import Flower from "../../assests/Flower.svg";
import Circle from "../../assests/circle.svg"
import TextDrawBox from "../../components/text_draw_box/TextDrawBox";
const Hero = ({setCurrentPage , user}) => {
  return (
    <div className="hero" >
      <div className="hero-name" data-inversion-area>
        <p>my name is </p>
        <div className="hero-random">
          <TextBlocks text={"Made things"} bgColor="#A4D9C1" />
          <TextBlocks text={"Sweat the details"} bgColor="#ECDCA8" />
        </div>
        <TextDrawBox text={user.name} color="#f16b45"/>
        <div className="base-heading">
          <Dot
            size={55}
            color="blue"
            style={{ flexShrink: 0, marginTop: "-10px" }}
          />
          <p>Open to work and good problems</p>
        </div>
        <div className="hero-random">
          <TextSlips
            title= {user.role}
            bgColor="#EFC246"
            logo={devLoop}
          />
          <TextSlips
            title={user.loc}
            bgColor="#ff4d8d"
            logo={locLoop}
          />
        </div>
      </div>
      <div className="hero-heading">
        Architecting the unseen,<img src={Flower} alt="flower-img"/> designing the unforgettable.<img src={Circle} alt="flower-img"/>
      </div>
      <button onClick={()=>{
        setCurrentPage("Contact");
      }} className="hero-contact"><div><ArrowUpRight size={20}/></div><p>Contact Me</p></button>
    </div>
  );
};

export default Hero;
