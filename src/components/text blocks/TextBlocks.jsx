import "./TextBlocks.css"

const TextBlocks = ({text , bgColor="#dadada"}) => {
  return (
    <div className="textBlock" style={{backgroundColor:bgColor}}>
        {text}
    </div>
  )
}

export default TextBlocks