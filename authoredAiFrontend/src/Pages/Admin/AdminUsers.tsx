import { useEffect, useState } from 'react'
import useUsers from '../../hooks/useUsers'
import type { UserUpdate } from '../../model/RegisterUserModel'
import "../../Style/adminUser.css"

const AdminUsers = () => {
    const { users, getUsers, updateUserRole, removeUser } = useUsers()
    const [selectedRoles, setSelectedRoles] = useState<{ [key: number]: string }>({})
    const url = "users/delete/:id"

    useEffect(() => {
        getUsers()
    }, [])

    const handleChange = (userId: number, newRole: string) => {
        setSelectedRoles(prev => ({ ...prev, [userId]: newRole }))
    }

    const handleSubmit = async (userId: number) => {
        const newRole = selectedRoles[userId]
        if (newRole) {
            await updateUserRole(userId, { role: newRole } as UserUpdate)
            getUsers()
        }
    }

    return (
        <section id='users-page'>
            <div id='all-users'>
                {
                    users.map((user) => {
                        return (
                            <div key={user.name} className='singleUser'>
                                <h2><span>Name: </span>{user.name}</h2>
                                <h3><span>email:</span> {user.email}</h3>
                                <h4><span>Role:</span> {user.role}</h4>
                                <form onSubmit={(e) => { e.preventDefault(); handleSubmit(user.id) }}>
                                    <select name="" id="" value={selectedRoles[user.id] ?? user.role.toLocaleLowerCase()} onChange={(e) => handleChange(user.id, e.target.value)}>
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                    <br />
                                    <button>Save New Role</button>
                                </form>
                                <button onClick={() => { removeUser(user.id).then(() => { getUsers() }) }} className='deleteButton'>Delete User</button>
                            </div>
                        )
                    })
                }
            </div>
        </section>
    )
}

export default AdminUsers
