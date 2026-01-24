import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faReact } from '@fortawesome/free-brands-svg-icons';
import { faGears, faSatellite, faPalette, faMobile } from '@fortawesome/free-solid-svg-icons'; 

const SkillBar = ({ skill, percentage }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-800">{skill}</span>
        <span className="text-black font-bold">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
        <div
          className="bg-black h-4 rounded-full transition-all duration-1000 ease-in-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

const Skills = () => {
  const skillsData = [
    { skill: "React.js", percentage: 90 },
    { skill: "JavaScript (ES6+)", percentage: 85 },
    { skill: "Tailwind CSS", percentage: 88 },
    { skill: "HTML5 & CSS3", percentage: 92 },
    { skill: "REST API Integration", percentage: 80 },
    { skill: "Responsive Design", percentage: 90 },
    { skill: "Git & Version Control", percentage: 75 }
  ];

  return (
    <section id="skills" className="pt-24 sm:pt-28 pb-12 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Skills & Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-900">Technical Skills</h3>
            {skillsData.map((item) => (
              <SkillBar key={item.skill} skill={item.skill} percentage={item.percentage} />
            ))}
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-900">Technologies</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {[
                { icon: faReact, label: "React" },
                { icon: faMobile, label: "Responsive" },
                { icon: faPalette, label: "Tailwind CSS" },
                { icon: faSatellite, label: "REST API" },
                { icon: faGears, label: "JavaScript" },
                { icon: faGithub, label: "Git & Github" },
              ].map((tech) => (
                <div
                  key={tech.label}
                  className="bg-white p-6 rounded-xl text-center shadow hover:shadow-lg transform hover:scale-105 transition duration-300 flex flex-col items-center"
                >
                  <FontAwesomeIcon icon={tech.icon} className="text-3xl mb-3 text-black" />
                  <p className="font-semibold text-gray-900">{tech.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
