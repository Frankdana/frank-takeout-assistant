import { dishes } from '../data/dishes';

const budgetRank = {
  '10元以内': 1,
  '10-20元': 2,
  '20-40元': 3,
  '40-60元': 4,
  '60元以上': 5,
};

const cheapRanges = ['10元以内', '10-20元', '20-40元'];
const richRanges = ['40-60元', '60元以上'];

const seededNumber = (seed) => {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return Math.abs(hash >>> 0);
};

const daysAgo = (dateString) => {
  const diff = Date.now() - new Date(dateString).getTime();
  return Math.floor(diff / 86400000);
};

export const countRecentDish = (history, dishId, days = 7) =>
  history.filter((item) => item.dishId === dishId && daysAgo(item.date) <= days).length;

const disliked = (dish, dislikes) =>
  dislikes.some((item) => dish.category.includes(item) || dish.name.includes(item));

const stateScore = (dish, selections) => {
  let score = 0;
  const state = selections.state;
  const scene = selections.scene;

  if (state === '想减肥' || scene === '减脂期') score += dish.healthLevel * 3 - dish.fullnessLevel - dish.spicyLevel;
  if (state === '想吃饱') score += dish.fullnessLevel * 3;
  if (state === '想省钱' || state === '月底没钱') score += cheapRanges.includes(dish.priceRange) ? 16 : -14;
  if (state === '想奖励自己' || state === '刚发工资' || scene === '周末奖励餐') score += richRanges.includes(dish.priceRange) ? 12 : 2;
  if (state === '没胃口') score += dish.flavorTags.includes('酸') || dish.flavorTags.includes('清淡') ? 12 : -4;
  if (state === '加班中') score += dish.fullnessLevel * 2 + (cheapRanges.includes(dish.priceRange) ? 4 : 0);
  if (state === '想吃点热乎的') score += ['粥', '汤', '粉', '面条', '火锅', '米饭'].includes(dish.category) ? 10 : -5;
  if (state === '不想动脑子') score += dish.fullnessLevel + (dish.priceRange === '20-40元' ? 5 : 0);
  if (scene && dish.sceneTags.includes(scene)) score += 10;
  if (state && dish.sceneTags.includes(state)) score += 10;

  return score;
};

const personaScore = (dish, persona) => {
  const bias = persona.bias || {};
  let score = 0;
  if (bias.cheap) score += cheapRanges.includes(dish.priceRange) ? 10 : -8;
  if (bias.full) score += dish.fullnessLevel * 2;
  if (bias.healthy) score += dish.healthLevel * 4 - dish.spicyLevel - (dish.category.includes('炸') ? 8 : 0);
  if (bias.premium) score += richRanges.includes(dish.priceRange) ? 10 : -2;
  if (bias.spicy) score += dish.spicyLevel * 4;
  if (bias.strong) score += dish.flavorTags.includes('重口') ? 8 : 0;
  if (bias.light) score += dish.flavorTags.includes('清淡') ? 12 : -4;
  if (bias.warm) score += ['粥', '汤', '粉', '面条', '火锅', '米饭'].includes(dish.category) ? 6 : 0;
  if (bias.value) score += dish.fullnessLevel * 2 + (cheapRanges.includes(dish.priceRange) ? 8 : 0);
  return score;
};

export const recommendDish = ({ selections, persona, favorites, blacklist, history, rerollCount }) => {
  const filtered = dishes.filter((dish) => {
    if (blacklist.includes(dish.id)) return false;
    if (disliked(dish, selections.dislikes)) return false;
    return true;
  });

  const pool = filtered.length ? filtered : dishes.filter((dish) => !blacklist.includes(dish.id));
  const scored = pool.map((dish) => {
    let score = 50;
    if (selections.budget) {
      const diff = Math.abs((budgetRank[dish.priceRange] || 3) - (budgetRank[selections.budget] || 3));
      score += Math.max(0, 14 - diff * 7);
      if (budgetRank[dish.priceRange] > budgetRank[selections.budget] + 1) score -= 15;
    }
    if (selections.flavors.length) {
      score += selections.flavors.filter((tag) => dish.flavorTags.includes(tag)).length * 10;
      if (selections.flavors.includes('辣') && dish.spicyLevel >= 3) score += 8;
      if (selections.flavors.includes('不辣') && dish.spicyLevel <= 1) score += 8;
    }
    score += stateScore(dish, selections);
    score += personaScore(dish, persona);
    if (favorites.includes(dish.id)) score += 3;

    const recentCount = countRecentDish(history, dish.id, 7);
    score -= recentCount * 12;
    if (recentCount >= 3) score -= 30;

    const seed = `${dish.id}-${Date.now()}-${rerollCount}`;
    score += seededNumber(seed) % 9;
    return { dish, score, recentCount };
  });

  scored.sort((a, b) => b.score - a.score);
  const winner = scored[rerollCount % Math.min(3, scored.length)] || scored[0];
  return {
    ...winner,
    reason: buildReason(winner.dish, selections, persona, winner.recentCount),
  };
};

const buildReason = (dish, selections, persona, recentCount) => {
  const parts = [];
  if (selections.budget) parts.push(`预算在 ${selections.budget}`);
  if (selections.flavors.length) parts.push(`你想要${selections.flavors.slice(0, 2).join('、')}口`);
  if (selections.state) parts.push(`现在是「${selections.state}」状态`);
  if (selections.scene) parts.push(`场景是「${selections.scene}」`);
  const recent = recentCount >= 3 ? `你最近真的很爱它，但 Frank 建议你换个活法；所以这次是经过克制后才给的答案。` : '';
  return `${persona.sayings.reasonPrefix}「${dish.name}」。${parts.join('，')}，它在价格、饱腹感和口味上最贴今天。${recent}`;
};

export const makeFortune = (date = new Date()) => {
  const day = date.toISOString().slice(0, 10);
  const seed = seededNumber(day);
  const eats = ['热汤粉', '黄焖鸡', '云吞面', '烤肉饭', '轻食沙拉', '酸菜鱼', '牛肉饭'];
  const avoids = ['大杯奶茶', '爆辣夜宵', '超大炸物', '第二份主食', '冲动加购', '冰火两重天套餐'];
  const drinks = ['无糖乌龙茶', '气泡水', '热豆浆', '柠檬水', '玄米茶', '酸梅汤', '东方树叶'];
  return {
    appetite: 55 + (seed % 40),
    saving: 40 + ((seed >> 3) % 55),
    happiness: 50 + ((seed >> 5) % 45),
    danger: ['低', '中', '高', '非常危险'][seed % 4],
    good: eats[seed % eats.length],
    bad: avoids[(seed >> 2) % avoids.length],
    drink: drinks[(seed >> 4) % drinks.length],
  };
};
