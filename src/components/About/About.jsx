import React from "react";
import blackshirt from "../../assets/blackshirt.png";

const About = () => {
  return (
    <div className="flex flex-col items-start justify-center px-4 text-center max-w-6xl mx-auto">
      <h2 className="text-2xl md:text-4xl font-bold mb-10">
        About <span className="text-green-600">Me</span>
      </h2>

      <p className="max-w-5xl font-medium text-gray-600 text-sm md:text-base leading-relaxed text-start mb-10">
        I’m a passionate Web and App Developer focused on building clean,
        user-friendly, and efficient digital experiences. With hands-on
        experience in modern frontend and backend technologies, I enjoy
        transforming ideas into real-world applications that solve problems and
        create impact. I love exploring new tools, improving performance, and
        writing scalable code. Whether it's developing mobile apps, designing
        responsive websites, or building full-stack solutions, I’m always driven
        by curiosity and a commitment to continuous learning.
      </p>
      <div className="flex flex-row gap-4">
        <button className="flex items-center  text-white py-2 px-6 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-xl bg-green-600 w-fit">
          GitHub
        </button>
        <button className="flex items-center  text-black py-2 px-6 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-xl bg-white w-fit border border-gray-500">
          LinkedIn
        </button>
      </div>
    </div>
  );
};

export default About;
