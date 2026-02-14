import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FooterSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });

  return (
    <footer id="contact" className="py-32 px-6 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-black dark:to-neutral-900">
      <div ref={elementRef} className={`max-w-6xl mx-auto relative z-10 scroll-reveal ${isVisible ? 'is-visible' : ''}`}>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-center mb-4 text-gray-900 dark:text-white">
          联系方式
        </h2>
        <p className="text-center text-gray-300 dark:text-gray-700 text-2xl mb-8">
          ----
        </p>
        <p className="text-2xl md:text-3xl text-center text-gray-900 dark:text-white mb-16">
          保持联系
        </p>

        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8 text-center">
            如果对我的技术文章感兴趣，或者想交流后端技术话题，
            欢迎通过邮件联系我。很高兴与志同道合的朋友交流。
          </p>
          <div className="text-center">
            <a
              href="mailto:contact@bytefunc.com"
              className="inline-block text-lg md:text-xl text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
            >
              邮箱 contact@bytefunc.com
            </a>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center pt-8 border-t border-gray-200 dark:border-neutral-800">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed italic">
            "每一次代码提交，都是一次与技术的心灵对话。"
          </p>
        </div>
      </div>
    </footer>
  );
}
