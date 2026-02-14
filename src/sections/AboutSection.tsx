import { skills, services } from '../data/aboutData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AboutSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="about" className="py-32 px-6 bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-black dark:via-neutral-950 dark:to-neutral-950">
      <div className="max-w-6xl mx-auto relative z-10">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 scroll-reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-center mb-6">
            关于我
          </h2>
          <div className="text-center mb-6">
            <p className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white mb-4">
              欧翔铭
            </p>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto dark:text-gray-400">
              我是一名后端开发者，专注于构建高性能、可扩展的服务端应用。
              擅长使用 Golang、Java、Python 等技术栈，专注于微服务架构设计与性能优化。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20 card-3d-perspective">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card card-3d-transform rounded-2xl p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-blue-200 dark:hover:border-indigo-800"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-8 text-center">技能专长</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-gray-500 dark:text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden dark:bg-neutral-800">
                    <div
                      className="h-full skill-bar rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 100 + 500}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
