import { useScrollReveal } from '../hooks/useScrollReveal';

export default function HeroSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-black dark:via-neutral-950 dark:to-neutral-950">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
        <div className="particle particle-5"></div>
      </div>

      <div
        ref={elementRef}
        className={`max-w-4xl mx-auto text-center transition-all duration-1000 relative z-10 scroll-reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6 text-gray-900 dark:text-white">
          Bytefunc
        </h1>
        {/* <p className="text-xl md:text-2xl text-gray-500 mb-8 max-w-2xl mx-auto dark:text-gray-400">
          后端开发 / 技术创作者
        </p> */}
        <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto dark:text-gray-400">
          以后端开发者之眼，探索代码与架构的诗意对话
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#works"
            className="inline-block px-8 py-3 text-center font-medium gradient-button text-white rounded-full hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
          >
            作品集
          </a>
        </div>
      </div>
    </section>
  );
}
