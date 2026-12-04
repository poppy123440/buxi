# 捕习 · GitHub Pages 部署说明

## 这是什么

这是《捕习》的多站点版本，按平台拆成了独立的目录。上传到 GitHub Pages 之后，每个平台就是一个**真的网址**，可以多开标签页互相对照。

```
/
├── index.html          入口（也可以访问 开始.html）
├── assets/             所有图片、logo（各站点共用）
├── shanshui/           善水教育官网 + 员工平台 + 家长端
├── toutiao/            偶城头条
├── xideng/             熄灯后见（论坛）
├── oup/                偶扑
├── weibo/              威博
├── oupan/              偶盘
└── ending/             结局
```

## 部署步骤（网页版，不用装 git）

1. 登录 GitHub，右上角 **+ → New repository**。
2. 仓库名填 `buxi`（或者你喜欢的名字），选 **Public**，点 Create。
3. 进仓库，点 **Add file → Upload files**。
4. 把本文件夹里的**所有内容**拖进去（注意：是里面的文件，不是文件夹本身）。
5. 点 **Commit changes**。
6. 进仓库 **Settings → Pages**：
   - Source 选 **Deploy from a branch**
   - Branch 选 **main**，目录选 **/ (root)**
   - 点 **Save**
7. 等 1—2 分钟，页面顶部会出现网址：

```
https://你的用户名.github.io/buxi/
```

打开就是开始页。

## 各站点地址

假设仓库叫 `buxi`：

| 站点 | 地址 |
|---|---|
| 开始 | `https://你的用户名.github.io/buxi/` |
| 善水教育 | `.../buxi/shanshui/index.html` |
| 偶城头条 | `.../buxi/toutiao/toutiao.html` |
| 熄灯后见 | `.../buxi/xideng/xideng.html` |
| 偶扑 | `.../buxi/oup/oup.html` |
| 威博 | `.../buxi/weibo/weibo.html` |
| 偶盘 | `.../buxi/oupan/oupan.html` |
| 结局 | `.../buxi/ending/ending.html` |

## 本地预览（不用上传也能看）

在**本文件夹**里打开命令行，运行：

```
python -m http.server 8090
```

然后浏览器访问 `http://127.0.0.1:8090/`。

不要直接双击 html 文件——本站点的图片路径是 `../assets/`，必须通过服务器访问才正常。

## 注意

- GitHub Pages 是**纯静态**的，所有存档（早六第二段、嘉豪失联等）都存在玩家自己浏览器的 `localStorage` 里，换浏览器就重来。
- 仓库要选 **Public**，私有仓库的 Pages 要付费。
- 首次部署后如果 404，等两分钟再刷新。

## 存档/进度说明（给测试的朋友）

有些内容不会一开始就出现，需要按顺序走：

| 内容 | 触发条件 |
|---|---|
| 赵校长相关帖子 | 看过「坠楼」相关内容（官网公告 / 头条爆款 / 论坛帖 1） |
| 爆料帖 | 看过威博 |
| 早六失联帖 | 看过偶盘 |
| 嘉豪缺勤、最后活跃 | 看过偶扑「今天抓了只老鼠」那条 |

如果某条内容没出现，多半是顺序还没走到，不是 bug。
