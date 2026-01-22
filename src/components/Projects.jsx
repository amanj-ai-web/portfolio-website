const ProjectCard = ({ title, description, tags, link }) => {
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6 hover:shadow-xl transition transform hover:scale-105">
      <div className="mb-4 h-40 bg-black rounded-lg flex items-center justify-center text-4xl">
        💻
      </div>
      <h3 className="text-xl font-bold mb-2 text-black">{title}</h3>
      <p className="text-gray-700 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <span key={tag} className="bg-gray-200 text-black px-3 py-1 rounded-full text-sm font-medium">
            {tag}
          </span>
        ))}
      </div>
      <a href={link} className="text-black font-semibold hover:text-gray-600 transition">
        View Project →
      </a>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A fully responsive personal portfolio showcasing projects and skills with modern design.",
      tags: ["React", "Tailwind CSS", "Responsive"],
      link: "#"
    },
    {
      title: "Task Management App",
      description: "A React application for managing tasks with CRUD operations and clean UI.",
      tags: ["React", "Hooks", "JavaScript"],
      link: "#"
    },
    {
      title: "Movie Search App",
      description: "Search and filter movies using third-party APIs with dynamic data loading.",
      tags: ["React", "REST API", "Axios"],
      link: "https://mov-dash.vercel.app/"
    },
    {
      title: "Blog UI Application",
      description: "Multi-page blog with client-side routing and optimized component structure.",
      tags: ["ReactJs", "React Router", "Responsive", "Performance"],
      link: "https://aman-s-blog.vercel.app/"
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather data display with location-based search functionality.",
      tags: ["API Integration", "React", "Charts"],
      link: "https://mov-dash.vercel.app/"
    },
    {
      title: "E-commerce UI",
      description: "Product catalog with filtering, search, and shopping cart functionality.",
      tags: ["React", "State Management", "UI/UX"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="pt-28 pb-0 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-black">My Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
