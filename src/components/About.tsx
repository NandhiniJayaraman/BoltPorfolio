import { User, Award, Coffee, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, value: '2+', label: 'Years Experience' },
    { icon: Coffee, value: '10+', label: 'Projects Completed' },
    { icon: Heart, value: '50+', label: 'Happy Clients in Our Company' },
    { icon: User, value: '24/7', label: 'Support' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate developer with a love for creating innovative solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-8 rounded-2xl backdrop-blur-sm border border-gray-700/50">
              <h3 className="text-2xl font-semibold mb-4 text-white">My Story</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                I'm a dedicated full-stack developer focused on building scalable and impactful digital products. 
                My objective is to leverage modern technologies to solve real-world problems, 
                continuously improve my skills, and contribute to projects that drive innovation and positive change.
                </p>
              <p className="text-gray-300 leading-relaxed">
                I specialize in modern web technologies including Vue, Pyhton,Node.js, and cloud platforms. 
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                projects, or mentoring aspiring developers.
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 p-8 rounded-2xl backdrop-blur-sm border border-gray-700/50">
              <h3 className="text-2xl font-semibold mb-4 text-white">What I Do</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Frontend Development with React & Vue.js
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  Backend Development with Node.js & Python
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></span>
                  Automation testing with Appium and Playwright
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                  UI/UX Design & Prototyping
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gray-800/70 p-6 rounded-2xl text-center backdrop-blur-sm border border-gray-700/50 hover:bg-gray-700/70 transition-all duration-300 hover:scale-105"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-blue-400" />
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;