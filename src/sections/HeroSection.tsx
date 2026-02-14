import { useScrollReveal } from '../hooks/useScrollReveal';
import { useState, useEffect } from 'react';

export default function HeroSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });

  // 打字机动画状态
  const [bytefuncText, setBytefuncText] = useState('');
  const [studioText, setStudioText] = useState('');

  useEffect(() => {
    const bytefuncFullText = 'Bytefunc';
    const studioFullText = 'Studio';
    const typingSpeed = 100;
    const deleteSpeed = 50;
    const pauseAfterTyping = 2000;
    const pauseBeforeRestart = 500;

    const phaseRef = { current: 'typing' };
    const bytefuncIndexRef = { current: 0 };
    const studioIndexRef = { current: 0 };

    const animate = () => {
      if (phaseRef.current === 'typing') {
        if (bytefuncIndexRef.current < bytefuncFullText.length) {
          bytefuncIndexRef.current++;
          setBytefuncText(bytefuncFullText.slice(0, bytefuncIndexRef.current));
          setTimeout(animate, typingSpeed);
        } else if (studioIndexRef.current < studioFullText.length) {
          studioIndexRef.current++;
          setStudioText(studioFullText.slice(0, studioIndexRef.current));
          setTimeout(animate, typingSpeed);
        } else {
          phaseRef.current = 'deleting';
          setTimeout(animate, pauseAfterTyping);
        }
      } else {
        if (studioIndexRef.current > 0) {
          studioIndexRef.current--;
          setStudioText(studioFullText.slice(0, studioIndexRef.current));
          setTimeout(animate, deleteSpeed);
        } else if (bytefuncIndexRef.current > 0) {
          bytefuncIndexRef.current--;
          setBytefuncText(bytefuncFullText.slice(0, bytefuncIndexRef.current));
          setTimeout(animate, deleteSpeed);
        } else {
          phaseRef.current = 'typing';
          setTimeout(() => {
            bytefuncIndexRef.current = 0;
            studioIndexRef.current = 0;
            animate();
          }, pauseBeforeRestart);
        }
      }
    };

    animate();
  }, []);

  return (
    <section className="min-h-screen flex items-center px-6 py-20 relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-black dark:via-neutral-950 dark:to-neutral-950">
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
        className={`max-w-7xl mx-auto w-full transition-all duration-1000 relative z-10 scroll-reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Main content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-sm text-blue-600 dark:text-blue-400">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                后端开发 / 技术创作者
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white">
                {bytefuncText}
                <span className="typing-cursor ml-1"></span>
                <br />
                <span className="gradient-text">{studioText}</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
                以后端开发者之眼，探索代码与架构的诗意对话。专注于构建高性能、可扩展的服务端系统。
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#works"
                className="inline-flex items-center gap-2 px-8 py-4 font-medium gradient-button text-white rounded-full hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>查看作品集</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-8 py-4 font-medium text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700 rounded-full hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 bg-white/50 dark:bg-black/50 backdrop-blur-sm"
              >
                <span>了解更多</span>
              </a>
            </div>
          </div>

          {/* Right side - Visual element */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Code block visual */}
              <div className="bg-gray-900 dark:bg-black rounded-2xl p-6 shadow-2xl border border-gray-800 dark:border-gray-800">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-3 font-mono text-sm">
                  <div className="flex">
                    <span className="text-purple-400">const</span>
                    <span className="text-white ml-2">developer</span>
                    <span className="text-gray-400 ml-2">=</span>
                    <span className="text-white ml-2">{"{"}</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-400">name</span>
                    <span className="text-gray-400">:</span>
                    <span className="text-green-400 ml-2">'Bytefunc'</span>
                    <span className="text-gray-400">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-400">role</span>
                    <span className="text-gray-400">:</span>
                    <span className="text-green-400 ml-2">'Backend Developer'</span>
                    <span className="text-gray-400">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-400">passion</span>
                    <span className="text-gray-400">:</span>
                    <span className="text-green-400 ml-2">'Clean Code'</span>
                    <span className="text-gray-400">,</span>
                  </div>
                  <div>
                    <span className="text-white">{"}"};</span>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl opacity-20 blur-xl animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl opacity-20 blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
