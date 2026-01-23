import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faReact } from '@fortawesome/free-brands-svg-icons';
import { faGears, faToolbox, faSatellite, faPalette, faMobile } from '@fortawesome/free-solid-svg-icons'; 

const SkillBar = ({ skill, percentage }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-800">{skill}</span>
        <span className="text-black font-bold">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-300 rounded-full h-3">
        <div
          className="bg-black h-3 rounded-full transition-all duration-500"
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
    <section id="skills" className="pt-24 sm:pt-28 pb-0 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-black">Skills & Expertise</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Skills */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-black">Technical Skills</h3>
            {skillsData.map((item) => (
              <SkillBar key={item.skill} skill={item.skill} percentage={item.percentage} />
            ))}
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-black">Technologies</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-100 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">
                  <FontAwesomeIcon icon={faReact} className="text-black" />
                </div>
                <p className="font-semibold text-gray-800">React</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">
                  <FontAwesomeIcon icon={faMobile} className="text-black" />
                </div>
                <p className="font-semibold text-gray-800">Responsive</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">
                  <FontAwesomeIcon icon={faPalette} className="text-black" />
                </div>
                <p className="font-semibold text-gray-800">Tailwind CSS</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">
                  <FontAwesomeIcon icon={faSatellite} className="text-black" />
                </div>
                <p className="font-semibold text-gray-800">REST API</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">
                  <FontAwesomeIcon icon={faGears} className="text-black" />
                </div>
                <p className="font-semibold text-gray-800">JavaScript</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">
                  <FontAwesomeIcon icon={faGithub} className="text-black" />
                </div>
                <p className="font-semibold text-gray-800">Git & Github</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
