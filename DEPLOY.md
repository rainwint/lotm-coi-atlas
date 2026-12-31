# 诡秘之主 × 宿命之环 · 典藏档案馆 部署与离线使用指南

本项目为纯前端零构建（HTML / CSS / JS / WebGL / Web Audio / SVG）静态典藏应用，内置 **153 幅定制油画**（130 位人物肖像 + 20 件封印物与传奇名舰静物 + 3 幅架构级底画：中世纪奥术古羊皮纸世界海图、灰雾之上源堡青铜长桌、文艺复兴宇宙神系天球星盘），并内置 **PWA 离线缓存**（`manifest.json` + `sw.js` `lotm-coi-atlas-v47`）。

## 1. 在线访问（GitHub Pages）
- 线上地址：<https://rainwint.github.io/lotm-coi-atlas/>
- 支持手机、iPad、桌面端浏览器直接打开，也可添加到主屏幕脱网使用。

## 2. 离线典藏版一键启动
- **macOS**：双击 `启动档案馆_Mac.command`，自动查找空闲端口并打开浏览器。
- **Windows**：双击 `启动档案馆_Windows.bat`（需已安装 Python 3）。
- **命令行方式**：
  ```bash
  python3 -m http.server 8765 --bind 127.0.0.1
  ```
  然后访问 `http://127.0.0.1:8765/`。

## 3. 安装为桌面 / 手机离线应用（PWA）
- **桌面 Chrome / Edge**：打开站点后，点击地址栏右侧的 **「安装应用」** 图标，即可独立窗口运行。
- **iOS Safari**：点击底部分享按钮 → **「添加到主屏幕」**。
- **Android Chrome**：点击右上角菜单 → **「安装应用 / 添加到主屏幕」**。
