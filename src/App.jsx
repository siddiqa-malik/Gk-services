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

const hotelLogos = [
  "ROSEWOOD",
  "THE LUXURY",
  "BELMOND",
  "FOUR SEASONS",
  "SunRISE HOTEL",
  "Sheraton",
  "BVLGARI",
];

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
        <div className="relative min-h-[1040px] overflow-visible rounded-lg bg-[#eeeef1]">
          <div className="absolute left-0 right-0 top-0 z-0 h-[600px] overflow-hidden rounded-lg bg-neutral-950 lg:h-[820px]">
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
                <img src={logoImg} alt="GK Services" className="h-8 w-auto " />
              </span>
            </a>

            <nav className="hidden items-center gap-12 text-[600] font-semibold text-white md:flex">
              <a href="#about" className="transition hover:text-emerald-300">
                About
              </a>
              <a href="#services" className="transition hover:text-emerald-300">
                Services
              </a>
              <a href="#pricing" className="transition hover:text-emerald-300">
                Pricing
              </a>
            </nav>

            <a
              href="#book"
              className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-bold text-black transition hover:bg-emerald-400"
            >
              Book Now
              <span className="relative grid size-8 place-items-center rounded-full bg-emerald-400">
                <img src={buttonArrowIcon} alt="" className="absolute size-3
                
            " />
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
                </div>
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
                    <img
                      src={buttonArrowIcon}
                      alt=""
                      className="absolute size-3"
                    />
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
              <div className="relative h-[500px] w-[310px]  overflow-hidden rounded-lg border-2 border-emerald-400 bg-white/10 shadow-2xl shadow-emerald-950/50">
                <img
                  src={heroFrntImg}
                  alt="Cleaner working"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 w-[290px] ml-2 mb-2 rounded-lg bg-gradient-to-t from-emerald-500/80 via-black/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-5 space-y-3">
                  <p className="text-sm font-bold">
                    <span className="text-2xl">12%</span> Discount For First
                    Time User.
                  </p>
                  <p className="text-sm font-bold">
                    <span className="text-2xl">24%</span> Discount For
                    Repeating Clients
                  </p>
                </div>
              </div>
            </aside>
          </div>
//flex justify-items-center//
          <img
            src={cleanerPng}
            alt=""
            className="pointer-events-none absolute bottom-[4px] left-[0.1%] z-20 hidden h-[1035px] w-[1730px] object-contain lg:block"
          />
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-6 px-4 pb-7 pt-2 text-center text-xs font-black tracking-[0.2em] text-neutral-500 sm:grid-cols-3 lg:grid-cols-7">
          {hotelLogos.map((logo) => (
            <p key={logo}>{logo}</p>
          ))}
        </div>
      </section>
    </main>
  );
}
