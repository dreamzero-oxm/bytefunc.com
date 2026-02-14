import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FooterSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });

  return (
    <footer id="contact" className="min-h-screen px-6 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-black dark:to-neutral-900 flex flex-col justify-end pb-8">
      <div ref={elementRef} className={`max-w-7xl mx-auto w-full relative z-10 scroll-reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* 左侧 - 主要联系方式 */}
          <div className="space-y-8 text-center lg:text-left">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 dark:text-white mb-4">
                联系方式
              </h2>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400">
                保持联系
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                如果对我的技术文章感兴趣，或者想交流后端技术话题，
                欢迎通过邮件联系我。很高兴与志同道合的朋友交流。
              </p>
              <div>
                <a
                  href="mailto:contact@bytefunc.com"
                  className="inline-flex items-center justify-center lg:justify-start gap-3 text-lg md:text-xl text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium group"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="group-hover:underline">contact@bytefunc.com</span>
                </a>
              </div>
            </div>

            {/* 引用语 */}
            <blockquote className="text-lg md:text-xl text-gray-600 dark:text-gray-400 italic border-l-4 border-blue-500 pl-4">
              "每一次代码提交，都是一次与技术的心灵对话。"
            </blockquote>
          </div>

          {/* 右侧 - 社交链接和装饰 */}
          <div className="space-y-8">
            {/* 社交媒体链接 */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="https://github.com/dreamzero-oxm"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-neutral-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-800 hover:border-blue-200 dark:hover:border-indigo-800 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.dreamzero.cn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-neutral-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-800 hover:border-purple-200 dark:hover:border-indigo-800 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                博客
              </a>
            </div>

            {/* 装饰性终端代码 */}
            <div className="bg-gray-900 dark:bg-black rounded-2xl p-6 border border-gray-800 dark:border-gray-800 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="space-y-2 font-mono text-sm">
                <div className="text-green-400">$ git commit -m "Keep in touch"</div>
                <div className="text-gray-400">[main 8a7f3c] Keep in touch</div>
                <div className="text-gray-400"> 1 file changed, ∞ insertions(+)</div>
                <div className="text-gray-400">"Let's build something amazing together."</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 备案号 */}
      <div className="max-w-7xl mx-auto w-full text-center mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          粤ICP备2025480966号-2
        </p>
      </div>
    </footer>
  );
}
