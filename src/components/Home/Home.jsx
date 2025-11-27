import React from "react";
import blackshirt from "../../assets/blackshirt.png";
import Typewriter from "../Typewriter/Typewriter";
import { ArrowRight, Download } from "lucide-react";

const Home = () => {
  return (
    <div className="text-green-600 flex flex-col w-full p-10 md:p-20 md:flex-row md:justify-center md:items-center gap-10 max-w-7xl mx-auto">
      <div className="order-2 md:order-1 md:w-1/2 flex flex-col justify-center text-center gap-5">
        {/*Welcome to portfolio section*/}
        <div className="w-full flex justify-center">
          <div
            className="inline-flex items-center gap-2 px-6 py-3 
                bg-green-50 text-green-600 font-medium 
                rounded-full shadow-sm border border-green-100
                hover:scale-105 transition-all duration-300 w-fit"
          >
            {/* Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="text-green-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l2-2a2 2 0 012.828 0L20 14m-6-6h.01M6 6h.01M18 6h.01"
              />
            </svg>

            <span className="text-base md:text-lg">
              Welcome to My Portfolio
            </span>
          </div>
        </div>

        {/* TEXT SECTION */}
        <h1 className="text-3xl md:text-6xl font-semibold leading-normal  py-5 drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]">
          Arun Kumar Bidila
        </h1>

        <h3 className="text-xl md:text-1xl font-medium text-center">
          Full Stack Developer & App Developer
        </h3>

        <h4 className="text-sm md:text-1xl  mt-4 font-medium max-w-md mx-auto text-gray-600">
          Turning concepts into simple, smart, and impactful digital experiences
          through clarity, logic, and innovation . Building elegant and
          efficient web solutions with a focus on sustainable code and
          user-centric design .
        </h4>

        <div className="flex gap-8 justify-center mt-10">
          <button className="flex items-center gap-3 text-white py-2 px-4 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-xl bg-green-600 w-fit">
            Get In Touch <ArrowRight size={16} />
          </button>
          <button className="flex items-center gap-3 text-black border border-gray-500 py-2 px-4 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-xl w-fit">
            Download Resume <Download size={16} />
          </button>
        </div>

        {/* STATS SECTION */}
        <div className="w-full mt-16 flex flex-col md:flex-row justify-center items-center gap-14 md:gap-24 text-center">
          {/* Years Experience */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-green-600 mb-5">
              1+
            </h2>
            <p className="text-gray-600 mt-1 text-sm md:text-base">
              Years Experience
            </p>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-green-600 mb-5">
              3
            </h2>
            <p className="text-gray-600 mt-1 text-sm md:text-base">
              Featured Projects
            </p>
          </div>

          {/* Dedication */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-green-600 mb-5">
              100%
            </h2>
            <p className="text-gray-600 mt-1 text-sm md:text-base">
              Dedication
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
