import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import ResumePDF from "../assets/Aman Jain Resume.pdf";
import profile from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section id="home" className="pt-28 sm:pt-40 md:pt-48 pb-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-fade-in-up text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-black">
              Hi, I'm <span className="text-teal-600">Aman Jain</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-700">
              A passionate React developer crafting beautiful and responsive web
              applications. I love turning ideas into reality with clean,
              efficient code.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
              <a
                href="#projects"
                className="px-6 sm:px-8 py-3 bg-black text-white rounded-lg hover:shadow-lg hover:bg-gray-800 transition"
              >
                View My Work
              </a>
              <a
                href={ResumePDF}
                download="Aman_Jain_Resume.pdf"
                className="px-6 sm:px-8 py-3 border-2 border-black text-black rounded-lg hover:bg-black hover:text-white transition"
              >
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 pt-4 justify-center md:justify-start">
              <a
                href="https://github.com/amanj-ai-web"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-gray-600 text-2xl transition transform hover:scale-110"
                aria-label="GitHub"
              >
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a
                href="https://www.linkedin.com/in/amanj-ai-web/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-gray-600 text-2xl transition transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
              <a
                href="mailto:amanj.ai.web@gmail.com"
                className="text-black hover:text-gray-600 text-2xl transition transform hover:scale-110"
                aria-label="Email"
              >
                <FontAwesomeIcon icon={faEnvelope} />
              </a>
            </div>
          </div>

          {/* Right Image/Avatar */}
          <div className="flex justify-center md:justify-end">
            <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition">
              <img
                src={profile}
                alt="Aman Jain"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
