function Experience() {
  const experiences = [
    {
      role: "AI Developer Gen AI Trainee",
      org: "Bosun Tijani Foundation (Publica Academy)",
      type: "Internship",
      duration: "Aug 2025 – Present · 4 months",
      info: "Developing foundational and applied AI skills, including generative AI model training, prompt engineering, and AI-assisted applications.",
    },
    {
      role: "Volunteer Staff",
      org: "Tobby Emmanuel Foundation",
      type: "Full-time",
      duration: "Apr 2024 – Present · 1 yr 8 months",
      info: "Supporting community and child development initiatives, family support programs, and educational outreach projects.",
    },
    {
      role: "Intern",
      org: "Federal Medical Centre Abeokuta",
      type: "Internship",
      duration: "May 2024 – Oct 2024 · 6 months",
      info: "Participated in clinical support operations, assisted with patient services, and contributed to health education for families.",
    },
  ];

  return (
    <section id="experience" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-12">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold">{exp.role}</h3>
              <p className="text-gray-600">{exp.org} · {exp.type}</p>
              <p className="text-gray-500 text-sm mb-3">{exp.duration}</p>
              <p className="text-gray-700">{exp.info}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
