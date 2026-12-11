import About from "../../sections/about/About"
import Hero from "../../sections/hero/Hero"
import Projects from "../../sections/projects/Projects"
import "./MainSection.css"
const MainSection = ({setCurrentPage , user}) => {
  return (
    <div id="mainSection">
      <Hero setCurrentPage={setCurrentPage} user={user}/>
      <About user={user}/>
      <Projects/>
    </div>
  )
}

export default MainSection