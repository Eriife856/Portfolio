// function AboutMe(){
//     return(
//           <div>
//             <img src={IMG_0198} alt="My Picture" />
//             <p>I am a Child Development & Family Studies graduate with a growing specialization in Artificial Intelligence. My passion lies in understanding how children learn, grow, and interact with their environment while leveraging modern technology to support that process.</p>
//             <p>By combining behavioral knowledge and AI development, I create intelligent applications that help parents, educators, and caregivers monitor child progress, improve learning outcomes, and strengthen family systems.</p>
//           </div>
//     );
// }
// export default AboutMe;


import IMG_0198 from "./assets/IMG_0198.jpg";

function AboutMe() {
  return (
    <section id="about" className="py-16 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div className="flex justify-center">
          <img 
            src={IMG_0198} 
            alt="My Picture"
            className="w-64 h-64 object-cover rounded-2xl shadow-lg"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4 text-blue-600">About Me</h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            I am a Child Development & Family Studies graduate with a growing specialization in Artificial Intelligence. My passion lies in understanding how children learn, grow, and interact with their environment while leveraging modern technology to support that process.
          </p>

          <p className="text-gray-700 leading-relaxed">
            By combining behavioural knowledge and AI development, I create intelligent applications that help parents, educators, and caregivers monitor child progress, improve learning outcomes, and strengthen family systems.
          </p>
        </div>

      </div>
    </section>
  );
}

export default AboutMe;
