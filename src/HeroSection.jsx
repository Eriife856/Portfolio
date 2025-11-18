// function HeroSection(){
//     return(
//          <nav>
//             <div>My Portfolio</div>
//             <ul><li>Home</li>
//             <li>AboutMe</li>
//             <li>Skills</li>
//             <li>Services</li>
//             <li>Projects</li>
//             <li>Experience</li></ul>
//          </nav>
//     );
// }
// export default HeroSection;

import { useState } from "react";

function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">My Portfolio</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li><a href="#home" className="hover:text-blue-500">Home</a></li>
          <li><a href="#about" className="hover:text-blue-500">About Me</a></li>
          <li><a href="#skills" className="hover:text-blue-500">Skills</a></li>
          <li><a href="#services" className="hover:text-blue-500">Services</a></li>
          <li><a href="#projects" className="hover:text-blue-500">Projects</a></li>
          <li><a href="#experience" className="hover:text-blue-500">Experience</a></li>
          <li className="border-b"><a href="/resume.pdf" className="hover:text-blue-500" download>Download CV</a></li>

          <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 focus:outline-none text-2xl"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen" : "max-h-0 overflow-hidden"
        } bg-white shadow-md`}
      >
        <ul className="flex flex-col text-gray-700 font-medium">
          <li className="border-b"><a href="#home" className="block px-6 py-3" onClick={() => setIsOpen(false)}>Home</a></li>
          <li className="border-b"><a href="#about" className="block px-6 py-3" onClick={() => setIsOpen(false)}>About Me</a></li>
          <li className="border-b"><a href="#skills" className="block px-6 py-3" onClick={() => setIsOpen(false)}>Skills</a></li>
          <li className="border-b"><a href="#services" className="block px-6 py-3" onClick={() => setIsOpen(false)}>Services</a></li>
          <li className="border-b"><a href="#projects" className="block px-6 py-3" onClick={() => setIsOpen(false)}>Projects</a></li>
          <li className="border-b"><a href="#experience" className="block px-6 py-3" onClick={() => setIsOpen(false)}>Experience</a></li>
          <li className="border-b"><a href="/resume.pdf" className="block px-6 py-3" onClick={() => setIsOpen(false)} download>Download CV</a></li>
          <li><a href="#contact" className="block px-6 py-3" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default HeroSection;
