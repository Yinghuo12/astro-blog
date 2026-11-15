// 留言板 giscus 配置（基于 GitHub Discussions 的免费评论系统）
//
// 开启步骤（约 3 分钟，一次性）：
// 1. 打开你的 GitHub 仓库 Yinghuo12/astro-blog → Settings → General → Features → 勾选 Discussions
// 2. 打开 https://github.com/apps/giscus → Install → 选择该仓库
// 3. 打开 https://giscus.app/zh-CN → 填入仓库名 → 选「Announcements（公告）」分类
//    → 页面底部会生成 data-repo-id 和 data-category-id，复制填到下面
export const GISCUS_CONFIG = {
  repo: 'Yinghuo12/astro-blog',
  repoId: 'R_kgDOMkOyug',
  category: 'Announcements',
  categoryId: 'DIC_kwDOMkOyus4DLLP_',
}
