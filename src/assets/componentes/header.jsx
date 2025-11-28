import './style_header.css';
import logo from '../../images/vite.png'


function Header () {
    return(
        <div className='header'>
            <div className='logo'><img src={'https://cdn-icons-png.flaticon.com/512/1077/1077114.png'} /><h1> Gestor de Negocio</h1></div>
            <div className='config'><img src={'https://cdn-icons-png.flaticon.com/512/484/484613.png'}/></div>
         </div>
    )
}
export default Header;