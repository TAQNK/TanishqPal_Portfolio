
import "./PolaroidCard.css";

function PolaroidCard({ image, text = new Date().getFullYear(), alt = "Portrait" }) {
  return (
   
      <div className="polaroid-card">

        <div className="polaroid-tape tape-left"></div>
        <div className="polaroid-tape tape-right"></div>

        <img
          src={image}
          alt={alt}
          className="polaroid-image"
        />

        <div className="polaroid-year">
          {text}
        </div>

      </div>
    
  );
}

export default PolaroidCard;
