import { DynamicIcon } from "lucide-react/dynamic";

function Navbar_icons(props) {
  return (
    <div className='nav__icons'>
      <div className="nav__icons__elements" style={props.style}>
          <DynamicIcon name={props.name} size={props.size} strokeWidth={props.strokeWidth} fill={props.fill}/>
          <h1>{props.iconName}</h1>
      </div>
     </div>
  )
}

export default Navbar_icons;