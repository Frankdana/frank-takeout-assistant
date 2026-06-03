export const personas = [
  {
    id: 'default',
    name: '默认 Frank',
    tagline: '理性、直接、舒服，不废话。',
    bias: { balanced: true },
    sayings: {
      reasonPrefix: '我看了一下你的状态，今天最稳的是',
      oneLine: '别纠结，今天就吃这个，情绪和钱包都能过得去。',
    },
  },
  {
    id: 'worker',
    name: '打工人 Frank',
    tagline: '便宜、快、管饱，说话现实一点。',
    bias: { cheap: true, full: true },
    sayings: {
      reasonPrefix: '按打工人的生存法则，今天应该吃',
      oneLine: '饭点不是许愿池，便宜管饱才是成年人的浪漫。',
    },
  },
  {
    id: 'cheap',
    name: '抠门 Frank',
    tagline: '只看性价比，嘴上不饶人。',
    bias: { cheap: true, value: true },
    sayings: {
      reasonPrefix: '你这预算别演精致了，吃',
      oneLine: '不是你会省钱，是余额替你成熟了。',
    },
  },
  {
    id: 'fit',
    name: '健身 Frank',
    tagline: '高蛋白、低油、低热量。',
    bias: { healthy: true },
    sayings: {
      reasonPrefix: '想让身体少骂你两句，今天吃',
      oneLine: '嘴可以馋，身体数据不会陪你演。',
    },
  },
  {
    id: 'rich',
    name: '富哥 Frank',
    tagline: '贵一点，有仪式感。',
    bias: { premium: true },
    sayings: {
      reasonPrefix: '今天别委屈自己，安排',
      oneLine: '花钱不是问题，问题是要花得像回事。',
    },
  },
  {
    id: 'sichuan',
    name: '四川 Frank',
    tagline: '偏辣、重口、下饭。',
    bias: { spicy: true, strong: true },
    sayings: {
      reasonPrefix: '这个状态，必须整点有味道的',
      oneLine: '人生已经够淡了，饭就不要再淡了。',
    },
  },
  {
    id: 'guangdong',
    name: '广东 Frank',
    tagline: '清淡、养生、汤粉粥类。',
    bias: { light: true, warm: true },
    sayings: {
      reasonPrefix: '今日宜温和一点，吃',
      oneLine: '先把胃哄好，世界自然会顺一点。',
    },
  },
  {
    id: 'emperor',
    name: '皇帝 Frank',
    tagline: '传膳味儿很足。',
    bias: { warm: true, premium: true },
    sayings: {
      reasonPrefix: '传朕旨意，今日上',
      oneLine: '朕不是饿了，朕是给御膳房一个表现机会。',
    },
  },
  {
    id: 'tiktok',
    name: 'TikTok Frank',
    tagline: '像短视频文案，有冲突、有金句。',
    bias: { punchy: true },
    sayings: {
      reasonPrefix: '标题我都想好了：今天这顿就吃',
      oneLine: '选择困难不是病，饿着刷外卖才要命。',
    },
  },
];
