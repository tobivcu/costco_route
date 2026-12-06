# Costco 购物路线导航 · Tong & Xinxin

专为 Tong 和 Xinxin 定制的纯前端 Costco 购物路线网页应用，可直接免费部署到 **GitHub Pages**，手机浏览器打开并“添加到主屏幕”，像 App 一样随时使用。

## 功能特点

- **Google Keep 随手贴**：支持 `牛奶两瓶，猪肉两盒，水`、换行、逗号、顿号、项目符号等任意格式，自动拆分数量并按中英文词库识别区域。
- **双人严格分工 + 逆时针零折返路线**：
  - **Tong**：`Meat/Shrimp` → `Fish` → `Dairy (Egg/Milk)` → `Toilet Paper` → `Water/Drink` → `Rice/Flour/Oil` → `Cleaning` → `Pharmacy/Personal Care`
  - **Xinxin**：`Clothes` → `Fruit/Veggie` → `Bread` → `Toys` → `Snack`
- **交互式 Costco 平面动线图**：高亮需要停靠的区域、动画显示路线及序号，买完打勾地图实时变绿，点击地图区域可快速定位商品。
- **逛店随时加 & 自动学习**：遇到内置词库没收录的新商品，点选一次区域即可永久记住（保存在本地浏览器）。
- **微信一键分享（零服务器）**：点「分享」→「复制发给 Xinxin 的专属链接」，发到微信后 Xinxin 点开直接进入她的专属路线清单。

## 3 步免费部署到 GitHub Pages

1. 在 GitHub 上新建一个仓库（例如 `costco-route`，选择 **Public**）。
2. 把本文件夹里的所有文件（`index.html`、`styles.css`、`data.js`、`app.js`、`manifest.json`）上传/推送到仓库根目录。
3. 打开仓库的 **Settings → Pages → Build and deployment**：
   - Source 选择 **Deploy from a branch**
   - Branch 选择 `main` / `/ (root)`，点击 **Save**
   - 等约 1 分钟，访问 `https://<你的GitHub用户名>.github.io/costco-route/` 即可！

> **手机端小技巧**：用手机 Chrome（安卓）或 Safari（iOS）打开后，点击浏览器菜单里的 **“添加到主屏幕”**，就会在桌面生成一个独立图标，打开无地址栏，和原生 App 一样顺手。
