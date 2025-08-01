import React from 'react';
import { ExternalLink, Github, Smartphone, Globe, Database } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, inventory management, and admin dashboard.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
      demoUrl: '#',
      githubUrl: '#',
      icon: Globe,
      category: 'Web Application'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, team collaboration features, and detailed analytics.',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
      technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Socket.io', 'Tailwind'],
      demoUrl: '#',
      githubUrl: '#',
      icon: Database,
      category: 'Productivity Tool'
    },
    {
      title: 'Mobile Weather App',
      description: 'Cross-platform mobile app providing accurate weather forecasts, location-based services, interactive maps, and personalized weather alerts.',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=600',
      technologies: ['React Native', 'Expo', 'Weather API', 'AsyncStorage', 'Maps'],
      demoUrl: '#',
      githubUrl: '#',
      icon: Smartphone,
      category: 'Mobile App'
    },
    {
      title: 'AI-Powered Analytics Dashboard',
      description: 'Advanced analytics platform with machine learning capabilities, real-time data visualization, predictive analytics, and customizable reporting features.',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=600',
      technologies: ['React', 'Python', 'TensorFlow', 'D3.js', 'FastAPI'],
      demoUrl: '#',
      githubUrl: '#',
      icon: Database,
      category: 'Data Analytics'
    },
    {
      title: 'Social Media Platform',
      description: 'Modern social networking platform with real-time messaging, content sharing, user profiles, feed algorithms, and comprehensive privacy controls.',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600',
      technologies: ['Vue.js', 'Node.js', 'Redis', 'WebSocket', 'AWS S3'],
      demoUrl: '#',
      githubUrl: '#',
      icon: Globe,
      category: 'Social Platform'
    },
    {
      title: 'Blockchain Voting System',
      description: 'Secure and transparent voting system built on blockchain technology, ensuring vote integrity, anonymity, and real-time result verification.',
      image: 'https://images.pexels.com/photos/1550337/pexels-photo-1550337.jpeg?auto=compress&cs=tinysrgb&w=600',
      technologies: ['React', 'Solidity', 'Web3.js', 'Ethereum', 'IPFS'],
      demoUrl: '#',
      githubUrl: '#',
      icon: Database,
      category: 'Blockchain'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800/70 rounded-2xl overflow-hidden backdrop-blur-sm border border-gray-700/50 hover:bg-gray-700/70 transition-all duration-300 hover:scale-105 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="flex items-center space-x-2">
                    <project.icon className="w-5 h-5 text-blue-400" />
                    <span className="text-xs text-gray-300 font-medium">{project.category}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-md text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <a
                    href={project.demoUrl}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-sm font-medium hover:scale-105 transition-transform duration-200"
                  >
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-700/50 rounded-lg text-sm font-medium hover:bg-gray-600/50 transition-colors duration-200"
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold hover:scale-105 transition-transform duration-200 shadow-lg hover:shadow-blue-500/25">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;