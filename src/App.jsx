import { useState } from "react";
import bgImage from "./assets/kitchen-cleaner.png";
import cleanerPng from "./assets/black-bg-cleaner.png";
import heroFrntImg from "./assets/hero-front-video.gif";
import logoImg from "./assets/logo.png";
import buttonArrowIcon from "./assets/button-arrow-icon.png";
import trustedUserIcon from "./assets/trusted-user-icon.png";
import videoIcon from "./assets/video-icon.png";
import trustedUser1 from "./assets/Trusted-user-1.jpg";
import trustedUser2 from "./assets/Trusted-user-2.jpg";
import trustedUser3 from "./assets/Trusted-user-3.jpg";
import trustedUser4 from "./assets/Trusted-user-4.jpg";
import brandName1 from "./assets/brand-name-1.png";
import brandName2 from "./assets/brand-name-2.png";
import brandName3 from "./assets/brand-name-3.png";
import brandName4 from "./assets/brand-name-4.png";
import brandName5 from "./assets/brand-name-5.png";
import brandName6 from "./assets/brand-name-6.png";
import brandName7 from "./assets/brand-name-7.png";

const brandNames = [
  { img: brandName1, name: "Brand 1" },
  { img: brandName2, name: "Brand 2" },
  { img: brandName3, name: "Brand 3" },
  { img: brandName4, name: "Brand 4" },
  { img: brandName5, name: "Brand 5" },
  { img: brandName6, name: "Brand 6" },
  { img: brandName7, name: "Brand 7" },
];

const brandDouble = [...brandNames, ...brandNames];

const trustedUsers = [
  { image: trustedUser1 },
  { image: trustedUser2 },
  { image: trustedUser3 },
  { image: trustedUser4 },
];

