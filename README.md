# 项目集

个人工程项目的展示页：<https://yubi233.github.io/ai-project-page/>

纯静态页面，无构建步骤，直接由 GitHub Pages 托管。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://127.0.0.1:8000
```

## 更新方式

直接改 `index.html` 与 `assets/style.css`，推送到 `main` 即生效。

截图优先从 `https://assets.yubi.monster/portfolio/v1/` 加载；加载报错时，缩略图和放大预览都会尝试 GitHub Pages 上的同一张图。`assets/` 中的图片副本需保留。更新截图时，先在图片源上传新版本路径，再更新 `index.html` 的 `src` 和 `data-fallback-src`；不要覆盖已设置长期缓存的图片 URL。

## 收录的项目

| 项目 | 演示 | 源码 |
| --- | --- | --- |
| 小说工作台 novel-harness | 暂无公开演示链接 | — |
| 多 agent 协作写小说 | [演示](https://yubi233.github.io/mul-agent-novel/site/) | [源码](https://github.com/yubi233/mul-agent-novel) |
| dsh-phone-remote | [演示](https://yubi233.github.io/dsh-phone-remote/) | [源码](https://github.com/yubi233/dsh-phone-remote) |
| TapTap 制造游戏开发工作流 | 成品示例：[蚂蚁吃吃吃（TapTap）](https://www.taptap.cn/app/1010869) · [指尖御兽师（TapTap）](https://www.taptap.cn/app/1027068) | - |
| 汀爸攀爬架设计工具 | [网页端](https://yubi.monster/) · 微信小程序「汀爸攀爬架工具」 · [网页端截图](assets/climbing-frame-preview.jpg) | 未开源 |
| AI 头脑风暴 | [Android APK（Flutter）](https://github.com/yubi233/brainstorm-agent/releases/download/v1.0.1/brainstormAgent-android-release.apk) | [桌面端源码](https://github.com/yubi233/brainstorm-agent) |
