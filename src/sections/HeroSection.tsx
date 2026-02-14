import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function HeroSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = '专注于构建高性能后端系统与微服务架构';

  useEffect(() => {
    // Typing animation
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    // Cursor blink animation
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-black dark:via-neutral-950 dark:to-indigo-950">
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
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-3d">
          Bytefunc Studio
        </h1>
        <div className="mb-12 min-h-[60px] flex items-center justify-center">
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto dark:text-gray-400">
            <span className="terminal-text inline-block font-mono">
              {typedText}
            </span>
            <span className={`typing-cursor ${showCursor ? 'opacity-100' : 'opacity-0'}`}></span>
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#about"
            className="inline-block px-8 py-3 text-center font-medium gradient-button text-white rounded-full hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
          >
            了解更多
          </a>
          <a
            href="#contact"
            className="inline-block px-8 py-3 text-center font-medium bg-white border-2 border-blue-500 text-blue-600 rounded-full hover:bg-blue-50 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 dark:bg-neutral-900 dark:text-blue-400 dark:border-blue-400 dark:hover:bg-neutral-800"
          >
            联系我
          </a>
        </div>
      </div>
    </section>
  );
}
