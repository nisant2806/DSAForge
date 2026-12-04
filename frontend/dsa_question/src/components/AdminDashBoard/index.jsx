import { useState, useEffect } from 'react'

const AdminDashBoard = () => {
    const [userData, setUserData] = useState(null)
    const email = localStorage.getItem("email")
    const token = localStorage.getItem("token")
    const API_URL = import.meta.env.VITE_API_URL

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const options = {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                }
                const res = await fetch(`${API_URL}/user/get-user?email=${encodeURIComponent(email)}`, options)
                const data = await res.json()
                console.log(data)
                if (res.ok) {
                    setUserData(data.findByMailId)
                }
            } catch (err) {
                console.error("Failed to fetch user details:", err)
            }
        }

        if (token && email) {
            fetchDetails()
        }
    }, [email, token])

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="grid grid-cols-4 gap-4">
                <div className="col-span-2">
                    <h1 className="text-2xl font-bold">Welcome {userData?.name || "Admin"}</h1>
                </div>
                <div className="col-span-2">
                    <h1 className="">Welcome to Your Portal</h1>
                </div>
            </div>
        </div>
    )
}

export default AdminDashBoard
