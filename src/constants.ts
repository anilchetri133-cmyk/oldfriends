
export interface Friend {
  id: string;
  name: string;
  chineseName: string;
  role: string;
  description: string;
  quotes: string[];
  avatar: string;
  themeColor: string;
}

export const FRIENDS: Friend[] = [
  {
    id: 'ross',
    name: 'Ross',
    chineseName: '罗斯',
    role: '论文监督狂',
    description: '文献提醒 & DDL 提醒专家',
    themeColor: '#7c2d12', // Warm brownish
    avatar: '🦖',
    quotes: [
      '你的文献真的读完了吗？',
      'PIVOT! 你的注意力该转回书本了。',
      'We were on a break! 但你的学习不能休息。',
      '这个文献我已经读了三遍了，你呢？',
    ],
  },
  {
    id: 'monica',
    name: 'Monica',
    chineseName: '莫妮卡',
    role: '秩序大师',
    description: '计划管理 & 学习规划',
    themeColor: '#701a75', // Purple
    avatar: '🥘',
    quotes: [
      '我已经帮你把计划排好了。',
      '规则引导我们走向胜利！',
      '这里有点乱，但我已经收拾好了，专心点。',
      '这一项完成了！Monica Approved!',
    ],
  },
  {
    id: 'chandler',
    name: 'Chandler',
    chineseName: '钱德勒',
    role: '嘴硬研究生',
    description: '吐槽鼓励 & 缓解焦虑',
    themeColor: '#1e3a8a', // Blue
    avatar: '💼',
    quotes: [
      'Could this thesis BE any longer?',
      '我在这儿陪你，虽然我也不太想干活。',
      '如果你累了，我也没法帮你写代码。',
      '开个玩笑，你真的很厉害了。',
    ],
  },
  {
    id: 'joey',
    name: 'Joey',
    chineseName: '乔伊',
    role: '防猝死管理员',
    description: '吃饭提醒 & 睡觉提醒',
    themeColor: '#991b1b', // Red
    avatar: '🍕',
    quotes: [
      '先吃饭再学吧。',
      'Joey doesn\'t share work! 只有你能完成它。',
      'How you doin? 进展怎么样？',
      '该睡觉了，我梦见三明治在等我。',
    ],
  },
  {
    id: 'phoebe',
    name: 'Phoebe',
    chineseName: '菲比',
    role: '精神治愈师',
    description: '情绪恢复 & 随机安慰',
    themeColor: '#ca8a04', // Yellow
    avatar: '🎸',
    quotes: [
      '别把人生过成 DDL。',
      'Smelly cat, smelly cat... 听首歌放松下。',
      '由于我的灵体感应，我觉得你现在需要喝杯水。',
      '在这个平行宇宙，你还没开始学，所以现在开始不晚。',
    ],
  },
  {
    id: 'rachel',
    name: 'Rachel',
    chineseName: '瑞秋',
    role: '时尚穿搭博主(划掉)学习导师',
    description: '审美提升 & 奖励机制',
    themeColor: '#0ea5e9', // Sky blue
    avatar: '👜',
    quotes: [
      '学完这一段，我们就去买新衣服！',
      '这篇论文的排版可以更精致一点。',
      '我曾经逃婚，但我建议你不要逃避学习。',
      '你现在的进步非常亮眼。',
    ],
  },
];

export interface StudyMode {
  id: string;
  name: string;
  duration: number; // in minutes
  description: string;
  scene: string;
  bgm: string;
}

export const STUDY_MODES: StudyMode[] = [
  {
    id: 'central_perk',
    name: '☕ Central Perk',
    duration: 25,
    description: '轻度学习模式',
    scene: '咖啡馆',
    bgm: 'coffee_shop',
  },
  {
    id: 'ross_office',
    name: '📚 Ross Office',
    duration: 50,
    description: '文献深度阅读',
    scene: '办公室',
    bgm: 'library',
  },
  {
    id: 'monica_room',
    name: '🏠 Monica Room',
    duration: 90,
    description: '高强度专注',
    scene: '公寓',
    bgm: 'white_noise',
  },
  {
    id: 'nyc_night',
    name: '🌃 NYC Night',
    duration: 120,
    description: '熬夜赶工模式',
    scene: '深夜纽约',
    bgm: 'rain',
  },
];
