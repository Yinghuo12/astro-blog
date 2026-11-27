import { LinkPreset, type NavBarLink } from '@/types/config'
import I18nKey from '@i18n/i18nKey'
import { i18n } from '@i18n/translation'

export function getLinkPresets(): { [key in LinkPreset]: NavBarLink } {
  return {
    [LinkPreset.Home]: {
      name: i18n(I18nKey.home),
      url: '/',
    },
    [LinkPreset.About]: {
      name: i18n(I18nKey.about),
      url: '/about/',
    },
    [LinkPreset.Archive]: {
      name: i18n(I18nKey.archive),
      url: '/archive/',
    },
  }
}

// 博客子站页面路径前缀（这些页面使用博客导航壳）
export const BLOG_PATH_PREFIXES = ['/blog', '/archive', '/diary', '/gallery', '/posts', '/friends', '/message-board']

// 导航栏链接定义（函数形式，避免循环依赖）
export function getNavLinks() {
  return {
    home: { name: '主页', url: '/' },
    blog: { name: '博客', url: '/blog/', noSwup: true, arrow: true } as NavBarLink,
    projects: { name: '项目', url: '/projects/' } as NavBarLink,
    toolbox: {
      name: '百宝箱',
      children: [
        { name: '网址导航', url: '/links/' },
      ]
    } as NavBarLink,
  }
}

// 博客子站导航栏：返回主站 + 博客内页面（内容与互动）
export function getBlogNavLinks(): NavBarLink[] {
  return [
    { name: '返回主站', url: '/', noSwup: true },
    { name: '归档', url: '/archive/' },
    { name: '日记', url: '/diary/' },
    { name: '画廊', url: '/gallery/' },
    { name: '朋友', url: '/friends/' },
    { name: '留言板', url: '/message-board/' },
  ]
}
