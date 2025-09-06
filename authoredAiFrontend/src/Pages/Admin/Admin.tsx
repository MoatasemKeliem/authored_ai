import { Link } from 'react-router-dom'
import "../../Style/admin.css"

const Admin = () => {
    return (
        <section id='admin-page'>
            <div id='admin-section'>
                <h2>Admin page </h2>
                <div id='admin-links'>
                    <Link to={"/admin-article"}><button>Admin Article</button></Link>
                    <Link to={"/admin-users"}><button>Admin user</button></Link>
                </div>
            </div>
        </section>
    )
}

export default Admin
