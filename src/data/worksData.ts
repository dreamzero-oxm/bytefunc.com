export interface WorkCategory {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const worksData: WorkCategory[] = [
  {
    number: '01',
    title: '后端项目',
    subtitle: 'Backend Projects',
    description: '专注于高并发、高可用的后端系统架构设计。从微服务架构到分布式系统，每一行代码都是对工程美学的深度诠释。'
  },
  {
    number: '02',
    title: '技术文章',
    subtitle: 'Technical Articles',
    description: '分享技术见解与开发经验。从底层原理到实战应用，记录技术成长轨迹，传递编程思想与最佳实践。'
  },
  {
    number: '03',
    title: '技术架构',
    subtitle: 'Technical Architecture',
    description: '探索系统设计的艺术。数据库优化、缓存策略、消息队列，架构设计的每一个细节都值得深入研究。'
  }
];
