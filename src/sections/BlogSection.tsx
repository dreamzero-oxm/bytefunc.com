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
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // API 调用
  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        const data = await fetchBlogPosts(8); // 获取更多文章用于列表展示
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

  // 获取所有分类
  const categories = Array.from(new Set(posts.map(post => post.category)));
  const filteredPosts = selectedCategory
    ? posts.filter(post => post.category === selectedCategory)
    : posts;

  return (
    <section id="blog" className="py-32 px-6 bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 dark:from-black dark:via-neutral-950 dark:to-neutral-950">
      <div className="max-w-7xl mx-auto relative z-10">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 scroll-reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* 左侧 - 固定内容 */}
            <div className="lg:col-span-1 space-y-8 lg:sticky lg:top-32 text-center lg:text-left">
              <div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 dark:text-white">
                  博客
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-lg mt-4">
                  分享技术见解与开发经验
                </p>
              </div>

              {/* 分类筛选 */}
              {!loading && !error && categories.length > 0 && (
                <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-gray-200 dark:border-neutral-800">
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white flex items-center justify-center lg:justify-start gap-2">
                    <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    分类
                  </h3>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                        selectedCategory === null
                          ? 'bg-purple-500 text-white border-purple-500'
                          : 'bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-neutral-700 hover:bg-gray-200 dark:hover:bg-neutral-700'
                      }`}
                    >
                      全部
                    </button>
                    {categories.map((category) => {
                      const colors = getCategoryColor(category);
                      return (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                            selectedCategory === category
                              ? `${colors.bg} ${colors.text} ${colors.border} ring-2 ring-purple-400`
                              : `${colors.bg} ${colors.text} ${colors.border} hover:opacity-80`
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                  {selectedCategory && (
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className="mt-3 text-sm text-purple-600 dark:text-purple-400 hover:underline"
                    >
                      清除筛选
                    </button>
                  )}
                </div>
              )}

              {/* CTA */}
              <a
                href="https://www.dreamzero.cn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center lg:justify-start gap-2 w-full lg:w-auto px-6 py-3 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-all duration-300 font-medium"
              >
                <span>访问博客主页</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* 右侧 - 文章列表 */}
            <div className="lg:col-span-2">
              {/* 加载状态 */}
              {loading && (
                <div className="space-y-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="animate-pulse bg-gray-200 dark:bg-neutral-800 rounded-xl h-40" />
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

              {/* 成功状态 - 文章列表 */}
              {!loading && !error && filteredPosts.length > 0 && (
                <div className="space-y-4">
                  {filteredPosts.map((post, index) => {
                    const categoryColors = getCategoryColor(post.category);
                    return (
                      <article
                        key={post.id}
                        className="group flex flex-col md:flex-row gap-6 bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-gray-200 dark:border-neutral-800 hover:border-purple-200 dark:hover:border-indigo-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                        style={{ transitionDelay: `${index * 50}ms` }}
                      >
                        {/* 文章内容 */}
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${categoryColors.bg} ${categoryColors.text} ${categoryColors.border} border`}>
                              {post.category}
                            </span>
                            <div className="flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500">
                              <span className="flex items-center gap-1">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                {post.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {post.readTime}
                              </span>
                            </div>
                          </div>

                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                            {post.title}
                          </h3>

                          <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                            {post.excerpt}
                          </p>

                          <a
                            href={post.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"
                          >
                            阅读全文
                            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* 空状态 */}
              {!loading && !error && filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 dark:text-gray-400">
                    {selectedCategory ? `暂无"${selectedCategory}"分类的文章` : '暂无文章'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
