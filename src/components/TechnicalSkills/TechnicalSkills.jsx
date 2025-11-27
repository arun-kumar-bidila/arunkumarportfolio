import React from "react";
import { SiReact } from "react-icons/si";
import SkillCard from "../SkillCard/SkillCard";

const TechnicalSkills = () => {
  return (
    <div className="flex flex-col justify-center mt-20 max-w-7xl mx-6 md:mx-auto items-center">
      <h1 className="text-2xl md:text-4xl font-bold">
        Technical <span className="text-green-600">Skills</span>
      </h1>

      <div className="flex md:flex-row flex-col gap-7 mt-6 w-full">
        <div className="mt-6 mb-6 px-4 py-4 border border-gray-300 rounded-2xl w-full hover:scale-105 duration-300 hover:opacity-85">
          <div className="flex flex-row justify-between">
            <div className="px-2 py-2  bg-green-200 rounded-xl">
              <SiReact size={30} color="#16A34A" />
            </div>
            <div className="h-fit py-1 px-2 text-green-600 font-medium  border border-green-600 bg-green-200 rounded-xl flex flex-col justify-center items-center">
              <p>FrontEnd</p>
            </div>
          </div>
          <SkillCard wid={90} skill={"JavaScript"} />
          <SkillCard wid={80} skill={"React JS"} />
          <SkillCard wid={70} skill={"Tailwind"} />
          <SkillCard wid={90} skill={"Flutter"} />
        </div>
        <div className="mt-6 mb-6 px-4 py-4 border border-gray-300 rounded-2xl w-full hover:scale-105 duration-300 hover:opacity-85">
          <div className="flex flex-row justify-between">
            <div className="px-2 py-2  bg-green-200 rounded-xl">
              <SiReact size={30} color="#16A34A" />
            </div>
            <div className="h-fit py-1 px-2 text-green-600 font-medium  border border-green-600 bg-green-200 rounded-xl flex flex-col justify-center items-center">
              <p>BackEnd</p>
            </div>
          </div>
          <SkillCard wid={90} skill={"Node JS"} />
          <SkillCard wid={90} skill={"MongoDB"} />
          <SkillCard wid={60} skill={"MySQL"} />
          <SkillCard wid={50} skill={"Firebase"} />
        </div>
        <div className="mt-6 mb-6 px-4 py-4 border border-gray-300 rounded-2xl w-full hover:scale-105 duration-300 hover:opacity-85">
          <div className="flex flex-row justify-between">
            <div className="px-2 py-2  bg-green-200 rounded-xl">
              <SiReact size={30} color="#16A34A" />
            </div>
            <div className="h-fit py-1 px-2 text-green-600 font-medium  border border-green-600 bg-green-200 rounded-xl flex flex-col justify-center items-center">
              <p>Programming</p>
            </div>
          </div>
          <SkillCard wid={80} skill={"Python"} />
          <SkillCard wid={80} skill={"SQL"} />
          <SkillCard wid={50} skill={"JAVA"} />
          <SkillCard wid={50} skill={"C"} />
        </div>
      </div>
      <div className="mt-6 mb-6 px-4 py-4 border border-gray-300 rounded-2xl md:w-[400px] w-full hover:scale-105 duration-300 hover:opacity-85">
        <div className="flex flex-row justify-between">
          <div className="px-2 py-2  bg-green-200 rounded-xl">
            <SiReact size={30} color="#16A34A" />
          </div>
          <div className="h-fit py-1 px-2 text-green-600 font-medium  border border-green-600 bg-green-200 rounded-xl flex flex-col justify-center items-center">
            <p>Tools</p>
          </div>
        </div>
        <SkillCard wid={90} skill={"GitHub"} />
        <SkillCard wid={80} skill={"Postman"} />
        <SkillCard wid={70} skill={"Swagger"} />
        <SkillCard wid={90} skill={"Figma"} />
      </div>
    </div>
  );
};

export default TechnicalSkills;
