// API 基础配置
const API_BASE_URL = 'https://dreamzero.cn/api/v1';

// API 响应类型定义
interface ApiResponse {
  code: number;
  msg: string;
  data: {
    articles: ApiArticle[];
    page: number;
    page_size: number;
    total: number;
  };
}

interface ApiArticle {
  id: string;
  created_at: string;
  updated_at: string;
  title: string;
  content: string;
  summary: string;
  status: string;
  view_count: number;
  like_count: number;
  user_id: string;
  tags: string[];
  cover_image: string;
  published_at: string | null;
}

// BlogPost 类型
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  slug: string;
  externalUrl: string;
}

// 获取博客文章列表
export async function fetchBlogPosts(limit: number = 4): Promise<BlogPost[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/articles?page=1&page_size=${limit}&sort_by=created_at&sort_order=desc`
    );

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const apiResponse: ApiResponse = await response.json();

    // 检查 API 响应状态
    if (apiResponse.code !== 0) {
      throw new Error(`API error: ${apiResponse.msg}`);
    }

    // 将 API 响应映射到 BlogPost 类型
    return apiResponse.data.articles.map(mapApiToBlogPost);
  } catch (error) {
    console.error('Failed to fetch blog posts:', error);
    throw error; // 抛出错误，由组件处理
  }
}

// API 响应映射函数
function mapApiToBlogPost(apiArticle: ApiArticle): BlogPost {
  // 获取摘要，如空则截取标题前50字符
  const excerpt = apiArticle.summary || apiArticle.title.slice(0, 50) + '...';

  // 获取分类，取第一个标签，如无则用"未分类"
  const category = apiArticle.tags[0] || '未分类';

  // 计算阅读时间 (基于 summary + title 长度，中文约 200 字/分钟)
  const textLength = apiArticle.summary.length + apiArticle.title.length;
  const readMinutes = Math.max(1, Math.ceil(textLength / 200));
  const readTime = `${readMinutes} 分钟`;

  // 格式化日期 (使用 published_at 或 created_at)
  const dateToFormat = apiArticle.published_at || apiArticle.created_at;
  const date = new Date(dateToFormat).toISOString().split('T')[0];

  return {
    id: apiArticle.id,
    title: apiArticle.title,
    excerpt,
    date,
    category,
    readTime,
    slug: apiArticle.id, // 使用 id 作为 slug
    externalUrl: `https://dreamzero.cn/article/${apiArticle.id}`,
  };
}
