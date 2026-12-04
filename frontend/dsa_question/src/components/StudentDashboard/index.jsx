import { FaStopwatch, FaArrowRight, FaBook } from 'react-icons/fa'
import Img from "../../assets/Young.png"
import { useNavigate } from 'react-router-dom'

const StudentDashboard = () => {
    const navigate = useNavigate()
    const navigatePage = () => {
        navigate("/problems")
    }
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                <div className="sm:col-span-2 md:col-span-1 p-4 ml-12 my-30 text-left">
                    <p className="font-semibold bg-[#E6CFE6] w-fit flex items-center gap-2 px-3 py-1 rounded-full"><span><FaStopwatch /></span>Your DSA Journey Starts Here</p>
                    <div className="mt-6 mb-2">
                        <h1 className="text-5xl font-bold text-black">Learn DSA step by step with a <span className="text-[#8543FF]">structured roadmap</span></h1>
                    </div>
                    <p className="text-[#494457]">Unlock your coding potential with structured, bite-sized lessons and practice problems designed to build your skills progressively</p>
                    <div className='flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2'>
                        <button className="flex justify-between bg-[#280091] px-4 py-2 mx-5 rounded-lg cursor-pointer" onClick={navigatePage} type="button">Start Learning <span className='my-1 mx-1 ml-2 text-md '><FaArrowRight /></span></button>
                        <button className="border border-gray-600 px-2 py-2 mx-5 rounded-lg" type="button">View Roadmap</button>
                    </div>
                </div>
                <div className='col-span-1 mt-8'>
                    <img className='w-full max-w-md md:max-w-full h-auto object-contain' src={Img} alt="image" />
                </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mx-12'>
                <div className='flex flex-col items-start w-full md:col-span-1 lg:col-span-1 border border-gray-400 rounded-lg bg-white p-4 mb-6 shadow-md shadow-red-500'>
                    <p className='text-2xl mb-2 text-blue-500'><FaBook /></p>
                    <h2 className='text-xl font-semibold text-black'>Structured Path</h2>
                    <p className='font-semibold'>Topics arranged for begginers.</p>
                </div>
                <div className='flex flex-col items-start w-full md:col-span-1 lg:col-span-1 border border-gray-400 rounded-lg bg-white p-4 mb-6 shadow-md shadow-red-500'>
                    <p className='text-2xl mb-2 text-blue-500'><FaBook /></p>
                    <h2 className='text-xl font-semibold text-black'>Curated Problems</h2>
                    <p className='font-semibold'>Hand-glitched question with explanation.</p>
                </div>
                <div className='flex flex-col items-start w-full md:col-span-1 lg:col-span-1 border border-gray-400 rounded-lg bg-white p-4 mb-6 shadow-md shadow-red-500'>
                    <p className='text-2xl mb-2 text-blue-500'><FaBook /></p>
                    <h2 className='text-xl font-semibold text-black'>Track Progress</h2>
                    <p className='font-semibold'>See how far you've come.</p>
                </div>
                <div className='flex flex-col items-start w-full md:col-span-1 lg:col-span-1 border border-gray-400 rounded-lg bg-white p-4 mb-6 shadow-md shadow-red-500'>
                    <p className='text-2xl mb-2 text-blue-500'><FaBook /></p>
                    <h2 className='text-xl font-semibold text-black'>Beautiful UI</h2>
                    <p className='font-semibold'>Clean and distraction-free experience.</p>
                </div>
            </div>
        </div >
    )
}

export default StudentDashboard