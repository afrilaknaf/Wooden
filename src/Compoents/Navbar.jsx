import { useState } from "react"
import brand from "../assets/navbar.png"

export default function Navbar() {

  let [showNav, setShowNav] = useState(false)

  let navbar_content = ["HOME","ABOUT","PRODUCTS","ELEMENTS","CONTACT"]

  return (
    <>
      <div className="relative top-0 ">

        <div className="flex bg-[#EFEBE2] justify-between items-center w-full h-[50px] p-[30px] absolute top-0">
          <div className="flex justify-center items-center gap-[10px]">
            <img src={brand} className="w-13" alt="brand images" />
            <h1 id="nav-brand" className="text-2xl md:text-3xl">Sanjai WoodCraft</h1>
          </div>
          <ul className=" gap-[70px]  hidden lg:flex ">
            {navbar_content.map((item)=>(
              <li className="hover:text-[#A8977B]">{item}</li>
            ))} 
          </ul>
          <ul className="flex w-auto lg:w-[80px] justify-between items-center">
            <li className="hidden lg:block"><i class="ri-user-line"></i></li>
            <li className="hidden lg:block"><i class="ri-heart-line"></i></li>
            <button className="block lg:hidden" onClick={() => {
              setShowNav(true)
            }}><li ><i class="ri-menu-line"></i></li></button>
          </ul>
        </div>


        <div className={`w-[75%] h-[100vh] bg-[#A8977B] fixed top-0 transition-all duration-500  ${showNav ? "visible opacity-100 translate-x-0" : "invisible translate-x-full opacity-0"}`}>
          <div className="flex px-[20px] justify-between">
            <div className="flex justify-center items-center gap-[10px]">
              <img src={brand} className="w-13" alt="brand images" />
              <h1 id="nav-brand" className="text-2xl md:text-3xl">Sanjai WoodCraft</h1>
            </div>
            <button onClick={() => { setShowNav(false) }} className="m-[20px]"><i class="ri-close-line"></i></button>
          </div>
          <ul className="flex flex-col gap-[20px] justify-center items-center">
            {navbar_content.map((item)=>(
              <li className="hover:text-white m-[15px] w-full text-center">{item}</li>
            ))}
          </ul>
        </div>

      </div>

    </>
  )
}