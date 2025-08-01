import React from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const aboutSection = document.querySelector('#projects');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-cyan-900/20"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-slideUp">
            Nandhini Jayaraman
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4 animate-slideUp delay-200">
            Full Stack Developer
          </p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto animate-slideUp delay-300">
            Crafting beautiful, functional, and user-centered digital experiences with modern technologies
          </p>
          
          <div className="flex justify-center space-x-6 mb-12 animate-slideUp delay-400">
            <a
              href="#"
              className="p-3 bg-gray-800/50 rounded-full hover:bg-blue-600/50 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
            >
              <Github size={24} />
            </a>
            <a
              href="#"
              className="p-3 bg-gray-800/50 rounded-full hover:bg-blue-600/50 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="#"
              className="p-3 bg-gray-800/50 rounded-full hover:bg-purple-600/50 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
            >
              <Mail size={24} />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slideUp delay-500">
            <button    onClick={scrollToProjects} className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold hover:scale-105 transition-transform duration-200 shadow-lg hover:shadow-blue-500/25">
              View My Work
            </button>
            <button className="px-8 py-3 border border-gray-600 rounded-full font-semibold hover:bg-gray-800/50 transition-all duration-200 hover:scale-105">
              Download CV
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ChevronDown size={24} className="text-gray-400" />
      </button>
    </section>
  );
};

export default Hero;