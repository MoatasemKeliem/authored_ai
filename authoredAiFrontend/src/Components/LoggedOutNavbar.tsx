import { Link, NavLink } from 'react-router-dom'
import "../Style/LoggedOutNavbar.css"

const LoggedOutNavbar = () => {



    return (
        <nav className='navbar'>
            <Link id='logo' to={"/"}><h1>Authored AI</h1></Link>



            <ul className='nav-list'>
                <li className='nav-list-item'><NavLink className={"navLink"} to={"/register"}>Register</NavLink></li>
                <li className='nav-list-item'><NavLink className={"navLink"} to={"/login"}>Login</NavLink></li>
            </ul>
        </nav>
    )
}

export default LoggedOutNavbar
