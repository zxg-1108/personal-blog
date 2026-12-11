import { defineConfig } from 'vitepress'

// 站点全局配置：改这里即可影响整个博客（标题、导航、侧边栏、页脚等）
export default defineConfig({
  // 部署到 GitHub Pages 时的仓库名，例如 https://<用户名>.github.io/personal-blog/
  // 若用自定义域名或 Vercel，请把 base 改为 '/'
  base: '/personal-blog/',
  title: '我的技术博客',
  description: '记录学习与成长的技术博客',
  lang: 'zh-CN',
  lastUpdated: true,
  cleanUrls: true,

  themeConfig: {
    // 右上角搜索框
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除查询条件',
            displayDetails: '显示详情',
            backButtonTitle: '返回'
          }
        }
      }
    },

    // 顶部导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '博客', link: '/posts/' },
      { text: '关于', link: '/about' }
    ],

    // 博客列表页侧边栏（按分组组织文章）
    sidebar: {
      '/posts/': [
        {
          text: '全部文章',
          items: [
            { text: '博客列表', link: '/posts/' }
          ]
        }
      ]
    },

    // 社交链接：把链接换成你自己的，不需要就删除整段 socialLinks
    socialLinks: [
      { icon: 'github', link: 'https://github.com/zxg-1108' }
    ],

    // 页脚
    footer: {
      message: '用 VitePress 构建',
      copyright: 'Copyright © 2026 我的技术博客'
    },

    // 右侧目录大纲深度
    outline: { level: [2, 3], label: '本页目录' },

    // 上一篇 / 下一篇
    docFooter: { prev: '上一篇', next: '下一篇' },

    // 编辑链接（GitHub 仓库地址，方便在线改文章）
    editLink: {
      pattern: 'https://github.com/zxg-1108/personal-blog/edit/main/:path',
      text: '在 GitHub 上编辑此页'
    }
  }
})
