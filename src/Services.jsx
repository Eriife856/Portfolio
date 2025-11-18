function Services() {
  return (
    <section id="services" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-12">
          Services
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Child Development Services */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-4">
              Child Development & Family Services
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Early Childhood Learning Support</li>
              <li>• Family Development & Guidance</li>
              <li>• Child Growth & Behavioral Monitoring</li>
              <li>• Child Welfare & Protection Awareness</li>
              <li>• Parenting Coaching Strategies</li>
            </ul>
          </div>

          {/* AI & Tech Services */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-4">
              AI & Tech Services
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Generative AI Development</li>
              <li>• Prompt Engineering</li>
              <li>• Frontend Development (React.js)</li>
              <li>• Python Scripting</li>
              <li>• Git & GitHub Version Control</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Services;
