import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

const Login = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [passwordError, setPasswordError] = useState("")
    const [emailError, setEmailError] = useState("")
    const [error, setError] = useState("")
    const API_URL = import.meta.env.VITE_API_URL

    const enterEmail = (e) => {
        setEmail(e.target.value)
    }

    const enterPassword = (e) => {
        setPassword(e.target.value)
    }

    const submitForm = async (e) => {
        e.preventDefault()

        setEmailError("")
        setPasswordError("")

        let success = true;

        if (!email) {
            setEmailError("Please Enter Email.")
            success = false
        } else if (email !== "") {
            setEmailError("")
            success = true
        }

        if (!password) {
            setPasswordError("Enter Password.")
            success = false
        } else if (password !== "") {
            setPasswordError("")
            success = true
        }

        if (success) {
            try {
                const details = { email, password }
                const options = {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(details)
                }
                const response = await fetch(`${API_URL}/user/login`, options)
                const data = await response.json()
                console.log(data)
                console.log(data.role)
                if (response.ok == true) {
                    localStorage.setItem("token", data.token)
                    localStorage.setItem("email", email)
                    localStorage.setItem("role", data.role)
                    if (data.role === "student") {
                        navigate("/studash")
                    } else if (data.role === "admin") {
                        navigate("/admin")
                    }
                } else {
                    setError(data.message)
                }
            } catch (e) {
                console.log("Network Error", e)
            }
        }

    }

    return (
        <div className="flex items-center justify-center mt-8 p-8">
            <div className="h-85 w-80 bg-gray-400 p-8 rounded-lg shadow-lg shadow-cyan-500">
                <h1 className="text-black text-5xl font-bold text-shadow-2xs text-shadow-sky-300 mb-6">Login</h1>
                <div className="flex flex-col">
                    <form className="" onSubmit={submitForm}>
                        <input type="text" placeholder="Email Id" value={email} onChange={enterEmail} className="w-full text-black border border-gray-300 rounded-md p-1 mb-2 mt-4 hover:shadow-xs shadow-yellow-400" />
                        {emailError && <p className="text-red-600">{emailError}</p>}
                        <input type="password" placeholder="Password" value={password} onChange={enterPassword} className="w-full text-black border border-gray-300 rounded-md p-1 mt-2 hover:shadow-xs shadow-yellow-400" />
                        {passwordError && <p className="text-red-600">{passwordError}</p>}
                        {error && <p className="text-red-600">{error}</p>}
                        <button type="submit" className="w-full cursor-pointer text-black mt-6 bg-blue-600 rounded-lg p-1 font-semibold">Submit</button>
                    </form>
                    <div className="mt-4">
                        <p className="text-md text-black">Not a User? <Link to="/signup" className="text-blue-600">Sign Up</Link></p>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Login