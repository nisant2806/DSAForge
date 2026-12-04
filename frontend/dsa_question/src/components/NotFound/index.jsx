import Logo from "../../assets/Gemini_Generated_Image_53x0cx53x0cx53x0.png"

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] p-4 text-center">
            <img src={Logo} alt="Not Found" className="w-300  object-contain" />
        </div>
    )
}

export default NotFound