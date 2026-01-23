import React from 'react';

const About = () => {
  return (
    <section id="about" className="pt-24 sm:pt-28 pb-0 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4 text-gray-700">
            <p className="text-lg leading-relaxed">
              I'm a React developer with a passion for creating intuitive and responsive user interfaces. With expertise in modern JavaScript and CSS frameworks, I build web applications that are both functional and beautiful.
            </p>
            <p className="text-lg leading-relaxed">
              I started my journey as a fresher developer and have been continuously learning and improving my skills. I believe in clean code, best practices, and delivering solutions that exceed expectations.
            </p>
            <p className="text-lg leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-blue-600 mb-3">Frontend Development</h3>
              <p className="text-gray-700">Building responsive, user-friendly interfaces with React and modern CSS frameworks.</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-purple-600 mb-3">API Integration</h3>
              <p className="text-gray-700">Integrating RESTful APIs and third-party services seamlessly into applications.</p>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-pink-600 mb-3">Responsive Design</h3>
              <p className="text-gray-700">Creating layouts that work flawlessly across all devices and screen sizes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
