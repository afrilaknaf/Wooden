import { useState } from "react";

const navItems = ["HOME", "ABOUT", "PRODUCTS", "CONTACT"];

import images from "../assets/navbar.jpeg"

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <nav className="flex h-24 items-center justify-between">

          {/* Logo */}
          <div className="flex h-20 w-48 items-center bg-white px-6 shadow-sm">
            <div className="mr-3 flex h-9 w-9 items-center justify-center border-2 border-slate-800">
              <img src={images} alt="" />
            </div>

            <div>
              <h1 className="font-serif text-xl font-bold leading-none text-slate-900">
                Furniture
              </h1>
              <p className="mt-1 text-xs text-slate-600">
                Template
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-10 lg:flex">

            <a
              href="#home"
              className="text-sm tracking-wide text-[#aa9673] transition hover:text-black"
            >
              ⌘ HOME
            </a>

            <a
              href="#about"
              className="text-sm tracking-wide text-slate-600 transition hover:text-black"
            >
              ABOUT
            </a>

            <a
              href="#products"
              className="text-sm tracking-wide text-slate-600 transition hover:text-black"
            >
              PRODUCTS
            </a>

            <div className="group relative">
              <button className="flex items-center gap-1 text-sm tracking-wide text-slate-600 hover:text-black">
                ELEMENTS
                <span className="text-xs">▼</span>
              </button>

              <div className="invisible absolute right-0 top-8 w-44 translate-y-2 bg-white p-3 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <a
                  href="#"
                  className="block px-3 py-2 text-sm hover:bg-stone-100"
                >
                  Chairs
                </a>

                <a
                  href="#"
                  className="block px-3 py-2 text-sm hover:bg-stone-100"
                >
                  Tables
                </a>

                <a
                  href="#"
                  className="block px-3 py-2 text-sm hover:bg-stone-100"
                >
                  Sofas
                </a>
              </div>
            </div>

            <div className="group relative">
              <button className="flex items-center gap-1 text-sm tracking-wide text-slate-600 hover:text-black">
                EXTRA PAGES
                <span className="text-xs">▼</span>
              </button>

              <div className="invisible absolute right-0 top-8 w-44 translate-y-2 bg-white p-3 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <a
                  href="#"
                  className="block px-3 py-2 text-sm hover:bg-stone-100"
                >
                  Services
                </a>

                <a
                  href="#"
                  className="block px-3 py-2 text-sm hover:bg-stone-100"
                >
                  Gallery
                </a>

                <a
                  href="#"
                  className="block px-3 py-2 text-sm hover:bg-stone-100"
                >
                  Blog
                </a>
              </div>
            </div>

            <a
              href="#contact"
              className="text-sm tracking-wide text-slate-600 transition hover:text-black"
            >
              CONTACT
            </a>

            {/* Icons */}
            <div className="flex items-center gap-5 border-l border-stone-300 pl-7">

              {/* Search */}
              <button className="text-slate-700 hover:text-black">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </button>

              {/* User */}
              <button className="text-slate-700 hover:text-black">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M5 21c.7-4 3-6 7-6s6.3 2 7 6" />
                </svg>
              </button>

              {/* Bag */}
              <button className="text-slate-700 hover:text-black">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M6 8h12l1 13H5L6 8Z" />
                  <path d="M9 8a3 3 0 0 1 6 0" />
                </svg>
              </button>

            </div>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="rounded-md bg-white p-3 shadow lg:hidden"
          >
            {open ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div className="absolute left-5 right-5 top-24 bg-white p-5 shadow-xl lg:hidden">
            <div className="flex flex-col">

              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="border-b border-stone-200 px-3 py-4 text-sm tracking-widest text-slate-700"
                >
                  {item}
                </a>
              ))}

              <a
                href="#"
                className="border-b border-stone-200 px-3 py-4 text-sm tracking-widest text-slate-700"
              >
                ELEMENTS
              </a>

              <a
                href="#"
                className="px-3 py-4 text-sm tracking-widest text-slate-700"
              >
                EXTRA PAGES
              </a>

            </div>
          </div>
        )}
      </div>
    </header>
  );
}