export default function HeroSection() {
  const [activeUserIndex, setActiveUserIndex] = useState(null);

  return (
    <main className="min-h-screen bg-[#eeeef1] px-3 py-3 text-white sm:px-5">
      <section className="mx-auto h-[1303px] max-w-9xl">
        <div className="    relative min-h-[1040px] overflow-visible rounded-lg bg-[#eeeef1]">
          <div className="absolute pt-[-10px] left-0 right-0 top-0 z-0 h-[600px] overflow-hidden rounded-lg bg-neutral-950 lg:h-[920px]">
            <img
              src={bgImage}
              alt=""
              className="h-[1040px] w-[1730px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/45" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 z-20 h-[210px] bg-[#eeeef1]" />

          <header className="relative z-50 flex items-center justify-between px-6 py-5 sm:px-9 lg:px-10">
            <a href="/" className="flex items-center gap-2">
              <span className="text-lg flex justify-items-center font-black italic text-emerald-400">
                <p className="mt-[10px]">GK Services</p>
                <img src={logoImg} alt="GK Services" className="h-8 w-auto" />
              </span>
            </a>

            <nav className="hidden items-center gap-12 text-[600] font-semibold text-white md:flex">
              <a href="#about" className="transition hover:text-emerald-300">About</a>
              <a href="#services" className="transition hover:text-emerald-300">Services</a>
              <a href="#pricing" className="transition hover:text-emerald-300">Pricing</a>
            </nav>

            <a
              href="#book"
              className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-bold text-black transition hover:bg-emerald-400"
            >
              Book Now
              <span className="relative grid size-8 place-items-center rounded-full bg-emerald-400">
                <img src={buttonArrowIcon} alt="" className="absolute size-3" />
              </span>
            </a>
          </header>

          <div className="relative z-30 grid min-h-[570px] items-center gap-8 px-6 pb-28 pt-12 sm:px-9 lg:grid-cols-[1fr_320px] lg:px-10 lg:pb-20">
            <div className="max-w-3xl">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-white/85">
                  Trusted by 200+ Businesses
                </span>
                <img src={trustedUserIcon} alt="" className="size-4 w-7" />

      
                <div className="flex -space-x-2 pt-1">
                  {trustedUsers.map((user, index) => (
                    <div
                      key={user.image}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveUserIndex(index)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          setActiveUserIndex(index);
                        }
                      }}
                      className={`grid h-[40px] w-[39px] shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border-2 border-white bg-neutral-200 transition ${
                        index === activeUserIndex
                          ? "-translate-y-2 scale-110 ring-2 ring-emerald-300"
                          : "-translate-y-1 hover:-translate-y-2"
                      }`}
                      aria-label={`Show trusted user ${index + 1}`}
                    >
                      <img
                        src={user.image}
                        alt={`Trusted user ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div> {/* ✅ yeh div band thi missing */}
              </div>

              <h1 className="max-w-4xl text-6xl font-black leading-[160px] mt-[-40px] tracking-normal sm:text-7xl lg:text-9xl font-bold">
                Clean Space
                <br />
                Starts Here
              </h1>

              <p className="mt-8 max-w-md text-sm font-[400] leading-30px text-white sm:text-base">
                Professional cleaning services for offices, homes, and
                commercial spaces - done right, every time.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 rounded-full bg-white py-3 pl-6 pr-2 text-sm font-bold text-black transition hover:bg-emerald-400"
                >
                  Contact Us
                  <span className="relative grid size-8 place-items-center rounded-full bg-emerald-400">
                    <img src={buttonArrowIcon} alt="" className="absolute size-3" />
                  </span>
                </a>
                <button className="inline-flex items-center gap-3 text-sm font-bold text-white/90 transition hover:text-emerald-300">
                  Watch Video
                  <span className="relative grid size-7 place-items-center rounded-full border border-white/60">
                    <img src={videoIcon} alt="" className="absolute size-3" />
                  </span>
                </button>
              </div>
            </div>

            <aside className="relative z-50 hidden justify-self-end lg:block">
              <div className="relative h-[500px] w-[310px] overflow-hidden rounded-lg border-2 border-emerald-400 bg-white/10 shadow-2xl shadow-emerald-950/50">
                <img
                  src={heroFrntImg}
                  alt="Cleaner working"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 w-[290px] ml-2 mb-2 rounded-lg bg-gradient-to-t from-emerald-500/80 via-black/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-5 space-y-3">
                  <p className="text-sm font-bold">
                    <span className="text-2xl">12%</span> Discount For First Time User.
                  </p>
                  <p className="text-sm font-bold">
                    <span className="text-2xl">24%</span> Discount For Repeating Clients
                  </p>
                </div>
              </div>
            </aside>
          </div>

          <img
            src={cleanerPng}
            alt=""
            className="   pointer-events-none absolute bottom-[4px] left-[0.1%] z-20 hidden h-[1040px] w-[1740px] object-contain lg:block"
          />
        </div>

        {/* ===== BRAND MARQUEE ===== */}
        <div className="relative  z-30 mt-[-90px] overflow-hidden py-1">

          {/* Left fade */}
          <div className="animate-marquee absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#eeeef1] to-transparent z-10 pointer-events-none" />

          {/* Right fade */}
          <div className=" absolute right-[-14px] top-0 bottom-0 w-16 bg-gradient-to-l from-[#eeeef1] to-transparent z-10 pointer-events-none" />

          
          <div className="flex  w-max items-center animate-marquee ">
            {brandDouble.map((logo, i) => (
              <img
                key={`${logo.name}-${i}`}
                src={logo.img}
                alt={logo.name}
                className="h-30 w-40 object-contain mx-10 opacity-70 hover:opacity-100 transition-opacity duration-200"
              />
            ))}
          </div>
          

        </div>
       

      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section id="about" className="bg-[#eeeef1] mt-[-90px]  sm:px-9 lg:px-16">
        <div className="mx-auto max-w-8xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-40 items-start">
 
            {/* Left — text */}
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-500 mb-4">
                Who We Are
              </p>
              <h2 className="text-4xl font-black leading-tight text-gray-900 sm:text-5xl">
                Spaces We <br /> Specialize In
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-gray-500 max-w-sm">
                Welcome to GK Services — where professionalism meets precision. Our expert
                team delivers exceptional cleaning with integrity, reliability, and excellence. We are
                committed to outstanding customer service and the highest standards of
                cleanliness, built on transparency, honesty, and respect.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-gray-300 bg-white py-2 pl-5 pr-2 text-sm font-bold text-black transition hover:bg-emerald-400 hover:border-emerald-400"
              >
                Learn More
                <span className="grid size-7 place-items-center rounded-full bg-emerald-400">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M6 2l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </a>
            </div>
              {/* right column */}
            <div className="flex gap-4 items-start justify-end text-left">
 
              {/* Col 1 — thodi neeche */}
              <div className="flex flex-col gap-4 mt-10 w-[180px] ">
                <div className="rounded-2xl bg-white p-8 shadow-sm text-left">
                  <p className="text-5xl font-black text-emerald-400 text-left">1K+</p>
                  <p className="mt-3 text-sm text-gray-500 text-left">Satisfied<br/>Clients</p>
                </div>
                <div className="rounded-2xl bg-white p-8 shadow-sm text-left">
                  <p className="text-5xl font-black text-emerald-400 text-left">100+</p>
                  <p className="mt-3 text-sm text-gray-500 text-left">Active<br/>Clients</p>
                </div>
              </div>
 
              {/* Col 2 — upar se shuru */}
              <div className="flex flex-col w-[180px] gap-4 ">
                <div className="rounded-2xl bg-white p-8 shadow-sm text-left">
                  <p className="text-5xl font-black text-emerald-400 text-left">12+</p>
                  <p className="mt-3 text-sm text-gray-500 text-left">Years of<br/>Experience</p>
                </div>
                <div className="rounded-2xl bg-white p-8 shadow-sm text-left">
                  <p className="text-5xl font-black text-emerald-400 text-left">50+</p>
                  <p className="mt-3 text-sm text-gray-500 text-left">Team<br/>Members</p>
                </div>
              </div>
 
            </div>
 
          </div>
        </div>
      </section>
      {/* ===== ABOUT SECTION KHATAM ===== */}
 
      {/* ===== SERVICES SECTION ===== */}
      <section id="services" className="bg-[#eeeef1] px-6 pb-20 sm:px-9 lg:px-16">
        <div className="mx-auto max-w-7xl">
 
          {/* Top row — heading left, button right */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-500 mb-4">
                Our Services
              </p>
              <h2 className="text-4xl font-black leading-tight text-gray-900 sm:text-5xl">
                Discover <br /> Our Services
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-500 max-w-sm">
                At GK Services, we deliver excellence with integrity and reliability. We're
                committed to exceptional customer service and the highest standards of
                cleanliness, guided by transparency, honesty, and respect.
              </p>
            </div>
            <a
              href="#contact"
              className="self-start lg:self-end inline-flex items-center gap-3 rounded-full border border-gray-300 bg-white py-2 pl-5 pr-2 text-sm font-bold text-black transition hover:bg-emerald-400 hover:border-emerald-400"
            >
              Learn More
              <span className="grid size-7 place-items-center rounded-full bg-emerald-400">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M6 2l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
          </div>
 
          {/* Services cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
 
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">Domestic Solutions</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Meticulous home cleaning with eco-friendly methods, perfect for deep cleans or regular upkeep.
              </p>
            </div>
 
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                </svg>
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">Commercial Cleaning Services</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Tailored cleaning for offices, retail, and industrial spaces—ensuring spotless, hygienic work environments.
              </p>
            </div>
 
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">Bio-hazard Services</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                We tackle trauma scenes, hazardous waste, and more with safety and care, restoring spaces quickly and compassionately.
              </p>
            </div>
 
          </div>
        </div>
      </section>
      {/* ===== SERVICES SECTION KHATAM ===== */}
 
      {/* ===== TEAM SECTION ===== */}
      <section id="team" className="bg-[#eeeef1] px-6 pb-24 sm:px-9 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-start">
 
            {/* Left — heading */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-500 mb-4">
                Our Team
              </p>
              <h2 className="text-4xl font-black leading-tight text-gray-900 sm:text-5xl">
                Meet <br /> Our Team
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-500 max-w-sm">
                At GK Services, we deliver excellence with integrity and reliability. We're
                committed to exceptional customer service and the highest standards of
                cleanliness, guided by transparency, honesty, and respect.
              </p>
 
              {/* Nav arrows */}
              <div className="mt-8 flex items-center gap-3">
                <button className="grid h-9 w-9 place-items-center rounded-full border border-gray-300 bg-white text-gray-400 transition hover:bg-emerald-400 hover:border-emerald-400 hover:text-white">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 2L4 7l5 5"/>
                  </svg>
                </button>
                <button className="grid h-9 w-9 place-items-center rounded-full bg-emerald-400 text-white transition hover:bg-emerald-500">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 2l5 5-5 5"/>
                  </svg>
                </button>
              </div>
            </div>
 
            {/* Right — team cards */}
            <div className="flex gap-4 overflow-hidden">
 
              {/* Card 1 — with bio overlay */}
              <div className="relative h-[280px] w-[200px] flex-shrink-0 overflow-hidden rounded-2xl bg-emerald-400">
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/90 via-emerald-400/40 to-transparent z-10" />
                <div className="absolute bottom-0 left-0 right-0 z-20 p-5">
                  <p className="text-sm font-bold text-white">I'm Kayleigh</p>
                  <p className="mt-1 text-xs text-white/80 leading-relaxed">
                    Co-Owner and Director of GK Services. With a background in early childhood education and caregiving, I'm passionate about supporting those in need. I manage daily operations and serve on our clinical team, providing direct client support.
                  </p>
                </div>
              </div>
 
              {/* Card 2 — photo */}
              <div className="relative h-[280px] w-[200px] flex-shrink-0 overflow-hidden rounded-2xl bg-gray-300">
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10" />
              </div>
 
            </div>
          </div>
        </div>
      </section>
      {/* ===== TEAM SECTION KHATAM ===== */}
 
    </main>
  );
}