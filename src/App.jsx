import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BadgeDollarSign,
  Ban,
  Bookmark,
  Check,
  Clipboard,
  History,
  Home,
  Moon,
  RotateCcw,
  Settings,
  Sparkles,
  Sun,
  Trophy,
  UserRound,
  WandSparkles,
  X,
} from 'lucide-react';
import { budgets, dislikes, flavors, scenes, states } from './data/options';
import { dishes } from './data/dishes';
import { personas } from './data/personas';
import { makeFortune, recommendDish } from './utils/recommendation';
import { storage } from './utils/storage';

const emptySelections = {
  budget: '20-40元',
  flavors: [],
  state: '',
  dislikes: [],
  scene: '',
};

const pageTitle = {
  home: 'Frank外卖助理',
  choose: '今天吃什么',
  persona: 'Frank人格',
  deciding: 'Frank正在思考',
  result: '今日答案',
  favorites: '我的收藏',
  blacklist: '黑名单',
  history: '最近吃过',
  fortune: '今日运势',
  settings: '设置',
};

function Pill({ active, children, onClick }) {
  return (
    <button className={`pill ${active ? 'pill-active' : ''}`} onClick={onClick}>
      {active && <Check size={14} />}
      {children}
    </button>
  );
}

function Section({ title, hint, children }) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-base font-semibold text-zinc-50">{title}</h2>
        {hint && <p className="mt-1 text-xs text-zinc-400">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

function Topbar({ page, go, theme, toggleTheme }) {
  return (
    <header className="sticky top-0 z-20 -mx-4 mb-3 flex items-center justify-between border-b border-white/8 bg-zinc-950/70 px-4 py-3 backdrop-blur-2xl sm:-mx-6 sm:px-6">
      <button className="icon-btn" onClick={() => (page === 'home' ? go('settings') : go('home'))} aria-label="返回首页">
        {page === 'home' ? <Settings size={19} /> : <ArrowLeft size={19} />}
      </button>
      <div className="text-center">
        <p className="text-sm font-semibold text-white">{pageTitle[page]}</p>
        <p className="text-[11px] text-zinc-500">别纠结，Frank 接管本顿饭</p>
      </div>
      <button className="icon-btn" onClick={toggleTheme} aria-label="切换主题">
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </header>
  );
}

function BottomNav({ page, go }) {
  const items = [
    ['home', Home, '首页'],
    ['choose', WandSparkles, '选择'],
    ['fortune', Trophy, '运势'],
    ['favorites', Bookmark, '收藏'],
    ['history', History, '记录'],
  ];
  return (
    <nav className="bottom-nav grid grid-cols-5 rounded-[28px] border border-white/10 bg-zinc-950/75 p-2 shadow-soft backdrop-blur-2xl">
      {items.map(([id, Icon, label]) => (
        <button key={id} className={`nav-item ${page === id ? 'nav-active' : ''}`} onClick={() => go(id)}>
          <Icon size={18} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function HomePage({ go, fortune }) {
  return (
    <div className="page-enter space-y-5 pt-3">
      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-400/20 via-zinc-900 to-fuchsia-500/20 p-6 shadow-glow">
        <div className="orb -right-10 -top-10 bg-cyan-300/20" />
        <div className="orb -bottom-12 left-8 bg-fuchsia-400/15" />
        <div className="relative">
          <p className="mb-3 inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-cyan-100">高级外卖决策助手</p>
          <h1 className="text-4xl font-black tracking-tight text-white">Frank外卖助理</h1>
          <p className="mt-3 text-sm leading-6 text-zinc-300">今天不知道吃什么？告诉我你的预算、口味和状态，我只给你一个答案。</p>
          <button className="primary-btn mt-7 w-full" onClick={() => go('choose')}>
            开始选择
            <Sparkles size={18} />
          </button>
        </div>
      </div>

      <div className="glass-card">
        <p className="text-xs uppercase tracking-[.24em] text-cyan-200/70">今日一句话</p>
        <p className="mt-3 text-lg font-semibold text-white">“别纠结了Frank，今天让我帮你决定。”</p>
      </div>

      <button className="glass-card flex w-full items-center justify-between text-left" onClick={() => go('fortune')}>
        <div>
          <p className="text-sm font-semibold text-white">今日外卖运势</p>
          <p className="mt-1 text-xs text-zinc-400">胃口 {fortune.appetite}% · 钱包危险 {fortune.danger}</p>
        </div>
        <Trophy className="text-amber-300" size={24} />
      </button>
    </div>
  );
}

function ChoosePage({ selections, setSelections, decide, go }) {
  const toggle = (key, value) => {
    setSelections((current) => {
      const values = current[key];
      return { ...current, [key]: values.includes(value) ? values.filter((item) => item !== value) : [...values, value] };
    });
  };

  return (
    <div className="page-enter space-y-6 pb-24">
      <Section title="预算" hint="Frank 会尽量尊重钱包，但不会让你饿着。">
        <div className="grid grid-cols-2 gap-2">
          {budgets.map((item) => (
            <Pill key={item} active={selections.budget === item} onClick={() => setSelections((s) => ({ ...s, budget: item }))}>
              <BadgeDollarSign size={15} />
              {item}
            </Pill>
          ))}
        </div>
      </Section>

      <Section title="口味" hint="可以多选，Frank 会自己权衡。">
        <div className="flex flex-wrap gap-2">
          {flavors.map((item) => (
            <Pill key={item} active={selections.flavors.includes(item)} onClick={() => toggle('flavors', item)}>
              {item}
            </Pill>
          ))}
        </div>
      </Section>

      <Section title="当前状态">
        <div className="flex flex-wrap gap-2">
          {states.map((item) => (
            <Pill key={item} active={selections.state === item} onClick={() => setSelections((s) => ({ ...s, state: item }))}>
              {item}
            </Pill>
          ))}
        </div>
      </Section>

      <Section title="不想吃" hint="选了就会尽量避开。">
        <div className="flex flex-wrap gap-2">
          {dislikes.map((item) => (
            <Pill key={item} active={selections.dislikes.includes(item)} onClick={() => toggle('dislikes', item)}>
              {item}
            </Pill>
          ))}
        </div>
      </Section>

      <Section title="用餐场景">
        <div className="grid grid-cols-2 gap-2">
          {scenes.map((item) => (
            <Pill key={item} active={selections.scene === item} onClick={() => setSelections((s) => ({ ...s, scene: item }))}>
              {item}
            </Pill>
          ))}
        </div>
      </Section>

      <div className="sticky action-dock z-10 space-y-3">
        <button className="secondary-btn w-full" onClick={() => go('persona')}>
          选择 Frank 人格
          <UserRound size={18} />
        </button>
        <button className="primary-btn w-full" onClick={decide}>
          让 Frank 决定
          <WandSparkles size={18} />
        </button>
      </div>
    </div>
  );
}

function PersonaPage({ selectedPersona, setSelectedPersona, go }) {
  return (
    <div className="page-enter grid gap-3 pb-24">
      {personas.map((persona) => (
        <button
          key={persona.id}
          className={`persona-card ${selectedPersona === persona.id ? 'persona-active' : ''}`}
          onClick={() => {
            setSelectedPersona(persona.id);
            setTimeout(() => go('choose'), 180);
          }}
        >
          <div>
            <p className="text-base font-semibold text-white">{persona.name}</p>
            <p className="mt-1 text-sm leading-5 text-zinc-400">{persona.tagline}</p>
          </div>
          {selectedPersona === persona.id && <Check className="text-cyan-300" />}
        </button>
      ))}
    </div>
  );
}

function DecidingPage({ previewName }) {
  return (
    <div className="page-enter flex min-h-[70vh] flex-col items-center justify-center text-center">
      <div className="relative mb-8 grid h-56 w-56 place-items-center rounded-full border border-cyan-200/20 bg-cyan-200/5 shadow-glow">
        <div className="absolute inset-4 rounded-full border border-fuchsia-200/10" />
        <div className="absolute inset-8 animate-spin rounded-full border border-transparent border-t-cyan-300/80 border-r-fuchsia-300/60" />
        <div className="absolute h-20 w-20 rounded-full bg-cyan-200/10 blur-2xl" />
        <Sparkles className="animate-pulse text-cyan-200" size={42} />
      </div>
      <p className="text-xl font-bold text-white">Frank 正在分析外卖命运</p>
      <div className="scan-box mt-5">
        <span>{previewName || '预算、口味、状态、钱包余额幻想中'}</span>
      </div>
      <p className="mt-4 text-sm text-zinc-400">正在排除黑名单、忌口和最近吃腻的选项...</p>
    </div>
  );
}

function ResultPage({ result, isFavorite, toggleFavorite, addBlacklist, reroll, rerollCount, copied, copyResult }) {
  if (!result) return null;
  const { dish, reason, persona } = result;
  return (
    <div className="page-enter space-y-4 pb-24">
      <div className="result-card">
        <p className="text-xs uppercase tracking-[.28em] text-cyan-100/70">今日推荐外卖</p>
        <h1 className="mt-3 text-4xl font-black text-white">{dish.name}</h1>
        <p className="mt-3 text-sm text-zinc-300">{dish.description}</p>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <Metric label="预算" value={dish.priceRange} />
          <Metric label="健康" value={`${dish.healthLevel}/5`} />
          <Metric label="饱腹" value={`${dish.fullnessLevel}/5`} />
        </div>
      </div>

      <Info title="Frank推荐理由" text={reason} />
      <Info title="建议点单方式" text={dish.orderSuggestion} />
      <Info title="避坑提醒" text={dish.avoidTip} />
      <Info title="今日幸运饮料" text={dish.drinkSuggestion} />
      <Info title="今日忌口" text={dish.category.includes('炸') ? '炸物和大杯奶茶' : '冲动加购和第二份主食'} />
      <Info title="Frank一句话" text={persona.sayings.oneLine} />
      <Info title="适合短视频展示的一句话" text={dish.videoLine} highlight />

      {rerollCount > 5 && <Toast text="你不是不知道吃什么，你只是舍不得花钱。" />}
      {rerollCount > 8 && <Toast text="Frank已经尽力了，再纠结就该饿过饭点了。" />}

      <div className="grid grid-cols-2 gap-3">
        <button className="secondary-btn" onClick={toggleFavorite}>
          <Bookmark size={18} />
          {isFavorite ? '已收藏' : '收藏'}
        </button>
        <button className="secondary-btn" onClick={copyResult}>
          <Clipboard size={18} />
          {copied ? '已复制' : '复制结果'}
        </button>
        <button className="secondary-btn" onClick={() => addBlacklist(dish.id)}>
          <Ban size={18} />
          加入黑名单
        </button>
        <button className="primary-btn" onClick={reroll}>
          <RotateCcw size={18} />
          我不服
        </button>
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/8 px-2 py-3">
      <p className="text-[11px] text-zinc-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function Info({ title, text, highlight }) {
  return (
    <div className={`glass-card ${highlight ? 'border-cyan-300/25 bg-cyan-300/10' : ''}`}>
      <p className="text-xs font-medium text-zinc-400">{title}</p>
      <p className="mt-2 text-sm leading-6 text-zinc-100">{text}</p>
    </div>
  );
}

function Toast({ text }) {
  return <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm font-medium text-amber-100">{text}</div>;
}

function ListPage({ title, items, empty, action }) {
  return (
    <div className="page-enter space-y-3 pb-24">
      <p className="text-sm text-zinc-400">{title}</p>
      {items.length === 0 && <div className="empty-card">{empty}</div>}
      {items.map((dish) => (
        <div key={dish.id} className="glass-card flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-white">{dish.name}</p>
            <p className="mt-1 text-xs text-zinc-400">{dish.priceRange} · {dish.category} · {dish.description}</p>
          </div>
          {action?.(dish)}
        </div>
      ))}
    </div>
  );
}

function HistoryPage({ history, clearHistory }) {
  return (
    <div className="page-enter space-y-3 pb-24">
      <button className="secondary-btn w-full" onClick={clearHistory}>清空最近记录</button>
      {history.length === 0 && <div className="empty-card">还没有记录。让 Frank 决定一次，它就会记住最近 30 天吃过什么。</div>}
      {history.map((item) => (
        <div key={`${item.date}-${item.dishId}`} className="glass-card">
          <p className="font-semibold text-white">{item.dishName}</p>
          <p className="mt-1 text-xs text-zinc-400">{new Date(item.date).toLocaleString('zh-CN')} · {item.personaName}</p>
          {item.recentCount >= 3 && <p className="mt-3 text-xs text-amber-200">你最近真的很爱它，但 Frank 建议你换个活法。</p>}
        </div>
      ))}
    </div>
  );
}

function FortunePage({ fortune }) {
  return (
    <div className="page-enter space-y-4 pb-24">
      <div className="result-card">
        <p className="text-xs uppercase tracking-[.28em] text-cyan-100/70">今日外卖运势</p>
        <h1 className="mt-3 text-3xl font-black text-white">钱包危险等级：{fortune.danger}</h1>
      </div>
      <div className="grid gap-3">
        <Bar label="今日胃口指数" value={fortune.appetite} />
        <Bar label="今日省钱指数" value={fortune.saving} />
        <Bar label="今日快乐指数" value={fortune.happiness} />
      </div>
      <Info title="今日适合吃" text={fortune.good} />
      <Info title="今日不适合吃" text={fortune.bad} />
      <Info title="幸运饮料" text={fortune.drink} />
    </div>
  );
}

function Bar({ label, value }) {
  return (
    <div className="glass-card">
      <div className="flex justify-between text-sm">
        <span className="text-zinc-300">{label}</span>
        <span className="font-semibold text-white">{value}%</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-300" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function SettingsPage({ theme, toggleTheme, resetAll }) {
  return (
    <div className="page-enter space-y-4 pb-24">
      <button className="glass-card flex w-full items-center justify-between text-left" onClick={toggleTheme}>
        <div>
          <p className="font-semibold text-white">深色 / 浅色模式</p>
          <p className="mt-1 text-xs text-zinc-400">当前：{theme === 'dark' ? '深色' : '浅色'}</p>
        </div>
        {theme === 'dark' ? <Moon /> : <Sun />}
      </button>
      <button className="glass-card flex w-full items-center justify-between text-left" onClick={resetAll}>
        <div>
          <p className="font-semibold text-white">清空本地数据</p>
          <p className="mt-1 text-xs text-zinc-400">会清空收藏、黑名单和最近吃过。</p>
        </div>
        <X />
      </button>
      <div className="glass-card text-sm leading-6 text-zinc-300">
        数据都保存在浏览器 LocalStorage，没有后端数据库。换浏览器或清缓存后，本地记录会消失。
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState('home');
  const [theme, setTheme] = useState(storage.getTheme());
  const [selections, setSelections] = useState(emptySelections);
  const [selectedPersona, setSelectedPersona] = useState('default');
  const [favorites, setFavorites] = useState(storage.getFavorites());
  const [blacklist, setBlacklist] = useState(storage.getBlacklist());
  const [history, setHistory] = useState(storage.getHistory());
  const [result, setResult] = useState(null);
  const [rerollCount, setRerollCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [previewName, setPreviewName] = useState('');

  const persona = useMemo(() => personas.find((item) => item.id === selectedPersona) || personas[0], [selectedPersona]);
  const fortune = useMemo(() => makeFortune(), []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    storage.setTheme(theme);
  }, [theme]);

  useEffect(() => storage.setFavorites(favorites), [favorites]);
  useEffect(() => storage.setBlacklist(blacklist), [blacklist]);
  useEffect(() => storage.setHistory(history), [history]);

  const go = (target) => setPage(target);
  const decide = (nextReroll = 0) => {
    const shuffle = dishes[Math.floor(Math.random() * dishes.length)];
    setPreviewName(shuffle.name);
    setPage('deciding');
    setTimeout(() => {
      const recommendation = recommendDish({ selections, persona, favorites, blacklist, history, rerollCount: nextReroll });
      const entry = {
        date: new Date().toISOString(),
        dishId: recommendation.dish.id,
        dishName: recommendation.dish.name,
        personaId: persona.id,
        personaName: persona.name,
        recentCount: recommendation.recentCount + 1,
      };
      setResult({ ...recommendation, persona });
      setHistory((items) => [entry, ...items].filter((item) => Date.now() - new Date(item.date).getTime() <= 30 * 86400000));
      setPage('result');
    }, 2300);
  };

  const reroll = () => {
    const next = rerollCount + 1;
    setRerollCount(next);
    decide(next);
  };

  const toggleFavorite = () => {
    if (!result) return;
    setFavorites((items) => (items.includes(result.dish.id) ? items.filter((id) => id !== result.dish.id) : [...items, result.dish.id]));
  };

  const addBlacklist = (dishId) => {
    setBlacklist((items) => (items.includes(dishId) ? items : [...items, dishId]));
    setFavorites((items) => items.filter((id) => id !== dishId));
    setPage('blacklist');
  };

  const copyResult = async () => {
    if (!result) return;
    const text = `Frank外卖助理今日推荐：${result.dish.name}\n理由：${result.reason}\n点单：${result.dish.orderSuggestion}\n金句：${result.dish.videoLine}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const resetAll = () => {
    setFavorites([]);
    setBlacklist([]);
    setHistory([]);
  };

  const favoriteDishes = dishes.filter((dish) => favorites.includes(dish.id));
  const blacklistDishes = dishes.filter((dish) => blacklist.includes(dish.id));

  return (
    <div className="min-h-screen px-3 py-3 text-zinc-100 sm:px-6 sm:py-8">
      <main className="app-shell">
        <Topbar page={page} go={go} theme={theme} toggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
        {page === 'home' && <HomePage go={go} fortune={fortune} />}
        {page === 'choose' && <ChoosePage selections={selections} setSelections={setSelections} decide={() => decide(0)} go={go} />}
        {page === 'persona' && <PersonaPage selectedPersona={selectedPersona} setSelectedPersona={setSelectedPersona} go={go} />}
        {page === 'deciding' && <DecidingPage previewName={previewName} />}
        {page === 'result' && (
          <ResultPage
            result={result}
            isFavorite={result && favorites.includes(result.dish.id)}
            toggleFavorite={toggleFavorite}
            addBlacklist={addBlacklist}
            reroll={reroll}
            rerollCount={rerollCount}
            copied={copied}
            copyResult={copyResult}
          />
        )}
        {page === 'favorites' && (
          <ListPage
            title="收藏过的菜 Frank 会稍微加分，但不会盲目偏心。"
            items={favoriteDishes}
            empty="还没有收藏。遇到让你满意的推荐，点一下收藏。"
            action={(dish) => <button className="icon-btn" onClick={() => setFavorites((items) => items.filter((id) => id !== dish.id))}><X size={17} /></button>}
          />
        )}
        {page === 'blacklist' && (
          <ListPage
            title="黑名单里的菜以后不会再推荐。"
            items={blacklistDishes}
            empty="黑名单是空的。Frank 目前还没有被你封杀的菜。"
            action={(dish) => <button className="secondary-small" onClick={() => setBlacklist((items) => items.filter((id) => id !== dish.id))}>恢复</button>}
          />
        )}
        {page === 'history' && <HistoryPage history={history} clearHistory={() => setHistory([])} />}
        {page === 'fortune' && <FortunePage fortune={fortune} />}
        {page === 'settings' && <SettingsPage theme={theme} toggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} resetAll={resetAll} />}
        <BottomNav page={page} go={go} />
      </main>
    </div>
  );
}
