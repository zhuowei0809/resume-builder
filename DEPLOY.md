# 🚀 网站上线部署指南 (Vercel + Supabase)

要将您的简历生成器网站发布到公网，请按照以下步骤操作。推荐使用 **Vercel**，因为它免费、速度快且配置简单。

## 第一步：上传代码到 GitHub

1. 登录您的 [GitHub](https://github.com/) 账号。
2. 创建一个新的仓库（Repository），例如命名为 `resume-builder`（选择 Public 或 Private 均可）。
3. 在当前项目文件夹下，运行以下命令将本地代码推送到 GitHub（请替换为您仓库的实际地址）：

```bash
# 关联远程仓库
git remote add origin https://github.com/您的用户名/resume-builder.git

# 推送代码
git branch -M main
git push -u origin main
```

## 第二步：在 Vercel 上部署

1. 登录 [Vercel](https://vercel.com/)（可以直接用 GitHub 账号登录）。
2. 点击 **"Add New..."** -> **"Project"**。
3. 在列表中找到您刚才上传的 `resume-builder` 仓库，点击 **"Import"**。
4. **⚠️ 关键步骤：配置环境变量**
   在 "Environment Variables" 区域，逐个添加以下两个变量（具体值请查看您本地的 `.env` 文件）：

   | Key | Value |
   |-----|-------|
   | `VITE_SUPABASE_URL` | (您的 Supabase URL) |
   | `VITE_SUPABASE_ANON_KEY` | (您的 Supabase Anon Key) |

5. 点击 **"Deploy"** 按钮。
6. 等待约 1 分钟，部署完成后，Vercel 会分配给您一个域名（例如 `https://resume-builder-xxx.vercel.app`）。

## 第三步：配置 Supabase 认证回调 (至关重要！)

为了让“登录/注册”功能在公网上正常工作，必须在 Supabase 后台允许 Vercel 分配的新域名。

1. 登录 [Supabase Dashboard](https://supabase.com/dashboard)。
2. 进入您的项目 -> 左侧菜单点击 **"Authentication"** -> **"URL Configuration"**。
3. **Site URL**: 将其修改为您在 Vercel 上获得的生产环境域名（例如 `https://resume-builder-xxx.vercel.app`）。
4. **Redirect URLs**: 点击 "Add URL"，添加您的域名通配符，以确保所有页面都能跳转：
   * `https://resume-builder-xxx.vercel.app/**`
5. 点击 **Save** 保存。

---

## 🎉 完成！

现在，任何人都可以通过 Vercel 分配的网址访问您的简历生成器，并且注册/登录功能也能正常使用了。
