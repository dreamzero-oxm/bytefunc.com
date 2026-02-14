import { useState, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  topics: string[];
  updated_at: string;
}

export default function WorksSection() {
  const { isVisible, elementRef } = useScrollReveal({ threshold: 0.1 });
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/dreamzero-oxm/repos?sort=updated&per_page=6&type=owner');
        if (!response.ok) throw new Error('Failed to fetch repositories');
        const data = await response.json();
        setRepos(data);
      } catch (err) {
        setError('无法加载项目，请稍后再试');
        console.error('Error fetching repos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  const formatUpdateTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const daysAgo = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (daysAgo === 0) return '今天';
    if (daysAgo === 1) return '昨天';
    if (daysAgo < 30) return `${daysAgo}天前`;
    if (daysAgo < 365) return `${Math.floor(daysAgo / 30)}个月前`;
    return `${Math.floor(daysAgo / 365)}年前`;
  };

  // 计算统计数据
  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);

  return (
    <section id="works" className="py-32 px-6 bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-black dark:via-neutral-950 dark:to-neutral-950">
      <div className="max-w-7xl mx-auto relative z-10">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 scroll-reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            {/* 左侧 - 固定内容 */}
            <div className="lg:col-span-2 space-y-8 lg:sticky lg:top-32 text-center lg:text-left">
              <div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 dark:text-white">
                  作品集
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl mt-4">
                  我的开源项目
                </p>
              </div>

              {/* 统计信息 */}
              {!loading && !error && repos.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-neutral-900 rounded-xl p-4 border border-gray-200 dark:border-neutral-800">
                    <div className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white">
                      {repos.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      开源项目
                    </div>
                  </div>
                  <div className="bg-white dark:bg-neutral-900 rounded-xl p-4 border border-gray-200 dark:border-neutral-800">
                    <div className="flex items-center justify-center lg:justify-start gap-1">
                      <span className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white">
                        {totalStars}
                      </span>
                      <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Stars 总计
                    </div>
                  </div>
                </div>
              )}

              {/* CTA 按钮 */}
              <a
                href="https://github.com/dreamzero-oxm?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center lg:justify-start gap-2 w-full lg:w-auto px-8 py-4 font-medium gradient-button text-white rounded-full hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>查看全部项目</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* 右侧 - 项目列表 */}
            <div className="lg:col-span-3">
              {loading ? (
                <div className="text-center text-gray-500 dark:text-gray-400 py-12">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
                  <p>加载中...</p>
                </div>
              ) : error ? (
                <div className="text-center text-red-500 py-12">
                  <p>{error}</p>
                  <a href="https://github.com/dreamzero-oxm" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                    访问我的 GitHub
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {repos.map((repo, index) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white dark:bg-neutral-900 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-blue-200 dark:hover:border-indigo-800 block"
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                          {repo.name}
                        </h3>
                        {repo.stargazers_count > 0 && (
                          <div className="flex items-center gap-1 text-yellow-500 shrink-0 ml-2">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="text-xs">{repo.stargazers_count}</span>
                          </div>
                        )}
                      </div>

                      {repo.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">
                          {repo.description}
                        </p>
                      )}

                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          {repo.language && (
                            <span className="text-gray-500 dark:text-gray-500 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                              {repo.language}
                            </span>
                          )}
                          <span className="text-gray-400 dark:text-gray-600">
                            {formatUpdateTime(repo.updated_at)}
                          </span>
                        </div>
                        <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
