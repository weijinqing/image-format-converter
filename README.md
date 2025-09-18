# 图片格式转换工具

一个简单、高效的在线图片格式转换工具，支持批量上传、多格式转换和快速下载。

## 🚀 功能特点

- **批量图片处理**：一次上传并转换多个图片文件
- **多种格式支持**：支持转换为PNG、JPEG、WebP、AVIF、BMP等常见图片格式
- **拖拽上传**：支持通过拖拽方式快速添加图片文件
- **实时进度显示**：转换过程中实时显示进度条
- **一键下载**：支持单个或批量下载转换后的文件
- **完全本地处理**：所有转换操作均在浏览器中完成，无需上传到服务器

## 🛠 技术栈

- React 18
- Vite
- CSS
- HTML5 Canvas API

## 📦 快速开始

### 前提条件

确保您的开发环境已安装以下软件：
- [Node.js](https://nodejs.org/) (v14.0 或更高版本)
- [npm](https://www.npmjs.com/) 或 [yarn](https://yarnpkg.com/)

### 安装步骤

1. 克隆项目仓库

```bash
# 通过HTTPS克隆
https://github.com/your-username/image-format-converter.git

# 或者通过SSH克隆
git@github.com:your-username/image-format-converter.git
```

2. 进入项目目录

```bash
cd image-format-converter
```

3. 安装依赖

```bash
npm install
# 或者
# yarn install
```

4. 启动开发服务器

```bash
npm run dev
# 或者
# yarn dev
```

5. 打开浏览器，访问 `http://localhost:5173` 查看应用

## 🚀 构建生产版本

要构建用于生产环境的应用，请运行：

```bash
npm run build
# 或者
# yarn build
```

构建后的文件将位于 `dist` 目录中，可以部署到任何静态文件服务器上。

## 💡 使用说明

1. **上传图片**：点击上传区域或拖拽图片文件到上传区域
2. **选择目标格式**：从下拉菜单中选择您想要转换的目标格式
3. **开始转换**：点击"开始转换"按钮，等待转换完成
4. **下载文件**：转换完成后，可以选择单个下载或全部下载转换后的文件

## 📁 项目结构

```
image-format-converter/
├── public/             # 静态资源文件
├── src/                # 源代码目录
│   ├── App.jsx         # 主应用组件
│   ├── App.css         # 应用样式
│   ├── main.jsx        # 应用入口文件
│   └── index.css       # 全局样式
├── .gitignore          # Git忽略文件配置
├── index.html          # HTML入口文件
├── package.json        # 项目依赖和脚本配置
├── package-lock.json   # 依赖锁定文件
├── README.md           # 项目说明文档
└── vite.config.js      # Vite配置文件
```

## 🎨 主要功能模块

### 1. 文件上传模块
- 支持点击和拖拽上传
- 显示已选择文件列表
- 支持移除单个文件

### 2. 格式转换模块
- 基于HTML5 Canvas API实现图片格式转换
- 支持多种常见图片格式
- 转换过程中显示进度条

### 3. 文件下载模块
- 支持单个文件下载
- 支持批量文件下载

## 🔧 开发指南

### 代码风格

项目使用ESLint进行代码风格检查，确保代码质量和一致性。运行以下命令进行代码检查：

```bash
npm run lint
# 或者
# yarn lint
```

### 预览生产构建

要在本地预览生产构建的效果，请运行：

```bash
npm run preview
# 或者
# yarn preview
```

## 📝 注意事项

- 为了获得最佳性能，建议单次转换的图片数量不要过多
- 较大的图片文件可能需要更长的转换时间
- 某些浏览器可能对特定图片格式的支持有限

## 🤝 贡献指南

欢迎对本项目进行贡献！如果您有任何改进建议或发现了问题，请提交Issue或Pull Request。

## 📄 许可证

本项目采用MIT许可证 - 详情请查看 [LICENSE](LICENSE) 文件

## 🔗 其他链接

- [React官方文档](https://react.dev/)
- [Vite官方文档](https://vitejs.dev/)
- [HTML Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)

---

感谢使用图片格式转换工具！如有任何问题或建议，请随时联系我们。