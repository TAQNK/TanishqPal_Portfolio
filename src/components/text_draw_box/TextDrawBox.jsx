
import "./TextDrawBox.css"
const TextDrawBox = ({text , color}) => {
  return (
      <div className="name">
          <svg
            className="brush-border"
            viewBox="0 0 300 110"
            preserveAspectRatio="none"
          >
            <path
              d="M 5 6 Q 150 1 200 4 Q 298 1 291 12
         L 295 96 Q 290 102 200 98
         Q 70 104 6 96 Z"
            style={{stroke:color}}/>
          </svg>

          <h1>{text}</h1>
        </div>
  )
}

export default TextDrawBox