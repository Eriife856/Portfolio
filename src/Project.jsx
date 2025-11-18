function Projects() {
  const projects = [
    {
      title: "AI Model Experiments",
      desc: "Hands-on generative AI tasks completed during the Gen AI Trainee program, including text generation, image generation, and chatbot prototyping.",
    },
    {
      title: "Child Welfare Support Initiatives",
      desc: "Volunteer-driven projects that support child education and family health awareness at the Tobby Emmanuel Foundation.",
    },
    {
      title: "Healthcare Support Internship",
      desc: "Assisted with patient services, record management, and child-health-related support tasks at Federal Medical Centre Abeokuta.",
    }
  ];

  return (
    <section id="projects" className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold mb-3">{p.title}</h3>
              <p className="text-gray-700 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
