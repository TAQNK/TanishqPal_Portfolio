import "./PaperBox.css";
const PaperBox = ({ title, description }) => {
  return (
    <div className="box-wrapper">
      <div className="main-box">
        <span className="corner top-left"></span>
        <span className="corner top-right"></span>
        <span className="corner bottom-left"></span>
        <span className="corner bottom-right"></span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default PaperBox;
