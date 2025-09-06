import axios from 'axios'
import { URL } from "../utils/URL"
import { useState } from 'react'
import type { User, UserUpdate } from '../model/RegisterUserModel'


const useUsers = () => {
    const [users, setUsers] = useState<User[]>([])
    const [user, setUser] = useState<User>()
    const token = localStorage.getItem("token")

    const getUsers = async () => {
        try {
            const response = await axios.get(`${URL}/management/users`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setUsers(response.data)
        } catch (error) {
            console.error("Couldn't get users", error)
            throw new Error()
        }
    }

    const updateUserRole = async (id: number, payload: UserUpdate) => {
        try {
            const response = await axios.patch(`${URL}/management/users/${id}/role`, payload, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setUser(response.data)
        } catch (error) {
            console.error("Couldn't update users", error)
            throw new Error()
        }
    }

    const removeUser = async (id: number) => {
        if (!id) return
        try {
            await axios.delete(`${URL}/management/users/delete/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
        } catch (error) {
            console.error("Couldn't delete user", error)
            throw new Error()
        }
    }

    return { getUsers, users, updateUserRole, user, removeUser }
}

export default useUsers
