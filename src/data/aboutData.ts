export interface Skill {
  name: string;
  level: number;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export const skills: Skill[] = [
  { name: 'Golang', level: 98 },
  { name: 'Java', level: 85 },
  { name: 'Python', level: 88 },
  { name: 'TypeScript', level: 92 },
];

export const services: Service[] = [
  {
    title: '后端开发',
    description: '使用 Golang、Java、Python 构建高性能、可扩展的服务端应用',
    icon: '⚙️'
  },
  {
    title: '微服务架构',
    description: '微服务设计与实现，分布式系统架构，API 网关与服务治理',
    icon: '🔧'
  },
  {
    title: '数据库优化',
    description: '数据库设计与性能调优，缓存策略，数据一致性保障',
    icon: '💾'
  }
];
