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

// 旧的静态数据已废弃，现在从 API 动态获取
// export const blogPosts: BlogPost[] = [ ... ];
