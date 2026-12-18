import "./ScrollTexts.css";
const ScrollTexts = ({ user }) => {
  return (
    <div className="slider">
      <div className="slider-track">
        
          {user.skills.map((skill) => {
            return (<div className="slide">{skill}</div>);
          })}
       
        {/* Duplicate items */}
        
          {user.skills.map((skill) => {
            return (<div className="slide">{skill}</div>);
          })}
       
      </div>
    </div>
  );
};

export default ScrollTexts;
