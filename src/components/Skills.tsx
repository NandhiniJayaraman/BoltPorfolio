import { Code, Database, Palette, BookOpenCheck ,MessageSquareCode } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend Development',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'HTML', 'CSS'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: MessageSquareCode,
      title: 'Backend Development',
      skills: ['Node.js', 'Python', 'FastAPI', 'REST APIs'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Database,
      title: 'Database & Storage',
      skills: ['PostgreSQL','MySQL'],
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Palette,
      title: 'Design & UI/UX',
      skills: ['Figma', 'Wireframing'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: BookOpenCheck,
      title: 'Testing Libraries',
      skills: ['Pytest', 'Cypress', 'Playwright','Appium','Vitest'],
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gray-800/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-700/50 hover:bg-gray-700/50 transition-all duration-300 hover:scale-105 group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-4">{category.title}</h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm hover:bg-gray-600/50 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Bar */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-center mb-8 text-white">Proficiency Levels</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { skill: 'JavaScript/TypeScript', level: 95 },
              { skill: 'React/Next.js', level: 90 },
              { skill: 'Node.js/Express', level: 85 },
              { skill: 'Python/FastAPI', level: 80 },
              { skill: 'Cloud Platforms (AWS)', level: 75 },
              { skill: 'UI/UX Design', level: 70 }
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">{item.skill}</span>
                  <span className="text-blue-400">{item.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;