import { useNavigate } from "react-router-dom"

const ProblemCard = ({ question, count }) => {
    const { title, difficulty, topics } = question
    const navigate = useNavigate()
    let color = ""
    if (difficulty === "Easy") {
        color = "text-green-500"
    } else if (difficulty === "Medium") {
        color = "text-yellow-500"
    } else {
        color = "text-red-600"
    }
    const description = () => {
        navigate("/question-description", { state: { question } })
    }

    return (
        <div>
            <div className="grid grid-cols-5 gap-3 border-1 h-14 items-center rounded-lg transition-all duration-50 delay-20 hover:bg-gray-50 hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-104">
                <p className="">{count}</p>
                <h1 className="text-black">{title}</h1>
                <p className={color}>{difficulty}</p>
                <p className="">{topics}</p>
                <button type="button" onClick={description} className="cursor-pointer">Action</button>
            </div>
        </div>
    )
}

export default ProblemCard
