import Hero from "../assets/hero.png"
import Navbar from "../Compoents/Navbar"

export default function Index(){



    return(
        <>
        <div className="realtive top-0">
            <img src={Hero} className="w-full h-[100vh] absolute top-0" alt="" />
            <div className="absolute top-0 z-50 w-full h-auto">
                <Navbar/>
            </div>
        </div>
        </>
    )
}