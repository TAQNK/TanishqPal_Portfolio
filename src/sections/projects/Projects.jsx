import ProjectAnimated from "../../components/projectAnimated/ProjectAnimated"

import "./Projects.css"

const Projects = ({projects}) => {
  return (
    <div className="projects" id="projects">
      <div className="project-header">
        <div>explore my work</div>
        <h1 className="title">Featured works</h1>
          <div className="text-slip">A few products which i built and many more comming soon.</div>
      </div>

      <div className="projects-section">
          <ProjectAnimated projects={projects}/>
          
      </div>
    </div>
  )
}

export default Projects