# Frank外卖助理

一个手机优先的 React + Tailwind CSS 外卖决策 App。数据写死在前端，收藏、黑名单、最近吃过和设置保存在 LocalStorage。

现在已经支持 PWA：可以部署成网页，也可以在手机上添加到主屏幕，像 App 一样打开。

## 安装依赖

```bash
npm install
```

## 启动项目

```bash
npm run dev
```

打开终端提示的地址，一般是 `http://localhost:5173`。

## PWA 文件在哪里

- `public/manifest.json`：App 名称、短名称、图标、主题色和 standalone 模式。
- `public/sw.js`：Service Worker，负责缓存基础页面和静态资源。
- `public/icon.svg`：App 图标。
- `src/main.jsx`：注册 Service Worker。
- `index.html`：PWA、iPhone 主屏幕和主题色相关 meta 配置。

## 打包

```bash
npm run build
```

打包后的静态文件在 `dist` 目录。

## 修改菜品数据

打开 `src/data/dishes.js`，每个菜品长这样：

```js
{
  id: 'huangmenji',
  name: '黄焖鸡米饭',
  category: '米饭',
  priceRange: '20-40元',
  flavorTags: ['咸', '鲜', '不辣'],
  sceneTags: ['想吃饱', '午饭随便吃'],
  healthLevel: 3,
  fullnessLevel: 5,
  spicyLevel: 1,
  description: '热乎、稳妥、下饭。',
  orderSuggestion: '鸡肉多一点，米饭正常。',
  avoidTip: '别再加炸物，今天已经够实在了。',
  drinkSuggestion: '无糖乌龙茶',
  videoLine: '当代年轻人的安全感，有时是一份热乎黄焖鸡。'
}
```

复制一整段，改 `id` 和内容即可新增菜品。

## 新增 Frank 人格

打开 `src/data/personas.js`，复制一个人格对象，改 `id`、`name`、`description`、`bias` 和 `sayings`。`bias` 可以影响推荐偏好，例如：

```js
bias: {
  cheap: true,
  healthy: false,
  spicy: true,
  premium: false
}
```

然后它会自动出现在人格选择页。

## 修改颜色和页面风格

主要改两个地方：

- `src/index.css`：背景、卡片、按钮、动画、玻璃质感。
- `tailwind.config.js`：字体、阴影、动画扩展。

## 部署到 Vercel

1. 把项目上传到 GitHub。
2. 打开 Vercel，选择 New Project。
3. 导入这个仓库。
4. Framework 选 Vite。
5. Build Command 填 `npm run build`。
6. Output Directory 填 `dist`。
7. 点击 Deploy。

部署成功后，Vercel 会给你一个公网网址，比如：

```text
https://frank-takeout-assistant.vercel.app
```

电脑和手机都可以直接打开这个网址。Mac mini 关机后也能继续使用，因为项目已经托管在 Vercel。

## 部署到 Netlify

1. 把项目上传到 GitHub。
2. 打开 Netlify，选择 Add new site。
3. 导入这个仓库。
4. Build Command 填 `npm run build`。
5. Publish Directory 填 `dist`。
6. 点击 Deploy。

## iPhone 添加到主屏幕

1. 用 Safari 打开 Vercel 网址。
2. 点击底部分享按钮。
3. 选择“添加到主屏幕”。
4. 名称可以保持“Frank外卖”。
5. 点击“添加”。

之后桌面会出现一个类似 App 的入口。

## Android 添加到桌面

1. 用 Chrome 打开 Vercel 网址。
2. 点击右上角三个点。
3. 选择“安装应用”或“添加到主屏幕”。
4. 确认安装。

## 修改代码后怎么更新线上版本

1. 本地改代码。
2. 运行 `npm run build`，确认没有报错。
3. 提交到 GitHub：

```bash
git add .
git commit -m "update frank app"
git push
```

4. Vercel 会自动重新部署。
5. 等 Vercel 显示部署成功，刷新手机网页即可看到新版本。
