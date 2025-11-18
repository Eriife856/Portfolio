// function Skills(){
//     return(
//         <div>
//            <div>
//             <h3>Child development and Family Studies skills</h3>
//             <ul><li>Early Childhood Education</li>
//             <li>Family dynamics</li>
//             <li>Parenting support strategies</li>
//             <li>Child nutrition assessment </li>
//             <li>Child Welfare</li></ul>
//             </div>

//             <div><h3>Tech Skills</h3>
//             <ul><li>python programming</li>
//             <li>React.js development</li>
//             <li>Javascript</li>
//             <li>Git & GitHub</li></ul>
//             </div> 
//         </div>
//     );
// }
// export default Skills;

function Skills() {
  return (
    <section id="skills" className="py-16 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-12">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Child Development Skills */}
          <div className="bg-gray-50 p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-4">
              Child Development & Family Studies
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Early Childhood Education</li>
              <li>• Family Dynamics</li>
              <li>• Parenting Support Strategies</li>
              <li>• Child Nutrition Assessment</li>
              <li>• Child Welfare</li>
            </ul>
          </div>

          
          <div className="bg-gray-50 p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-4">
              Tech Skills
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Python Programming</li>
              <li>• React.js Development</li>
              <li>• JavaScript</li>
              <li>• Git & GitHub</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;
