import "./TextSlips.css"
const TextSlips = ({title="randomText"  , bgColor="red" , logo}) => {
  return (
    <div className="text-slip" style={{backgroundColor : bgColor}}>
        <img src={logo} alt="animation-logo"/>
        <p>{title}</p>
    </div>
  )
}

export default TextSlips