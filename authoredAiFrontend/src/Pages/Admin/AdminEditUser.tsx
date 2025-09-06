import { Link } from 'react-router-dom'
import useUsers from '../../hooks/useUsers'
import { useEffect } from 'react'

const AdminEditUser = () => {
    const { updateUserRole, users, getUsers } = useUsers()


    useEffect(() => {
        getUsers()
    })

    return (
        <div>
            <Link to={"/admin"}><button>Go back to admin</button></Link>
            <form action="">

            </form>
        </div>
    )
}

export default AdminEditUser
