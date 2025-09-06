import { Outlet } from 'react-router-dom'
import UserNavbar from './UserNavbar'
import LoggedOutNavbar from './LoggedOutNavbar'
import AdminNavbar from './AdminNavbar'
import { useAuth } from '../context/AuthContext'

const Layout = () => {


    const { user } = useAuth()

    return (
        <div>
            <header>
                {user && user.role === "admin" && <AdminNavbar />}
                {user && user.role === "user" && <UserNavbar />}
                {!user && <LoggedOutNavbar />}
            </header>
            <main><Outlet /></main>
            <footer></footer>
        </div>
    )
}

export default Layout
