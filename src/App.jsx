import HeroSection from "./HeroSection";
import AboutMe from "./AboutMe";
import Skills from "./Skills";
import Services from "./Services";
import Projects from "./Project";
import Experience from "./Experience";
import Contact from "./Contact";
import { BsInstagram } from "react-icons/bs";
import { IoLogoLinkedin } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import './App.css';

function App() {
  return (
    <div className="font-sans bg-white text-gray-900">

      
      <HeroSection />

      
      <AboutMe />

      
      <Skills />

    
      <Services />

    
      <Projects />

      
      <Experience />
      <Contact />

  
    
      <footer className="text-center py-6 bg-blue-600 text-white mt-16">
        <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
        <div  className="flex gap-2 justify-center mt-2">
          <a href="https://www.instagram.com/fopefoluwa77?igsh=MTR6NWdsNmZkcTY4aA%3D%3D&utm_source=qr" target="_blank">
            <BsInstagram size={23}/>
          </a>
          <a href="https://www.linkedin.com/in/fopefoluwa-ojo-70700a22b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank">
            <IoLogoLinkedin size={23} />
          </a>
          <a href="https://wa.me/+2349013778346" target="_blank">
            <FaWhatsapp size={23} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
