import Navbar from "./components/navbar/Navbar"
import Home from "./pages/home/Home"
import Contact from "./pages/contact/Contact"
import { useState } from "react"

const App = () => {
  const[currentPage , setCurrentPage] = useState("home");
  const user = {
    name : "TANISHQ",
    fullname:"TANISHQ PAL",
    fullnameCamel :"Tanishq Pal",
    role :"Full Stack Developer",
    loc : "Delhi,IN",
    email :"tanishqpal175@gmail.com",
    summary :"I'm a full stack devloper who gets a little too excited about making coplicated things feels simple. I care about the small details, the edge cases that everyone forgets, and shipping work that genuinly makes someone's day easier.",
    skills : ["UI/UX" , "React.js" ,"Tailwind","TypeScript","Spring/SpringBoot","MCV","Spring Security","Spring JPA/Hibernae","Git/Github","React Native","GSAP" , "Node.js/Express.js","Spring AI","Microservices"]
  }
  return (
    <div>
    <Navbar 
    currentPage={currentPage}
    setCurrentPage={setCurrentPage}
    />
    {currentPage === "home" ? <Home 
    setCurrentPage={setCurrentPage} user={user}/> : <Contact userEmail={user.email}/>  }
    </div>
  )
}

export default App