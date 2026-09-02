import Hero from "../assets/image.jpg"
import Navbar from "../Compoents/Navbar"
import Table from "../assets/table.jpeg"

export default function Index() {



    return (
        <>
            <div className="static">
                <div className="realtive top-0 w-full h-[100vh]">
                    <img src={Hero} className="w-full h-full absolute top-0 object-cover" alt="" />
                    <div className="absolute top-0 z-50 w-full h-auto">
                        <Navbar />
                    </div>
                </div>

                <div className="absolute  top-[150px] md:top-[300px]  p-5 md:px-[100px]">
                    <h1 id="nav-brand" className="text-4xl my-3 lg:text-5xl text-white">New Collections</h1>
                    <h1 id="big" className="text-4xl text-white mb-3 md:text-6xl font-extrabold">Beautifully Crafted <br /> Modern Furniture</h1>
                    <h1 className="text-lg text-white w-auto lg:w-[500px] md:text-xl">Bringing together nature and craftsmanship to create furniture that doesn’t simply fill a space, but gives it a soul.</h1>

                    <button className="border-2  border-black bg-white text-black transition-all hover:bg-black hover:text-white p-5 mt-4">EXPLORE NOW</button>
                </div>
            </div>

            <div className="w-full h-auto bg-[#F8F9FA] flex  justify-center items-center">
                <div className="w-[90%] h-auto flex flex-col m-5 bg-white shadow-2xl flex flex-col items-center justify-center lg:flex-row rounded-2xl">
                    <div className="w-[90%]  h-auto p-3 m-4 flex flex-col gap-4 justify-center items-center text-center">
                        <h1 className="text-4xl text-amber-900"><i class="ri-thumb-up-line"></i></h1>
                        <h1 className="font-bold text-2xl">High Quality</h1>
                        <h1 className="text-lg">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium commodi fuga esse tenetur?</h1>
                    </div>


                    <div className="w-[90%]  h-auto p-3 m-4 flex flex-col gap-4 justify-center items-center text-center">
                        <h1 className="text-4xl text-amber-900"><i class="ri-truck-line"></i></h1>
                        <h1 className="font-bold text-2xl">Fast Delivery</h1>
                        <h1 className="text-lg">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium commodi fuga esse tenetur?</h1>
                    </div>


                    <div className="w-[90%]  h-auto p-3 m-4 flex flex-col gap-4 justify-center items-center text-center">
                        <h1 className="text-4xl text-amber-900"><i class="ri-shield-flash-fill"></i></h1>
                        <h1 className="font-bold text-2xl">Best Warranty</h1>
                        <h1 className="text-lg">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium commodi fuga esse tenetur?</h1>
                    </div>
                </div>
            </div>

            <div className="w-full h-auto p-[100px] bg-[#F8F9FA]">
                <div className="w-full h-auto flex  justify-center items-center flex-col gap-4 text-center">
                    <h1 id="nav-brand" className="text-6xl font-bold">Categories</h1>
                    <h1>Check out latest updates</h1>
                </div>
            </div>

            <div className="bg-[#F8F9FA] w-full h-auto flex flex-wrap justify-center items-center content-center">
                <div className="w-full md:w-[80%] lg:w-[40%] h-auto flex p-5">
                    <div className="w-[50%] h-[350px] md:w-[80%] md:h-[400px] lg:w-[50%] lg:h-[500px] bg-[#EFEBE2] flex justify-start items-end p-6">
                        <h1 className="text-xl">24 <br /><span className="font-bold">Lamps</span></h1>
                    </div>
                    <img className="w-[50%] h-[350px] md:w-[80%] md:h-[400px] lg:w-[55%] lg:h-[500px] object-cover" src={Table} alt="" />
                </div>

                <div className="w-full md:w-[80%] lg:w-[40%] h-auto flex p-5">
                    <div className="w-[50%] h-[350px] md:w-[80%] md:h-[400px] lg:w-[50%] lg:h-[500px] bg-[#EFEBE2] flex justify-start items-end p-6">
                        <h1 className="text-xl">24 <br /><span className="font-bold">Lamps</span></h1>
                    </div>
                    <img className="w-[50%] h-[350px] md:w-[80%] md:h-[400px] lg:w-[55%] lg:h-[500px] object-cover" src={Table} alt="" />
                </div>
            </div>

            <div className="bg-[#F8F9FA] w-full h-auto flex flex-wrap justify-center items-center">
                <div className="w-full md:w-[80%] lg:w-[40%] h-auto flex p-5">
                    <div className="w-[50%] h-[350px] md:w-[80%] md:h-[400px] lg:w-[50%] lg:h-[500px] bg-[#EFEBE2] flex justify-start items-end p-6">
                        <h1 className="text-xl">24 <br /><span className="font-bold">Lamps</span></h1>
                    </div>
                    <img className="w-[50%] h-[350px] md:w-[80%] md:h-[400px] lg:w-[55%] lg:h-[500px] object-cover" src={Table} alt="" />
                </div>

                <div className="w-full md:w-[80%] lg:w-[40%] h-auto flex p-5">
                    <div className="w-[50%] h-[350px] md:w-[80%] md:h-[400px] lg:w-[50%] lg:h-[500px] bg-[#EFEBE2] flex justify-start items-end p-6">
                        <h1 className="text-xl">24 <br /><span className="font-bold">Lamps</span></h1>
                    </div>
                    <img className="w-[50%] h-[350px] md:w-[80%] md:h-[400px] lg:w-[55%] lg:h-[500px] object-cover" src={Table} alt="" />
                </div>
            </div>
        </>
    )
}

