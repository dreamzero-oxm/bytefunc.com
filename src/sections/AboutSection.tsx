import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AboutSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });

  const stats = [
    { number: '500+', label: '代码提交' },
    { number: '10+', label: '项目经历' },
    { number: '10+', label: '技术文章' }
  ];

  return (
    <section id="about" className="py-32 px-6 bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-black dark:via-neutral-950 dark:to-neutral-950">
      <div className="max-w-6xl mx-auto relative z-10">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 scroll-reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-center mb-4 text-gray-900 dark:text-white">
            关于我
          </h2>
          <p className="text-center text-gray-300 dark:text-gray-700 text-2xl mb-8">
            ---
          </p>
          <p className="text-2xl md:text-3xl text-center text-gray-900 dark:text-white mb-8">
            用代码书写故事，用架构诠释美学
          </p>

          <div className="max-w-3xl mx-auto mb-16">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
              欧翔铭
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              后端开发 / 技术创作者 / 开源贡献者
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              我是一位专注于后端技术栈的开发者，拥有深厚的系统架构设计经验。
              从微服务架构到分布式系统，从数据库优化到缓存策略，
              我致力于构建高可用、高性能的后端系统。
              技术不仅是工具，更是表达思想的媒介。
              我相信每一行代码都有其独特的故事，每一次架构设计都是工程与艺术的对话。
              我的使命就是构建那些既优雅又高效的系统，让用户在使用中感受到技术与价值的完美结合。
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl md:text-5xl font-semibold text-gray-900 dark:text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 italic mb-4">
              "编程是一种创造的行为，它让我们学会用更严谨的逻辑思考这个世界。"
            </blockquote>
            <p className="text-gray-500 dark:text-gray-500">— 欧翔铭</p>
          </div>
        </div>
      </div>
    </section>
  );
}
