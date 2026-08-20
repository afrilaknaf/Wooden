import Navbar from "../Compoents/Navbar";

export default function Home() {
  return (
    <main id="home" className="min-h-screen bg-[#f4f1e8]">

      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden">

        {/* Left Content */}
        <div className="mx-auto flex min-h-screen max-w-7xl items-center px-5 pt-28 sm:px-8 lg:px-10">

          <div className="relative z-20 w-full lg:w-[58%]">

            {/* Small Heading */}
            <p className="mb-6 font-serif text-sm font-semibold tracking-wide text-[#ad9875] sm:text-base">
              NEW COLLECTION
            </p>

            {/* Main Heading */}
            <h1 className="max-w-3xl font-serif text-5xl font-bold leading-[1.05] tracking-tight text-black sm:text-6xl md:text-7xl lg:text-[72px]">
              Beautifully Crafted
              <br />
              Modern Furniture
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              In consequat, quam id sodales hendrerit, eros mi leo,
              nec lacinia risus neque tristique augue. Proin tempus
              urna vel congue elementum.
            </p>

            {/* Button */}
            <button
              className="
                mt-7
                border
                border-black
                bg-transparent
                px-7
                py-3
                text-base
                font-medium
                text-slate-800
                transition
                duration-300
                hover:bg-black
                hover:text-white
              "
            >
              Explore Now
            </button>

          </div>

          {/* Furniture Image */}
          <div className="absolute right-0 top-0 h-full w-full lg:w-[48%]">

            <div className="relative h-full w-full">

              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85"
                alt="Modern furniture"
                className="
                  absolute
                  bottom-0
                  right-0
                  h-[65%]
                  w-full
                  object-cover
                  object-center
                  lg:h-full
                "
              />

              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#f4f1e8] via-transparent to-transparent lg:w-1/3" />

              {/* Play Button */}
              <button
                aria-label="Play video"
                className="
                  absolute
                  left-1/2
                  top-1/2
                  flex
                  h-16
                  w-16
                  -translate-x-1/2
                  -translate-y-1/2
                  items-center
                  justify-center
                  bg-black/80
                  text-white
                  transition
                  hover:scale-110
                "
              >
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}