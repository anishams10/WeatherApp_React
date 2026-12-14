import { DynamicIcon } from 'lucide-react/dynamic';
import Navbar_icons from './Navbar_icons';
import logo from '../assets/Logo/logo.png';
import '../index.css';

function Navbar() {
  return (
    <nav className="nav glass-card">
        <div className='logo'>
            <img style={{width:'52px'}} src={logo} alt="Logo" /> 
            <h1 style={{fontSize: '24px', fontWeight: 'bold'}}>Atmos</h1>
        </div>

       <div className='nav__icons'>
         <Navbar_icons style={{backgroundColor:'var(--accent)'}} name={"layout-dashboard"} size={24} strokeWidth={2} fill={'white'} iconName="Home"/>
         <Navbar_icons name={"compass"} size={24} strokeWidth={2} fill={'none'} iconName="Explore"/>
            <Navbar_icons name={"chart-no-axes-column-increasing"} size={24} strokeWidth={2} fill={'none'} iconName="Insights"/>
            <Navbar_icons name={"settings"} size={24} strokeWidth={2} fill={'none'} iconName="Settings"/>
       </div>
    </nav>
  )
}

export default Navbar