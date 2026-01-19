# 域名出售网站

一个简洁美观的域名出售静态网站，可以部署到 Cloudflare Pages。

## 功能特性

1. **动态域名识别** - 自动识别并显示当前访问的域名
2. **联系方式** - 提供邮件和 Telegram 联系方式
3. **一键联系** - GET IN TOUCH 按钮快速发送邮件

## 文件结构

```
domain-sale/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── script.js       # JavaScript 逻辑
└── README.md       # 说明文档
```

## 部署到 Cloudflare Pages

### 方法一：通过 Cloudflare Dashboard

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 **Pages** 部分
3. 点击 **Create a project**
4. 选择 **Upload assets**（直接上传文件）
5. 上传项目文件夹中的所有文件
6. 点击 **Deploy site**

### 方法二：通过 Git 仓库

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 在 Cloudflare Pages 中连接你的 Git 仓库
3. 选择构建设置：
   - **Build command**: 留空（静态网站无需构建）
   - **Build output directory**: `/` 或留空
4. 点击 **Save and Deploy**

## 自定义配置

### 修改联系方式

编辑 `index.html` 文件中的以下内容：

- **邮件地址**: `jamesneosimons@gmail.com`
- **Telegram 链接**: `https://t.me/Rnanoneo`

### 修改样式

编辑 `styles.css` 文件来自定义颜色、字体和布局。

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 许可证

MIT License

