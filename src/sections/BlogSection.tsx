import { useScrollReveal } from '../hooks/useScrollReveal';
import { fetchBlogPosts, type BlogPost } from '../services/api';
import { useState, useEffect } from 'react';

// Category color mapping
const getCategoryColor = (category: string) => {
  const colors: Record<string, { bg: string; text: string; border: string }> = {
    '前端开发': {
      bg: 'bg-blue-50 dark:bg-blue-900/30',
      text: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-200 dark:border-blue-700'
    },
    'TypeScript': {
      bg: 'bg-blue-50 dark:bg-blue-900/30',
      text: 'text-blue-700 dark:text-blue-300',
      border: 'border-blue-200 dark:border-blue-700'
    },
    'CSS': {
      bg: 'bg-pink-50 dark:bg-pink-900/30',
      text: 'text-pink-600 dark:text-pink-400',
      border: 'border-pink-200 dark:border-pink-700'
    },
    '后端开发': {
      bg: 'bg-green-50 dark:bg-green-900/30',
      text: 'text-green-600 dark:text-green-400',
      border: 'border-green-200 dark:border-green-700'
    },
    '默认': {
      bg: 'bg-gray-100 dark:bg-gray-800',
      text: 'text-gray-600 dark:text-gray-400',
      border: 'border-gray-200 dark:border-gray-700'
    }
  };
  return colors[category] || colors['默认'];
};

export default function BlogSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });

  // 新增状态管理
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // API 调用
  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        const data = await fetchBlogPosts(4);
        setPosts(data);
        setError(null);
      } catch (err) {
        setError('加载文章失败，请稍后重试');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  return (
    <section id="blog" className="py-32 px-6 bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 dark:from-black dark:via-neutral-950 dark:to-neutral-950">
      <div className="max-w-6xl mx-auto relative z-10">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 scroll-reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-center mb-4">
            博客
          </h2>
          <p className="text-gray-500 text-center text-lg mb-16 dark:text-gray-400">
            分享技术见解与开发经验
          </p>

          {/* 加载状态 - 骨架屏 */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse bg-gray-200 dark:bg-neutral-800 rounded-xl min-h-[340px]" />
              ))}
            </div>
          )}

          {/* 错误状态 */}
          {error && (
            <div className="text-center py-12">
              <p className="text-red-500 dark:text-red-400 mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-neutral-800 hover:bg-gray-300 dark:hover:bg-neutral-700 transition-colors"
              >
                重新加载
              </button>
            </div>
          )}

          {/* 成功状态 - 文章网格 */}
          {!loading && !error && posts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {posts.map((post, index) => {
              const categoryColors = getCategoryColor(post.category);
              const delay = index * 100;

              return (
                <article
                  key={post.id}
                  className={`blog-card group relative flex flex-col bg-white dark:bg-neutral-900 rounded-xl p-6 border border-gray-200 dark:border-neutral-800 hover:border-purple-200 dark:hover:border-indigo-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full`}
                  style={{
                    transitionDelay: `${delay}ms`,
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  }}
                >
                  {/* Category Tag */}
                  <div>
                    <span
                      className={`inline-flex items-center justify-center px-2 py-1 rounded-full text-xs font-medium mb-4 ${categoryColors.bg} ${categoryColors.text} ${categoryColors.border} border`}
                    >
                      {post.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500 mb-4 mt-auto">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {post.readTime}
                    </span>
                  </div>

                  {/* Read More Link */}
                  <a
                    href={post.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"
                  >
                    阅读全文
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </a>
                </article>
              );
            })}
            </div>
          )}

          {/* 空状态 */}
          {!loading && !error && posts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">暂无文章</p>
            </div>
          )}

          {/* View All Link */}
          {!loading && (
          <div className="text-center mt-12">
            <a
              href="https://www.dreamzero.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-all duration-300 font-medium"
            >
              访问博客主页
              <span>→</span>
            </a>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
