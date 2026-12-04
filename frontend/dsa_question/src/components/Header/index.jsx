import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { FaBars, FaTimes } from "react-icons/fa"
import Logo from "../../assets/dsa-logo-dsa-letter-dsa-letter-logo-design-initials-dsa-logo-linked-with-circle-and-uppercase-monogram-logo-dsa-typography-for-technology-business-and-real-estate-brand-vector.jpg"

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const navigate = useNavigate()
    const toggleMenu = () => setIsOpen(!isOpen)
    const closeMenu = () => setIsOpen(false)
    const authUser = localStorage.getItem("token")
    const role = localStorage.getItem("role")

    const logout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("email")
        localStorage.removeItem("role")
        navigate("/login")
    }

    return (
        <>
            <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center relative">
                <div>
                    <Link to="/" onClick={closeMenu} className="flex items-center gap-3">
                        <img src={Logo} alt="logo" className="w-12 h-12 rounded-full object-cover" />
                        <span className="font-bold text-xl sm:text-2xl font-sans text-gray-900">DSA Path</span>
                    </Link>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    {role === "admin" ? (
                        <>
                            <Link to="/manageprob" className="text-gray-600 font-normal text-base lg:text-lg px-3 py-1.5 rounded-full transition-all delay-100 duration-100 ease-in-out hover:scale-110 hover:text-white hover:bg-[#7300A8] hover:shadow-xl shadow-cyan-500/75">Manage Problems</Link>
                            <Link to="/about" className="text-gray-600 font-normal text-base lg:text-lg px-3 py-1.5 rounded-full transition-all delay-100 duration-100 ease-in-out hover:scale-110 hover:text-white hover:bg-[#7300A8] hover:shadow-xl shadow-purple-500/50">About</Link>
                        </>
                    ) : <>
                        <Link to="/problems" className="text-gray-600 font-normal text-base lg:text-lg px-3 py-1.5 rounded-full transition-all delay-100 duration-100 ease-in-out hover:scale-110 hover:text-white hover:bg-[#7300A8] hover:shadow-xl shadow-cyan-500/75">Problems</Link>
                        <Link to="/roadmap" className="text-gray-600 font-normal text-base lg:text-lg px-3 py-1.5 rounded-full transition-all delay-100 duration-100 ease-in-out hover:scale-110 hover:text-white hover:bg-[#7300A8] hover:shadow-xl shadow-cyan-500/75">Roadmap</Link>
                        <Link to="/dashboard" className="text-gray-600 font-normal text-base lg:text-lg px-3 py-1.5 rounded-full transition-all delay-100 duration-100 ease-in-out hover:scale-110 hover:text-white hover:bg-[#7300A8] hover:shadow-xl shadow-cyan-500/75">Dashboard</Link>
                        <Link to="/About" className="text-gray-600 font-normal text-base lg:text-lg px-3 py-1.5 rounded-full transition-all delay-100 duration-100 ease-in-out hover:scale-110 hover:text-white hover:bg-[#7300A8] hover:shadow-xl shadow-purple-500/50">About</Link>
                    </>}
                </nav>
                <div className="hidden md:flex items-center gap-3">
                    {authUser ? (
                        <button
                            onClick={logout}
                            className="bg-red-600 border border-red-600 px-4 py-2 text-white rounded-lg font-semibold text-base font-sans transition-all delay-50 duration-300 easy-in hover:scale-110 hover:scale-x-110 hover:bg-white hover:text-blue-600 hover:shadow-xl shadow-cyan-600 hover:bg-red-700 cursor-pointer"
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="border border-gray-400 px-4 py-2 text-gray-800 rounded-lg font-semibold text-base font-sans transition-all delay-50 duration-200 ease-out hover:shadow-xl shadow-cyan-500/75 hover:scale-110 hover:bg-[#7300A8] hover:text-white hover:border-[#7300A8]"
                            >
                                Login
                            </Link>
                            <Link
                                to="/signup"
                                className="bg-blue-600 border border-blue-600 px-4 py-2 text-white rounded-lg font-semibold text-base font-sans transition-all delay-50 duration-300 easy-in hover:scale-110 hover:scale-x-110 hover:bg-white hover:text-blue-600 hover:shadow-xl shadow-cyan-600"
                            >
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
                <div className="md:hidden flex items-center">
                    <button
                        onClick={toggleMenu}
                        className="text-gray-700 focus:outline-none p-2"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                    </button>
                </div>
                {isOpen && (
                    <div className="absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-lg py-4 px-6 flex flex-col gap-4 md:hidden z-50">
                        <Link to="/problems" onClick={closeMenu} className="text-gray-700 font-medium text-lg hover:text-blue-600 py-1">Problems</Link>
                        <Link to="/roadmap" onClick={closeMenu} className="text-gray-700 font-medium text-lg hover:text-blue-600 py-1">Roadmap</Link>
                        <Link to="/dashboard" onClick={closeMenu} className="text-gray-700 font-medium text-lg hover:text-blue-600 py-1">Dashboard</Link>
                        <Link to="/About" onClick={closeMenu} className="text-gray-700 font-medium text-lg hover:text-blue-600 py-1">About</Link>
                        <div className="flex flex-col gap-3 pt-3 border-t border-gray-100">
                            {authUser ? (
                                <button
                                    onClick={() => {
                                        closeMenu()
                                        logout()
                                    }}
                                    className="bg-red-600 border border-red-600 py-2.5 text-white rounded-lg font-semibold text-base hover:bg-red-700 transition-colors cursor-pointer"
                                >
                                    Logout
                                </button>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        onClick={closeMenu}
                                        className="border border-gray-400 text-center py-2.5 rounded-lg font-semibold text-gray-800 hover:bg-[#7300A8] hover:text-white hover:border-[#7300A8]"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/signup"
                                        onClick={closeMenu}
                                        className="bg-blue-600 text-center py-2.5 rounded-lg font-semibold text-white hover:bg-blue-700"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </header >
            <hr className="border-gray-200" />
        </>
    )
}

export default Header