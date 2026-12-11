import MainSection from "../../components/main/MainSection";
import Footer from "../../components/footer/Footer";
import "./Home.css"
const home = ({setCurrentPage , user}) => {
  return (
      <div id="home">
        <MainSection setCurrentPage={setCurrentPage} user={user}/>
        <Footer user={user}/>
      </div>
  );
};

export default home;
