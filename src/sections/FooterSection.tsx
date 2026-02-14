import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FooterSection() {
  const currentYear = new Date().getFullYear();
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });

  return (
    <footer id="contact" className="py-16 px-6 border-t border-gray-200 dark:border-neutral-800 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-black dark:to-neutral-900">
      <div ref={elementRef} className={`max-w-6xl mx-auto relative z-10 scroll-reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-lg font-semibold mb-4">Bytefunc Studio</h3>
            <p className="text-gray-500 dark:text-gray-400">
              专注于构建高性能后端系统与微服务架构
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-500 hover:text-gray-900 transition-colors dark:hover:text-white">
                  关于
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-500 hover:text-gray-900 transition-colors dark:hover:text-white">
                  博客
                </a>
              </li>
              <li>
                <a href="https://www.dreamzero.cn" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 transition-colors dark:hover:text-white">
                  dreamzero.cn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>© {currentYear} Bytefunc Studio. 保留所有权利。</p>
        </div>
      </div>
    </footer>
  );
}
