# 英语期末 · Words in Use 刷题网站

根据老师提供的 **20 页 PPT 原题（5 个单元 × Reading 1 & 2 = 10 篇，含原版补齐共 77 题）** 和 **期中考试原题（35 题）** 制作的纯静态选择题刷题网站，合计 **112 题**，零构建依赖，可直接部署到 **GitHub Pages**（手机、电脑随时刷）。

## 题库内容（共 112 题）

- **PPT · Words in Use（77 题）**：5 个单元 × Reading 1 & 2（已按原版教材补齐 Unit 4 R2 第 7–8 题 `breed`、`threats`），支持「词框选词 / 词形辨析 / 混合模式」与词表速背。
- **期中考试原题（35 题）**：
  - 词汇单选（Q1–Q10，10 题）
  - 快速阅读（Q11–Q20，10 题：段落匹配 6 选 1 + 是非题 True/False/Not mentioned）
  - 仔细阅读（Q21–Q35，15 题：3 篇阅读理解，支持电脑端左文右题分栏与关键词高亮、手机端可折叠原文；解析内含「全文翻译」逐段中英对照模块与「选项翻译」模块）

## 功能特点

- **完整 75 道原题 + 词表**：逐页核对自 20 页 PPT，含双答案说明、中文译文、语法变形提示及原 PPT 勘误提醒：
  - `Unit 1 · Reading 2 · Q1`：原 PPT 词框漏印 `participants`（已补齐并标注）。
  - `Unit 4 · Reading 1 · Q5`：原 PPT 词框错印为 `addicted`，正确答案为 `dedicated`（已标注）。
  - `Unit 4 · Reading 2`：原 PPT 漏放 Q7–Q8，已按原版截图补齐（`breed`、`threats`）。
- **三种出题模式**：
  - **词框选词（贴近原题）**：从同篇词框中选取干扰项，还原考试出题方式。
  - **词形辨析（高难陷阱）**：加入同词根、词性、时态及易混词干扰项。
  - **混合模式**：随机结合上述两种出题方式。
- **模拟考试**：可选 20 / 40 / 全部 75 题，支持倒计时、答题卡跳转、交卷统一判分并自动收入错题本。
- **错题本 & 收藏夹**：自动保存在浏览器 `localStorage`，支持连续答对 2 次自动移出错题本，并可导出/导入 JSON 备份。
- **词表速背 & 原句自测**：按单元查看全部词框单词与原句，支持搜索和一键遮罩自测。
- **细节体验**：浅色/深色护眼主题、隐藏原题括号中文提示、答对自动跳转、语音朗读句子（`R`）、键盘快捷键（`1-6` / `A-F` 选答案，`Enter / →` 下一题，`←` 上一题，`S` 收藏）。

## 本地预览

直接双击打开 `index.html` 即可使用（无需安装 Node.js 或启动服务器）。

## 部署到 GitHub Pages（3 步）

1. 在 GitHub 新建一个仓库（例如 `english-quiz`）。
2. 将本文件夹内的全部文件上传（或通过 Git 推送）到该仓库的 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "init: english final exam quiz"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/english-quiz.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages**：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main` / `/ (root)`，点击 **Save**
   - 等待约 1 分钟，访问 `https://<你的用户名>.github.io/english-quiz/` 即可随时在手机和电脑上刷题！

## 文件结构

```text
english-quiz/
├── index.html   # 主页面结构
├── styles.css   # 响应式样式（支持浅色/深色主题）
├── data.js          # 全部 5 单元 77 道 PPT 原题、词表、解析与干扰项
├── midterm-data.js  # 期中考试 35 道原题（词汇、快速阅读、仔细阅读）及原文
├── app.js           # 刷题、阅读分栏、模拟考、错题本、收藏夹、词表速背逻辑
├── .nojekyll    # 禁用 Jekyll，保证 GitHub Pages 直接静态托管
└── README.md    # 使用与部署说明
```
