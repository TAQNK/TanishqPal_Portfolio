import About from "../../sections/about/About"
import Contact_Main from "../../sections/contact/Contact_Main"
import GitAndLeetCode from "../../sections/gitAndLeetcode/GitAndLeetCode"
import Hero from "../../sections/hero/Hero"
import Projects from "../../sections/projects/Projects"
import InversionBox from "../inversionBox/InversionBox"
import "./MainSection.css"
const MainSection = ({setCurrentPage , user}) => {
  return (
    <div id="mainSection">
      <Hero setCurrentPage={setCurrentPage} user={user}/>
      <About user={user}/>
      <Projects/>
      <GitAndLeetCode/>
      <Contact_Main setCurrentPage={setCurrentPage}/>

      <InversionBox/>
    </div>
  )
}

export default MainSection