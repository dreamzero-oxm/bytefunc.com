import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AboutSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });

  const stats = [
    { number: '500+', label: '代码提交' },
    { number: '10+', label: '项目经历' },
    { number: '10+', label: '技术文章' }
  ];

  const skills = [
    'Go', 'TypeScript', 'Node.js', 'Rust',
    'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'
  ];

  return (
    <section id="about" className="py-32 px-6 bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-black dark:via-neutral-950 dark:to-neutral-950">
      <div className="max-w-7xl mx-auto relative z-10">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 scroll-reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* 左侧 - 个人信息 */}
            <div className="space-y-8 text-center lg:text-left">
              <div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 dark:text-white mb-4">
                  关于我
                </h2>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400">
                  用代码书写故事，用架构诠释美学
                </p>
              </div>

              {/* 头像区域 */}
              <div className="relative mx-auto lg:mx-0 w-48 h-48">
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-0.5">
                  <div className="w-full h-full rounded-2xl bg-white dark:bg-black flex items-center justify-center">
                    <span className="text-7xl">👨‍💻</span>
                  </div>
                </div>
                {/* 装饰元素 */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full blur-sm opacity-60"></div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-blue-400 rounded-full blur-sm opacity-60"></div>
              </div>

              {/* 基本信息 */}
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white">
                  欧翔铭
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  后端开发 / 技术创作者 / 开源贡献者
                </p>
              </div>

              {/* 社交链接 */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <a
                  href="https://github.com/dreamzero-oxm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors text-gray-700 dark:text-gray-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="mailto:contact@bytefunc.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors text-gray-700 dark:text-gray-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email
                </a>
              </div>
            </div>

            {/* 右侧 - 详细信息 */}
            <div className="space-y-8">
              {/* 详细介绍 */}
              <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-gray-200 dark:border-neutral-800">
                <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  简介
                </h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  我是一位专注于后端技术栈的开发者，拥有深厚的系统架构设计经验。
                  从微服务架构到分布式系统，从数据库优化到缓存策略，
                  我致力于构建高可用、高性能的后端系统。
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
                  技术不仅是工具，更是表达思想的媒介。
                  我相信每一行代码都有其独特的故事，每一次架构设计都是工程与艺术的对话。
                  我的使命就是构建那些既优雅又高效的系统，让用户在使用中感受到技术与价值的完美结合。
                </p>
              </div>

              {/* 技能栈 */}
              <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-gray-200 dark:border-neutral-800">
                <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  技术栈
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-200 dark:border-blue-700"
                      style={{ transitionDelay: `${index * 50}ms` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* 统计数据 */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-neutral-900 rounded-xl p-4 border border-gray-200 dark:border-neutral-800 text-center"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* 引用语 */}
              <div className="relative">
                <blockquote className="text-lg md:text-xl text-gray-700 dark:text-gray-300 italic pl-6 border-l-4 border-blue-500">
                  "编程是一种创造的行为，它让我们学会用更严谨的逻辑思考这个世界。"
                </blockquote>
                <p className="text-gray-500 dark:text-gray-500 mt-2 text-right">— 欧翔铭</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
