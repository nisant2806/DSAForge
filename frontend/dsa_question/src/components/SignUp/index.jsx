import { useReducer } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const initialState = {
    name: "",
    email: "",
    password: "",
    college_name: "",
    state: "",
    error: null
}

const reduceHandler = (state, action) => {
    if (action.type === "SET_FIELD") {
        return {
            ...state,
            [action.field]: action.value,
            error: null
        }
    } else if (action.type === "SET_ERROR") {
        return {
            ...state,
            error: action.payload
        }
    } else {
        return state
    }
}
const Register = () => {
    const [state, dispatch] = useReducer(reduceHandler, initialState)
    const navigate = useNavigate()

    const dispatchHandle = (e) => {
        dispatch({ type: "SET_FIELD", field: e.target.name, value: e.target.value })
    }
    const API_URL = import.meta.env.VITE_API_URL
    const submitForm = async (e) => {
        e.preventDefault()
        if (!state.name || !state.email || !state.password || !state.state || !state.college_name) {
            dispatch({ type: "SET_ERROR", payload: "Enter all the required fields." })
        } else if (!state.email.includes("@")) {
            dispatch({ type: "SET_ERROR", payload: "Enter a valid Email ID." })
        } else if (state.password.length < 6 || state.password.length > 15) {
            dispatch({ type: "SET_ERROR", payload: "Password length must be between 6-15 charecters." })
        } else if (!state.password.match(/[A-Z]/)) {
            dispatch({ type: "SET_ERROR", payload: "Password cannot contain any upper case." })
        } else if (!state.password.match(/[!@#$%^&*]/)) {
            dispatch({ type: "SET_ERROR", payload: "Password must contain atleast one special chanrater." })
        } else if (!state.password.match(/[0-9]/)) {
            dispatch({ type: "SET_ERROR", payload: "Password must contain atleast one numeric value." })
        } else {
            try {
                const details = {
                    name: state.name,
                    email: state.email,
                    password: state.password,
                    collegeName: state.college_name,
                    state: state.state
                }
                const option = {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(details)
                }
                const url = `${API_URL}/user/add-user`
                const response = await fetch(url, option)
                const data = await response.json()
                if (response.ok === true) {
                    navigate("/login")
                } else {
                    console.log("Error in submmiting the form.")
                }
            } catch (e) {
                console.log(e)
            }
        }
    }

    return (
        <div className="flex items-center justify-center mt-9 mb-5">
            <div className="bg-slate-400 w-110 p-4 rounded-lg shadow-xl shadow-cyan-900/75">
                <div className=''>
                    <h1 className='text-slate-800 font-bold text-4xl mb-4'>Create Account</h1>
                    <p className="text-black text-md">Already Registered as User? <Link className="text-blue-500" to="/login">Login</Link></p>
                </div>
                <div>
                    <form className='flex flex-col gap-3 mt-5' onSubmit={submitForm}>
                        {state.error && <p className="text-red-600">{state.error}</p>}
                        <label className='text-black font-semibold'>Name</label>
                        <input type="text" name="name" placeholder='Full Name' value={state.name} onChange={dispatchHandle} className='pl-2 mx-9 h-7 text-black bg-gray-400 border-1 border-red-400 hover:ring-2 hover:ring-yellow-400 rounded-md cursor-pointer' />
                        <label className='text-black font-semibold'>Email</label>
                        <input type="text" name="email" placeholder='Email ID' value={state.email} onChange={dispatchHandle} className='pl-2 mx-9 h-7 text-black bg-gray-400 border-1 border-red-400 hover:ring-2 hover:ring-yellow-400 rounded-md cursor-pointer' />
                        <label className='text-black font-semibold'>Password</label>
                        <input type="password" name="password" placeholder='Password' value={state.password} onChange={dispatchHandle} className='pl-2 mx-9 h-7 text-black bg-gray-400 border-1 border-red-400 hover:ring-2 hover:ring-yellow-400 rounded-md cursor-pointer' />
                        <label className='text-black font-semibold'>College Name</label>
                        <input type="text" name="college_name" placeholder='Your College Name' value={state.college_name} onChange={dispatchHandle} className='pl-2 mx-9 h-7 text-black bg-gray-400 border-1 border-red-400 hover:ring-2 hover:ring-yellow-400 rounded-md cursor-pointer' />
                        <label className='text-black font-semibold'>State</label>
                        <input type="text" name="state" placeholder='Current Living In' value={state.state} onChange={dispatchHandle} className='pl-2 mx-9 mb-6 h-7 text-black bg-gray-400 border-1 border-red-400 hover:ring-2 hover:ring-yellow-400 rounded-md cursor-pointer' />
                        <button type="submit" className='self-center bg-blue-600 text-white h-7 w-32 rounded-md cursor-pointer mx-9 transition-all delay-50 duration-200 ease-out hover:bg-gray-200 hover:text-blue-900 hover:border-1 border-blue-900 hover:scale-110 hover:shadow-lg shadow-cyan-400'>Register</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register