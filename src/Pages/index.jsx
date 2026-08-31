import Hero from "../assets/image.png"
import Navbar from "../Compoents/Navbar"

export default function Index() {



    return (
        <>
            <div>
                <div className="realtive top-0">
                    <img src={Hero} className="w-full h-[100vh] absolute top-0 object-cover" alt="" />
                    <div className="absolute top-0 z-50 w-full h-auto">
                        <Navbar />
                    </div>
                </div>

                <div className="relative top-[150px] md:top-[300px]  p-5 md:px-[100px]">
                    <h1 id="nav-brand" className="text-4xl my-3 lg:text-5xl">New Collections</h1>
                    <h1 id="big" className="text-4xl mb-3 md:text-6xl font-extrabold">Beautifully Crafted <br /> Modern Furniture</h1>
                    <h1 className="text-lg w-auto lg:w-[500px] md:text-xl">Bringing together nature and craftsmanship to create furniture that doesn’t simply fill a space, but gives it a soul.</h1>

                    <button className="border-2 border-black bg-white text-black transition-all hover:bg-black hover:text-white p-5 mt-4">EXPLORE NOW</button>
                </div>
            </div>
        </>
    )
}