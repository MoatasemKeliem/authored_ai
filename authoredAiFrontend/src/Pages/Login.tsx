import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
import { URL } from '../utils/URL'
import { useAuth } from '../context/AuthContext'
import "../Style/login.css"

const Login = () => {
    const [userEmail, setUserEmail] = useState("")
    const [userPassword, setUserPassword] = useState("")
    const navigate = useNavigate()
    const { setUser } = useAuth()

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        try {
            const loginCredentials = { email: userEmail, password: userPassword }
            const response = await axios.post(`${URL}/auth/login`, loginCredentials)

            localStorage.setItem("token", response.data.accessToken)
            const roleLowerCase = response.data.role.toLowerCase()

            const userData = { id: response.data.id, role: roleLowerCase, name: response.data.name, articles: response.data.articles }
            localStorage.setItem("user", JSON.stringify(userData))

            setUser(userData)
            navigate("/home")

        } catch (error) {
            console.error("coludn't login", error)
            throw new Error()
        }
    }


    return (
        <div className='page'>
            <form onSubmit={handleSubmit} className='form'>
                <h2>Login</h2>
                <label htmlFor="">Email <br />
                    <input type="email" name='email' value={userEmail} onChange={(e) => { setUserEmail(e.target.value) }} required /><br />
                </label>
                <label>Password <br />
                    <input type="password" name='password' value={userPassword} onChange={(e) => { setUserPassword(e.target.value) }} required /><br />
                </label>
                <div>
                    <button type='submit'>Login</button><br />
                    <Link to={"/register"}><button>Register</button> </Link>
                </div>
            </form>
        </div>
    )
}

export default Login
