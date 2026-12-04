import { useLocation } from "react-router-dom"
import ReactMarkdown from "react-markdown";

const ProdoductDescription = () => {
    const location = useLocation()
    const question = location.state?.question
    const { title, difficulty, topics, description, link } = question
    let color = ""
    if (difficulty === "Easy") {
        color = "text-black font-semibold bg-green-500 rounded-lg w-15 h-8 p-1"
    } else if (difficulty === "Medium") {
        color = "text-black font-semibold bg-yellow-500 rounded-lg w-18 h-8 p-1"
    } else {
        color = "text-black font-semibold bg-red-500 rounded-lg w-15 h-8 p-1"
    }
    return (
        <div className="bg-gray-200 p-5">
            <div className="border-5 border-cyan-400 rounded-lg p-6">
                <div className="flex justify-between">
                    <h1 className="text-4xl text-black text-left font-bold">{title}</h1>
                    <p className={color}>{difficulty}</p>
                </div>
                <div className="mt-4 text-left">
                    <h1 className="text-black text-left font-semibold text-lg">Description</h1>
                    <article className="text-black prose max-w-none">
                        <ReactMarkdown>{description || ""}</ReactMarkdown>
                    </article>
                </div>
                <div className="mt-10 text-left">
                    <h1 className="text-black text-left font-semibold text-lg">Solution</h1>
                    <div className="flex flex-wrap gap-3 mt-3">
                        {Array.isArray(link) && link.map((item, index) => (
                            <a
                                key={index}
                                href={item.externalUrl}
                                target="_blank"
                            >
                                <button className="bg-cyan-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-cyan-700 transition">
                                    {item.platform || `Link ${index + 1}`}
                                </button>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProdoductDescription