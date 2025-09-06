import { useState, type FormEvent } from 'react'
import type { RegisterUser } from '../model/RegisterUserModel'
import axios from 'axios'
import { URL } from '../utils/URL'
import { useNavigate } from 'react-router-dom'
import "../Style/register.css"

const Register = () => {
    const [userRegister, setUserRegister] = useState<RegisterUser>({
        name: "",
        email: "",
        password: "",
        role: "User"
    })
    const navigate = useNavigate()


    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        try {
            const response = await axios.post(`${URL}/user/register`, userRegister)
            console.log(response.data)
            navigate("/login")
        } catch (error) {
            console.error("coludn't login", error)
            throw new Error()
        }
    }

    return (
        <div className="page">

            <form onSubmit={handleSubmit} className='form'>
                <h2>Register</h2>
                <label htmlFor="">
                    Name <br />
                    <input name='name' value={userRegister.name} type="text" onChange={(e) => { setUserRegister({ ...userRegister, name: e.target.value }) }} required /><br />
                </label>
                <label htmlFor="">
                    Email <br />
                    <input name="email" value={userRegister.email} type="email" onChange={(e) => { setUserRegister({ ...userRegister, email: e.target.value }) }} required /><br />
                </label>
                <label htmlFor="">
                    Password<br />
                    <input name="password" value={userRegister.password} type="password" onChange={(e) => { setUserRegister({ ...userRegister, password: e.target.value }) }} required /><br />
                </label>
                <select name="role" id="select" value={userRegister.role} onChange={(e) => { setUserRegister({ ...userRegister, role: e.target.value as "User" | "Admin" }) }} required>
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                </select>
                <button type='submit'>Register</button>
            </form>
        </div>
    )
}

export default Register
