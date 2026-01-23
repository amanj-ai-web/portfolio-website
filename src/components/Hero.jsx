import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import ResumePDF from "../assets/Aman Jain Resume.pdf";
import profile from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section id="home" className="pt-28 sm:pt-48 pb-0 sm:pb-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-black">
              Hi, I'm <span className="text-black">Aman Jain</span>
            </h1>
            <p className="text-lg text-gray-700">
              A passionate React developer crafting beautiful and responsive web
              applications. I love turning ideas into reality with clean,
              efficient code.
            </p>
            <div className="flex gap-4 flex-wrap pt-4 justify-center md:justify-start">
              <a
                href="#projects"
                className="px-4 sm:px-8 py-2 sm:py-3 bg-black text-white rounded-lg hover:shadow-lg hover:bg-gray-800 transition"
              >
                View My Work
              </a>
              <a
                href={ResumePDF}
                download="Aman_Jain_Resume.pdf"
                className="px-4 sm:px-8 py-2 sm:py-3 border-2 border-black text-black rounded-lg hover:bg-black hover:text-white transition"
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
                className="text-black hover:text-gray-600 text-2xl transition"
              >
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a
                href="https://www.linkedin.com/in/amanj-ai-web/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-gray-600 text-2xl transition"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
              <a
                href="mailto:amanj.ai.web@gmail.com"
                className="text-black hover:text-gray-600 text-2xl transition"
              >
                <FontAwesomeIcon icon={faEnvelope} />
              </a>
            </div>
          </div>

          {/* Right Image/Avatar */}
          <div className="flex justify-center">
            <div className="w-64 h-64 md:w-96 md:h-96 bg-black rounded-2xl flex items-center justify-center text-white text-6xl hover:shadow-3xl transition transform hover:scale-105">
              <img
          src={profile}
          alt={`profile`}
          className="object-cover "
        />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
