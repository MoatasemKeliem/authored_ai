import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import "../Style/adminNavbar.css"

const AdminNavbar = () => {
    const navigate = useNavigate()
    const { setUser } = useAuth()

    const logout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        setUser(null)
        navigate("/login")
    }

    return (
        <nav className='navbar'>
            <Link id='logo' to={"/home"}><h1>Authored AI</h1></Link>



            <ul className='nav-list'>
                <li className='nav-list-item'><NavLink className={"navLink"} to={"/home"}>Home</NavLink></li>
                <li className='nav-list-item'><NavLink className={"navLink"} to={"/articles"}>Articles</NavLink></li>
                <li className='nav-list-item'><NavLink className={"navLink"} to={"/authors"}>Authors</NavLink></li>
                <li className='nav-list-item'><NavLink className={"navLink"} to={"/admin"}>Admin</NavLink></li>
                <li className='nav-list-item'><button id='logoutButton' onClick={logout}>Logout</button></li>
            </ul>
        </nav>
    )
}

export default AdminNavbar
