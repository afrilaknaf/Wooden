
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const images = [
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2000&q=90",
];

const AnimatedHero = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      // =====================================
      // INITIAL STATES
      // =====================================

      gsap.set(".hero-image-wrap", {
        clipPath: "inset(0 50% 0 50%)",
      });

      gsap.set(".hero-track", {
        scale: 1.25,
        xPercent: 0,
      });

      gsap.set(".hero-logo", {
        y: -30,
        opacity: 0,
      });

      gsap.set(".hero-nav-item", {
        y: -20,
        opacity: 0,
      });

      gsap.set(".hero-small", {
        y: 30,
        opacity: 0,
      });

      gsap.set(".hero-title", {
        y: 80,
        opacity: 0,
      });

      gsap.set(".hero-description", {
        y: 40,
        opacity: 0,
      });

      gsap.set(".hero-button", {
        y: 30,
        opacity: 0,
      });

      // =====================================
      // INTRO ANIMATION
      // =====================================

      const intro = gsap.timeline();

      intro
        .to(".hero-image-wrap", {
          clipPath: "inset(0 0% 0 0%)",
          duration: 1.8,
          ease: "power4.inOut",
        })

        .to(
          ".hero-track",
          {
            scale: 1,
            duration: 2.5,
            ease: "power3.out",
          },
          "-=1.5"
        )

        .to(
          ".hero-logo",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=1.2"
        )

        .to(
          ".hero-nav-item",
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.4"
        )

        .to(
          ".hero-small",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.3"
        )

        .to(
          ".hero-title",
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.4"
        )

        .to(
          ".hero-description",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.5"
        )

        .to(
          ".hero-button",
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.3"
        );

      // =====================================
      // IMAGE SLIDER
      // =====================================

      // Start slider AFTER intro finishes
      intro.call(() => {
        const slider = gsap.timeline({
          repeat: -1,
        });

        // IMAGE 1 → IMAGE 2
        slider
          .to(".hero-track", {
            xPercent: -25,
            duration: 1.5,
            delay: 2,
            ease: "power3.inOut",
          })

          // IMAGE 2 → IMAGE 3
          .to(".hero-track", {
            xPercent: -50,
            duration: 1.5,
            delay: 2,
            ease: "power3.inOut",
          })

          // IMAGE 3 → IMAGE 4
          .to(".hero-track", {
            xPercent: -75,
            duration: 1.5,
            delay: 2,
            ease: "power3.inOut",
          })

          // Reset position WITHOUT ANIMATION
          .set(".hero-track", {
            xPercent: 0,
          });
      });
    },
    {
      scope: container,
    }
  );

  return (
    <section
      ref={container}
      className="relative h-screen w-full overflow-hidden bg-black text-white"
    >
      {/* =====================================
          IMAGE SLIDER
      ===================================== */}

      <div className="hero-image-wrap absolute inset-0 overflow-hidden">
        <div className="hero-track flex h-full w-[400%]">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative h-full w-1/4 shrink-0"
            >
              <img
                src={image}
                alt={`Architecture ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* DARK OVERLAY */}

        <div className="pointer-events-none absolute inset-0 bg-black/30" />

        {/* BOTTOM GRADIENT */}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
      </div>

      {/* =====================================
          HEADER
      ===================================== */}

      <header className="absolute left-0 top-0 z-20 flex w-full items-center justify-between px-6 py-7 md:px-12">
        {/* LOGO */}

        <div className="hero-logo text-xl font-bold tracking-[0.3em]">
          STUDIO
        </div>

        {/* NAVIGATION */}

        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#"
            className="hero-nav-item text-sm tracking-wide transition-opacity hover:opacity-60"
          >
            Projects
          </a>

          <a
            href="#"
            className="hero-nav-item text-sm tracking-wide transition-opacity hover:opacity-60"
          >
            About
          </a>

          <a
            href="#"
            className="hero-nav-item text-sm tracking-wide transition-opacity hover:opacity-60"
          >
            Contact
          </a>
        </nav>

        {/* MENU */}

        <button className="rounded-full border border-white/50 px-5 py-2 text-sm">
          Menu
        </button>
      </header>

      {/* =====================================
          HERO CONTENT
      ===================================== */}

      <div className="absolute bottom-[14%] left-6 z-10 max-w-4xl md:left-[8%]">
        {/* SMALL TEXT */}

        <p className="hero-small mb-5 text-xs tracking-[0.35em] text-white/80">
          ARCHITECTURE / DESIGN
        </p>

        {/* TITLE */}

        <h1 className="hero-title text-[clamp(55px,8vw,140px)] font-normal leading-[0.88] tracking-[-0.05em]">
          Spaces
          <br />
          That Inspire
        </h1>

        {/* DESCRIPTION */}

        <p className="hero-description mt-7 max-w-md text-sm leading-7 text-white/80 md:text-base">
          We create timeless spaces that connect architecture,
          people and nature.
        </p>

        {/* BUTTONS */}

        <div className="mt-7 flex flex-wrap gap-3">
          <button className="hero-button bg-white px-6 py-3 text-sm text-black transition-transform hover:scale-105">
            Explore Projects
          </button>

          <button className="hero-button border border-white/60 bg-transparent px-6 py-3 text-sm text-white transition-transform hover:scale-105">
            Our Studio
          </button>
        </div>
      </div>

      {/* =====================================
          BOTTOM
      ===================================== */}

      
    </section>
  );
};

export default AnimatedHero;