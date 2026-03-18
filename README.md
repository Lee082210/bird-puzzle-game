# 🐦 鸟类拼图游戏

一个基于 Next.js + TypeScript + Tailwind CSS 开发的 H5 鸟类拼图小游戏。

## 功能特性

- ✅ 支持 NxN 拼图（默认 3x3）
- ✅ 使用鸟类图片作为拼图内容
- ✅ Fisher-Yates 洗牌算法打乱拼图
- ✅ 点击交换拼图块
- ✅ 自动检测完成状态
- ✅ 实时计时器
- ✅ 步数统计
- ✅ 成功提示弹窗
- ✅ 支持重新开始

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **组件**: React 函数组件 + Hooks

## 项目结构

```
pingtu-game/
├── src/
│   ├── app/                    # App Router 页面
│   │   ├── page.tsx           # 主游戏页面
│   │   ├── layout.tsx         # 根布局
│   │   └── globals.css        # 全局样式
│   ├── components/            # 组件目录
│   │   ├── PuzzlePiece.tsx   # 拼图块组件
│   │   ├── PuzzleBoard.tsx   # 拼图面板组件
│   │   ├── GameControls.tsx  # 游戏控制组件
│   │   └── SuccessModal.tsx  # 成功提示弹窗
│   ├── hooks/                 # 自定义 Hooks
│   │   ├── usePuzzle.ts      # 拼图逻辑 Hook
│   │   └── useTimer.ts       # 计时器 Hook
│   ├── utils/                 # 工具函数
│   │   └── puzzleUtils.ts    # 拼图工具函数
│   └── types/                 # 类型定义
│       └── index.ts          # 类型声明
├── public/
│   └── images/               # 图片资源目录
│       └── bird.jpg          # 鸟类图片（需要添加）
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 快速开始

### 1. 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 2. 添加鸟类图片

**重要**: 请在 `public/images/` 目录下添加鸟类图片，命名为 `bird.jpg`。

建议图片规格：
- 正方形图片（例如：600x600px）
- 格式：JPG、PNG
- 清晰度高，适合切分成 3x3 拼图

### 3. 启动开发服务器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 4. 构建生产版本

```bash
npm run build
npm start
```

## 游戏玩法

1. 游戏开始时，拼图会自动打乱
2. 点击第一个拼图块，它会高亮显示
3. 再点击第二个拼图块，两个拼图块会交换位置
4. 重复上述步骤，直到完成拼图
5. 完成后会显示用时和步数
6. 点击"重新开始"按钮可以重新游戏

## 核心实现

### 拼图逻辑 (usePuzzle Hook)

- 使用 Fisher-Yates 算法打乱拼图
- 管理拼图块的当前位置和正确位置
- 处理拼图块的选择和交换
- 自动检测拼图是否完成

### 计时器 (useTimer Hook)

- 实时计时功能
- 格式化时间显示（MM:SS）
- 支持重置计时器

### 组件设计

- **PuzzlePiece**: 单个拼图块，使用 CSS background-position 显示图片的对应部分
- **PuzzleBoard**: 拼图面板，使用 CSS Grid 布局
- **GameControls**: 游戏控制面板，显示时间、步数和重置按钮
- **SuccessModal**: 成功提示弹窗，显示游戏结果

## 自定义配置

### 修改拼图大小

在 `src/app/page.tsx` 中修改 `GRID_SIZE` 常量：

```typescript
const GRID_SIZE = 3; // 改为 4 可以变成 4x4 拼图
```

### 更换图片

1. 将新图片放入 `public/images/` 目录
2. 在 `src/app/page.tsx` 中修改 `BIRD_IMAGE` 常量：

```typescript
const BIRD_IMAGE = '/images/your-image.jpg';
```

## 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge
- 移动端浏览器

## 开发说明

### 代码规范

- 使用 TypeScript 严格模式
- 遵循 React Hooks 最佳实践
- 组件拆分清晰，职责单一
- 使用函数组件，避免类组件

### 性能优化

- 使用 `useCallback` 避免不必要的函数重建
- 使用 `useMemo` 优化计算密集型操作
- 组件按需渲染

## 许可证

MIT License

---

**祝你玩得开心！** 🎉
