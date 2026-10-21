# pkusi.com · Dan 个人网站

线上：https://pkusi.com · 源码推送到 `main` 约 1 分钟后自动上线。

- 英文为主，右上角「中 / EN」一键切换中文（`data-zh` 属性 + localStorage 记忆）
- 首屏：4 幅油画笔触画（`art/t/p1–p4.jpg`，鼠标可拨乱，按 `r` 换下一幅）
- 手绘头像：`me/me.webp` + 可动眉毛 `brow-*.webp`，眼睛和嘴由 `me.js` 绘制（眼神跟随、眨眼、表情）
- 项目：嘟囔（pkusi.com/human）、赋语鸭（fuyuya）、Mori（pkusi.com/mori）

纯静态站点，没有构建步骤，仓库根目录就是网站根目录。

## 本地预览
```bash
python3 -m http.server 8080
```
