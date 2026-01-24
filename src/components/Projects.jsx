import gullyCricket from "../assets/gully-cricket.png";
import blog from "../assets/amans-blog.png";
import movSearch from "../assets/mov-search.png";
import keepTasks from "../assets/keep-tasks.png";
import onlineQuiz from "../assets/online-quiz.png";
import portfolio from "../assets/portfolio.png";

const ProjectCard = ({ title, description, tags, link, image }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-xl transition-transform transform hover:scale-105 flex flex-col h-full">
      <div className="mb-4 overflow-hidden rounded-lg">
        <img
          src={image}
          alt={`${title} screenshot`}
          className="w-full h-48 sm:h-56 object-cover rounded-lg"
        />
      </div>
      <h3 className="text-xl font-bold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-700 mb-4 flex-1">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-block text-teal-600 font-semibold hover:text-teal-800 transition"
      >
        View Project →
      </a>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Quiz App",
      description:
        "An interactive quiz application featuring multiple-choice questions, real-time score tracking, and instant feedback, designed with a clean UI and smooth user experience.",
      tags: ["HTML5", "JavaScript", "Tailwind CSS", "Quiz Logic", "UI/UX", "Responsive Design"],
      image: onlineQuiz,
      link: "https://online-quiz-pi.vercel.app/",
    },
    {
      title: "Blog UI Application",
      description:
        "A multi-page blog UI application featuring client-side routing, optimized component structure, and responsive layouts to deliver smooth navigation and improved performance.",
      tags: ["React", "JavaScript", "React Router", "Responsive Design", "UI/UX"],
      image: blog,
      link: "https://aman-s-blog.vercel.app/",
    },
    {
      title: "Portfolio Website",
      description:
        "A fully responsive personal portfolio website designed to showcase projects, skills, and experience with a modern UI, smooth navigation, and optimized performance across devices.",
      tags: ["React", "JavaScript", "Tailwind CSS", "Responsive Design", "UI/UX"],
      image: portfolio,
      link: "https://amanj-ai-web.vercel.app/",
    },
    {
      title: "Gully Cricket",
      description:
        "An interactive gully cricket game inspired by real street cricket, featuring player vs computer gameplay, toss system, dynamic scoring, wickets, and match result logic.",
      tags: ["React", "JavaScript", "Game Logic", "UI/UX", "Responsive Design"],
      image: gullyCricket,
      link: "https://cricket-gully.vercel.app/",
    },
    {
      title: "Movie Search App",
      description:
        "A movie search application that fetches and displays real-time data from third-party APIs, allowing users to search, filter, and explore movies with dynamic content loading.",
      tags: ["React", "JavaScript", "REST API", "Axios", "UI/UX"],
      image: movSearch,
      link: "https://mov-dash.vercel.app/",
    },
    {
      title: "Task Management App",
      description:
        "A task management application built with React that supports creating, updating, and deleting tasks, featuring efficient state handling and a clean UI.",
      tags: ["React", "JavaScript", "CRUD", "Hooks", "UI/UX"],
      image: keepTasks,
      link: "https://keep-tasks.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="pt-24 sm:pt-28 pb-12 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          My Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
