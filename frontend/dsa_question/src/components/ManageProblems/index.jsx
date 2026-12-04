import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import ProblemCard from "../ProblemCard"

const ManageProblems = () => {
    const [problems, setProblems] = useState({})
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("")
    const [selectedTopics, setSelectedTopics] = useState([])
    const [selectedDifficulties, setSelectedDifficulties] = useState([])
    const [admin, setAdmin] = useState(false)
    const navigate = useNavigate()

    const role = localStorage.getItem("role")

    const API_URL = import.meta.env.VITE_API_URL
    useEffect(() => {
        const fetchProblems = async () => {
            try {
                const token = localStorage.getItem("token")
                const option = {
                    "method": "GET",
                    "headers": {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                }
                const url = await fetch(`${API_URL}/question`, option)
                const data = await url.json()
                if (!url.ok) {
                    alert(data.message)
                }
                setProblems(data)
            } catch (err) {
                setError("Error in fetching the problems.")
            } finally {
                setLoading(false)
            }
        }
        fetchProblems()
    }, [])
    const searchInput = (e) => {
        setSearch(e.target.value)
    }
    const handleTopicToggle = (topic) => {
        setSelectedTopics((prev) =>
            prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
        )
    }
    const handleDifficultyToggle = (difficulty) => {
        setSelectedDifficulties((prev) =>
            prev.includes(difficulty) ? prev.filter((d) => d !== difficulty) : [...prev, difficulty]
        )
    }
    const filteredQuestions = (problems.getquestion || []).filter((e) => {
        const matchesSearch = e.title?.toLowerCase().includes(search.toLowerCase())
        const matchesTopic = selectedTopics.length === 0 || selectedTopics.includes(e.topics)
        const matchesDifficulty = selectedDifficulties.length === 0 || selectedDifficulties.includes(e.difficulty)

        return matchesSearch && matchesTopic && matchesDifficulty
    })
    return (
        <div>
            <div className="bg-white min-h-[calc(100vh-64px)] grid grid-cols-6 flex overflow-hidden">
                <div className="col-span-1 bg-gray-200 p-4 h-full overflow-y-auto">
                    <div className="flex flex-col">
                        <h1 className="text-black">Topics</h1>
                        <ul className="flex flex-col gap-4 mt-4 ml-6 text-gray-600">
                            <li className="flex items-center gap-2 font-semibold">
                                <input
                                    type="checkbox"
                                    checked={selectedTopics.length === 0}
                                    onChange={() => setSelectedTopics([])}
                                    className="w-4 h-4 border border-gray-400 bg-transparent cursor-pointer"
                                /> All <span className="text-red-600">({problems.count})</span>
                            </li>
                            <li className="flex items-center gap-2 font-semibold">
                                <input
                                    type="checkbox"
                                    checked={selectedTopics.includes("Array")}
                                    onChange={() => handleTopicToggle("Array")}
                                    className="w-4 h-4 border border-gray-400 bg-transparent cursor-pointer"
                                /> Array <span className="text-gray-600">({problems.getquestion?.filter((p) => p.topics === "Array").length || 0})</span>
                            </li>
                            <li className="flex items-center gap-2 font-semibold">
                                <input
                                    type="checkbox"
                                    checked={selectedTopics.includes("Stack")}
                                    onChange={() => handleTopicToggle("Stack")}
                                    className="w-4 h-4 border border-gray-400 bg-transparent cursor-pointer"
                                /> Stack <span className="text-gray-600">({problems.getquestion?.filter((p) => p.topics === "Stack").length || 0})</span>
                            </li>
                            <li className="flex items-center gap-2 font-semibold">
                                <input
                                    type="checkbox"
                                    checked={selectedTopics.includes("Linked List")}
                                    onChange={() => handleTopicToggle("Linked List")}
                                    className="w-4 h-4 border border-gray-400 bg-transparent cursor-pointer"
                                /> Linked List <span className="text-gray-600">({problems.getquestion?.filter((p) => p.topics === "Linked List").length || 0})</span>
                            </li>
                            <li className="flex items-center gap-2 font-semibold text-md">
                                <input
                                    type="checkbox"
                                    checked={selectedTopics.includes("Dynamic Programming")}
                                    onChange={() => handleTopicToggle("Dynamic Programming")}
                                    className="w-4 h-4 border border-gray-400 bg-transparent cursor-pointer"
                                /> Dynamic Programming <span>({problems.getquestion?.filter((p) => p.topics === "Dynamic Programming").length || 0})</span>
                            </li>
                        </ul>
                        <h1 className="mt-15 text-black">Difficulty</h1>
                        <ul className="flex flex-col gap-4 mt-4 ml-6">
                            <li className="flex items-center gap-2 text-gray-900 font-semibold">
                                <input
                                    type="checkbox"
                                    checked={selectedDifficulties.includes("Easy")}
                                    onChange={() => handleDifficultyToggle("Easy")}
                                    className="w-4 h-4 border border-gray-400 bg-transparent cursor-pointer"
                                /> Easy
                            </li>
                            <li className="flex items-center gap-2 text-yellow-700 font-semibold">
                                <input
                                    type="checkbox"
                                    checked={selectedDifficulties.includes("Medium")}
                                    onChange={() => handleDifficultyToggle("Medium")}
                                    className="w-4 h-4 border border-gray-400 bg-transparent cursor-pointer"
                                /> Medium
                            </li>
                            <li className="flex items-center gap-2 text-red-500 font-semibold">
                                <input
                                    type="checkbox"
                                    checked={selectedDifficulties.includes("Hard")}
                                    onChange={() => handleDifficultyToggle("Hard")}
                                    className="w-4 h-4 border border-gray-400 bg-transparent cursor-pointer"
                                /> Hard
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="col-span-5 flex flex-col p-4 h-full overflow-y-auto">
                    {loading && <p>Loading questions...</p>}
                    {error && <p>{error}</p>}
                    {!loading && !error && problems.getquestion && (
                        <>
                            <div className="flex justify-between p-2 items-center">
                                <div className="">
                                    <h1 className="text-black font-bold text-left text-4xl mb-4">Question <span className="text-lg">({filteredQuestions.length})</span></h1>
                                    <p className="text-lg text-gray-500">A collection of problems to help you master in DSA.</p>
                                </div>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={searchInput}
                                    placeholder="Search the problem..."
                                    className="border-2 border-gray-600 rounded-lg w-1/3 text-black px-2 py-1"
                                />
                                {role === "admin" ? <button className="bg-blue-600 text-white font-semibold p-2 rounded-lg cursor-pointer transition-all duration-100 delay-50 ease-in-out hover:scale-110 hover:border-2 border-red-400 hover:bg-white hover:text-black hover:shadow-cyan-500/80" onClick={() => navigate("/addprob")}>Add a Problem</button> : null}

                            </div>
                            <div className="mx-2">
                                <div className="grid grid-cols-5 gap-3 border-2 bg-[#F8FAFC] rounded-lg p-2 font-semibold text-gray-700">
                                    <h1 className="">#</h1>
                                    <h1 className="">Title</h1>
                                    <h1 className="">Difficulty</h1>
                                    <h1 className="">Topics</h1>
                                    <h1 className="">Actions</h1>
                                </div>
                                {filteredQuestions.map((e, index) => (
                                    <ProblemCard key={e._id} question={e} count={index + 1} />
                                ))}
                                {filteredQuestions.length === 0 && (
                                    <p className="text-center text-gray-500 mt-6">No matching questions found.</p>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ManageProblems